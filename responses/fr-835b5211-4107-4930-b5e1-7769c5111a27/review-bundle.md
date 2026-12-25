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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 63ad476181068da9dcf3aa9ad21b80de0c6aab3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 63ad476181068da9dcf3aa9ad21b80de0c6aab3d"
 }
]
```

## lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d

- inputSha256: `35bca49be023d2ad53178f1b99d5c8d435667966dc1b6d52dd80a07f12d63e0f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0d6b83ab9b1648295339d474 (context), flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (cited), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d","kind":"deadline","title":"Groundwater abstraction five-year reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"ART. 5.53.6.3.2. (vanaf 2008-05-21)"}],"actor":{"text":"Operator of groundwater abstraction listed under subheading 53.7","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Prepare a report covering abstraction flows and levels, their evaluation and observed effects on surface property, soil stability, crops and environment; send copies to permitting authority and VMM groundwater division.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For abstractions with at least five monitoring wells the report also calls for head maps based on actual measurements.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Every five years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-21","evidenceIds":["e6","e1"],"note":"Start of the version of art. 5.53.6.3.2 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e

- inputSha256: `05351f6c9ff1db7a1b619545707a6afcd08938ae9951b9c611caa52480a8e5c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (cited), flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e","kind":"prohibition","title":"Class 2 model aircraft operating hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-02d6e8b8c0f9bd5b919c4436","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-02d6e8b8c0f9bd5b919c4436","versionStart":"2009-03-01","quote":"ART. 5.32.6.2. (vanaf 2009-03-01)"}],"actor":{"text":"Party undertaking class 2 model aircraft activities","evidenceIds":["e1"]},"action":{"text":"Do not perform the classified activities during the prohibited hours.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to chapter 4.5.","evidenceIds":["e1"]}],"timing":[{"text":"From 19:00 to 07:00.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the version of art. 5.32.6.2 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-05b66646-67a3-46df-abce-17d5a7c49b1a

- inputSha256: `078d04c26967933b62e7de6eac379cecb563661018a77ec61ada4173b0f85686`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (context), flemish-vlarem-ii-1995/p-05b6664667a3b6df1bce17d5 (cited), flemish-vlarem-ii-1995/p-cf0c07a9560fb3bce05a24d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05b66646-67a3-46df-abce-17d5a7c49b1a","kind":"prohibition","title":"Verge and nature-area clippings acceptance restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b6664667a3b6df1bce17d5","versionStart":"2009-03-01","quote":"In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b6664667a3b6df1bce17d5","versionStart":"2009-03-01","quote":"ART. 5.2.2.3bis. 3. (vanaf 2009-03-01)"}],"actor":{"text":"Facility in the scope of article 5.2.2.3bis.3","evidenceIds":["e1"]},"action":{"text":"Accept only clippings from management of verges and nature areas.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the version of art. 5.2.2.3bis. 3 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. The subsection covers facilities under rubric 2.2.3, d), of the classification list (art. 5.2.2.3bis.1, same start date)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-10de9b6f-de03-4c09-90a7-6f5405775dd2

- inputSha256: `cf51d1cf2d52c1a6126f1e4189ae69f2e0450e670770b38f5220fc0e6c1a4f17`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (context), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (cited), brussels-waste-ordinance-2012/p-41f8e43e8ddce22e28f25ef9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10de9b6f-de03-4c09-90a7-6f5405775dd2","kind":"financial","title":"Brussels waste ordinance art. 24 § 1, first paragraph: under the polluter-pays principle, the costs of waste management, including the costs of the necessary infrastructure and its operation, are borne by the first waste producer or the current or previous holders of the waste","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-185c4befd873a2d5a14e07e2","quote":"moeten de kosten van het afvalbeheer [1 , met inbegrip van de kosten voor de noodzakelijke infrastructuur en de exploitatie ervan,]1 worden gedragen door de eerste afvalproducent, de huidige of de vorige houders van afvalstoffen."},{"id":"e9","sourceId":"brussels-waste-ordinance-2012","passageId":"p-185c4befd873a2d5a14e07e2","quote":"(1)<ORD 2021-05-06/01, art. 15, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"The first waste producer, or the current or previous holders of the waste.","evidenceIds":["e8"]},"action":{"text":"Bear the costs of waste management, including the costs of the necessary infrastructure and its operation, in accordance with the polluter-pays principle.","evidenceIds":["e8"]},"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24); this record holds art. 24 § 1, first paragraph, only, formerly stated there as a quantity. The treatment duty and proof duty of art. 23 are lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd and lk-a216e252-d4db-466a-ae6d-64cbea291828. Quotation re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","The words on infrastructure and its operation were inserted by the ordinance of 6 May 2021 (in force 22 May 2021 per the archived note). The second paragraph of § 1 (the Government develops the tariff rules for collection or treatment) and § 2 (the Government may have the producer of the product bear the costs, without prejudice to arts. 26 and 26/1) are not covered. The article sets no amount.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e8"],"note":"Atomic successor: art. 24 § 1 (polluter-pays cost bearing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e9"],"note":"Art. 24 § 1 of the Brussels waste ordinance of 14 June 2012 has this wording since art. 15 of the ordinance of 6 May 2021 added the words on infrastructure and its operation. The rule without those words is older; the ordinance applies from 7 July 2012. The ordinance of 6 May 2021 is not archived; the date is the one in the Justel note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-42149d7f-d83b-403c-b737-44f91e0ad9c7

- inputSha256: `fc9ff6908fb4a929f3c14878c6ef6c62b2ce348da7f8c9c2d46ed58981a1e966`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-993e580853760d429472f999 (context), flemish-accessibility-decree-2009/p-9e3e0fbc118e1d505e72d175 (cited), flemish-accessibility-decree-2009/p-321419fc5d1224222f694006 (cited), flemish-accessibility-decree-2009/p-bfb4534860a7539f4c902a30 (cited), flemish-accessibility-decree-2009/p-07fe64a6637a6adf5c32b65a (context), flemish-accessibility-decree-2009/p-7ced3cdbb51348764a7e4a83 (context), flemish-accessibility-decree-2009/p-eb054a572a94415f41e95eab (cited), flemish-accessibility-amendment-decree-2011-02-18/p-99e80ad55e8e5882f8b41f70 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9508f0af3289a1784984b243 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-932e41df9e6488cd285feb01 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-3bd66f4bffcc67de75d633cb (context), flemish-accessibility-amendment-decree-2011-02-18/p-e0c76b3c25d6654fc2586c7e (cited), flemish-accessibility-amendment-decree-2011-02-18/p-e946f55b3ff9fb51d4302c9e (context), flemish-accessibility-amendment-decree-2011-02-18/p-dd455e29691dbea919391283 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42149d7f-d83b-403c-b737-44f91e0ad9c7","kind":"threshold","title":"Flemish accessibility regulation, arts. 31 and 31/1 (versions from 31 March 2011): the application may deviate from the art. 30 shell dimensions if after finishing there is a turning space at the washbasin, toilet and shower zone; in an adapted toilet at least 120 cm free in front of the pan, a transfer zone of at least 90 cm on one side, at least 90 cm free passage between pan and washbasin, at least 70 cm from the front of the pan to the rear wall, and a washbasin with free space underneath of at least 70 cm high, 90 cm wide and 60 cm deep; in an adapted shower room a threshold-free shower zone of at least 120 by 120 cm sloping at most 2% with a non-slip surface, a seat of at least 45 by 40 cm with a 90 cm transfer zone and 120 cm free space in front, and the shower tap 45 to 55 cm from the seat wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"Artikel 31. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"In de aanvraag kunnen afwijkingen van de ruwbouwmaten, vermeld in artikel 30, worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de sanitaire ruimte aan de volgende voorwaarden is voldaan :\n1° ter hoogte van de wastafel, de toiletpot en de douchezone is een vrije en vlakke draairuimte. De ruimte onder de aangepaste wastafel mag meegerekend worden voor de bepaling van de vrije en vlakke draairuimte;"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"a) moet voor de toiletpot en na de afwerking en inrichting van de ruimte een vrije afstand van minstens 120 cm gegarandeerd zijn;\nb) moet minstens aan één zijde van de toiletpot een vrije transferzone van minstens 90 cm zijn;\nc) moet de vrije doorgang tussen de toiletpot en de wastafel minstens 90 cm breed zijn;\nd) moet de afstand van de voorzijde van de toiletpot tot tegen de achterliggende wand minstens 70 cm bedragen;\ne) moet een wastafel aangebracht zijn waaronder een ruimte is van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep. Als de wastafel in een inwendige hoek is geplaatst, moet de afstand tussen de as van de wastafel en de inwendige hoek minstens 50 cm bedragen;"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9e3e0fbc118e1d505e72d175","quote":"a) moet de vloer van de douchezone drempelloos aansluiten op de vloer van de doucheruimte;\nb) mag de vloer van de douchezone hoogstens twee procent hellen;\nc) moet het vloeroppervlak van de douchezone na de afwerking van de wanden minstens 120 cm op 120 cm bedragen;\nd) moet een douchezitje van minstens 45 cm diep en 40 cm breed aanwezig zijn. Als het douchezitje in een inwendige hoek is geplaatst, moet de afstand tussen de as van het douchezitje en de inwendige hoek minstens 45 cm bedragen;\ne) moet aan minstens één zijde van het douchezitje een vrije transferzone van minstens 90 cm zijn;\nf) moet aan de voorzijde van het douchezitje een vrije ruimte van minstens 120 cm zijn;"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-321419fc5d1224222f694006","quote":"g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-bfb4534860a7539f4c902a30","quote":"Artikel 31/1. ( 31/03/2011 - ... )"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-bfb4534860a7539f4c902a30","quote":"Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.\nDe douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt."},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-eb054a572a94415f41e95eab","quote":"Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.\nBij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1."},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9508f0af3289a1784984b243","versionId":"1168341","versionStart":"2011-03-31","quote":"In artikel 31, 3°, van hetzelfde besluit wordt g) vervangen door wat volgt :"},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-e0c76b3c25d6654fc2586c7e","versionId":"1168351","quote":"Er wordt thans toegevoegd dat deze douchekraan ook minstens 45 cm ten opzichte van de wand tegen het douchezitje moet aangebracht worden."},{"id":"e11","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-932e41df9e6488cd285feb01","versionId":"1168342","versionStart":"2011-03-31","quote":"In hetzelfde besluit wordt een artikel 31/1 ingevoegd, dat luidt als volgt :"},{"id":"e12","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Builders, plumbers and tilers fitting adapted toilets and shower rooms in works within scope.","evidenceIds":["e3","e4"]},"action":{"text":"Lay out adapted toilets and shower rooms with the turning spaces, transfer zones, clearances and fixture positions of art. 31, and make shower rooms level, threshold-free and non-slip (art. 31/1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The art. 31 layout conditions are the conditions for deviating from the art. 30 shell dimensions; art. 29/2 also makes 31, 1°-3° (as relevant) and 31/1 apply directly to the adapted toilet and shower per sanitary block.","evidenceIds":["e2","e8"]}],"quantities":[{"text":"Toilet: 120 cm free in front; 90 cm transfer zone; 90 cm between pan and washbasin; 70 cm pan front to rear wall; washbasin knee space 70 x 90 x 60 cm; 50 cm from washbasin axis to an inner corner.","evidenceIds":["e3"]},{"text":"Shower: zone at least 120 x 120 cm, slope at most 2%; seat 45 x 40 cm (45 cm from seat axis to an inner corner); 90 cm transfer; 120 cm in front of the seat; tap 45-55 cm from the seat wall.","evidenceIds":["e4","e5","e7","e9","e10"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-9e3e0fbc…, p-321419fc…, p-bfb45348…); context passage p-eb054a57… (art. 29/2, cited for its cross-reference to arts. 31 and 31/1). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Tap position checked: the 2009 explanatory report (p-d76b3cdc…, read, not cited) places the tap at most 55 cm from the seat wall, the original text. Art. 25 of the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`) replaced art. 31, 3°, g) and its report says it added a minimum of 45 cm; the article in force requires 45 to 55 cm. Grab rails and seat height are not set in these articles.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e6","e9","e11","e12"],"note":"Arts. 25 and 26 of the decree of 18 February 2011 gave art. 31 its present distance for the shower tap and inserted art. 31/1. That decree started on the tenth day after its publication (art. 33), and the Codex shows 31 March 2011 for both articles. Art. 29/2, quoted for its reference, starts on the same day. An earlier wording of art. 31 applied from 1 March 2010. The scope articles, named only in the limitations, have some later versions (art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f

- inputSha256: `8208346238648966b32c42d85c145e67a80c0ac742b2af66c7aa9c1e1451966e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9479798557988f5e681afbaa (context), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (cited), brussels-brudalex-2016/p-196625405a71e5e6ddee906f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f","kind":"prohibition","title":"Brudalex art. 4.8.8 (future law from 13 August 2027, use of recycled aggregates): using recycled aggregates in a 'special zone' as defined in annex 3 of the Brussels decree of 29 March 2018 on intervention and remediation standards is prohibited, and the thickness of the applied layer is limited to what is strictly necessary for the construction project","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"Art. 4.8.8.TOEKOMSTIG_RECHT.\n[1 Gebruik\n§ 1. Het gebruik van gerecycleerde granulaten in een \"Bijzondere zone\", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"User of recycled aggregates under chapter 8 in the Brussels-Capital Region (contractor, client, designer).","evidenceIds":["e1"]},"action":{"text":"Does not use recycled aggregates in a special zone and limits the layer thickness to what the construction project strictly needs.","evidenceIds":["e1","e2"]},"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: applies from 13 August 2027, not on 9 December 2026. Annex 3 of the decree of 29 March 2018 (which parcels are a 'special zone') was not read.","For aggregates used in or on the soil, art. 4.9.5 § 2 (in force since 1 August 2025) sets a similar special-zone ban and thickness limit (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e3"],"note":"Future rule: the Justel note under art. 4.8.8 of the Brussels waste decree of 1 December 2016 (Brudalex) gives 13 August 2027 as its start, under art. 2 of the decree of 24 October 2024. That decree itself is not archived and a later postponement was not checked. Annex 3 of the decree of 29 March 2018, which defines the special zone, was not dated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-76fc1da8-663a-4987-a20d-08fe75007586

- inputSha256: `d0c96c0ac09a4b8e902882eabdf128feaee74568c6b001935846f4b8987d3063`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-2fc6d698147274b9ffa259d4 (context), flemish-accessibility-decree-2009/p-e901ca6de65d3720504d90cf (cited), flemish-accessibility-decree-2009/p-be0c2ed5a4484493760d1af9 (cited), flemish-accessibility-decree-2009/p-8d12777cea291e64fd03e54b (context), flemish-accessibility-decree-2009/p-be11a7ec360ddb31e76f1558 (cited), flemish-accessibility-decree-2009/p-ff468d1449966fa5a17721d4 (cited), flemish-accessibility-decree-2009/p-6644d00d5e8080bfa1aef829 (cited), flemish-accessibility-decree-2009/p-6432ef009f6f7db2fb976c9a (cited), flemish-accessibility-decree-2009/p-e3fe57da0147dcb09d52659d (context), flemish-accessibility-amendment-decree-2011-02-18/p-bda3afa5dcc2f4aaaf814674 (context), flemish-accessibility-amendment-decree-2011-02-18/p-6664929ddefdac58ac2a747a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-4cfeb4f89b4d15a620c09e6a (context), flemish-accessibility-amendment-decree-2011-02-18/p-dcb101dc13d8ffd1a32f2aa7 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-895be6171eb9902b27b7f7cc (context), flemish-accessibility-amendment-decree-2011-02-18/p-65a320bb2363c1e9799ab548 (context), flemish-accessibility-amendment-decree-2011-02-18/p-42a7b46ac1307b435ce22da5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-3bd66f4bffcc67de75d633cb (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-amendment-decree-2011-02-18/p-2383d7a7bdfe0b49518614a2 (context), flemish-accessibility-amendment-decree-2011-02-18/p-4593ee0f97a73a72e7132c5a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-edb3debace06c4ff317ed913 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76fc1da8-663a-4987-a20d-08fe75007586","kind":"threshold","title":"Flemish accessibility regulation, art. 19 §§ 1-6 (version from 31 March 2011): ramp slopes are at most 10% for level differences up to 10 cm, 8.3% from 10 to 25 cm, 6.25% from 25 to 50 cm and 5% from 50 cm; ramps steeper than 4% need a free and level turning space at top and bottom (cross-fall at most 2% for drainage), a landing of 120 by 150 cm where the ramp bridges more than 50 cm or is longer than 10 m (150 by 150 cm where it changes direction), and a width of at least 145 cm so that 120 cm free passage remains after finishing, deviation possible if 120 cm finished width is shown","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e901ca6de65d3720504d90cf","quote":"Artikel 19. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-be0c2ed5a4484493760d1af9","quote":"§ 1. Het hellingspercentage bedraagt hoogstens :\n1° tien procent bij niveauverschillen tot 10 cm, of in geval van buitenruimtes bij niveauverschillen van 2 tot en met 10 cm;\n2° 8,3 procent bij niveauverschillen van 10 cm tot 25 cm;\n3° 6,25 procent bij niveauverschillen van 25 cm tot 50 cm;\n4° vijf procent bij niveauverschillen van 50 cm of groter."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-be11a7ec360ddb31e76f1558","quote":"§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-ff468d1449966fa5a17721d4","quote":"§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden. Als de helling verandert van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6644d00d5e8080bfa1aef829","quote":"§ 5. De breedte van een helling met een hellingspercentage van meer dan vier procent bedraagt minstens 145 cm, zodat na de afwerking van de eventuele wanden en met inbegrip van de ruimte voor eventuele plinten en leuningen een vrije en vlakke doorgangsbreedte van minstens 120 cm gegarandeerd wordt."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6432ef009f6f7db2fb976c9a","quote":"§ 6. In de aanvraag kunnen afwijkingen worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de eventuele wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden en met inbegrip van eventuele leuningen en plinten, van minstens 120 cm gegarandeerd wordt."},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6664929ddefdac58ac2a747a","versionId":"1168330","versionStart":"2011-03-31","quote":"1° paragraaf 2 tot en met 4 worden vervangen door wat volgt :"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-dcb101dc13d8ffd1a32f2aa7","versionId":"1168330","versionStart":"2011-03-31","quote":"§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden."},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-42a7b46ac1307b435ce22da5","versionId":"1168351","quote":"In artikel 19, § 2 en § 4 werd telkens een tussenbordes van 150 cm op 150 cm geëist. Uiteindelijk blijkt deze afmeting enkel vereist indien de helling van richting verandert."},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e11","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-4593ee0f97a73a72e7132c5a","versionId":"1168346","versionStart":"2011-03-31","quote":"Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing"}],"actor":{"text":"Builders of ramps in works within the regulation's scope.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Build ramps within the maximum slopes and, above 4% slope, with turning spaces at top and bottom, intermediate landings and a minimum width.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"The application may deviate from the 145 cm width if it shows with reasons that 120 cm remains between finished walls including handrails and skirting.","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum slope: 10% (up to 10 cm), 8.3% (10-25 cm), 6.25% (25-50 cm), 5% (50 cm or more); § 1 was not replaced by the decree of 18 February 2011, which replaced only §§ 2 to 4 (and repealed § 8).","evidenceIds":["e2","e7"]},{"text":"Above 4%: turning space top and bottom (max 2% cross-fall); landing 120 x 150 cm where the ramp bridges more than 50 cm or is longer than 10 m; 150 x 150 cm at a change of direction; width 145 cm shell / 120 cm finished.","evidenceIds":["e3","e4","e5","e8","e9"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-be11a7ec…, p-ff468d14…, p-6644d00d…, p-6432ef00…); context passages p-e901ca6d… (art. 19 header) and p-be0c2ed5… (§ 1 slopes, not assigned to this batch). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","§ 2 (combination of ramps with a 120 x 150 cm landing at the transition, p-8d12777c…) is outside the batch and only read. Checked against the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`): its art. 14 replaced §§ 2 to 4 and repealed § 8 but left § 1 unchanged, so the 2009 explanatory report's slope table with a 7% step for 25-35 cm (p-d9c7813a…, read, not cited) is not explained by that amendment; the report itself announces four maximum percentages and then lists five. The article's four-band table governs. § 4 in force is the 2011 wording: a 120 x 150 cm landing where the ramp bridges more than 50 cm or is longer than 10 m, 150 x 150 cm only at a change of direction (the 2011 report says the 2009 text required 150 x 150 cm in §§ 2 and 4). The 2009 report's 'per 50 cm bridged or per 10 m' describes the replaced § 4; the current wording does not say in so many words that a landing is needed per further 50 cm.","The bands '10 cm tot 25 cm' and '25 cm tot 50 cm' overlap at their bounds in the text; which slope applies at exactly 10, 25 or 50 cm is not settled by the wording.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e7","e8","e10","e11"],"note":"Art. 14 of the decree of 18 February 2011 replaced §§ 2 to 4 of art. 19 of the accessibility regulation. That decree started on the tenth day after its publication (art. 33), and the Codex shows 31 March 2011. An earlier wording applied from 1 March 2010; § 1 was not changed. For permit applications filed before 1 January 2013, art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a

- inputSha256: `53ca2b86f10b7dceeeb85b3f64a1beba2a99bdba9258aaaabecea8f8bed4d027`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (context), brussels-waste-ordinance-2012/p-9ead338e0c2de934430ec9c7 (context), brussels-waste-ordinance-2012/p-7f4feebc73872198b2ef29b8 (cited), brussels-waste-ordinance-2012/p-fff314201902f5ca5aaae45f (context), eu-waste-shipment-regulation-2024-1157/p-5d08b7f2e8df18291425e34c (context), eu-waste-shipment-regulation-2024-1157/p-b0359583b6644b44de92a93e (cited), eu-waste-shipment-regulation-2024-1157/p-ce0337dd67a64af81d18d154 (cited), eu-waste-shipment-regulation-2024-1157/p-888e7ea9f33b2cd601a23d53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a","kind":"obligation","title":"Brussels waste ordinance art. 23 §§ 1 and 3: every first waste producer or other holder of waste treats its waste itself, or has it treated by a dealer or by an installation or undertaking performing waste treatment operations, or has a waste collector make arrangements for it, with due regard to arts. 6 and 17; handing the waste over for preliminary treatment to such a person does not release the first producer or holder from its responsibility for the recovery or disposal of all of the waste so transferred, and the Government may specify when that responsibility stays with the first producer or is shared or transferred along the treatment chain","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Elke eerste afvalproducent of andere houder van afvalstoffen verricht zelf de afvalverwerking of laat die verwerking verrichten door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht, of laat daartoe regelingen treffen door een inzamelaar van afvalstoffen, met inachtneming van de artikelen 6 en 17."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"wordt de eerste producent of houder hierdoor niet vrijgesteld van zijn verantwoordelijkheid met betrekking tot de nuttige toepassing of verwijdering van het aldus overgedragen afval in zijn geheel."},{"id":"e10","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Onverminderd Verordening (EG) nr. 1013/2006, kan de Regering de voorwaarden voor de verantwoordelijkheid nader bepalen en besluiten in welke gevallen de eerste producent de verantwoordelijkheid voor de gehele verwerkingsketen behoudt of in welke gevallen de verantwoordelijkheid van de eerste producent en de houder kan worden gedeeld met of overgedragen aan de verschillende actoren van de verwerkingsketen."},{"id":"e11","sourceId":"brussels-waste-ordinance-2012","passageId":"p-7f4feebc73872198b2ef29b8","quote":"Inwerkingtreding : 7 juli 2012"},{"id":"e12","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII."},{"id":"e13","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-ce0337dd67a64af81d18d154","quote":"2. Zij is van toepassing met ingang van 21 mei 2026."}],"actor":{"text":"Every first waste producer or other holder of waste.","evidenceIds":["e1"]},"action":{"text":"Treats its waste itself, or has it treated by a dealer or by an installation or undertaking that performs waste treatment operations, or has a waste collector make arrangements for its treatment, with due regard to arts. 6 and 17 of the ordinance.","evidenceIds":["e1"]},"conditions":[{"text":"If waste of the first producer or holder is handed over for preliminary treatment to one of the persons named in § 1, the first producer or holder is not thereby released from its responsibility for the recovery or disposal of all of the waste so transferred (§ 3, first paragraph).","evidenceIds":["e2"]},{"text":"Without prejudice to Regulation (EC) No 1013/2006, the Government may specify the conditions of that responsibility and decide in which cases the first producer keeps responsibility for the whole treatment chain, or in which cases the responsibility of the first producer and the holder can be shared with or transferred to the actors of the chain (§ 3, second paragraph).","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24); this record holds art. 23 §§ 1 and 3 only. Art. 23 § 2 (collectors and transporters) is lk-a216e252-d4db-466a-ae6d-64cbea291828, art. 23 § 4 (proof of management of non-hazardous non-household waste) is lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd and art. 24 § 1 (cost bearing) is lk-10de9b6f-de03-4c09-90a7-6f5405775dd2. Quotations re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","Arts. 6 and 17 of the ordinance, to which § 1 refers, are not summarised here. Whether Government rules under § 3, second paragraph, exist was not researched; Brudalex was not checked for them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e1"],"note":"Atomic successor: art. 23 §§ 1 and 3 (treatment duty of the first producer or holder and its continuing responsibility)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-07-07","evidenceIds":["e1","e2","e10","e11","e12","e13"],"note":"Start of the Brussels waste ordinance of 14 June 2012 according to its Justel header. The Justel notes under art. 23 concern only § 4, so §§ 1 and 3 are read as original text. Art. 6, to which § 1 refers, got an extra paragraph on economic instruments from 22 May 2021. Regulation (EC) No 1013/2006, named in § 3, was replaced by Regulation (EU) 2024/1157: since 21 May 2026 the reference is read as a reference to the new regulation (its arts. 85 and 86)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-87dcd732-4c20-456a-a0dc-d63b93e96314

- inputSha256: `7153e7ce0ac0bc96f0f9ca5c7569ec808b2e3f6eea51d0bae754762f3e12093d`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-dae1a769b48a1d947ffd58bf (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (cited), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-e51683e78c4cf5b158892870 (context), brussels-lez-decree-2024-03-14/p-e503f007db3deec9a824c91f (cited), brussels-lez-decree-2024-03-14/p-0236988158e4bc22d4716474 (context), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context), brussels-lez-decree-2018-consolidated-2026-11/p-eab78c71211a6557868d0995 (context), brussels-lez-decree-2018-consolidated-2026-11/p-ee7d2ac626062c002db2286e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-6a4d1d8c7aa578680c469931 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87dcd732-4c20-456a-a0dc-d63b93e96314","kind":"amendment","title":"Brussels Government decree of 14 March 2024, art. 7: in annex 1 of the Brussels LEZ decree of 25 January 2018 (the dates used to determine an unknown emission norm under art. 5 § 4), in the table under point 5, 'Vehicles of category M3, N3 or N2 with a reference mass of more than 2,610 kg', the words 'Euro Ve' in the last row, second column, are replaced by 'Euro VIe'; art. 8 sets no date for art. 7, and Justel gives 5 April 2024 as the entry into force (publication 26 March 2024)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-c13bde9c0a7aff6b697be2ae","quote":"Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt"},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-c13bde9c0a7aff6b697be2ae","quote":"in de laatste rij, tweede kolom, worden de woorden \"Euro Ve\" vervangen door de woorden \"Euro VIe\"."},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-c13bde9c0a7aff6b697be2ae","quote":"Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt"},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone"},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Publicatie: 26 maart 2024"},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Inwerkingtreding : 5 april 2024"},{"id":"e7","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad."},{"id":"e8","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025."},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-ee7d2ac626062c002db2286e","quote":"Bijlage 1. - Gebruikte data om de norm te bepalen wanneer dit gegeven niet gekend is, in de zin van [1 artikel 5, § 4]1 van het besluit."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-ee7d2ac626062c002db2286e","quote":"(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8016)"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-ee7d2ac626062c002db2286e","quote":"<BESL 2024-03-14/05, art. 7, 009; Inwerkingtreding : 05-04-2024>"}],"actor":{"text":"The Brussels-Capital Region Government, amending annex 1 of its LEZ decree of 25 January 2018; the table concerns keepers of M3, N3 and heavy N2 vehicles whose emission norm is not known.","evidenceIds":["e4","e3","e1","e9"]},"action":{"text":"Replaces 'Euro Ve' by 'Euro VIe' in the last row, second column, of the table under point 5 of annex 1.","evidenceIds":["e3","e2"]},"conditions":[{"text":"The table under point 5 of annex 1 concerns vehicles of category M3, N3 or N2 with a reference mass of more than 2,610 kg.","evidenceIds":["e1","e3"]},{"text":"Annex 1 sets the dates used to determine the norm when it is not known, within the meaning of art. 5 § 4 of the decree of 25 January 2018.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Art. 8 of the decree of 14 March 2024 gives dates only for arts. 3, 4 and 6 (on publication for arts. 4 and 6, b), on 1 January 2025 for arts. 3, a) to c), and 6, a)); it sets no date for art. 7.","evidenceIds":["e7","e8"]},{"text":"Justel publisher metadata: publication 26 March 2024 and entry into force 5 April 2024; the consolidated decree annotates annex 1 with art. 7 of the decree of 14 March 2024 and entry into force 5 April 2024. These are publisher annotations; the general entry-into-force rule for regulations was not read.","evidenceIds":["e5","e6","e11"]}],"quantities":[{"text":"Reference mass threshold: more than 2,610 kg (point 5 heading).","evidenceIds":["e1"]}],"limitations":["Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","Annex 1 itself is an image in the archived consolidated text ('Beeld niet opgenomen om technische redenen'); the table, the meaning of its rows and columns and the dates in the row changed were not read. What the change means for a given vehicle stays unknown.","LR5 improvement 2026-12-25: the title, actor and action now name the amending decree, art. 7, annex 1 point 5 and its role under art. 5 § 4; a timing entry records that art. 8 sets no date for art. 7 and that 5 April 2024 is a Justel annotation. Quotations re-read against the archived texts.","Do not infer a general admission criterion from a single table cell. Inspect full annex, row/column semantics, effective period, later amendments and actual vehicle classification."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-05","evidenceIds":["e6","e11","e7","e8"],"note":"Art. 7 of the decree of 14 March 2024 changed annex 1 of the Brussels LEZ decree of 25 January 2018 from this day, according to the Justel header of the amending decree and the Justel note under annex 1. Art. 8 of the amending decree gives other dates only for parts of arts. 3 and 6 and for art. 4. The general rule for the start of decrees without a date is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the consolidated text updated to 9 July 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d

- inputSha256: `c75bbbeacdd23aebb8594bc3e92cc3c6453b04320380637804310ee9ead42911`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-6dc293202e1f5e21f8f553d0 (context), flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (cited), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (context), flemish-accessibility-decree-2009/p-cca9febd024cd0b9146580a3 (context), flemish-accessibility-decree-2009/p-f67cf335b4361c5e0b9d0bb0 (cited), flemish-accessibility-decree-2009/p-4e64b220cb480b35828cd236 (context), flemish-accessibility-decree-2009/p-4acfc68a42718bb063bed191 (context), flemish-accessibility-decree-2009/p-747301e303259c07cacebb35 (cited), flemish-accessibility-decree-2009/p-50b174eb272cc4f1927d8f22 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (context), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d","kind":"threshold","title":"Flemish accessibility regulation, art. 3 (version from 21 September 2011) and art. 6: except for the buildings of arts. 4 and 5, where the total publicly accessible area exceeds 400 m² all new, rebuilt, renovated or extended publicly accessible parts must comply; at 400 m² or less, the ground-floor parts must comply and upper-floor parts too unless a room on another floor or outdoor infrastructure has the same function and complies; below 150 m² the regulation does not apply except the access provisions (arts. 10 § 1, 12 to 14, 16, 18, 19, 22 to 25 and 33), which do not bind renovation where the norms could only be met by structurally disproportionate works; a consumption space spread over several levels need comply on one level offering the same functions, even above 400 m²","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Artikel 3. ( 21/09/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;\n2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f67cf335b4361c5e0b9d0bb0","quote":"In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-747301e303259c07cacebb35","quote":"De publiek toegankelijke oppervlakte van een gebouw bedraagt momenteel 270 m2. Er wordt een publiek toegankelijke uitbreiding van 150 m2 voorzien.\nIn het kader van deze verordening dienen de richtlijnen toegepast die van toepassing zijn op een constructie met een publiek toegankelijke oppervlakte van 420 m2."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f67cf335b4361c5e0b9d0bb0","quote":"Artikel 6. ( 31/03/2011 - ... )"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-025a07be207aca5119898374","versionId":"1168319","quote":"2° er wordt een derde lid toegevoegd, dat luidt als volgt :"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Builders of works within the regulation's scope on publicly accessible buildings other than those of arts. 4 and 5.","evidenceIds":["e2"]},"action":{"text":"Make the new, rebuilt, renovated or extended publicly accessible parts comply according to the building's total publicly accessible area after the works.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Above 400 m²: all such parts, wherever they are in the building.","evidenceIds":["e2"]},{"text":"400 m² or less: ground-floor parts; upper-floor parts unless a room on another floor or outdoor infrastructure fulfils the same function and complies.","evidenceIds":["e3"]}],"exceptions":[{"text":"Below 150 m²: only the access provisions apply (arts. 10 § 1, 12-14, 16, 18, 19, 22-25, 33), and not to renovation if compliance would need structurally disproportionate works.","evidenceIds":["e4"]},{"text":"Consumption spaces (food or drink) over several levels: compliance on one level offering the same functions suffices, even above 400 m² (art. 6, applied with arts. 33 and 34 § 1).","evidenceIds":["e5"]}],"quantities":[{"text":"Thresholds: 150 m² and 400 m² total publicly accessible area; the explanatory report's example adds an extension to the existing area (270 + 150 = 420 m²).","evidenceIds":["e2","e4","e6"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-3a3f6534…, p-f67cf335…) and rq-76326adb9a58a2e102b57bb7e05e13f8 (p-747301e3…, explanatory report). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 6's reference to 'met toepassing van artikelen 33 en 34, § 1' is read as meaning the relaxation is applied through the deviation and advice procedure; that reading was not confirmed.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-09-21","evidenceIds":["e1","e4","e7","e8","e9"],"note":"Latest start among the parts. Art. 3, 2°, of the decree of 18 February 2011 added the paragraph on buildings below 150 m² to art. 3 of the accessibility regulation, and art. 33 of that decree lets it start six months after publication; the Codex shows 21 September 2011. Art. 6 has its present wording from 31 March 2011. For the other thresholds an earlier wording applied from 1 March 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea

- inputSha256: `263a351e0f9373dc7418f02bd7aa76b56a38bcb42e4078f28f2a2bf6e7b14fb2`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-57e01124d1daf884e9b36514 (context), flemish-accessibility-decree-2009/p-a7f85be27beaafdecef4ff23 (cited), flemish-accessibility-decree-2009/p-61e007ed13630cd6201a5834 (cited), flemish-accessibility-decree-2009/p-9a9c7eaa35062c51bf5597aa (cited), flemish-accessibility-decree-2009/p-54842744d8de91a5d7ad57ee (cited), flemish-accessibility-decree-2009/p-daa8aa418e718cb4f2529b84 (cited), flemish-accessibility-decree-2009/p-13acc4fa0b9a3af231293971 (cited), flemish-accessibility-decree-2009/p-0135774c09fffb40faac79c2 (context), flemish-accessibility-amendment-decree-2011-02-18/p-dcb101dc13d8ffd1a32f2aa7 (context), flemish-accessibility-amendment-decree-2011-02-18/p-895be6171eb9902b27b7f7cc (cited), flemish-accessibility-amendment-decree-2011-02-18/p-efc8c720e803139757ee2654 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea","kind":"threshold","title":"Flemish accessibility regulation, art. 20 (version from 31 March 2011): stairs and landings are at least 125 cm wide between unfinished walls so that at least 100 cm free width remains between handrails after finishing; after at most 17 steps a landing at least 100 cm deep is needed; risers are at most 18 cm, treads at least 23 cm, twice the riser plus the tread between 57 and 63 cm, all steps as uniform as possible; handrails on both sides, continuing at landings and extending at least 40 cm horizontally; multi-family and student buildings of art. 5 with a lift meeting art. 21 need not apply this article","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a7f85be27beaafdecef4ff23","quote":"Artikel 20. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-61e007ed13630cd6201a5834","quote":"§ 1. Over de volledige lengte van de trappen en ter hoogte van eventuele tussenbordessen moet voor een breedte van minstens 125 cm gezorgd worden, telkens gemeten tussen de onafgewerkte binnenmuren, indien aanwezig, zodat na afwerking van de eventuele wanden en tussen de leuningen een breedte van minstens 100 cm, vrij van obstakels, gegarandeerd wordt"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9a9c7eaa35062c51bf5597aa","quote":"§ 2. Na ten hoogste 17 treden moet voor een tussenbordes van minstens 100 cm diep gezorgd worden."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-54842744d8de91a5d7ad57ee","quote":"De optrede mag hoogstens 18 cm meten en de aantrede moet minimaal 23 cm meten. De som van tweemaal de optrede en eenmaal de aantrede van elke trede moet tussen 57 cm en 63 cm bedragen of een veelvoud daarvan."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-54842744d8de91a5d7ad57ee","quote":"§ 3. Alle treden moeten over een zo gelijkvormig mogelijke op- en aantrede beschikken."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-daa8aa418e718cb4f2529b84","quote":"§ 4. Aan beide zijden van de trap moet een trapleuning aangebracht worden, die doorloopt ter hoogte van eventuele tussenbordessen. Voor het begin en aan het einde van de trap moet de trapleuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-13acc4fa0b9a3af231293971","quote":"§ 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21."},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-895be6171eb9902b27b7f7cc","versionId":"1168331","versionStart":"2011-03-31","quote":"In artikel 20 van hetzelfde besluit worden de volgende wijzigingen aangebracht :"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of stairs in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Build stairs with the minimum widths, landings, step dimensions and double handrails of art. 20.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Buildings of art. 5, first and second subparagraphs (multi-family dwellings; rooming and student houses) need not comply if the building has a lift meeting art. 21.","evidenceIds":["e7"]}],"quantities":[{"text":"Width 125 cm shell / 100 cm between handrails; landing at least 100 cm deep after at most 17 steps; riser at most 18 cm; tread at least 23 cm; 2R + G between 57 and 63 cm (or a multiple); handrail extension at least 40 cm.","evidenceIds":["e2","e3","e4","e6"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-61e007ed…, p-9a9c7eaa…, p-54842744…, p-daa8aa41…, p-13acc4fa…); context passage p-a7f85be2… (art. 20 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Of een veelvoud daarvan' (or a multiple thereof) for the step formula is quoted as written; its practical meaning was not researched. Fire-safety and other stair rules (e.g. basic fire standards) may impose different values and were not read.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e8","e9"],"note":"Art. 15 of the decree of 18 February 2011 replaced § 1 of art. 20 of the accessibility regulation of 5 June 2009, added \"or a multiple thereof\" to § 3 and added the lift exception of § 5. It started on the tenth day after its publication (art. 33); the Codex shows 31 March 2011. The other parts are older; the regulation started on 1 March 2010. For permit applications filed before 1 January 2013, art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9ef87052-acda-43e7-a6da-e50195bb3a26

- inputSha256: `93b8a6e67766f148bacb49af75117b1c0d066f7619719e38ad92929da3140ae2`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-eb054a572a94415f41e95eab (context), flemish-accessibility-decree-2009/p-993e580853760d429472f999 (cited), flemish-accessibility-decree-2009/p-9e3e0fbc118e1d505e72d175 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ef87052-acda-43e7-a6da-e50195bb3a26","kind":"threshold","title":"Flemish accessibility regulation, art. 30 (version from 1 March 2010): shell dimensions of an adapted toilet are at least 1.70 by 2.25 m (finished at least 1.65 by 2.20 m); of an adapted shower room, with or without washbasin, at least 2.20 by 2.40 m (finished 2.15 by 2.35 m); of an adapted sanitary room with shower and toilet at least 2.40 by 2.45 m (finished 2.35 by 2.40 m); at these minimum sizes the door is placed in the short side","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"Artikel 30. ( 01/03/2010 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"De ruwbouwmaten van een aangepast toilet moeten minstens 1,70 meter op 2,25 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 1,65 meter op 2,20 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"De ruwbouwmaten van een aangepaste doucheruimte, al dan niet met wastafel, moeten minstens 2,20 meter op 2,40 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,15 meter op 2,35 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-993e580853760d429472f999","quote":"De ruwbouwmaten van een aangepaste sanitaire voorziening met douche en toilet, al dan niet met wastafel, moeten minstens 2,40 meter op 2,45 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,35 meter op 2,40 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Dit besluit treedt in werking op 1 maart 2010."},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9649990fafb8ffdb2657658a","versionId":"1168318","versionStart":"2011-03-31","quote":"1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of adapted toilets and shower rooms in works within scope.","evidenceIds":["e2"]},"action":{"text":"Build adapted sanitary rooms with at least the shell and finished dimensions of art. 30, the door in the short side at the minimum sizes.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"Toilet 1.70 x 2.25 m shell / 1.65 x 2.20 m finished; shower room 2.20 x 2.40 / 2.15 x 2.35 m; shower with toilet 2.40 x 2.45 / 2.35 x 2.40 m.","evidenceIds":["e2","e3","e4"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-993e5808…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 31 allows deviations from these shell dimensions when the finished room meets the conditions listed there (see the next proposition). Fittings (grab rails, mirror, accessories) are not regulated in this article.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e5","e6","e7"],"note":"Later than strictly necessary. The sizes in art. 30 of the accessibility regulation of 5 June 2009 have not changed since the regulation started on 1 March 2010 (art. 38). The record also says that works needing only a notification are covered; art. 2 of the decree of 18 February 2011 added that part, and that decree started on the tenth day after its publication (art. 33), 31 March 2011 according to the Codex. For works that needed a permit the sizes applied from 1 March 2010, except for permit applications filed before that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a216e252-d4db-466a-ae6d-64cbea291828

- inputSha256: `342c321172114b673ba37d0947955bcaeb3517da52531e1614af7d8d0df74195`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (context), brussels-waste-ordinance-2012/p-9ead338e0c2de934430ec9c7 (context), brussels-waste-ordinance-2012/p-7f4feebc73872198b2ef29b8 (cited), brussels-waste-ordinance-2012/p-fff314201902f5ca5aaae45f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a216e252-d4db-466a-ae6d-64cbea291828","kind":"obligation","title":"Brussels waste ordinance art. 23 § 2: collectors and transporters deliver the waste they have collected and transported to permitted treatment installations, in accordance with arts. 6 and 17","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"§ 2. De inzamelaars en vervoerders leveren het ingezamelde en vervoerde afval af bij de vergunde verwerkingsinstallaties, in overeenstemming met de bepalingen van de artikelen 6 en 17."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-7f4feebc73872198b2ef29b8","quote":"Inwerkingtreding : 7 juli 2012"}],"actor":{"text":"Collectors and transporters of waste.","evidenceIds":["e1"]},"action":{"text":"Deliver the collected and transported waste to permitted treatment installations, in accordance with arts. 6 and 17 of the ordinance.","evidenceIds":["e1"]},"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24), where this duty stood as a condition of the first producer or holder's duty; this record holds art. 23 § 2 only. Quotation re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","The definitions of collector and transporter in the ordinance were not read, so whether a construction company carrying its own waste is a transporter in this sense is not established here. Arts. 6 and 17 are not summarised. Registration rules for collectors and transporters are not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e1"],"note":"Atomic successor: art. 23 § 2 (delivery duty of collectors and transporters)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-07-07","evidenceIds":["e1","e2"],"note":"Start of the Brussels waste ordinance of 14 June 2012 according to its Justel header. The Justel notes under art. 23 concern only § 4, so § 2 is read as original text. Art. 6, to which § 2 refers, got an extra paragraph on economic instruments from 22 May 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b18e1d86-f289-4f30-8b95-9d74e32902d0

- inputSha256: `f8915e292683a734ffd9b38f581789149674c9dd4dddd9ab09d0a603bb8352f8`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-e8e12dbf0bda2ff645617d8f (context), flemish-accessibility-decree-2009/p-cca9febd024cd0b9146580a3 (cited), flemish-accessibility-decree-2009/p-f67cf335b4361c5e0b9d0bb0 (context), flemish-accessibility-decree-2009/p-9d162b7ed3ce5e1a00d48a89 (context), flemish-accessibility-decree-2009/p-1d552d7e5dfd021070cb44ac (cited), flemish-accessibility-decree-2009/p-a28032031a672d5c78ba40eb (context), flemish-accessibility-decree-2009/p-1b34f09dc182689f4435c2bb (context), flemish-accessibility-decree-2009/p-86f1ea86b01b2451b022e817 (cited), flemish-accessibility-decree-2009/p-0ddbd4a04389aa4f9f7d576c (cited), flemish-accessibility-decree-2009/p-3481d8d55ae036164322163a (context), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-6613df5f6094ad8e6e3b44c9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-2fa02857e1c67dc59951e200 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18e1d86-f289-4f30-8b95-9d74e32902d0","kind":"threshold","title":"Flemish accessibility regulation, art. 5 (version from 31 March 2011): for multi-family dwellings whose construction after the works has entrance doors to dwelling units on more than two levels and at least six units, the new, rebuilt, renovated or extended common parts, including the public side of each unit's entrance door, must comply; the same applies to rooming houses and student housing with room doors on more than two levels and at least twenty rooms, and to care, welfare, boarding and penal institutions with rooms on more than two levels and at least twenty rooms or units (there including the access doors to each room or unit themselves); units or rooms of physically connected buildings are counted together","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Artikel 5. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.\nBij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-1d552d7e5dfd021070cb44ac","quote":"Met « gemeenschappelijke delen » wordt o.a. bedoeld : het toegangspad, de gemeenschappelijke inkompartij, de gemeenschappelijke verticale en horizontale circulatiezone, fietsenstallingen, vuilniscontainerruimtes, bewonersparking, maar niet de ruimtes die enkel voor privatief gebruik bedoeld zijn.\nHet aantal niveaus wordt bekomen door het aantal verdiepingen, inclusief het gelijkvloers, op te tellen. Ook ondergrondse verdiepingen, wanneer die begaanbaar zijn of m.a.w. een hoogte hebben van vloer tot plafond van minstens 1,80m, worden in dit kader beschouwd als een « niveau »."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f1ea86b01b2451b022e817","quote":"§ 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-0ddbd4a04389aa4f9f7d576c","quote":"§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013,"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6613df5f6094ad8e6e3b44c9","versionId":"1168321","versionStart":"2011-03-31","quote":"Artikel 5 van hetzelfde besluit wordt vervangen door wat volgt :"},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6613df5f6094ad8e6e3b44c9","versionId":"1168321","versionStart":"2011-03-31","quote":"Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat"},{"id":"e11","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of works on multi-family dwellings, rooming and student houses, and care, welfare, boarding or penal institutions with rooms.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Make the new, rebuilt, renovated or extended common parts comply, including the public side of the access door of each unit or room (for the institutions of the third subparagraph, the access doors to each room or unit).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Multi-family dwellings: entrance doors to units on more than two levels and at least six units after the works.","evidenceIds":["e2","e9","e10"]},{"text":"Rooming houses, student houses and student community houses: room doors on more than two levels and at least twenty rooms after the works.","evidenceIds":["e3"]},{"text":"Care, welfare, boarding and penal institutions with rooms or units: doors on more than two levels and at least twenty rooms or units after the works.","evidenceIds":["e4"]},{"text":"Units or rooms of all buildings forming one physically connected whole are added up, whatever their separate entrances.","evidenceIds":["e5"]},{"text":"For interpretation, the 2009 explanatory report lists common parts (access path, common entrance hall, circulation zones, bicycle storage, refuse rooms, residents' parking) and counts as a level every storey including the ground floor and usable basements with at least 1.80 m clear height.","evidenceIds":["e6"]}],"exceptions":[{"text":"In buildings made of several connected parts, the provisions for upper floors and stairs to other levels apply only to the parts with unit doors on more than two levels.","evidenceIds":["e3"]},{"text":"Historical transition (art. 35/1): for permit applications filed before 1 January 2013, arts. 15, 16 and 18-26 applied only above three levels (six units or twenty rooms).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than two levels; at least six units; at least twenty rooms.","evidenceIds":["e2","e3","e4"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-cca9febd…), rq-76326adb9a58a2e102b57bb7e05e13f8 (p-1d552d7e…, explanatory report) and rq-2a37569f944fddc9bee0bd87e459b267 (p-86f1ea86…, p-0ddbd4a0…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Six-unit threshold checked: art. 5 as quoted is the text that art. 5 of the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`) substituted, with 'minstens zes wooneenheden' on more than two levels. The 2011 report explains the dropped term 'groepswoningbouw', the counting of physically connected buildings and the public side of unit doors, but says nothing about the number of units. The 2009 explanatory report (p-1d552d7e…) is itself inconsistent: 'meer dan 6 wooneenheden' in scope, yet only buildings with 'minder dan 6 wooneenheden' excluded. The original 2009 article is not archived. The article in force ('at least six') governs; the report is quoted only for its explanation of common parts and levels.","Art. 20 § 5 exempts these buildings from the stair rules when they have a lift meeting art. 21 (see the stair proposition).","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e9","e11"],"note":"Art. 5 of the decree of 18 February 2011 replaced art. 5 of the accessibility regulation of 5 June 2009 as a whole. It started on the tenth day after its publication (art. 33); the Codex shows 31 March 2011. An earlier wording applied from 1 March 2010; it is not archived. For permit applications filed before 1 January 2013, art. 35/1 limited the application, as stated under the exceptions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d

- inputSha256: `a43d8649ede12e04b373b08cb08d980f013558949ba301555b5b3df1ea28a661`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d","kind":"reference","title":"Energiedecreet art. 11.2/2.1, § 1, first paragraph (version from 1 September 2026): the Flemish Government may require residential and non-residential buildings or building units to reach a minimum energy-performance level within a set term after the authentic deed of a sale, exchange, gift or contribution to a legal person in full ownership, or of the creation or transfer of a building right or long lease, may set minimum separate requirements, measures and types of renovation work, and may allow the level to be reached on a group of buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht."}],"actor":{"text":"Flemish Government (enabling power).","evidenceIds":["e1"]},"action":{"text":"May determine that residential buildings and non-residential buildings or building units reach a minimum energy-performance level within a set term after the authentic deed is executed, on a sale, exchange, gift or contribution to a legal person in full ownership, or on the creation or transfer of a building right (opstalrecht) or long lease (erfpacht) on them. May also set a series of separate requirements, measures and types of renovation work that must be carried out as a minimum within that term. Where a minimum level is imposed, may determine that it can be reached on a group of buildings or building units, also ones not involved in the notarial transfer in full ownership or in the creation or transfer of the building right or long lease.","evidenceIds":["e1"]},"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 1, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Enabling power only; an obligation arises only as the Government sets it. Read for context, not quoted here: the archived Energiebesluit (flemish-energy-decree-2010, versions from 1 September 2026) sets the levels in art. 9.3.1 (non-residential buildings and units, within at most six years after the authentic deed) and art. 9.3.4 (residential buildings and units, within at most six years, from label D for deeds from 1 January 2023 to label A for deeds from 1 January 2045); their exemptions and transitional rules are not stated here. lk-4160b06e-7988-43dd-a4b5-86e905631c13 holds the non-residential implementing rules and agency guidance; it does not state this decree power.","Who carries out the obligation, how a running obligation passes on inheritance, a later transfer or a legal-person restructuring, and the cases in which no obligation arises are held in separate records split from the same original (lk-e8fb37cd-8e9a-4021-97b0-ea2dc891754f, lk-2b4bb183-43c5-43ae-b09e-b1f41c41499b, lk-c5e3b566-26f9-47e7-bc26-42472b19ecb2, lk-12614894-70fe-418c-9987-c4ed10580a42, lk-601a2da3-a732-4ab4-a241-11732c6c6eda, lk-7812c760-17a2-479d-919d-3921be09d27c, lk-2a3ab99c-441c-4158-81d6-2bc7789fba9f, lk-751591f6-c194-4360-91d9-d0f6760f6706). Breach of the requirements set under art. 11.2/2.1 is sanctioned by art. 13.4.9/1 (lk-c5af2f61-6be1-4376-878e-21772141d5a0).","LR5 improvement 2026-12-24: split from the compound record lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 11.2/2.1, § 1 with different actors, triggers and consequences; this record states the Government power of § 1, first paragraph. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"Atomic successor: the Government power of § 1, first paragraph"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.2/2.1, § 1, first paragraph, of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. The article dates from the decree of 30 October 2020 and was changed several times, so a power with another scope applied before. The renovation duties themselves start on the dates set in the Energiebesluit, not on this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4

- inputSha256: `a03e9c9c2c312f146a3162e2e1e0f841091310b45a7536de7b8ccba354abfe5e`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-13acc4fa0b9a3af231293971 (context), flemish-accessibility-decree-2009/p-0135774c09fffb40faac79c2 (cited), flemish-accessibility-decree-2009/p-e6745ddad435b17fcda369a2 (cited), flemish-accessibility-decree-2009/p-96f48b937635a8039808afbf (cited), flemish-accessibility-decree-2009/p-cca873d9b2302e960623a7cc (cited), flemish-accessibility-decree-2009/p-e14621e347e8170be12e31d8 (cited), flemish-accessibility-decree-2009/p-e0092c65c28cb04344da2f0d (cited), flemish-accessibility-decree-2009/p-4e6a34cf6ec23c2011c86144 (context), flemish-accessibility-amendment-decree-2011-02-18/p-895be6171eb9902b27b7f7cc (context), flemish-accessibility-amendment-decree-2011-02-18/p-efc8c720e803139757ee2654 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-56a614f8e0bedbd1cd591f8d (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4","kind":"threshold","title":"Flemish accessibility regulation, art. 21 (version from 31 March 2011): an installed lift must be in a closed shaft, at least type 2 of EN 81-70, or be a vertical platform lift; a free and level turning space is required in front of the lift access; shaft lifts have automatic doors with at least 90 cm free passage; vertical platform lifts have a platform at least 100 cm wide and 140 cm deep and at least 90 cm free passage over their full length and at the doors","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-0135774c09fffb40faac79c2","quote":"Artikel 21. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e6745ddad435b17fcda369a2","quote":"§ 1. Als een lift geïnstalleerd wordt, moet die in een afgesloten koker zitten of moet het om een verticale plateaulift gaan. Liften in een afgesloten koker moeten minstens liften zijn van het type 2 zoals omschreven in de EN 81-70."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-96f48b937635a8039808afbf","quote":"§ 2. Voor een lifttoegang moet een vrije en vlakke draairuimte zijn."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca873d9b2302e960623a7cc","quote":"§ 3. Liften die in een afgesloten koker geplaatst zijn, moeten automatische deuren hebben. De vrije en vlakke doorgangsbreedte van de liftdeur moet minstens 90 cm bedragen."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e14621e347e8170be12e31d8","quote":"§ 4. Bij verticale plateauliften moet het hefplateau minstens 100 cm breed en 140 cm diep zijn."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e0092c65c28cb04344da2f0d","quote":"§ 5. Over de volledige lengte van de plateaulift, alsook ter hoogte van de doorgangen van de deuren, moet een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd worden."},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-efc8c720e803139757ee2654","versionId":"1168332","versionStart":"2011-03-31","quote":"In artikel 21, § 2, van hetzelfde besluit wordt het woord « liftdeur » vervangen door het woord « lifttoegang »."},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders and lift installers in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Install only a closed-shaft lift of at least EN 81-70 type 2 or a vertical platform lift, meeting the door, platform and turning-space dimensions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies when a lift is installed (art. 18 may require one for level differences above 18 cm).","evidenceIds":["e2"]}],"quantities":[{"text":"Shaft lift: automatic doors, at least 90 cm free passage; platform lift: platform at least 100 x 140 cm, at least 90 cm free passage over its length and at doors; turning space (150 cm) in front of the lift access.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-e6745dda…, p-96f48b93…, p-cca873d9…, p-e14621e3…, p-e0092c65…); context passage p-0135774c… (art. 21 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The EN 81-70 standard is not freely published and was not read; its 'type 2' car dimensions are not stated here. The 2009 explanatory report (p-82980ea0…, read, not cited) says stair platform lifts are not an accepted alternative.","Lift product and safety rules (Lifts Directive, lift safety royal decrees) are separate and were not read.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e7","e8"],"note":"Start of the archived Codex version of art. 21 of the accessibility regulation of 5 June 2009. Art. 16 of the decree of 18 February 2011 changed only § 2 (turning space in front of the \"lift access\" instead of the \"lift door\"); it started on the tenth day after its publication (art. 33). The other parts applied from 1 March 2010. The date of the edition of EN 81-70 was not checked. For permit applications filed before 1 January 2013, art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd

- inputSha256: `3d5ce021b02adb2b7e1c29e56622e4e4d1da1f6e6f6683d2b2564495f60fee4b`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd","kind":"obligation","title":"Brussels waste ordinance art. 23 § 4: every holder of non-hazardous waste other than household waste must be able to show that it treats the waste itself or has it treated by a dealer, an installation or undertaking performing waste treatment operations, or a collector; the proof is the waste register of art. 45 if it treats the waste itself in a permitted installation, a contract or any document issued by the installation or undertaking if it brings or has the waste brought there, or a written contract or written document from the collector or dealer confirming regular and systematic collection whatever the quantity if it entrusts the waste to them; the Government may set the form and content of the contract or proof document and lays down the control rules","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Elke houder van niet-gevaarlijk afval ander dan huishoudelijk afval moet kunnen aantonen dat hij zelf de afvalstoffen verwerkt of dat laat doen door een handelaar, een installatie of onderneming die afvalverwerkingsoperaties verricht of door een inzamelaar."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"als hij de afvalstoffen zelf verwerkt in een voor deze verwerking vergunde installatie, hij dit zelf moet kunnen bewijzen aan de hand van het bij artikel 45 beoogde afvalstoffenregister;"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"als hij de afvalstoffen naar een verwerkingsinstallatie of -onderneming brengt of laat brengen, hij dit moet kunnen bewijzen aan de hand van een contract of eender welk door de installatie of onderneming afgeleverd document en, in voorkomend geval, kunnen aantonen dat deze installatie of onderneming de voorschriften van de artikelen 6 en 17 van de ordonnantie naleeft;"},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"indien hij het afval toevertrouwt aan een handelaar of een afvalinzamelaar, dient hij dat aan te tonen middels een schriftelijk contract of een geschreven document, afgeleverd door de afvalinzamelaar of de handelaar, dat bevestigt dat het afval regelmatig en systematisch wordt opgehaald, ongeacht de hoeveelheid op te halen afval."},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"De Regering kan de vorm en de inhoud van het contract of het bewijsdocument bepalen en legt de controleregels vast."},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"(2)<ORD 2021-05-06/01, art. 14, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"Every holder of non-hazardous waste other than household waste.","evidenceIds":["e3"]},"action":{"text":"Must be able to show that it treats the waste itself, or has it treated by a dealer, by an installation or undertaking that performs waste treatment operations, or by a collector.","evidenceIds":["e3"]},"conditions":[{"text":"If it treats the waste itself in an installation permitted for that treatment, it must be able to prove this with the waste register of art. 45.","evidenceIds":["e4"]},{"text":"If it brings or has the waste brought to a treatment installation or undertaking, it must be able to prove this with a contract or any document issued by that installation or undertaking and, where relevant, show that the installation or undertaking complies with arts. 6 and 17 of the ordinance.","evidenceIds":["e5"]},{"text":"If it entrusts the waste to a dealer or a waste collector, it must show this with a written contract or a written document issued by the collector or dealer confirming that the waste is collected regularly and systematically, whatever the quantity to be collected.","evidenceIds":["e6"]},{"text":"The Government may set the form and content of the contract or proof document and lays down the control rules.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24); this record holds art. 23 § 4 only. The Brudalex traceability rules that the earlier record also listed are held by their own records: art. 1.6 §§ 1-3 by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, art. 1.6 § 4 by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, arts. 1.3 and 1.4 (including the invoice as traceability document) by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267; Brudalex art. 1.7 § 2, 3, which lists the art. 23 § 4 proof among the contents of the waste register, is quoted in lk-583680d9-c0ab-4506-bdfe-4987256f825d. Quotations re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","Point 3° is in the wording inserted by the ordinance of 18 December 2015 (in force 1 January 2016 per the archived note), and part of it was removed by the ordinance of 6 May 2021 (in force 22 May 2021 per the archived note); a paragraph after the Government's power was also removed by the 2015 ordinance. Earlier wordings are not archived. Arts. 6, 17 and 45 of the ordinance are not summarised here.","Flie can keep such contracts and documents per site as the company's own evidence; it must not state that a document satisfies the legal proof requirement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e3"],"note":"Atomic successor: art. 23 § 4 (proof of management of non-hazardous non-household waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e6","e8"],"note":"Latest start in art. 23 § 4 of the Brussels waste ordinance of 14 June 2012: art. 14 of the ordinance of 6 May 2021 removed words from point 3° from this day. Point 3° itself dates from 1 January 2016 and the other parts are older. Neither amending ordinance is archived; the dates are those in the Justel notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-0d6b83ab9b1648295339d474 (context by lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d)

```text
ART. 5.2.4.7.2. (vanaf 2008-05-21)
De Openbare Vlaamse Afvalstoffenmaat­schappij kan op volgende wijze aan­spraak maken op een gestelde financiële zeker­heid:
Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet naleving van de vergun­ningsvoorwaarden of op basis van eigen vaststel­lingen stelt de Openbare Vlaamse Afvalstoffenmaat­schappij met een aangete­kend schrijven de exploitant in gebreke. In de inge­brekstelling wordt vermeld welke maatregelen van de exploitant worden verwacht alsmede de termijn voor uitvoering ervan. Een afschrift van de ingebrekestel­ling wordt aangete­kend bezorgd aan de verstrekker van de financiële zeker­heid.
Indien de exploitant zich binnen een termijn van één maand niet schriftelijk engageert voor een stipte uit­voering van de gevraagde maatregelen of indien de exploitant zich naderhand niet aan die stipte uitvoe­ring houdt, beslist de Openbare Vlaamse Afvalstoffenmaat­schappij tot ambtshalve uitvoering van de nodige maatregelen.
De beslissing tot ambtshalve uitvoering wordt per aangetekend schrijven meegedeeld aan de exploitant van de stortplaats alsmede aan de verstrekker van de finan­ciële zekerheid en aan de toezichthoudende overheid.
Voor de aanvang van de uitvoering van de nodige maatregelen bezorgt de Openbare Vlaamse Afvalstoffenmaat­schappij het goedgekeurde bestek met inbegrip van de prijsraming inclusief de planning voor uitvoering en financiering van de wer­ken aan de verstrekker van de financiële zekerheid. De verstrekker van de financiële zekerheid staat in voor de betaling van de door de Openbare Vlaamse Afvalstoffenmaat­schappij voorgeleg­de factu­ren en draagt de verantwoordelijkheid voor de betaling ervan.
```

### flemish-vlarem-ii-1995 p-00d2dad59d42dfd1eafaa7dc (cited by lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d)

```text
ART. 5.53.6.3.2. (vanaf 2008-05-21)
De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:
1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;
2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;
3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand.
De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-ae3701476f7e79e5faa5231a (context by lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e)

```text
ART. 5.18.3.1. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-02d6e8b8c0f9bd5b919c4436 (cited by lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e)

```text
ART. 5.32.6.2. (vanaf 2009-03-01)
Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (context by lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (context by lk-05b66646-67a3-46df-abce-17d5a7c49b1a)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-05b6664667a3b6df1bce17d5 (cited by lk-05b66646-67a3-46df-abce-17d5a7c49b1a)

```text
ART. 5.2.2.3bis. 3. (vanaf 2009-03-01)
In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard.
```

### flemish-vlarem-ii-1995 p-cf0c07a9560fb3bce05a24d2 (context by lk-05b66646-67a3-46df-abce-17d5a7c49b1a)

```text
ART. 5.2.2.3bis. 5. (vanaf 2009-03-01)
...
```

### brussels-waste-ordinance-2012 p-08186b5a012c972b2b1c3f04 (cited by lk-10de9b6f-de03-4c09-90a7-6f5405775dd2, lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd)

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

### brussels-waste-ordinance-2012 p-185c4befd873a2d5a14e07e2 (cited by lk-10de9b6f-de03-4c09-90a7-6f5405775dd2, lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd)

```text
Art. 24.[1 § 1.]1 Overeenkomstig het beginsel " de vervuiler betaalt " moeten de kosten van het afvalbeheer [1 , met inbegrip van de kosten voor de noodzakelijke infrastructuur en de exploitatie ervan,]1 worden gedragen door de eerste afvalproducent, de huidige of de vorige houders van afvalstoffen.
Daartoe ontwikkelt de Regering de regels van de tarifering voor het inzamelen of het behandelen van afvalstoffen, die preventie, voorbereiding voor hergebruik en recycling van afval bevorderen.
[1 § 2. Onverminderd de artikelen 26 en 26/1 kan de Regering besluiten de kosten van het afvalbeheer geheel of gedeeltelijk te laten dragen door de producent van het product waaruit het afval is voortgekomen, en de distributeurs van een dergelijk product in deze kosten te laten delen.]1
----------
(1)<ORD 2021-05-06/01, art. 15, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-41f8e43e8ddce22e28f25ef9 (context by lk-10de9b6f-de03-4c09-90a7-6f5405775dd2)

```text
Art. 24/1. [1 GEANNULEERD (Zie NOTA)]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/36, art. 22, 004; Inwerkingtreding : 01-01-2016>
(NOTA : bij arrest nr 123/2016 van 22-09-2016 (B.St. 12-10-2016, p. 69419), heeft het Grondwettelijk Hof het wijzigende artikel 22 vernietigd)
```

### flemish-accessibility-decree-2009 p-993e580853760d429472f999 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 30. ( 01/03/2010 - ... )
De ruwbouwmaten van een aangepast toilet moeten minstens 1,70 meter op 2,25 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 1,65 meter op 2,20 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
De ruwbouwmaten van een aangepaste doucheruimte, al dan niet met wastafel, moeten minstens 2,20 meter op 2,40 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,15 meter op 2,35 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
De ruwbouwmaten van een aangepaste sanitaire voorziening met douche en toilet, al dan niet met wastafel, moeten minstens 2,40 meter op 2,45 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,35 meter op 2,40 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
```

### flemish-accessibility-decree-2009 p-9e3e0fbc118e1d505e72d175 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 31. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 25.
Inhoud
In de aanvraag kunnen afwijkingen van de ruwbouwmaten, vermeld in artikel 30, worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de sanitaire ruimte aan de volgende voorwaarden is voldaan :
1° ter hoogte van de wastafel, de toiletpot en de douchezone is een vrije en vlakke draairuimte. De ruimte onder de aangepaste wastafel mag meegerekend worden voor de bepaling van de vrije en vlakke draairuimte;
2° in een aangepast toilet :
a) moet voor de toiletpot en na de afwerking en inrichting van de ruimte een vrije afstand van minstens 120 cm gegarandeerd zijn;
b) moet minstens aan één zijde van de toiletpot een vrije transferzone van minstens 90 cm zijn;
c) moet de vrije doorgang tussen de toiletpot en de wastafel minstens 90 cm breed zijn;
d) moet de afstand van de voorzijde van de toiletpot tot tegen de achterliggende wand minstens 70 cm bedragen;
e) moet een wastafel aangebracht zijn waaronder een ruimte is van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep. Als de wastafel in een inwendige hoek is geplaatst, moet de afstand tussen de as van de wastafel en de inwendige hoek minstens 50 cm bedragen;
3° in een aangepaste doucheruimte :
a) moet de vloer van de douchezone drempelloos aansluiten op de vloer van de doucheruimte;
b) mag de vloer van de douchezone hoogstens twee procent hellen;
c) moet het vloeroppervlak van de douchezone na de afwerking van de wanden minstens 120 cm op 120 cm bedragen;
d) moet een douchezitje van minstens 45 cm diep en 40 cm breed aanwezig zijn. Als het douchezitje in een inwendige hoek is geplaatst, moet de afstand tussen de as van het douchezitje en de inwendige hoek minstens 45 cm bedragen;
e) moet aan minstens één zijde van het douchezitje een vrije transferzone van minstens 90 cm zijn;
f) moet aan de voorzijde van het douchezitje een vrije ruimte van minstens 120 cm zijn;
```

### flemish-accessibility-decree-2009 p-321419fc5d1224222f694006 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is.
```

### flemish-accessibility-decree-2009 p-bfb4534860a7539f4c902a30 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 31/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 26.
Inhoud
Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.
De douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt.
```

### flemish-accessibility-decree-2009 p-07fe64a6637a6adf5c32b65a (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 32. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 27.
Inhoud
Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.
Als de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27.
```

### flemish-accessibility-decree-2009 p-7ced3cdbb51348764a7e4a83 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 29/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
```

### flemish-accessibility-decree-2009 p-eb054a572a94415f41e95eab (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 29/2. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-99e80ad55e8e5882f8b41f70 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :
« Art. 29/1. Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
Art. 29/2. Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9508f0af3289a1784984b243 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
In artikel 31, 3°, van hetzelfde besluit wordt g) vervangen door wat volgt :
« g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-932e41df9e6488cd285feb01 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
In hetzelfde besluit wordt een artikel 31/1 ingevoegd, dat luidt als volgt :
« Art. 31/1. Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.
De douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt. »
```

### flemish-accessibility-amendment-decree-2011-02-18 p-3bd66f4bffcc67de75d633cb (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 8 van artikel 19 wordt opgeheven, omdat het niets toevoegt aan wat reeds staat in § 3 en de nieuwe § 2 (dat nu ook van toepassing is op combinaties van hellingen met gelijk hellingspercentage).
Er is hier dan ook absoluut geen sprake van een verstrenging, zoals de VLACORO stelt, gezien § 2 voortaan ook regelt wat in § 8 stond.
Artikel 15
De toevoeging « gemeten tussen de onafgewerkte binnenmuren » in artikel 20 deed verkeerdelijk de indruk ontstaan dat de verplichting van een doorgang zonder obstakels enkel zou gelden voor binnentrappen en niet voor buitentrappen. Deze indruk leefde blijkbaar ook bij de VLACORO, die deze wijziging bijgevolg als een verstrenging beschouwt. Het is evenwel louter een verduidelijking van de bedoeling, die van bij het begin achter deze bepaling zat.
De term « vrije en vlakke doorgangsbreedte » bleek daarenboven niet bruikbaar in het geval van trappen. In de definities staat immers dat het hierbij gaat over « een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden,... », terwijl een trap per definitie 'treden' heeft. De formulering werd dan ook enigszins aangepast.
In § 3 van artikel 20 wordt daarenboven verduidelijkt dat de som van tweemaal de optrede en eenmaal de aantrede van een trede ook een veelvoud mag zijn van het opgegeven getal 'tussen 57 cm en 63 cm'. Deze mogelijkheid was overigens al opgenomen in het verslag aan de Vlaamse Regering.
Er wordt tenslotte een laatste paragraaf aan dit artikel toegevoegd, die een vrijstelling inbouwt van de verplichtingen m.b.t. trappen in geval van meergezinswoningen en kamerwoningen/ studentenhuizen/studentengemeenschapshuizen, wanneer er minstens een toegankelijke lift, conform artikel 21 aanwezig is, omdat de nodige oppervlakte voor beiden samen te zeer de beschikbare oppervlakte voor bewoning kan hypothekeren, vooral in smalle woningen en bij aanwezigheid van een lift, trappen sowieso minder frequent gebruikt worden.
Artikel 16
In artikel 21, § 2 wordt « liftdeur » vervangen door « lifttoegang » zodat ook bijplateauliften, die vaak geen deur hebben, bij de instap- en uitstapzone een vrije en vlakke draairuimte verzekerd wordt. De VLACORO ziet dit als een verstrenging. Het zou echter weinig logisch zijn een dergelijke vrije draairuimte te eisen voor klassieke liften, doch niet voor 'plateauliften', die doorgaans net geïnstalleerd worden voor personen met een beperkte mobiliteit (de groep die belang heeft bij de aanwezigheid van een vrije draairuimte) om kleine niveauverschillen te kunnen opvangen.
Artikel 17
In artikel 22, § 1 wordt verduidelijkt dat de aangegeven maat een afwerkingsmaat is. Het onderscheid tussen ruwbouwmaten enerzijds en afwerkingsmaten anderzijds is van groot belang. De ruwbouwmaten zijn noodzakelijk omdat enkel deze maten aangeduid worden op de plannen, die bij een bouwaanvraag gevoegd worden. De afwerkingsmaten zijn noodzakelijk omdat deze doorslaggevend zijn voor de effectieve graad van toegankelijkheid van een constructie. Deze wijziging kan niet beschouwd worden als een verstrenging, zoals de VLACORO onterecht stelt, maar als een verduidelijking. De visie dat het oorspronkelijk een ruwbouwmaat betrof, vond net zomin steun in de tekst van de verordening, als de visie dat het een afwerkingsmaat betrof.
Daarenboven wordt de minimumhoogte van de deur met 1 centimeter verlaagd, gezien 2,09 meter de standaardhoogte zou zijn.
Artikel 18
In het belang van consistent woordgebruik wordt in artikel 23 'personen met een beperking' vervangen door personen met een handicap'.
Artikel 19
De mogelijkheid in artikel 24 van overlappende vrije en vlakke draairuimtes werd onterecht beperkt tot gebouwen, als vermeld in artikel 5, alinea's 1 en 2. Deze onterechte beperking wordt bij deze opgeheven. Daarenboven heeft het weinig zin dezelfde eisen te stellen voor deuren of toegangen, die leiden tot trappenhallen, gezien mensen met een rolstoel hier normaal gezien geen gebruik van maken. Daarom werd voor deze deuren uitdrukkelijk in een uitzondering voorzien.
Net zoals in artikel 19, § 3 van het besluit, dient ook toegevoegd dat de vrije en vlakke draairuimte wel mag hellen in functie van de afwatering, doch dit is de enige toegestane helling. Strikt gezien worden niveauverschillen van minder dan 4 % volgens deze verordening niet beschouwd als een helling. Een dergelijk stijgingspercentage in de vrije en vlakke draairuimte kan uiteraard niet. Een rolstoelgebruiker zou immers, eens aangekomen aan de deur die moet bediend worden, terug achteruit kunnen rollen. De VLACORO beschouwt deze wijziging als een verstrenging (waarschijnlijk om de boven aangehaalde reden dat niveauverschillen van minder dan 4 % niet als hellingen beschouwd worden), doch anderzijds deed de formulering 'vrije en vlakke' (= vrij van niveauverschillen volgens de definitie) draairuimte aanvankelijk vermoeden dat deze draairuimte helemaal niet kon hellen. Men zou bijgevolg evengoed kunnen stellen dat het een versoepeling betreft gezien de draairuimte voortaan wel kan hellen, voor zover dit nodig is voor de afwatering.
Artikel 20
Ruwbouwmaat- en afwerkingsmaat werden in artikel 25 verkeerdelijk omgewisseld. De tekening in het verslag aan de Vlaamse Regering geeft wel de juiste bedoeling aan.
Daarenboven heeft het, net als in artikel 24, weinig zin dezelfde eisen te stellen voor deuren of toegangen, die leiden tot trappenhallen, gezien mensen met een rolstoel hier normaal gezien geen gebruik van maken. Daarom werd ook hier voor deze deuren uitdrukkelijk in een uitzondering voorzien.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-e0c76b3c25d6654fc2586c7e (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7; excerpt; retrieve the complete passage with source.passages)

```text
[... 6282 characters before]
tting recht te zetten. Bij doucheruimtes dient daarenboven niet verwezen te worden naar 2° van artikel 31, gezien dit enkel bepalingen m.b.t. toiletten bevat. Tot slot dient bij doucheruimtes nog verwezen te worden naar het nieuwe artikel 31/1, dat de normbepalingen m.b.t. doucheruimtes uit de definities heeft gehaald.
In het derde lid vervolgens wordt een gelijkaardige versoepeling ingebouwd als in artikel 29/1 voor pashokjes of kleedruimtes. Bij aparte toiletten of doucheruimtes voor mannen en vrouwen werd immers een aangepast toilet of doucheruimte geëist zowel bij de mannen als bij de vrouwen. De wijziging maakt het mogelijk slechts 1 toegankelijk toilet of doucheruimte te voorzien, zowel voor mannen als voor vrouwen bestemd, op voorwaarde dat dit aangepast toilet of doucheruimte zich dan in een neutrale zone bevindt. Wat absoluut uit de boze is is dat een man naar een toilet of doucheruimte moet, gelegen in een zone, die voor de rest volledig bestemd is voor vrouwen of omgekeerd. Er wordt ook een verwijzing toegevoegd naar artikel 12. Dit volgt logisch al uit de leden 1 en 2 van dit artikel, doch dient toegevoegd voor de volledigheid.
Artikel 25
De verplichting in artikel 31, 3°, g) om een douchekraan op maximum 55 cm van de wand tegen het douchezitje te plaatsen, was weinig zinvol, zonder opgave van een minimale afstand van deze kraan tot het douchezitje. Immers ook een kraan die te dicht bij de wand van het douchezitje geplaatst is, leidt tot oncomfortabele situaties. Er wordt thans toegevoegd dat deze douchekraan ook minstens 45 cm ten opzichte van de wand tegen het douchezitje moet aangebracht worden. Deze logische aanvulling is volgens de VLACORO een verstrenging. Het lijkt evenwel weinig zinvol een douchezitje te voorzien, dat speciaal voor personen met een beperkte mobiliteit bedoeld is, dat dan niet bruikbaar is omdat de kraan verkeerd geplaatst is. Deze verduidelijking in de verordening brengt geen enkele meerkost voor de bouwheer met zich mee.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-e946f55b3ff9fb51d4302c9e (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7; excerpt; retrieve the complete passage with source.passages)

```text
Afbeelding: niet opgenomen
Artikel 26
Het was nodig een extra bepaling, met name artikel 31/1, toe te voegen om de normbepalingen die nog in de definities stonden van « doucheruimte » en « douchezone » en daar bijgevolg niet thuishoorden, op hun juiste plaats te zetten.
Artikel 27
Artikel 32 spreekt van « kamers of verblijfsaccommodatie », terwijl het in artikel 4, het enige geval waarin sprake is van « aangepast » in de zin van artikel 32, enkel kan gaan om « accommodaties », als onderdeel van « een gebouw, bestemd voor toeristische verblijfsaccommodatie ». In dit artikel 4 werd bewust niet gekozen voor « kamer » omdat dit te beperkend is, wil men ook bungalows, slaapzalen, e.d. vatten. De terminologie dient dan ook aangepast aan deze van artikel 4.
Daarenboven wordt voor de duidelijkheid in het tweede lid toegevoegd dat het gaat over aangepaste parkeerplaatsen, in de zin van artikel 27.
Artikel 28
Analoog aan artikel 34, § 1 wordt ook aan artikel 33 toegevoegd dat aan de adviesvereiste kan worden voorbijgegaan, indien dit advies langer dan 30 dagen op zich laat wachten.
Artikel 29
Het tekstgedeelte van artikel 34, § 1 en § 2 dat stelt dat aan de adviesvereiste kan worden voorbijgegaan, als het advies langer dan 30 dagen op zich laat wachten, wordt aangepast aan de bewoording van de Vlaamse Codex Ruimtelijke Ordening, zoals gevraagd door de VVSG.
In de vorige versie voorzag dit voorontwerp van wijzigingsbesluit tevens een § 3, dat de vergunningsaanvrager een extra kans gaf om alsnog een advies aan te vragen, indien hij dit bij aanvang over het hoofd had gezien, zolang de termijnen uit de Vlaamse Codex Ruimtelijke Ordening m.b.t. de behandelingen van stedenbouwkundige aanvragen maar gerespecteerd bleven. De VVSG merkte evenwel terecht op dat dit in de praktijk waarschijnlijk weinig soelaas zal brengen, gezien de krappe termijn die vaak rest tussen het moment dat de gemeente vaststelt dat het advies ontbreekt en de uiterste behandelingstermijn van het dossier, met de nodige druk tot gevolg naar de adviesverlenende instanties en de gemeenten toe. Daarenboven is het niet opportuun om die kans om het dossier later in de procedure te vervolledigen enkel te voorzien voor het toegankelijkheidsadvies, en niet voor andere stukken die bij het dossier moeten zitten.
Artikel 30
Er wordt een extra artikel 35/1 onder hoofdstuk IV. Wijziging, overgangs- en slotbepalingen ingevoegd, dat een tijdelijke versoepeling inhoudt op artikel 5, voor meergezinswoningen enerzijds en anderzijds kamerwoningen, studentenhuizen en studentengemeenschapshuizen (deels tegemoet komend aan een opmerking van de VLACORO), waar een vergunning voor aangevraagd wordt voor 1 januari 2013. Tot zo lang dienen :
- enkel meergezinswoningen met toegangsdeuren tot wooneenheden op meer dan 3 niveaus (in plaats van 2 niveaus) en met minstens 6 wooneenheden
- en kamerwoningen, studentenhuizen en studentengemeenschapshuizen met toegangsdeuren tot wooneenheden op meer dan 3 niveaus en minstens 20 kamers
te voldoen aan de artikelen 15, 16 en 18 tot en met 26 van de verordening, dit zijn de bepalingen m.b.t. gangen, niveauverschillen (en meer in het bijzonder liften), trappen en deuren. Het blijkt immers voor bepaalde sectoren, en dan vooral voor wat betreft de sociale huisvestingssector, bijzonder moeilijk om eerder aan deze bepalingen te voldoen. Het ontwerptraject neemt vaak meerdere jaren in beslag. Voor veel dossiers die nog in de ontwerpfase zitten (en die vaak aanving lang voor de verordening van kracht werd), werd pas een lift voorzien vanaf de derde verdieping. De verordening onverkort toepassen zou betekenen dat veel van deze ontwerpen volledig hertekend moeten worden. De overgangsmaatregel geldt evenwel niet voor de gelijkvloerse verdieping. Hierop blijven alle bepalingen van de verordening kracht, zodra er voor meergezinswoningen enerzijds toegangsdeuren zijn tot wooneenheden op meer dan 2 niveaus en met minstens 6 wooneenheden, en er voor kamerwoningen, studentenhuizen en studentengemeenschapshuizen anderzijds toegangsdeuren zijn tot wooneenheden op meer dan 2 niveaus en met minstens 20 kamers conform artikel 5.
Een zelfde bepaling wordt ingevoerd in § 2 voor gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap en strafinrichtingen, met toegangsdeuren tot wooneenheden op meer dan 3 niveaus en minstens 20 kamers, als er nog geen lift aanwezig is. Is er wel een lift aanwezig in deze gebouwen van minder dan 3 niveaus, blijven alle bepalingen (ook deze van artikel 15, 16 en 19 tot en met 26) van de verordening onverkort van kracht.
Artikel 31
Zoals artikel 37 thans luidt, worden enkel gemeentelijke en provinciale stedenbouwkundige verordeningen uit het verleden m.b.t. toegankelijkheid als onbestaande beschouwd, terwijl uit de oorspronkelijke memorie van toelichting ook reeds bleek dat men het in het geheel niet wenselijk vond dat verschillende regelgeving m.b.t. dezelfde materie naast elkaar zou blijven bestaan. Daarom wordt verduidelijkt, toepassing makend van de mogelijkheid, geboden door artikel 2.3.2, § 1 en § 2 van de Vlaamse Codex Ruimtelijke Ordening, dat ook toekomstige gemeentelijke en provinciale stedenbouwkundige verordeningen m.b.t. toegankelijkheid geen bestaansrecht hebben.
De VLACORO, de VVP en de VVSG vragen een afschaffing van het artikel 37 omdat dit het subsidiariteitsprincipe in gedrang brengt, volgens het welk gemeenten en provincies de Vlaamse regelgeving kunnen uitbreiden of inhoudelijk aanvullen. Een volledige afschaffing van artikel 37 is echter niet wenselijk onder andere omwille van de onzekerheid in dit geval m.b.t. het lot van vroegere lokale verordeningen in deze materie. Het artikel diende wel aangepast omwille van conformiteit met de Vlaamse Codex Ruimtelijke Ordening. Artikel 2.3.2., § 1 van deze Co
[... 693 more characters]
```

### flemish-accessibility-amendment-decree-2011-02-18 p-dd455e29691dbea919391283 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7)

```text
Artikel 32 van hetzelfde besluit wordt vervangen door wat volgt :
Art. 32. Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.
Als de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-76fc1da8-663a-4987-a20d-08fe75007586, lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-9ef87052-acda-43e7-a6da-e50195bb3a26, lk-b18e1d86-f289-4f30-8b95-9d74e32902d0, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-76fc1da8-663a-4987-a20d-08fe75007586, lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-9ef87052-acda-43e7-a6da-e50195bb3a26, lk-b18e1d86-f289-4f30-8b95-9d74e32902d0, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-42149d7f-d83b-403c-b737-44f91e0ad9c7, lk-76fc1da8-663a-4987-a20d-08fe75007586, lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-9ef87052-acda-43e7-a6da-e50195bb3a26, lk-b18e1d86-f289-4f30-8b95-9d74e32902d0, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### brussels-brudalex-2016 p-9479798557988f5e681afbaa (context by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f)

```text
Art. 4.8.7.TOEKOMSTIG_RECHT.
[1 Kwaliteit
§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen.
§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:
1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;
2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;
3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;
4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;
5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:
a. vlottende verontreinigingen: 5,0 cm3/kg droge stof;
b. niet-vlottende verontreinigingen: 1,0 % (massa/massa);
c. glas: 2,0 % (massa/massa).
§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem.
§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-96bfe3910bfccad5f3425b61 (cited by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f)

```text
Art. 4.8.8.TOEKOMSTIG_RECHT.
[1 Gebruik
§ 1. Het gebruik van gerecycleerde granulaten in een "Bijzondere zone", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden.
§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 2.TOEKOMSTIG_RECHT.
[1 - Controle van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-196625405a71e5e6ddee906f (context by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f)

```text
Art. 4.8.9.TOEKOMSTIG_RECHT.
[1 Staalneming
§ 1. De staalneming en de analyse van gerecycleerde granulaten gebeurt overeenkomstig de code van de goede praktijken die Leefmilieu Brussel op zijn website ter beschikking stelt aan het publiek.
§ 2. Indien de staalnemingsstrategieën niet toelaten om voldoende representativiteit te verkrijgen van de kwaliteit van de gerecycleerde granulaten, worden bijkomende stalen genomen en geanalyseerd.
§ 3. De beheerorganisatie kan bijkomende stalen en analyses laten nemen als de staalnemingsstrategieën niet voldoende representatief worden geacht.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### flemish-accessibility-decree-2009 p-2fc6d698147274b9ffa259d4 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
Artikel 18. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 13.
Inhoud
Niveauverschillen tot en met 18 cm moeten, zowel binnen als buiten, minstens met een helling overbrugd worden, met uitzondering van niveauverschillen tot twee cm in buitenruimtes of niveauverschillen tot twee cm bij een overgang tussen binnen- en buitenruimtes.
Niveauverschillen van meer dan 18 cm moeten overbrugd worden, ofwel met een trap in combinatie met een helling, ofwel met een trap in combinatie met een lift, ofwel met een helling in combinatie met een lift.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn.
```

### flemish-accessibility-decree-2009 p-e901ca6de65d3720504d90cf (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
Artikel 19. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 14.
Inhoud
```

### flemish-accessibility-decree-2009 p-be0c2ed5a4484493760d1af9 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 1. Het hellingspercentage bedraagt hoogstens :
1° tien procent bij niveauverschillen tot 10 cm, of in geval van buitenruimtes bij niveauverschillen van 2 tot en met 10 cm;
2° 8,3 procent bij niveauverschillen van 10 cm tot 25 cm;
3° 6,25 procent bij niveauverschillen van 25 cm tot 50 cm;
4° vijf procent bij niveauverschillen van 50 cm of groter.
```

### flemish-accessibility-decree-2009 p-8d12777cea291e64fd03e54b (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 2. Een combinatie van hellingen is toegestaan op voorwaarde dat gezorgd wordt voor een tussenbordes van 120 cm op 150 cm ter hoogte van de overgang. Als een combinatie van hellingen gepaard gaat met een verandering van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-decree-2009 p-be11a7ec360ddb31e76f1558 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering.
```

### flemish-accessibility-decree-2009 p-ff468d1449966fa5a17721d4 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden. Als de helling verandert van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-decree-2009 p-6644d00d5e8080bfa1aef829 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 5. De breedte van een helling met een hellingspercentage van meer dan vier procent bedraagt minstens 145 cm, zodat na de afwerking van de eventuele wanden en met inbegrip van de ruimte voor eventuele plinten en leuningen een vrije en vlakke doorgangsbreedte van minstens 120 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-6432ef009f6f7db2fb976c9a (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 6. In de aanvraag kunnen afwijkingen worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de eventuele wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden en met inbegrip van eventuele leuningen en plinten, van minstens 120 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-e3fe57da0147dcb09d52659d (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 7. Als een helling een niveauverschil van meer dan 10 cm overbrugt, moet aan de open zijkanten van de helling en aan de eventuele tussenbordessen over de volledige lengte van de helling voor een afrijdbeveiliging van minstens 5 cm hoogte gezorgd worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-bda3afa5dcc2f4aaaf814674 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In artikel 18 van hetzelfde besluit worden het derde en het vierde lid vervangen door wat volgt :
« Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-6664929ddefdac58ac2a747a (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In artikel 19 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° paragraaf 2 tot en met 4 worden vervangen door wat volgt :
« § 2. Een combinatie van hellingen is toegestaan op voorwaarde dat gezorgd wordt voor een tussenbordes van 120 cm op 150 cm ter hoogte van de overgang. Als een combinatie van hellingen gepaard gaat met een verandering van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4cfeb4f89b4d15a620c09e6a (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-dcb101dc13d8ffd1a32f2aa7 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586, lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 4. Bij een overbrugging van een niveauverschil van meer dan 50 cm of een helling van meer dan 10 m met een hellingspercentage van meer dan vier procent, moet voor een tussenbordes van 120 cm op 150 cm gezorgd worden. Als de helling verandert van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist. »;
2° paragraaf 8 wordt opgeheven.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-895be6171eb9902b27b7f7cc (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586, lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
In artikel 20 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° paragraaf 1 wordt vervangen door wat volgt :
« § 1. Over de volledige lengte van de trappen en ter hoogte van eventuele tussenbordessen moet voor een breedte van minstens 125 cm gezorgd worden, telkens gemeten tussen de onafgewerkte binnenmuren, indien aanwezig, zodat na afwerking van de eventuele wanden en tussen de leuningen een breedte van minstens 100 cm, vrij van obstakels, gegarandeerd wordt, wat gebruikers toelaat zich zonder hinder via de trap te verplaatsen. »;
2° aan paragraaf 3 worden de woorden « of een veelvoud daarvan » toegevoegd.
3° er wordt een paragraaf 5 toegevoegd, die luidt als volgt :
« § 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-65a320bb2363c1e9799ab548 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586; excerpt; retrieve the complete passage with source.passages)

```text
Omdat het niet consistent gebruik van de termen « kamers » en « wooneenheden » voor onduidelijkheid zorgde, wordt met dit artikel voor wat betreft kamerwoningen, studentenhuizen of studentengemeenschapshuizen elke verwijzing naar « wooneenheden » verwijderd en vervangen door een verwijzing naar « kamers », gezien deze gebouwen, per definitie, enkel samengesteld kunnen zijn uit « kamers » en wordt voor wat betreft gezondheidsinstellingen en welzijnsinstellingen elke verwijzing naar « kamers » opengetrokken naar « kamers of wooneenheden », gezien voor dergelijke instellingen beide woonvormen mogelijk zijn.
Daarenboven wordt verduidelijkt dat dit artikel enkel van toepassing is op gezondheidsinstellingen en welzijnsinstellingen met kamers of wooneenheden. Bij gezondheidsinstellingen en welzijnsinstellingen zonder kamers of wooneenheden, zoals b.v. O.C.M.W.'s, is de algemene regeling van artikel 3 van toepassing. Indien immers enkel artikel 5 van toepassing zou zijn, zouden deze gebouwen, helemaal niet toegankelijk moeten zijn gezien artikel 5 helemaal opgebouwd is rond het aantal kamers/wooneenheden dat een dergelijke instelling heeft. In deze context dient nog opgemerkt dat de VLACORO niet akkoord is met het feit dat de verordening ingrijpt op de privatieve delen van kamers en wooneenheden van gezondheids- en welzijnsinstellingen. Op dit punt wijzigt de verordening thans niet ten opzichte van vroeger. Daarenboven dient er op gewezen dat het privatieve karakter van kamers of wooneenheden binnen deze inrichtingen zeer relatief is, gezien het grote verloop dat deze kenmerkt. Vaak betreft het korte verblijven, waarbij de bezoekbaarheid van de kamer of wooneenheid even belangrijk is.
Artikel 6
Met de toevoeging van artikelen 4 en 5 in de verwijzing in artikel 6, wordt nu ook de soepelere regeling voor verbruiksruimtes van toepassing op de verbruiksruimtes in de gebouwen, die onder toepassing vallen van artikelen 4 en 5 en wordt dus een zekere anomalie rechtgezet.
Er wordt tevens verduidelijkt dat het gaat om een concrete toepassing van de afwijkingsmogelijkheden van artikel 33 of 34, § 1. Dit is geen verstrenging, zoals de VLACORO onterecht opmerkt, doch een verduidelijking van de bedoeling die achter het gebruik van de term 'afwijking' van bij het begin zat en dit in tegenstelling tot de term in afwijking van' elders in de tekst, in louter juridische zin.
Artikel 7
De artikelen 7 en 8 worden opgeheven, om verder opnieuw opgenomen te worden onder de nieuwe artikelen 29/1 en 29/2. Zij hoorden immers niet thuis onder Hoofdstuk II. Toepassingsgebied, gezien ze reeds normbepalingen bevatten. Door ze onder Hoofdstuk II te behouden, gaf men de indruk dat alle publiek toegankelijke kleedruimtes of pashokjes en alle publiek toegankelijke toiletten en douches aan de bepalingen van de verordening dienden te voldoen en niet enkel deze, die behoren tot de gebouwen, die overeenkomstig artikelen 3, 4 of 5 onder het toepassingsgebied van de verordening vallen. Dit is nooit de bedoeling geweest. Bijgevolg worden deze 2 artikelen best verplaatst naar Hoofdstuk III. Normbepalingen, en meer bepaald Afdeling VII onder het hoofdstuk m.b.t. aangepaste ruimtes, waar ze echt thuis horen.
Artikel 8
Voor alle duidelijkheid wordt aan artikel 9 toegevoegd dat de hierin opgenomen mogelijkheden tot afwijking, voorbeelden zijn die onder artikelen 33 en 34, § 1 vallen. Dit is geen verstrenging, zoals de VLACORO onterecht opmerkt, doch een verduidelijking van de bedoeling die achter het gebruik van de term 'afwijking' van bij het begin zat en dit in tegenstelling tot de term 'in afwijking van' elders in de tekst, in louter juridische zin.
Artikel 9
Om consistent te zijn met de terminologie, gebruikt in artikel 27, 3e lid, 1° wordt 'parkeergelegenheid' hier vervangen door 'parkeervoorziening'. Dit heeft verder geen inhoudelijke implicaties.
Artikel 10
In artikel 12, § 2 wordt verduidelijkt dat de maat van 2,30 meter een afwerkingsmaat betreft. Het onderscheid tussen ruwbouwmaten enerzijds en afwerkingsmaten anderzijds is van groot belang. De ruwbouwmaten zijn noodzakelijk omdat enkel deze maten aangeduid worden op de plannen, die bij een bouwaanvraag gevoegd worden. De afwerkingsmaten zijn noodzakelijk omdat deze doorslaggevend zijn voor de effectieve graad van toegankelijkheid van een constructie. Deze wijziging kan niet beschouwd worden als een verstrenging, zoals de VLACORO onterecht stelt, maar als een verduidelijking. De visie dat het oorspronkelijk een ruwbouwmaat betrof, vond net zomin steun in de tekst van de verordening, als de visie dat het een afwerkingsmaat betrof.
Artikel 11
Omdat « looprichting » in artikel 13 zou kunnen impliceren dat zou kunnen volstaan worden met b.v. het leggen van een 3-tal noppentegels, als indicatie van de te volgen « richting », maar daarom nog niet verplicht het hele pad naar de delen, die bereikbaar moeten zijn, met noppentegels te markeren, wordt dit woord best vervangen door « het traject ». De vroegere mogelijke niet bedoelde minder strikte interpretatie wordt hierdoor onmogelijk. Het klopt dan ook niet, zoals de VLACORO stelt, dat hiermee een verstrenging van de regelgeving wordt doorgevoerd.
Artikel 12
Artikel 16 liet enkel hellingen, in functie van afwatering, in de richting dwars op de looprichting toe voor buitenpaden en niet voor binnenpaden. Dit was een onnodige beperking. Ook voor binnenpaden kan een helling in functie van de afwatering verreist zijn, bv. in ondergrondse parkings. Dit wordt met deze wijziging rechtgezet.
Artikel 13
In artikel 18 wordt verduidelijkt dat de afwijkingsmogelijkheden, vervat in het derde en vierde lid, mogelijke afwijkingen zijn in uitvoering van artikelen 33 en 34, § 1. Zo is voortaan duidelijk dat b.v. in geval van grote gebouwen, ook hier de voorwaarde van het voorafgaand advies van artikel 34, § 1 geldt. Dit is geen verstrenging, zoals de VLACORO onterecht opmerkt, doch een verduidelijking van de bedoeling die achter het gebruik van de term 'af
[... 363 more characters]
```

### flemish-accessibility-amendment-decree-2011-02-18 p-42a7b46ac1307b435ce22da5 (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
Artikel 14
In artikel 19, § 2 en § 4 werd telkens een tussenbordes van 150 cm op 150 cm geëist. Uiteindelijk blijkt deze afmeting enkel vereist indien de helling van richting verandert. Dit wordt nu met de wijziging in deze zin aangepast. In § 2 wordt de beperking tot combinaties van hellingen met verschillend hellingspercentage opgeheven, zodat het ook van toepassing wordt op combinaties van hellingen met gelijk hellingspercentage.
Daarenboven wordt in § 3 toegevoegd dat ook de vrije en vlakke draairuimte in één richting mag hellen in functie van de afwatering. De VLACORO beschouwt deze wijziging als een verstrenging (waarschijnlijk om de boven aangehaalde reden dat niveauverschillen van minder dan 4 % niet als hellingen beschouwd worden), doch anderzijds deed de formulering 'vrije en vlakke' (= vrij van niveauverschillen volgens de definitie) draairuimte aanvankelijk vermoeden dat deze draairuimte helemaal niet kon hellen. Men zou bijgevolg evengoed kunnen stellen dat het een versoepeling betreft gezien de draairuimte voortaan wel kan hellen, voor zover dit nodig is voor de afwatering.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-2383d7a7bdfe0b49518614a2 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In artikel 34, § 1 en § 2 van hetzelfde besluit worden de zinnen « Het advies moet steeds binnen dertig dagen na ontvangst van de adviesvraag verstuurd zijn. Wanneer geen advies is verleend binnen die termijn, mag aan de adviesvereiste worden voorbijgegaan » telkens vervangen als volgt :
De adviezen worden uitgebracht binnen een termijn van dertig dagen, ingaand de dag na deze van ontvangst van de adviesvraag. Indien deze termijn wordt overschreden, kan aan de adviesvereiste voorbij worden gegaan.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4593ee0f97a73a72e7132c5a (cited by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 35/1 ingevoegd, dat luidt als volgt :
Art. 35/1. § 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat en bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-edb3debace06c4ff317ed913 (context by lk-76fc1da8-663a-4987-a20d-08fe75007586)

```text
§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013, met betrekking tot handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing als na de handelingen de constructie toegangsdeuren tot wooneenheden bevat op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### brussels-waste-ordinance-2012 p-fd7c30be8f72a9d94e4aa726 (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd)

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

### brussels-waste-ordinance-2012 p-9ead338e0c2de934430ec9c7 (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828)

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
Dossiernummer : 2012061402
Naar boven
Naar boven
```

### brussels-waste-ordinance-2012 p-7f4feebc73872198b2ef29b8 (cited by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828)

```text
Titel
2012031319
14 JUNI 2012. - Ordonnantie betreffende afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 27-06-2012 en tekstbijwerking tot 18-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 27 juni 2012
Nummer: 2012031319
bladzijde: 35675
Dossiernummer: 2012-06-14/02
Inwerkingtreding : 7 juli 2012
Deze tekst heeft de volgende teksten gewijzigd:
1986027337 1991031256 1994031489 1991031085 1984013301 1990028083 2004031136 1999031155 1992031015 1997031238
10 gearchiveerde versies
32 uitvoeringbesluiten
```

### brussels-waste-ordinance-2012 p-fff314201902f5ca5aaae45f (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### eu-waste-shipment-regulation-2024-1157 p-5d08b7f2e8df18291425e34c (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
Artikel 84
Evaluatie
Uiterlijk op 31 december 2035 voert de Commissie, rekening houdend met onder meer de overeenkomstig artikel 73 opgestelde verslagen en de in artikel 62, lid 5, bedoelde evaluatie, een evaluatie uit van deze verordening, en meldt zij de resultaten daarvan aan het Europees Parlement en de Raad, vergezeld van een wetgevingsvoorstel indien de Commissie dat passend acht.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie met name:
a) | de efficiëntie van de procedure voor voorafgaande schriftelijke kennisgeving en toestemming zoals bedoeld in titel II, hoofdstuk 1, en met name de bijbehorende termijnen in de artikelen 8, 14, 15 en 16, onder meer door een analyse van elementen zoals het aantal bezwaren en toestemmingen, en de tijd tussen de indiening en een besluit over een kennisgeving. De Commissie kan daartoe gebruikmaken van gegevens die zijn opgeslagen in de in artikel 27 bedoelde systemen;
b) | of de bekendmaking van gegevens over de overbrenging van afvalstoffen overeenkomstig artikel 21 voldoende transparantie biedt, met name door te analyseren of en waarom de namen van de inrichtingen op de plaats van bestemming door de bevoegde autoriteiten of personen die de overbrenging regelen, op grond van de wetgeving van de Unie en de nationale wetgeving als vertrouwelijk werden beschouwd;
c) | of deze verordening voldoende bijdraagt aan klimaatneutraliteit, de totstandbrenging van een circulaire economie en het tot nul terugbrengen van verontreiniging, rekening houdend met de verslagen en gegevens die zijn gepubliceerd door de relevante agentschappen van de Unie.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie bovendien of het beginsel van gelijkheid in het Unierecht is geëerbiedigd, evalueert zij in dat verband mogelijke gevolgen voor het concurrentievermogen op een lidstaat en neemt zij waar nodig corrigerende maatregelen.
```

### eu-waste-shipment-regulation-2024-1157 p-b0359583b6644b44de92a93e (cited by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
Artikel 85
Intrekking en overgangsbepalingen
1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.
2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:
a) | artikel 30, dat niet langer van toepassing is vanaf 20 mei 2024;
b) | artikel 37, dat van toepassing blijft tot en met 21 mei 2027;
c) | artikel 51, dat van toepassing blijft tot 31 december 2025.
3. Verordening (EG) nr. 1013/2006 blijft ook van toepassing op overbrengingen waarvan overeenkomstig artikel 4 van die verordening kennis is gegeven en waarvoor de bevoegde autoriteit van bestemming vóór 21 mei 2026 een ontvangstbevestiging heeft gegeven overeenkomstig artikel 8 van die verordening. Op die overbrengingen zijn de bepalingen van deze verordening niet van toepassing.
4. Verordening (EG) nr. 1418/2007 (47) wordt ingetrokken met ingang van 21 mei 2027.
5. De nuttige toepassing of verwijdering van afvalstoffen in een overbrenging waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 9 van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk één jaar na 21 mei 2026 te zijn voltooid.
6. Overbrengingen waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk drie jaar na 21 mei 2026 te zijn voltooid.
7. Een goedkeuring vooraf van een inrichting overeenkomstig artikel 14 van Verordening (EG) nr. 1013/2006 is niet langer geldig vanaf uiterlijk vijf jaar na 20 mei 2024.
8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII.
```

### eu-waste-shipment-regulation-2024-1157 p-ce0337dd67a64af81d18d154 (cited by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
Artikel 86
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 21 mei 2026.
3. Met betrekking tot de volgende bepalingen gelden evenwel de volgende toepassingsdatums:
a) | artikel 83, punten 4), 5) en 6), is van toepassing met ingang van 20 augustus 2020;
b) | artikel 2, lid 2, punt i), artikel 7, lid 10, artikel 11, lid 5, artikel 14, lid 3, artikel 15, lid 6, artikel 18, lid 15, artikel 27, leden 2 en 5, artikel 29, leden 3 en 6, artikel 31, de artikelen 41 tot en met 43, artikel 45, artikel 51, lid 7, artikel 61, lid 7, artikel 66 en 79 tot en met 82 en artikel 83, punten 1) tot en met 3), zijn van toepassing met ingang van 20 mei 2024;
c) | artikel 39, lid 1, punt d), is van toepassing met ingang van 21 november 2026;
d) | artikel 38, lid 2, punt b), artikel 40, artikel 44, lid 2, punt a), en de artikelen 46 en 47 zijn van toepassing met ingang van 21 mei 2027, behalve artikel 40, lid 3, punt b), dat van toepassing is met ingang van 21 mei 2026;
e) | artikel 73 is van toepassing met ingang van 1 januari 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 11 april 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
H. LAHBIB
(1) PB C 275 van 18.7.2022, blz. 95.
(2) Standpunt van het Europees Parlement van 27 februari 2024 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 25 maart 2024.
```

### eu-waste-shipment-regulation-2024-1157 p-888e7ea9f33b2cd601a23d53 (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
(3) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(4) Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen (PB L 190 van 12.7.2006, blz. 1).
(5) PB L 39 van 16.2.1993, blz. 3.
(6) Besluit 93/98/EEG van de Raad van 1 februari 1993 betreffende de sluiting namens de Gemeenschap van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) (PB L 39 van 16.2.1993, blz. 1).
(7) Wijziging van het Verdrag van Bazel (“wijziging betreffende het verbod”), vastgesteld bij Besluit III/1 van de partijen bij het Verdrag van Bazel.
(8) Besluit 97/640/EG van de Raad van 22 september 1997 inzake de goedkeuring namens de Gemeenschap van de wijziging van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) als vastgelegd in Besluit III/1 van de Conferentie der partijen (PB L 272 van 4.10.1997, blz. 45) en Verordening (EG) nr. 120/97 van de Raad van 20 januari 1997 tot wijziging van Verordening (EEG) nr. 259/93 betreffende toezicht en controle op de overbrenging van afvalstoffen binnen, naar en uit de Europese Gemeenschap (PB L 22 van 24.1.1997, blz. 14).
(9) OESO/LEGAL/0266.
(10) Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 (verordening dierlijke bijproducten) (PB L 300 van 14.11.2009, blz. 1).
(11) Verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG (PB L 330 van 10.12.2013, blz. 1).
(12) Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45).
(13) Verordening (EU) 2021/1119 van het Europees Parlement en de Raad van 30 juni 2021 tot vaststelling van een kader voor de verwezenlijking van klimaatneutraliteit, en tot wijziging van Verordening (EG) nr. 401/2009 en Verordening (EU) 2018/1999 (“Europese klimaatwet”) (PB L 243 van 9.7.2021, blz. 1).
(14) Richtlijn 1999/31/EG van de Raad van 26 april 1999 betreffende het storten van afvalstoffen (PB L 182 van 16.7.1999, blz. 1).
(15) Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) (PB L 334 van 17.12.2010, blz. 17).
(16) Verordening (EU) 2020/1056 van het Europees Parlement en de Raad van 15 juli 2020 inzake elektronische informatie over goederenvervoer (PB L 249 van 31.7.2020, blz. 33).
(17) Verordening (EU) 2022/2399 van het Europees Parlement en de Raad van 23 november 2022 tot instelling van de éénloketomgeving van de Europese Unie voor de douane en tot wijziging van Verordening (EU) nr. 952/2013 (PB L 317 van 9.12.2022, blz. 1).
(18) PB L 124 van 17.5.2005, blz. 4.
(19) Richtlijn 2003/4/EG van het Europees Parlement en de Raad van 28 januari 2003 inzake de toegang van het publiek tot milieu-informatie en tot intrekking van Richtlijn 90/313/EEG van de Raad (PB L 41 van 14.2.2003, blz. 26).
(20) Richtlijn 94/62/EG van het Europees Parlement en de Raad van 20 december 1994 betreffende verpakking en verpakkingsafval (PB L 365 van 31.12.1994, blz. 10).
(21) Richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu (PB L 155 van 12.6.2019, blz. 1).
(22) Verordening (EU) 2023/2055 van de Commissie van 25 september 2023 tot wijziging van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) wat betreft synthetische polymeermicrodeeltjes (PB L 238 van 27.9.2023, blz. 67).
```

### brussels-lez-decree-2024-03-14 p-dae1a769b48a1d947ffd58bf (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 6. In artikel 9 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° " opgeheven;
b) het derde lid wordt vervangen als volgt:
"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (cited by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-e51683e78c4cf5b158892870 (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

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
Dossiernummer : 2024031405
Naar boven
Naar boven
```

### brussels-lez-decree-2024-03-14 p-e503f007db3deec9a824c91f (cited by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Titel
2024002730
14 MAART 2024. - Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 maart 2024
Nummer: 2024002730
bladzijde: 37271
Dossiernummer: 2024-03-14/05
Inwerkingtreding : 5 april 2024
Deze tekst wijzigt de volgende tekst:
2018030279
```

### brussels-lez-decree-2024-03-14 p-0236988158e4bc22d4716474 (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Inhoudstafel
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-eab78c71211a6557868d0995 (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 22. Het besluit treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
HOOFDSTUK 7. - Slotbepalingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-ee7d2ac626062c002db2286e (cited by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 23. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Gebruikte data om de norm te bepalen wanneer dit gegeven niet gekend is, in de zin van [1 artikel 5, § 4]1 van het besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8016)
----------
(1)<BESL 2020-05-20/07, art. 4, 004; Inwerkingtreding : 28-05-2020>
Gewijzigdbdoor :
<BESL 2022-06-30/02, art. 12, 008; Inwerkingtreding : 11-07-2022>
<BESL 2024-03-14/05, art. 7, 009; Inwerkingtreding : 05-04-2024> Art. N2. Bijlage 2. - Toegangswegen tot bepaalde de overstapparkings alsook tot delen van wegen die naar de Ring leiden en die niet tot de Lage-Emissiezone behoren.
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8020)
Gewijzigd door:
<BESL 2019-12-12/22, art. 4, 003; Inwerkingtreding : 01-01-2020>
<BESL 2022-06-30/02, art. 13, 008; Inwerkingtreding : 01-04-2021>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6a4d1d8c7aa578680c469931 (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Handtekening
Brussel, 25 januari 2018.
Voor de Brusselse Hoofdstedelijke Regering :
De Minister-President van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT
De Minister van Financiën, Begroting, Externe betrekkingen, en Ontwikkelingssamenwerking,
G. VANHENGEL
De Minister van Mobiliteit en Openbare Werken,
P. SMET
De Minister van Huisvesting, Levenskwaliteit, Leefmilieu en Energie,
C. FREMAULT
De Staatsecretaris bevoegd voor Informaticabeleid, Digitalisering, Gelijke Kansen, Verkeersveiligheid,
B. DEBAETS
```

### flemish-accessibility-decree-2009 p-6dc293202e1f5e21f8f553d0 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
§ 2. Dit besluit is niet van toepassing op :
1. technische handelingen zoals opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect;
2. vergunningsplichtige handelingen die beperkt blijven tot onderdelen van een constructie waarvoor in dit besluit geen normen worden opgelegd;
3. onverminderd de toepassing van artikel 35, vergunningsplichtige handelingen die worden geadviseerd door de gewestelijke erfgoedambtenaar van het agentschap van het beleidsdomein Omgeving dat belast is met het uitvoeren van het beleid inzake onroerend erfgoed op grond van een decretale of reglementaire adviesverplichting voor aanvragen met betrekking tot voorlopig of definitief beschermde monumenten of archeologische sites of voor aanvragen met betrekking tot percelen die gelegen zijn in voorlopig of definitief beschermde stads- en dorpsgezichten,cultuurhistorisch landschappen of voor aanvragen met betrekking tot het varend erfgoed.
```

### flemish-accessibility-decree-2009 p-3a3f6534a82398851bd1e4ce (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3. ( 21/09/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Inhoud
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies.
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale voor het publiek toegankelijke oppervlakte kleiner is dan of gelijk is aan 400m2, op :
1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;
2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit.
Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-decree-2009 p-551ae266cc159814a4e1040d (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 4. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 4.
Inhoud
```

### flemish-accessibility-decree-2009 p-cca9febd024cd0b9146580a3 (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 5. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 5.
Inhoud
Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-decree-2009 p-f67cf335b4361c5e0b9d0bb0 (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 6. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 6.
Inhoud
In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2.
```

### flemish-accessibility-decree-2009 p-4e64b220cb480b35828cd236 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 7. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Opgeheven bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 7.
Inhoud
...
```

### flemish-accessibility-decree-2009 p-4acfc68a42718bb063bed191 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3 tot en met artikel 8
Deze artikelen bakenen het toepassingsgebied van het besluit verder af naargelang het soort constructie dat aan de orde is.
```

### flemish-accessibility-decree-2009 p-747301e303259c07cacebb35 (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3, § 1
Bij gebouwen met een totale voor het publiek toegankelijke oppervlakte groter dan 400 m2, moeten alle delen die nieuw zijn of waaraan werken gebeuren, die vallen onder artikel 2, § 1, aan de normen voldoen, ongeacht waar deze delen zich in het gebouw bevinden.
voorbeeld :
De publiek toegankelijke oppervlakte van een gebouw bedraagt momenteel 270 m2. Er wordt een publiek toegankelijke uitbreiding van 150 m2 voorzien.
In het kader van deze verordening dienen de richtlijnen toegepast die van toepassing zijn op een constructie met een publiek toegankelijke oppervlakte van 420 m2.
```

### flemish-accessibility-decree-2009 p-50b174eb272cc4f1927d8f22 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d)

```text
Artikel 3, § 2
Bij gebouwen met een totale voor het publiek toegankelijke oppervlakte kleiner of gelijk aan 400m2, moeten
1° de gelijkvloerse delen (d.w.z. alle vertrekken, gangen, doorgangen en deuren) die nieuw zijn of waaraan werken gebeuren, die vallen onder artikel 2, § 1, aan de normen voldoen;
en
2° de delen op de verdiepingen die nieuw zijn of waaraan werken gebeuren, die vallen onder artikel 2, § 1, aan de normen voldoen, tenzij een vertrek op een andere verdieping dezelfde functie heeft en aan de normen voldoet.
Uit artikel 3 volgt dat bestaande delen van een constructie waaraan geen werken gebeuren, in principe (tenzij specifiek anders bepaald) niet in het toepassingsgebied van dit besluit vallen.
Voorbeeld 1 :
Er wordt een nieuwe horecazaak gebouwd met een publiek toegankelijke oppervlakte van 650 m2. De zaak telt 2 bouwlagen : op het gelijkvloers de bar en een verbruiksruimte, op de eerste verdieping de keuken en een verbruiksruimte. Op het gelijkvloers worden enkel dranken geserveerd. De maaltijd wordt genuttigd op de eerste verdieping.
Afbakening van het toepassingsgebied :
-> gezien de publiek toegankelijke oppervlakte 400 m2 overschrijdt, dienen in principe alle betreffende ruimtes toegankelijk gebouwd worden
-> gezien de twee verbruiksruimtes niet dezelfde functie hebben, kan de uitzonderingsregel waarbij één toegankelijke verbruiksruimte volstaat niet aangegrepen worden
-> gezien ruimtes die enkel openstaan voor werknemers niet onder het toepassingsgebied van deze verordening vallen, moet ook de keuken op de eerste verdieping niet voldoen aan de bepalingen van dit besluit
Voorbeeld 2 :
In een kantoorgebouw, met een publiek toegankelijke oppervlakte van 1200 m2, worden renovaties gepland aan een vergaderzaal op de derde verdieping.
In dit geval zal de vergaderzaal moeten voldoen aan de normen van deze verordening.
Wanneer een gebouw in een van de volgende categorieën valt, worden in de artikelen 4 en 5 bijzondere regels voor de afbakening van het toepassingsgebied voorzien omdat deze alternatieve regels meer gepast zijn dan het totale publiek toegankelijke oppervlak. Het gaat dan om :
- gebouwen bestemd voor toerisme of verblijfsaccommodatie (art. 4);
- meergezinswoningen/groepswoningen (art. 5);
- kamerwoningen, studentenhuizen, studentengemeenschapshuizen (art. 5);
- gezondheidsinstellingen, welzijnsinstellingen of internaten verbonden aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen (art. 5).
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9649990fafb8ffdb2657658a (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
In artikel 2 van hetzelfde besluit, worden de volgende wijzigingen aangebracht :
1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;
2° in paragraaf 2, gewijzigd bij het besluit van de Vlaamse Regering van 4 december 2009, wordt punt 4 opgeheven.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-025a07be207aca5119898374 (cited by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
In artikel 3 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° de woorden « een constructie » worden telkens vervangen door de woorden « een of meerdere constructies »;
2° er wordt een derde lid toegevoegd, dat luidt als volgt :
« Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-fff4ed9d8d426eae460b28d5 (context by lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d, lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
In artikel 4 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° de woorden « toerisme of verblijfsaccommodatie » worden telkens vervangen door de woorden « toeristische verblijfsaccommodatie »;
2° paragraaf 2 wordt vervangen door wat volgt :
« § 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit. De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit. »;
3° de woorden « de bepalingen van artikelen 22 tot en met 26, 30, 31 en 32 » worden telkens vervangen door de woorden « de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32 ».
```

### flemish-accessibility-decree-2009 p-57e01124d1daf884e9b36514 (context by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 9. Aan de zijkanten van een helling die een niveauverschil van meer dan 25 cm overbrugt, moet aan beide zijden een leuning aangebracht worden, die doorloopt over eventuele tussenbordessen. Voor het begin en aan het einde van de helling moet de leuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand.
```

### flemish-accessibility-decree-2009 p-a7f85be27beaafdecef4ff23 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
Artikel 20. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 15.
Inhoud
```

### flemish-accessibility-decree-2009 p-61e007ed13630cd6201a5834 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 1. Over de volledige lengte van de trappen en ter hoogte van eventuele tussenbordessen moet voor een breedte van minstens 125 cm gezorgd worden, telkens gemeten tussen de onafgewerkte binnenmuren, indien aanwezig, zodat na afwerking van de eventuele wanden en tussen de leuningen een breedte van minstens 100 cm, vrij van obstakels, gegarandeerd wordt, wat gebruikers toelaat zich zonder hinder via de trap te verplaatsen.
```

### flemish-accessibility-decree-2009 p-9a9c7eaa35062c51bf5597aa (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 2. Na ten hoogste 17 treden moet voor een tussenbordes van minstens 100 cm diep gezorgd worden.
```

### flemish-accessibility-decree-2009 p-54842744d8de91a5d7ad57ee (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 3. Alle treden moeten over een zo gelijkvormig mogelijke op- en aantrede beschikken. De aantrede is de horizontale afstand tussen twee opeenvolgende trapneuzen, gelegen op de looplijn van twee opeenvolgende traptreden. De optrede is de verticale afstand tussen de bovenzijde van twee opeenvolgende treden. De optrede mag hoogstens 18 cm meten en de aantrede moet minimaal 23 cm meten. De som van tweemaal de optrede en eenmaal de aantrede van elke trede moet tussen 57 cm en 63 cm bedragen of een veelvoud daarvan.
```

### flemish-accessibility-decree-2009 p-daa8aa418e718cb4f2529b84 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea)

```text
§ 4. Aan beide zijden van de trap moet een trapleuning aangebracht worden, die doorloopt ter hoogte van eventuele tussenbordessen. Voor het begin en aan het einde van de trap moet de trapleuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand.
```

### flemish-accessibility-decree-2009 p-13acc4fa0b9a3af231293971 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21.
```

### flemish-accessibility-decree-2009 p-0135774c09fffb40faac79c2 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
Artikel 21. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 16.
Inhoud
```

### flemish-accessibility-amendment-decree-2011-02-18 p-efc8c720e803139757ee2654 (cited by lk-9e4b67ca-f379-45c0-adfe-97fb8b864aea, lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
In artikel 21, § 2, van hetzelfde besluit wordt het woord « liftdeur » vervangen door het woord « lifttoegang ».
```

### flemish-accessibility-decree-2009 p-138719c2af8462ff183336c1 (context by lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 37/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 32.
Inhoud
De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-decree-2009 p-80f9a4d1c9a860251b31466c (cited by lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 38. ( 01/03/2010 - ... )
Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010.
```

### flemish-accessibility-decree-2009 p-431c2981957dfc02b77c7e86 (context by lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
Artikel 39. ( 01/03/2010 - ... )
De Vlaamse minister bevoegd voor gelijke kansen bepaalt de voorwaarden en procedure van de erkenning van de instanties die adviezen kunnen uitbrengen conform artikel 34. Artikel 34 en artikel 36 treden in werking op de eerste dag van de derde maand nadat de instanties in kwestie erkend werden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-de98cd00bb1baa7092e650e5 (context by lk-9ef87052-acda-43e7-a6da-e50195bb3a26)

```text
16° sanitair blok : geheel van sanitaire voorzieningen dat bestaat uit een of meer toiletten of uit een of meer douches;
17° strafinrichting : een constructie om gedetineerden in bewaring te stellen of in hechtenis te nemen;
18° studentengemeenschapshuis : elk gebouw of deel van een gebouw dat door een of meer personen integraal wordt gehuurd en (onder)verhuurd aan een of meer studenten;
19° studentenhuis : elk gebouw of deel van een gebouw waarin een of meer kamers te huur worden gesteld of worden verhuurd aan een of meer studenten, met inbegrip van de gemeenschappelijke ruimtes;
20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;
21° toeristische verblijfsaccommodatie : alle gebouwen waar personen, al dan niet om toeristische en eventueel professionele redenen, tijdelijk verblijven zonder dat ze in de bevolkingsregisters ingeschreven zijn;
22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;
23° transferzone : de vrije ruimte die nodig is om een zijdelingse of voorwaartse verplaatsing uit te voeren tussen rolstoel enerzijds, en toiletpot, douchezitje of pashokje anderzijds;
24° tussenbordes : een ruimte, vrij van obstakels, niveauverschillen of treden, die gebruikers een rustpunt biedt en rolstoelgebruikers bij hellingen toelaat van richting te veranderen;
25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;
26° vrije en vlakke doorgangsbreedte : een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden, die gebruikers toelaat zich zonder hinder in en langs constructies, delen van constructies of buiteninfrastructuren te verplaatsen;
27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;
28° welzijnsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en die activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van immigranten, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden, met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-accessibility-decree-2009 p-e8e12dbf0bda2ff645617d8f (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
§ 3. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, moet minstens vier procent van elke accommodatievorm waaraan handelingen worden uitgevoerd, met een minimum van één, berekend op het totaal aantal accommodaties van die vorm na de handelingen, eveneens voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van een bepaalde vorm minder bedraagt dan vier procent van het totale aantal accommodaties van die vorm na de handelingen, beperkt deze verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van die bepaalde vorm, in die zin dat de genoemde accommodaties alle moeten voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
```

### flemish-accessibility-decree-2009 p-9d162b7ed3ce5e1a00d48a89 (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 4
Gebouwen, bestemd voor toerisme of verblijfsaccommodaties :
1) bij dergelijke gebouwen met - na de werken, die vallen onder artikel 2, § 1 - meer dan 10 accommodaties (De term 'accommodatie' doelt binnen dit besluit op elk onderdeel van de verblijfsaccomodatie dat als aparte eenheid voor tijdelijk verblijf wordt verhuurd. Deze term wordt gehanteerd omdat bv. het gebruik van 'kamer' te beperkend zou zijn. Met accommodatie worden immers zowel kamers (eenpersoonskamers, tweepersoonskamers, ... ), slaapzalen, bungalows, chalets, vakantiestudio's als trekkershutten - niet limitatieve lijst - bedoeld), ongeacht het aantal toeristen dat er gelijktijdig kan verblijven
* krachtens artikel 4 § 1 : alle gemeenschappelijke delen, op het gelijkvloers of op de verdiepingen en met inbegrip van de toegangsdeuren tot elke accommodatie, die nieuw zijn of waaraan werken gebeuren, moeten voldoen aan dit besluit;
* krachtens artikel 4 § 3 : daarenboven moet minstens 4 % van elke accommodatievorm (zoals suites, kamers met sanitair, kamers zonder sanitair, ... ) waar werken aan gebeuren, met een minimum van 1 voldoen aan de normen m.b.t. toegangen en deuropeningen (artikels 22 t.e.m. 26) en m.b.t. sanitaire voorzieningen en de aanwezigheid van voorbehouden parkeerplaatsen (artikel 30 t.e.m. 32). Indien evenwel de nieuw te bouwen accommodaties of de accommodaties, waar werken aan gebeuren, slechts een beperkt percentage, nl. minder dan 4 %, van het totaal aantal accommodaties betreft, moeten alleen de nieuw te bouwen accommodaties of accommodaties, waar werken aan gebeuren, voldoen aan bovenvermelde bepalingen. Of m.a.w., er wordt niet geëist dat kamers waar geen werken aan gepland waren verbouwd worden, louter om het percentage van 4 % te halen.
Voorbeeld 1 :
In een hotel met 8 accommodaties worden nog eens 4 bijkomende accommodaties bijgebouwd, zodat na de werken het hotel beschikt over 12 accommodaties.
In dit geval dient 1 accommodatie (4 % van 12 is 0,48, maar minimum 1) te voldoen aan de artikels 22 t.e.m. 26 en 30 t.e.m. 32.
Voorbeeld 2 :
In een hotel met 39 accommodaties wordt 1 bijkomende accommodatie bijgebouwd, zodat na de werken het hotel beschikt over 40 accommodaties.
In dit geval dienen normaal gezien 2 accommodaties (4 % van 40 is 1,6, of afgerond naar boven dus 2) te voldoen aan de verordening. Er wordt evenwel slechts 1 accommodatie bijgebouwd (of minder dan 4 % van het totale aantal accommodaties, zijnde 40), zodat de verplichting enkel deze nieuwe accommodatie betreft en er in de praktijk slechts 1 accommodatie van de 40 moet voldoen aan de artikels 22 t.e.m. 26 en 30 t.e.m. 32.
2) Bij dergelijke gebouwen met - na de werken, die vallen onder artikel 2, § 1 - 3 tot 10 accommodaties of met een slaapzaal van minstens 60m2 :
1° moeten de gelijkvloerse gemeenschappelijke delen (d.w.z. alle vertrekken, gangen, doorgangen en deuren) die nieuw zijn of waaraan werken gebeuren aan de normen voldoen;
en
2° moeten de gemeenschappelijke delen op de verdiepingen die nieuw zijn of waaraan werken gebeuren aan de normen voldoen, tenzij gemeenschappelijke delen op een andere verdieping dezelfde functie hebben en aan de normen voldoen.
Deze gebouwen konden onder de oude wetgeving misschien beschouwd worden als 'handelszaken of horecabedrijven'. Als ze kleiner zijn dan 150m2 gelden met de nieuwe regeling iets strengere regels dan vroeger, aangezien nu de toegangsdeur tot het gebouw aan de verordening moet voldoen, terwijl ze vroeger helemaal niet aan de bepalingen inzake toegankelijkheid moesten voldoen.
Als deze gebouwen groter dan 150m2 zijn, is de nieuwe regeling minder streng, aangezien vroeger de hele voor het publiek toegankelijke oppervlakte aan de normen moest voldoen.
```

### flemish-accessibility-decree-2009 p-1d552d7e5dfd021070cb44ac (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 5
Bij volgende gebouwen :
- meergezinswoningen of groepswoningen met - na de werken - meer dan 2 bouwlagen en meer dan 6 wooneenheden;
- kamerwoningen, studentenhuizen of studentengemeenschapshuizen met - na de werken - meer dan 2 bouwlagen en meer dan 20 kamers;
- gezondheidsinstellingen/welzijnsinstellingen/internaten verbonden aan onderwijsinstellingen of strafinrichtingen met - na de werken - meer dan 2 bouwlagen en meer dan 20 kamers :
moeten alle gemeenschappelijke delen, op het gelijkvloers of op de verdiepingen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid, die nieuw zijn of waaraan werken gebeuren, voldoen aan de verordening.
Gemeenschappelijke delen van dergelijke gebouwen kunnen niet toegankelijk of aangepast gemaakt worden op individueel initiatief van een bewoner. De goedkeuring van de medebewoners is vereist. Om deze reden bepaalt het besluit dat de gemeenschappelijke delen toegankelijk gebouwd moeten worden.
De 4 %-norm, die geldt bij gebouwen, bestemd voor toerisme of verblijfsaccommodatie geldt hier niet. Het behoort tot de beleidsverantwoordelijkheid van de ter zake bevoegde ministers om het percentage aangepaste wooneenheden of kamers te bepalen.
Volgende gebouwen :
- meergezinswoningen of groepswoningen met - na de werken - toegangsdeuren tot wooneenheden op 2 niveaus of minder en/of minder dan 6 wooneenheden;
- kamerwoningen, studentenhuizen of studentengemeenschapshuizen met - na de werken - toegangsdeuren tot wooneenheden op 2 niveaus of minder of minder dan 20 kamers;
- gezondheidsinstellingen, welzijnsinstellingen of internaten verbonden aan onderwijsinstellingen en internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen met - na de werken - toegangsdeuren tot wooneenheden op 2 niveaus of minder of minder dan 20 kamers :
zijn - omwille van hun beperkte omvang - niet onderworpen aan de verordening.
Met « gemeenschappelijke delen » wordt o.a. bedoeld : het toegangspad, de gemeenschappelijke inkompartij, de gemeenschappelijke verticale en horizontale circulatiezone, fietsenstallingen, vuilniscontainerruimtes, bewonersparking, maar niet de ruimtes die enkel voor privatief gebruik bedoeld zijn.
Het aantal niveaus wordt bekomen door het aantal verdiepingen, inclusief het gelijkvloers, op te tellen. Ook ondergrondse verdiepingen, wanneer die begaanbaar zijn of m.a.w. een hoogte hebben van vloer tot plafond van minstens 1,80m, worden in dit kader beschouwd als een « niveau ».
Voorbeeld 1 :
Een studentenhuis telt 19 kamers. Er worden verbouwingen gepland waarbij 2 grote kamers zullen omgebouwd worden tot 4 kleinere kamers.
Het aantal kamers na de werken, zijnde 21, is determinerend voor het al dan niet van toepassing zijn van de stedenbouwkundige verordening.
Voorbeeld 2 :
Een oude woning wordt gerenoveerd en opgedeeld in 5 studio's; 2 hebben een toegangsdeur op het gelijkvloers, 2 hebben een toegangsdeur op de eerste verdieping en 1 heeft een toegangsdeur in het dak.
```

### flemish-accessibility-decree-2009 p-a28032031a672d5c78ba40eb (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Dit gebouw heeft toegangsdeuren tot wooneenheden op meer dan 2 niveaus, maar heeft slechts 5 wooneenheden, waardoor het niet in het toepassingsgebied van dit besluit valt.
Voorbeeld 3 :
Een nieuwbouw zal 8 appartementen bevatten, waarvan de toegangsdeuren zich op 4 niveaus zullen bevinden.
Gezien dit gebouw toegangsdeuren tot wooneenheden heeft op meer dan 2 niveaus en meer dan 6 wooneenheden zal bevatten, moeten alle gemeenschappelijke delen alsook de toegangsdeuren tot elk appartement aan de bepalingen van dit besluit voldoen.
Voorbeeld 4 :
Op de plaats waar ooit een smalle woning stond, zal een appartementsblok worden opgetrokken. Dit gebouw zal 5 niveaus tellen, met op elk niveau 1 appartement.
Dit gebouw zal na de werken op meer dan 2 niveaus toegangsdeuren tot wooneenheden hebben, maar geen 6 wooneenheden bevatten, en zal bijgevolg ook niet in het toepassingsgebied van dit besluit vallen.
Voorbeeld 5 :
Een bestaand studentenhuis zal worden uitgebreid door de aankoop van een aanpalend huis. Het bestaande studentenhuis omvat 18 kamers over 3 niveaus. In het te renoveren aanpalende huis zullen 10 kamers gebouwd worden. De kamers verspreiden zich over 3 niveaus.
In totaliteit zal het studentenhuis 28 kamers omvatten, verspreid over 3 niveaus. Hierdoor zullen de gemeenschappelijke delen, inclusief de toegangsdeuren, van het te renoveren deel aan de bepalingen van dit besluit moeten voldoen.
In de oude wetgeving stonden enkel normen voor :
- bejaardentehuizen en tehuizen voor gehandicapten;
- ziekenhuizen en centra voor medische, psychische, gezins- en sociale hulp
(wat niet het hele spectrum van gezondheids- en welzijnsinstellingen vat, die in het toepassingsgebied van de nieuwe verordening vallen)
- strafinrichtingen;
- internaten en studentenverblijven.
Wat de gezondheids- en welzijnsinstellingen betreft, is de nieuwe regeling minder streng, omdat ze pas van toepassing is vanaf het moment dat er toegangsdeuren tot wooneenheden zijn op meer dan 2 niveaus en vanaf 20 kamers. Daarenboven viel de hele voor het publiek toegankelijke oppervlakte in de oude regeling onder de normen, terwijl de toepassing van de nieuwe normen enkel de gemeenschappelijke delen betreft, met inbegrip van de toegangsdeuren tot elke kamer. Dit is verantwoord aangezien het betrokken beleidsdomein eigen regels hanteert m.b.t. de toegankelijkheid van de voorzieningen voor de bewoners.
Ook voor strafinrichtingen, internaten en studentenverblijven zijn de toegankelijkheidsnormen in de huidige regeling pas van toepassing vanaf het moment dat er toegangsdeuren tot wooneenheden zijn op meer dan 2 niveaus en vanaf 20 kamers en is er dus sprake van een versoepeling qua toepassingsgebied. De oude wetgeving was enkel van toepassing op ten minste één verdieping of ten minste 10 % van de voor het publiek toegankelijke oppervlakte en de bijhorende toegangswegen. Er werd nergens bepaald waar die 10 % zich moest bevinden : op het gelijkvloers, op een verdieping,...
Deze gebouwen volgen nu dezelfde regels als de andere gebouwen met kamers. Er is duidelijk bepaald dat als slechts op één verdieping de gemeenschappelijke delen toegankelijk moeten zijn, dat het dan over de gelijkvloerse verdieping gaat.
```

### flemish-accessibility-decree-2009 p-1b34f09dc182689f4435c2bb (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 35/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 30.
Inhoud
```

### flemish-accessibility-decree-2009 p-86f1ea86b01b2451b022e817 (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
§ 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat en bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-0ddbd4a04389aa4f9f7d576c (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013, met betrekking tot handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing als na de handelingen de constructie toegangsdeuren tot wooneenheden bevat op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-3481d8d55ae036164322163a (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 36. ( 01/03/2010 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 28/05/2004 Besluit van de Vlaamse Regering betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning 16.
Inhoud
In artikel 16 van het besluit van de Vlaamse Regering van 28 mei 2004 betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning wordt een 10° toegevoegd, dat luidt als volgt : « 10° Als de aanvraag betrekking heeft op werken vermeld in artikel 34 van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid een advies zoals bedoeld in dat artikel of een verklaring dat binnen de voorziene termijn geen advies werd uitgebracht. ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-6613df5f6094ad8e6e3b44c9 (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 5 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 5. Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-2fa02857e1c67dc59951e200 (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 6 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 6. In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2. »
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-accessibility-decree-2009 p-e6745ddad435b17fcda369a2 (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 1. Als een lift geïnstalleerd wordt, moet die in een afgesloten koker zitten of moet het om een verticale plateaulift gaan. Liften in een afgesloten koker moeten minstens liften zijn van het type 2 zoals omschreven in de EN 81-70.
```

### flemish-accessibility-decree-2009 p-96f48b937635a8039808afbf (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 2. Voor een lifttoegang moet een vrije en vlakke draairuimte zijn.
```

### flemish-accessibility-decree-2009 p-cca873d9b2302e960623a7cc (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 3. Liften die in een afgesloten koker geplaatst zijn, moeten automatische deuren hebben. De vrije en vlakke doorgangsbreedte van de liftdeur moet minstens 90 cm bedragen.
```

### flemish-accessibility-decree-2009 p-e14621e347e8170be12e31d8 (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 4. Bij verticale plateauliften moet het hefplateau minstens 100 cm breed en 140 cm diep zijn.
```

### flemish-accessibility-decree-2009 p-e0092c65c28cb04344da2f0d (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 5. Over de volledige lengte van de plateaulift, alsook ter hoogte van de doorgangen van de deuren, moet een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd worden.
```

### flemish-accessibility-decree-2009 p-4e6a34cf6ec23c2011c86144 (context by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
Afdeling IV. Bepalingen met betrekking tot toegangen en deuropeningen (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-56a614f8e0bedbd1cd591f8d (context by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
In artikel 22 van hetzelfde besluit wordt paragraaf 1 vervangen door wat volgt :
« § 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden.
```

