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
  "seconds": 16.5,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 }
]
```

## lk-06606e95-c01c-449c-804b-c7978491d6fa

- inputSha256: `f0dc6c9861ae99427721342d58c2e9aa0621733ed90aa0bd22daefda60e83ecc`
- dependencyDigests: `{"lk-f18b2aac-101e-4421-a04d-9225c4a36db4": "f160d76d6c51079fde498df7d5c36527497dda6c8d250bda6029d07b15fa0414"}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-bd6762ca3144d028b8f36710 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-620a91b8a870e2da896bd3db (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9ba32058bcccd687d87b4572 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-f0f2cf87c1dd2beaea7b65b8 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-cc9d0a9dc66e79cdca0c12f4 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06606e95-c01c-449c-804b-c7978491d6fa","kind":"obligation","title":"Flemish traffic regulation art. 40 (from 1 June 2027): on a breach of arts. 30-34 or art. 39 (mass of a bicycle trailer), or of the provisions on the maximum authorised mass or laden mass of vehicles in the royal decree of 15 March 1968, the driver must unload, unhitch or put away the vehicle at the nearest place; if the driver does not comply, the vehicle is detained","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-620a91b8a870e2da896bd3db","quote":"Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bd6762ca3144d028b8f36710","quote":"De massa van een door een fiets getrokken aanhangwagen bedraagt maximaal 80 kg, lading en passagiers inbegrepen."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a164929194ad5925de1c17d5","quote":"De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e9","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"The driver of the vehicle in breach, including drivers of company vans, trucks and trailers.","evidenceIds":["e1"]},"action":{"text":"Unload, unhitch or put away the vehicle ('afladen, uitspannen of bergen') at the nearest place.","evidenceIds":["e1"]},"conditions":[{"text":"Triggered by a breach of arts. 30-34 or art. 39 of the decree, or of the maximum authorised mass or laden mass provisions of the royal decree of 15 March 1968 (the general technical regulation for motor vehicles and trailers, art. 2, 2°).","evidenceIds":["e1","e2","e3","e4"]},{"text":"If the driver does not comply, the vehicle is detained ('opgehouden').","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e5"]},{"text":"Arts. 47 and 49: arts. 30-34 do not apply to road-network supervision, inspection and maintenance vehicles or to federal and local police and armed-forces vehicles where incompatible with the nature or temporary or permanent use of the vehicle; to that extent no breach of those articles triggers art. 40.","evidenceIds":["e6","e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The art. 30 load duty is lk-f18b2aac-101e-4421-a04d-9225c4a36db4; arts. 31-34 were not read for this record.","Art. 38 lets the competent person move the vehicle and load ex officio where the driver is absent, refuses or is unable to follow the orders of the competent persons (always on expressways and motorways), at the risk and cost of the driver and the civilly liable persons; read as context, not claimed. Who detains the vehicle and for how long is not stated in art. 40.","The mass provisions of the royal decree of 15 March 1968 are not archived with this source and were not read.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3e599a14-74a4-4a18-8af9-e2880215f5a4","evidenceIds":["e1","e2"],"note":"Successor holding the art. 40 immobilisation rule of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f18b2aac-101e-4421-a04d-9225c4a36db4","evidenceIds":["e1"],"note":"Art. 40 is triggered by a breach of arts. 30-34, including the art. 30 load duty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e8","e9"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 (Flemish traffic regulation) lets art. 40 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622

- inputSha256: `1537ceb9e2a8e394d848dfacc0d2c0131fb3e2df0f5647511ff1ba9f94285471`
- dependencyDigests: `{"lk-85667c39-263f-4c3a-8b76-95a536bf82e6": "8cf5504beb24f28c92ec3931efcdfdabb61c23187ba4ccc0975f0fb5acf02437", "lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7": "eed9a159a4cfd4c71725d97951807edfb63cc197f2992d7a81df4d44337efea9"}`
- passages: eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (cited), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (context), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622","kind":"exception","title":"Regulation Annex III point 1.6.3: derogation letting certain circuits stay connected to their energy source","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"May keep certain circuits connected to their energy source, for example to hold certain parts in place, retain certain information or light internal parts, by way of derogation from the preceding paragraphs of Annex III point 1.6.3; special measures must then be taken to ensure the operator’s safety.","evidenceIds":["e1"]},"conditions":[{"text":"Special measures must be taken to ensure the operator’s safety.","evidenceIds":["e1"]},{"text":"The derogation covers the requirements in the preceding paragraphs of point 1.6.3: the devices to isolate the machinery or related product from all energy sources (with their locking and the plug alternative) and the safe dissipation of remaining or stored energy after isolation.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the derogation is stated for all preceding paragraphs of point 1.6.3, with exception links to the isolation and stored-energy records; the Regulation gives no further content for the special measures."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7","evidenceIds":["e1","e2"],"note":"Derogation from the isolation requirement in the first paragraph of Annex III point 1.6.3."},{"type":"EXCEPTION_TO","target":"lk-85667c39-263f-4c3a-8b76-95a536bf82e6","evidenceIds":["e1","e3"],"note":"Derogation from the stored-energy dissipation requirement in the preceding paragraph of Annex III point 1.6.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.6.3) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-1990a6ce-16d6-4e22-bcf3-4efb01187343

- inputSha256: `e41d416906a0d96637b90f013812ed27402b3c1657e2662b85b5ef163d480f65`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (cited), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1990a6ce-16d6-4e22-bcf3-4efb01187343","kind":"obligation","title":"Static and dynamic tests of ready-to-use lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"De fabrikant moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van hijs- of hefmachines of verwante producten, waaronder hijs- of hefgereedschappen alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare machines of verwante producten, waaronder bedrijfsklare hijs- of hefgereedschappen, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"Wanneer de machines of verwante producten niet kunnen worden gemonteerd in de lokalen van de fabrikant, moeten de nodige maatregelen worden genomen op de plaats van gebruik door de fabrikant. In het tegengestelde geval kunnen zij worden genomen hetzij in de ruimten van de fabrikant hetzij op de plaats van gebruik."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting machinery or related products, including lifting accessories","evidenceIds":["e1","e2"]},"action":{"text":"Take or have taken the appropriate measures of Annex III 4.1.3, including that the static and dynamic tests referred to in point 4.1.2.3 are carried out on all ready-to-use lifting machinery or related products.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the machinery or related products cannot be assembled at the manufacturer's premises, the manufacturer takes the necessary measures at the place of use; otherwise they may be taken either at the manufacturer's premises or at the place of use.","evidenceIds":["e3"]}],"timing":[{"text":"At the time of placing on the market or first putting into service.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the timing (placing on the market or first putting into service) and the place-of-use rule of Annex III 4.1.3 (e2, e3); the action now follows the text, under which the manufacturer takes or has taken the measures and the tests 'must be carried out', rather than requiring the manufacturer to perform them itself."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III points 4.1.2.3 and 4.1.3) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-21b62d3e-632a-4720-b77b-756b21a8f3a5

- inputSha256: `cc6cb01b20f7c320595f9a3b84994d0623775d7793e7729db52d6d97719c79c2`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (cited), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (cited), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21b62d3e-632a-4720-b77b-756b21a8f3a5","kind":"obligation","title":"Regulation: internal production control CE marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"Indien dit door de aard van de machine of het verwante product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking en in de documenten die de machine of het verwante product vergezellen."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer applying internal production control; under Annex VI point 5 the manufacturer's authorised representative may fulfil this on behalf and under the responsibility of the manufacturer where the mandate specifies it.","evidenceIds":["e1","e4"]},"action":{"text":"Affix CE marking to each individual unit of machinery or related product meeting applicable regulatory requirements.","evidenceIds":["e1"]},"exceptions":[{"text":"Where marking on the machinery or related product is not possible or not warranted because of its nature, the CE marking is affixed to the packaging and to the accompanying documents (art. 24(1)).","evidenceIds":["e2"]}],"timing":[{"text":"Before the machinery or related product is placed on the market or put into service (art. 24(2)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the packaging and accompanying-documents alternative of art. 24(1) (e2), the timing of art. 24(2) (e3) and Annex VI point 5 (e4): the manufacturer's authorised representative may fulfil this obligation on behalf and under the responsibility of the manufacturer where the mandate specifies it; the manufacturer remains responsible."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex VI point 4.1 and Article 24) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-313791f8-55f8-4d16-b1a3-2c22894d4380

- inputSha256: `2edbb31ecd850f180792b66fae32677d023c6f290bc83071ec87ce4aba988a0a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (context), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (cited), eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-313791f8-55f8-4d16-b1a3-2c22894d4380","kind":"obligation","title":"Regulation: traceability logs of interventions and safety software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-408fbc5a955f22c12f08ff08","quote":"het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer designing machinery or related product control systems.","evidenceIds":["e1"]},"action":{"text":"Design traceability logging for intervention data and safety software versions uploaded after market placement or putting into service; make them available for five years after upload solely to demonstrate Annex III conformity on a reasoned national authority request.","evidenceIds":["e1"]},"conditions":[{"text":"Reasoned national competent authority request; purpose limited to Annex III conformity.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"timing":[{"text":"Five years after upload.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.2.1(f)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d

- inputSha256: `67a2527eca3374769511ccc6f4ce299802f1236ec8af92dcb17f3895ce2d3acc`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d","kind":"obligation","title":"Rescue access to machinery requiring entry","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"In het geval van machines en verwante producten die betreden moeten worden om te worden bediend, afgesteld, onderhouden of gereinigd, moet de toegang groot genoeg en geschikt zijn voor het gebruik van reddingsmiddelen met het oog op de verlening van noodhulp aan personen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide access large enough and suitable for rescue equipment for emergency assistance to persons.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery must be entered to operate, adjust, maintain or clean it.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.6.2) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-341b9466-a601-443e-9f40-148c1c495a88

- inputSha256: `036ab6602b53ceb9123c3ee654f1198c8dd383964a3ccb91329b35a6ee5f0690`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-341b9466-a601-443e-9f40-148c1c495a88","kind":"obligation","title":"Safety-critical software and data integrity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Identify software and data critical to conformity with essential health and safety requirements and adequately protect them against intentional or accidental corruption.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.1.9) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-350e4c06-2e51-4098-967e-f8b784f0ded1

- inputSha256: `fa02bf35a0369a2f42fc03f69052f20a0807aaf2da673b658e2619c3012a625d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (context), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (cited), eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context), eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-350e4c06-2e51-4098-967e-f8b784f0ded1","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 1.1.2(c): instructions must take account of reasonably foreseeable misuse and, where appropriate, warn against known misuse","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"“beoogd gebruik”: gebruik van een machine of een verwant product overeenkomstig de informatie in de gebruiksaanwijzing;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"“redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine of een verwant product op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"In drafting the instructions, take account not only of the intended use but also of any reasonably foreseeable misuse and, where appropriate, draw the user's attention in the instructions to ways in which the machinery or related product must not be used which experience has shown might occur.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The warning about ways the machinery must not be used applies where appropriate ('in voorkomend geval') and concerns uses that experience has shown occur.","evidenceIds":["e2"]},{"text":"Intended use means use in accordance with the information in the instructions; reasonably foreseeable misuse means use in a way not intended in the instructions but which may result from readily predictable human behaviour (Annex III Part A definitions h and i).","evidenceIds":["e3","e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6 by consequence: this record holds the instructions duty of Annex III point 1.1.2(c), first and third sentences; the design and construction duty (first and second sentences) is lk-9d5d86bd-2881-4210-aa5c-1048a453af04."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6","evidenceIds":["e1","e2"],"note":"Atomic successor: Annex III point 1.1.2(c), instructions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.1.2(c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973

- inputSha256: `0bbf9fbeec09fd11b8b2125eda72e5b59f398bb7fb4cf297c2e6b8b44dd25cae`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973","kind":"obligation","title":"Regulation: collision prevention for fixed or rail-mounted lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of fixed or rail-mounted machinery or related products presenting hazards due to lifting operations (Annex III chapter 4).","evidenceIds":["e1","e4"]},"action":{"text":"Design for fitting systems that prevent collision where multiple machines can move simultaneously and collide.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery or related products presenting hazards due to lifting operations (Annex III chapter 4 introduction).","evidenceIds":["e4"]},{"text":"Several fixed or rail-mounted machines or related products can make movements simultaneously with a risk of collision.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible. Scope stated: point 4.1.2.6 b) belongs to Annex III chapter 4, which applies to machinery or related products presenting hazards due to lifting operations; the title no longer says 'adjacent', which the text does not use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.6(b)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e

- inputSha256: `2e9844a9d835953108d18be61b926c433912d4508233b36787a3fa1f93e431a7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e","kind":"definition","title":"CLP Article 2(18): placing on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"(PB L 353 van 31.12.2008, blz. 1)"}],"actor":{"text":"Person assessing a supply or import transaction.","evidenceIds":["e1"]},"action":{"text":"Treat supply or making available to a third party, paid or free, and import as placing on the market for CLP purposes.","evidenceIds":["e1"]},"limitations":["Verify product scope and facts; internal use is not itself third-party supply.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e2","e3"],"note":"Art. 2(18) of Regulation (EC) No 1272/2008 is in Title I and is original text (mark B) in the archived consolidated version. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Titles II, III and IV, which use this rule, apply only from 1 December 2010 for substances and from 1 June 2015 for mixtures."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-395543f0-7531-4e06-809b-1ba081b26f72

- inputSha256: `3a210e8c561d4d3202f08d87b3fd67f287b9bfad4017de0027202d1c81e3c1d8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (context), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (cited), eu-clp-regulation-1272-2008/p-93d9ad5b93252d10a0390712 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-395543f0-7531-4e06-809b-1ba081b26f72","kind":"obligation","title":"CLP Article 18(1): consistent product identification with SDS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-70db84ea2d270ae6b5a8764b","quote":"Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Suppliers responsible for label identification.","evidenceIds":["e1"]},"action":{"text":"Use same substance or mixture identification term as REACH Article 31 SDS.","evidenceIds":["e1"]},"conditions":[{"text":"Article 17(2) remains unaffected.","evidenceIds":["e1"]}],"limitations":["Verify when SDS is required and detailed identifier criteria.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Art. 18(1) is in Title III. The change to Art. 18(3)(b) from 1 January 2027 does not touch paragraph 1. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0

- inputSha256: `0e26952ea24ae415bf99797e219a553f537b2af84c04483660ae2849541d6934`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0","kind":"obligation","title":"Regulation: safe access for maintenance and cleaning","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat alle plaatsen waar tijdens de werking, de afstelling, het onderhoud en de reiniging ervan handelingen moeten worden verricht, veilig kunnen worden bereikt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Design and build safe access to all places requiring operation, adjustment, maintenance or cleaning.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.6.2) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-3cea8cff-72ff-411d-aee3-510ad9193933

- inputSha256: `310cc4888ac39a9c4f1d125b4bea859077609e38eb0407593f5801ec1053ba6d`
- dependencyDigests: `{"lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f": "eb4e3e4a21fd7067b935d38878515bea5f3dd542e41ad252241d0eae6a8001ae"}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-b532059e6d54b9b4ddcafe63 (context), flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (cited), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3cea8cff-72ff-411d-aee3-510ad9193933","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 6/1 (inserted with effect from 1 April 2022): in the cases and under the conditions of art. 7, the escort of exceptional transport may only be carried out by a company recognised as an exceptional-transport escort company under the Flemish government decree of 30 October 2020 (or with an equivalent recognition from another region), working with escorts holding a recognition as exceptional-transport escort (or equivalent) and holding appropriate civil liability insurance as referred to in art. 3 of that decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze is erkend als begeleidingsonderneming uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"In de gevallen en onder de voorwaarden, vermeld in artikel 7 van dit besluit, mag de begeleiding van het uitzonderlijk vervoer alleen worden uitgevoerd door een onderneming die voldoet aan al de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-d29ffd2058d82c605b74d2fb","quote":"Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022"}],"actor":{"text":"The company carrying out the escort of exceptional transport, and in practice the user who engages it.","evidenceIds":["e4"]},"action":{"text":"Have the escort required by art. 7 carried out only by a company that meets all three conditions: recognition as escort company, recognised escorts, and appropriate civil liability insurance.","evidenceIds":["e4","e1","e2","e3"]},"conditions":[{"text":"Applies in the cases and under the conditions of art. 7 (escort-vehicle thresholds).","evidenceIds":["e4"]}],"timing":[{"text":"Inserted by the Flemish government decree of 30 October 2020, in force 1 April 2022 according to the Justel annotation.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The Flemish government decree of 30 October 2020 on the recognition of escort companies and escorts (including its art. 3 on insurance) is not archived and was not read; the recognition conditions and the required insurance cover remain unknown.","The escort thresholds of art. 7 are in lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f. Art. 12 lets an agricultural vehicle within stated limits be signalled by a single warning vehicle by way of derogation from art. 7 (except § 2, first paragraph, 5° to 7°); whether art. 6/1 then applies was not determined.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-701232c8-d32c-4d21-894b-ed1a1836671c","evidenceIds":["e1","e2","e3"],"note":"Successor holding the art. 6/1 recognised-escort-company rule of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f","evidenceIds":["e4"],"note":"Art. 6/1 applies in the cases and under the conditions of art. 7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e5"],"note":"Start of art. 6/1 itself, according to the Justel note under the article: inserted by art. 37 of the Flemish Government decree of 30 October 2020, in force on 1 April 2022. The start clause of that amending decree is not archived. The decree of 20 December 2013 itself started on the day of a Flemish enforcement decree that is not archived (art. 14), so the start of art. 7, on which art. 6/1 builds, is not proven here; the date is that of the later insertion."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd

- inputSha256: `60d82e42246a6d83166fedd23d7709ee5f562567fdd5a696e546a9619629b780`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (context), eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (cited), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd","kind":"obligation","title":"Regulation: fixed guards require tools for removal","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2447fa01fa269b432e343afd","quote":"Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer designing fixed guards.","evidenceIds":["e1"]},"action":{"text":"Fasten fixed guards so that opening or removal requires tools.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.4.2.1) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4643e0f7-3729-460d-ae2a-71817fdfd129

- inputSha256: `7cf13dbe72c25536c39155d3e9860718686c2089cf46fb05c3a24fbcf81ac374`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (cited), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4643e0f7-3729-460d-ae2a-71817fdfd129","kind":"obligation","title":"Machinery Regulation: technical documentation of risk assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"een lijst van de essentiële gezondheids- en veiligheidseisen die op de machine of het verwante product van toepassing zijn;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"de beschrijving van de beschermende maatregelen die zijn uitgevoerd om aan alle toepasselijke gezondheids- en veiligheidseisen te voldoen en, in voorkomend geval, informatie over de restrisico’s in verband met de machine of het verwante product;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include in the technical documentation the risk assessment documentation showing the procedure followed, including a list of the essential health and safety requirements applicable to the machinery or related product and the description of the protective measures implemented to meet all applicable health and safety requirements and, where applicable, information on the residual risks associated with the machinery or related product.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Information on residual risks is required where applicable ('in voorkomend geval').","evidenceIds":["e3"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: quotation e3 now covers the whole of Annex IV Part A point b)(ii), and the action includes its last element: where applicable, information on the residual risks associated with the machinery or related product."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex IV Part A point (b)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f

- inputSha256: `53c7b339440f4960c35ad31e9a73c171ef1b2a53c71e3a5eace29d543127c48a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f","kind":"prohibition","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(a): metal ropes of lifting accessories may have a splice or loop only at their ends","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"De kabels mogen alleen aan de uiteinden een splits of lus hebben;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting accessories or their components using metal rope (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Provide splices or loops in the metal ropes of lifting accessories only at the rope ends.","evidenceIds":["e1"]},"conditions":[{"text":"Metal rope in a lifting accessory or its component; ropes of lifting machinery that directly carry or support loads fall under point 4.1.2.4 instead.","evidenceIds":["e1","e2","e3"]}],"limitations":["Split on 2026-12-26 from lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd; this record states only the splice and loop rule of Annex III 4.1.2.5(a); the working coefficient of the same point is lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4.","Point 4.1.2.5(a) states no exception. The exception for installations designed to be regularly adapted to other uses belongs to point 4.1.2.4 (ropes of lifting machinery that directly carry or support loads, e3, stated in lk-719298bb-6914-4ca5-a449-b68b27d4d714) and is not applied here.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd","evidenceIds":["e1"],"note":"Atomic successor: splices or loops in metal ropes only at the ends (Annex III 4.1.2.5(a), second sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.5(a)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4

- inputSha256: `1a2a645a67478a6217ad4e60345e42dadffcd31028055f27c4390b6bacfae03a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4","kind":"threshold","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(a): working coefficient of the metal rope and termination assembly of lifting accessories, normally 5","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bca7cd1444230586cce761ad","quote":"“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting accessories or their components using metal rope and terminations (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Choose the working coefficient of the assembly of metal rope and terminations so that an adequate level of safety is ensured.","evidenceIds":["e1"]},"conditions":[{"text":"Assembly of metal rope and terminations in a lifting accessory or its component.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For machinery or related products intended for lifting persons, the working coefficients of points 4.1.2.4 and 4.1.2.5 are not sufficient and must as a rule be doubled (Annex III 6.1.1).","evidenceIds":["e3"]}],"quantities":[{"text":"Working coefficient as a rule 5, not an unconditional minimum; the working coefficient is the ratio between the load guaranteed by the manufacturer that the component can hold and the maximum working load marked on it (Annex III 4.1.1(c)).","evidenceIds":["e1","e4"]}],"limitations":["Split on 2026-12-26 from lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd; this record states only the working coefficient of Annex III 4.1.2.5(a); the splice and loop rule of the same point is lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f.","Point 4.1.2.5 governs lifting accessories and their components; the assembly of rope and terminations of lifting machinery that directly carry the load has its own coefficient (as a rule 5) in point 4.1.2.4, not stated here. Point 4.1.2.5(f) separately requires the manufacturer to carry out or have carried out appropriate tests for each type of component in points a) to d); that duty is not stated here. The person-lifting doubling of Annex III 6.1.1 is also stated in lk-db6083d0-4362-4c6c-8afe-5574611e55eb.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd","evidenceIds":["e1"],"note":"Atomic successor: working coefficient of metal rope and terminations (Annex III 4.1.2.5(a), first sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.5(a), with point 6.1.1) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f

- inputSha256: `8f40d8281e1cef744da4731ad59c32418d8af72f3900627e332891da17224ea3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (context), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (cited), eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-5cfd5955a831fa874906bf0e (context), eu-machinery-regulation-2023-1230/p-6ce89b4a15961aac8fc30b2b (cited), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (cited), eu-machinery-regulation-2023-1230/p-407b990c209ca3cb527e7000 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f","kind":"obligation","title":"Regulation (EU) 2023/1230, Art. 22(2) and (4) and Annex V Part B point 3: the EU declaration of incorporation is issued under the manufacturer's sole responsibility","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-14bf2a541758b9d75ddae6c6","quote":"Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6ce89b4a15961aac8fc30b2b","quote":"De EU-inbouwverklaring komt qua structuur overeen met het in bijlage V, deel B, opgenomen model."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6ce89b4a15961aac8fc30b2b","quote":"Door de EU-inbouwverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de niet voltooide machine met de eisen van deze verordening."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of partly completed machinery drawing up the EU declaration of incorporation","evidenceIds":["e3","e4"]},"action":{"text":"Draw up the EU declaration of incorporation following the Annex V Part B model (Art. 22(2)), including the statement that it is issued under the sole responsibility of the manufacturer (Annex V Part B point 3); by drawing it up, the manufacturer assumes responsibility for the compliance of the partly completed machinery with the Regulation (Art. 22(4)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Partly completed machinery, which the manufacturer must have accompanied by the EU declaration of incorporation or by a reference (internet address or machine-readable code) to it in the assembly instructions (Art. 11(8)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the operative basis is stated: Art. 22(2) (structure per the Annex V Part B model), Art. 22(4) (by drawing up the declaration the manufacturer assumes responsibility for compliance) and Art. 11(8) (the declaration accompanies the partly completed machinery)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 22, Article 11(8) and Annex V Part B) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-594a9f13-c4b1-4473-89d4-154db9b3cad2

- inputSha256: `3a08f2e4f61f019ea6e741d3d3e2387735c94a46b4247253baaf2d6ea4b4746c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-594a9f13-c4b1-4473-89d4-154db9b3cad2","kind":"exception","title":"Limited driving without driver card (Regulation 165/2014 art. 29(5))","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver whose driver card is damaged, defective, lost or stolen (Article 29(4) circumstances)","evidenceIds":["e1","e2"]},"action":{"text":"May continue without card for up to 15 calendar days, or longer where necessary to return vehicle to premises, provided inability to present or use the card can be demonstrated.","evidenceIds":["e1"]},"conditions":[{"text":"The driver card is damaged, defective, lost or stolen (Article 29(4) circumstances), and the driver can demonstrate that the card cannot be presented or used during that period.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Longer than 15 calendar days only when necessary to return the vehicle to the undertaking.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","The printouts and entries the driver must make while the card is damaged, defective, lost or stolen are a separate obligation under Article 35(2), stated in lk-9e936f87-e2d8-4f17-8f16-854c31030895; this record states only the Article 29(5) permission and its own proviso.","LR5 improvement 2026-12-26: split by article from lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009: Article 29(5) (driving without a card for up to 15 calendar days, or longer to return the vehicle to the undertaking, if the driver can demonstrate inability to present or use the card) and Article 35(2) (printouts while the card is damaged, defective, lost or stolen) are separate rules; the Article 29(4) circumstances are now quoted. Quotations re-checked against the archived text.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009","evidenceIds":["e1"],"note":"Atomic successor: Article 29(5) permission to drive without a card."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e3"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 29(4) and (5) are not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98

- inputSha256: `a067acb4f75e8fdec8e98c0094845070d20773e0c29b96a5c8189803d0c9e4f1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-regulation-1272-2008/p-cd0ed5b48853f9812d028a62 (cited), eu-clp-regulation-1272-2008/p-d1a2936f6e929413b25e034a (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98","kind":"exception","title":"CLP Article 1(3): waste scope exclusion","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"(PB L 353 van 31.12.2008, blz. 1)"}],"actor":{"text":"Persons assessing CLP scope for waste.","evidenceIds":["e1","e2"]},"action":{"text":"Do not treat waste within the referenced definition as a substance, mixture or article under CLP Article 2.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Material qualifies as waste under applicable waste legislation.","evidenceIds":["e1","e2"]}],"limitations":["Verify current waste directive cross-reference and end-of-waste status; no exemption from waste classification, transport or worker safety requirements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e3","e4"],"note":"Art. 1(3) of Regulation (EC) No 1272/2008 is in Title I and is original text (mark B) in the archived consolidated version. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Titles II, III and IV, which use this rule, apply only from 1 December 2010 for substances and from 1 June 2015 for mixtures."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470

- inputSha256: `ff5844fcbf5678544195a73a4e72d172eec1f80db6687b92eb76bd469f3a907a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470","kind":"definition","title":"CLP Article 2(19): downstream user","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"„downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"(PB L 353 van 31.12.2008, blz. 1)"}],"actor":{"text":"Natural or legal person assessing CLP supply-chain role.","evidenceIds":["e1","e2"]},"action":{"text":"Identify professional or industrial substance users established in the Community as downstream users under the specified definition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Use as substance or in a mixture during industrial or professional activity.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Manufacturers, importers, distributors and consumers excluded; specified exempt reimporters included.","evidenceIds":["e1","e2"]}],"limitations":["A construction business may hold different roles for different transactions; no inference that all supplier obligations apply.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e3","e4"],"note":"Art. 2(19) of Regulation (EC) No 1272/2008 is in Title I and is original text (mark B) in the archived consolidated version. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Titles II, III and IV, which use this rule, apply only from 1 December 2010 for substances and from 1 June 2015 for mixtures."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e

- inputSha256: `f397e00acb123e273399e736b4741ce4874fc88cd410e58c318d53170b9696b4`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-c3866b07ceaa4a20d95d95b5 (cited), eu-machinery-regulation-2023-1230/p-554cb1fd2c55719410786eea (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (context), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (cited), eu-machinery-regulation-2023-1230/p-4f462fe5560cb7231bccf53f (cited), eu-machinery-regulation-2023-1230/p-ea6e049386eec56992ca7ab2 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e","kind":"reference","title":"Regulation (EU) 2023/1230, Annex I Part B point 9: presses for cold-working metals with manual loading or unloading (Art. 25(3) procedures)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3866b07ceaa4a20d95d95b5","quote":"Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-204768b46726578da6f94b94","quote":"Als de machine of het verwante product in bijlage I, deel B, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4f462fe5560cb7231bccf53f","quote":"Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer, or person treated as manufacturer under Art. 18, choosing the conformity assessment procedure","evidenceIds":["e3"]},"action":{"text":"Treat as an Annex I Part B (point 9) category: presses, including press-brakes, for the cold working of metals, with manual loading and/or unloading, whose movable working parts can have a travel exceeding 6 mm and a speed exceeding 30 mm/s; for this category one of the Art. 25(3) procedures applies, and internal production control (module A) is available only where harmonised standards or common specifications covering all relevant essential health and safety requirements for the category were applied.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"All elements together: press (including press-brake) for cold working of metals; manual loading and/or unloading; movable working parts that can have a travel of more than 6 mm and a speed of more than 30 mm/s. The text refers to what the working parts can do ('kunnen hebben'), not to a current setting.","evidenceIds":["e1"]}],"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the entry is placed in Annex I Part B (point 9) and its consequence under Art. 25(3) is stated; the conditions state that all elements apply together and that the thresholds concern what the working parts can reach."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 25(3) with Annex I Part B point 9) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503

- inputSha256: `64f9d5d3128c27608da25b29e0a8535e43083704bbfdf69001ed39a46f0d6fe4`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (cited), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (cited), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex XI point 2(j): assembly instructions of partly completed machinery state the procedure for safely unblocking the equipment where a blockage is likely","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-77bddf82d72443804e719841","quote":"indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9f2afd28412b0dcad3c3f6d7","quote":"Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e3"]},"action":{"text":"Include in the assembly instructions that must accompany the partly completed machinery (Art. 11(7)) the operating method to be followed to unblock the equipment safely.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A blockage is likely to occur.","evidenceIds":["e1"]},{"text":"Annex XI point 2 requires its listed items where applicable ('indien van toepassing').","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-51813370-81f7-431c-b6bf-6bef264ac542 by trigger: this record holds the unblocking procedure of Annex XI point 2(j), triggered where a blockage is likely; the accident or breakdown procedure is lk-d0161a57-267f-44af-8c45-9866ed38eb66. The duty to supply the assembly instructions (Art. 11(7)) and the 'where applicable' qualifier of point 2 are stated."],"relationships":[{"type":"SPLIT_FROM","target":"lk-51813370-81f7-431c-b6bf-6bef264ac542","evidenceIds":["e1"],"note":"Atomic successor: Annex XI point 2(j), unblocking procedure."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex XI point 2(j), with Article 11(7)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-719298bb-6914-4ca5-a449-b68b27d4d714

- inputSha256: `b56ba5ee9da9ed65228cb6b0b099581d3b12d634b67f8e7032a2d2ea9846439a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-719298bb-6914-4ca5-a449-b68b27d4d714","kind":"prohibition","title":"Regulation: splices in direct load-bearing ropes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Restrict splices in ropes directly supporting or carrying loads to their ends, except installations designed for regular adaptation to other uses.","evidenceIds":["e1"]},"conditions":[{"text":"Ropes directly carrying or supporting loads.","evidenceIds":["e1"]}],"exceptions":[{"text":"Installations designed to be regularly adapted to other uses.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: The exception for installations designed to be regularly adapted to other uses belongs to Annex III point 4.1.2.4 only. For lifting accessories, point 4.1.2.5(a) allows splices or loops in metal ropes only at the ends, and point 4.1.2.5(c) bars knots, splices or connections in textile-fibre ropes, slings or bands except at the end of the sling or at the joint of a closed sling; neither point carries that exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.4) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-bd6762ca3144d028b8f36710 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 39. De massa van een door een fiets getrokken aanhangwagen bedraagt maximaal 80 kg, lading en passagiers inbegrepen.
In afwijking van het eerste lid kan een aanhangwagen met een massa van meer dan 80 kg worden gebruikt, als die aanhangwagen beschikt over een remsysteem dat automatisch in werking treedt als de fietser remt.
Afdeling 6. - Immobilisatie van het voertuig
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-620a91b8a870e2da896bd3db (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden.
Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968.
HOOFDSTUK 5. - Voorschriften ter bescherming van de weginfrastructuur
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9ba32058bcccd687d87b4572 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 41. Om de staat van de weg niet nadelig te beïnvloeden:
1° nemen weggebruikers alle nodige maatregelen;
2° passen bestuurders hun rijgedrag aan;
3° zijn de voertuigen in overeenstemming met de bepalingen, vermeld in artikel 58 en 59.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f0f2cf87c1dd2beaea7b65b8 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 38. In de volgende gevallen kan de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig en de lading zorgen:
1° de bestuurder is afwezig;
2° de bestuurder weigert de bevelen van de voormelde bevoegde personen op te volgen;
3° de bestuurder is niet in staat om de bevelen van de voormelde bevoegde personen op te volgen.
Op autowegen en autosnelwegen zorgt de voormelde bevoegde persoon altijd ambtshalve voor de verplaatsing van het voertuig en de lading.
De verplaatsing, vermeld in het eerste en tweede lid, gebeurt op risico en kosten van de bestuurder en de burgerlijk aansprakelijke personen.
Afdeling 5. - Massa's
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1° de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2° de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3° de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4° de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, § 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5° het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6° de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7° het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4°, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, § 1, 4°, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a164929194ad5925de1c17d5 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 49. De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dea17de37332e2a51b18339c (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 46. De aanhangwagens die worden getrokken door een fiets en worden gebruikt in het kader van pilootprojecten voor het goederenvervoer, mogen een breedte hebben van maximaal 1,20 meter.
Afdeling 2. - Voertuigen voor toezicht, controle en onderhoud van het wegennet
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-cc9d0a9dc66e79cdca0c12f4 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 50. De bepalingen, vermeld in artikel 8 tot en met 13, zijn niet van toepassing op de bevoegde personen als hun opdracht het rechtvaardigt.
Afdeling 4. - Experimenten
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-06606e95-c01c-449c-804b-c7978491d6fa)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0)

```text
Wanneer het werkproces niet in een volledig afgesloten ruimte plaatsvindt tijdens de normale werking van de machines en verwante producten, moeten de opvang-, afvang-, filtratie- of scheidings- en afzuigvoorzieningen zich op de plaats bevinden waar zij een zo groot mogelijk effect sorteren.
1.5.14. Risico om in een machine opgesloten te raken
Machines en verwante producten moeten zijn ontworpen, gebouwd of uitgerust met een voorziening die voorkomt dat personen erin opgesloten kunnen raken of moeten, indien dit niet kan worden voorkomen, zijn voorzien van een middel waarmee om hulp kan worden gevraagd.
1.5.15. Risico op uitglijden, struikelen of vallen
Delen van machines en verwante producten waaromtrent personen zich geregeld verplaatsen of waar zij geregeld staan, moeten zodanig zijn ontworpen en gebouwd dat personen niet kunnen uitglijden op, struikelen over of vallen op of van deze delen.
Deze delen moeten in voorkomend geval zijn voorzien van vaste handgrepen die gebruikers in staat stellen hun stabiliteit te behouden.
1.5.16. Blikseminslag
Machines en verwante producten die, wanneer zij gebruikt worden, tegen blikseminslag moeten worden beschermd, moeten voorzien zijn van een systeem om de opgevangen elektrische lading naar de aarde te geleiden.
1.6. Onderhoud
1.6.1. Onderhoud van machines en verwante producten
De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden. Machines en verwante producten moeten kunnen worden afgesteld, onderhouden, gerepareerd en gereinigd en moeten een onderhoudsbeurt kunnen krijgen wanneer zij tot stilstand zijn gekomen.
Indien om technische redenen niet aan een of meer van de bovenstaande voorwaarden kan worden voldaan, moeten maatregelen worden genomen om ervoor te zorgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5).
Op geautomatiseerde machines en, waar nodig, op andere machines of verwante producten moet diagnostische foutopsporingsapparatuur kunnen worden aangesloten.
Onderdelen van geautomatiseerde machines of verwante producten die regelmatig moeten worden vervangen, moeten gemakkelijk en veilig kunnen worden verwijderd en vervangen. Deze onderdelen moeten zodanig bereikbaar zijn dat de desbetreffende taken met de benodigde technische middelen en volgens een gespecificeerde werkwijze kunnen worden uitgevoerd.
1.6.2. Toegang tot bedienersposten en plaatsen waar onderhoudsbeurten worden verricht
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat alle plaatsen waar tijdens de werking, de afstelling, het onderhoud en de reiniging ervan handelingen moeten worden verricht, veilig kunnen worden bereikt.
In het geval van machines en verwante producten die betreden moeten worden om te worden bediend, afgesteld, onderhouden of gereinigd, moet de toegang groot genoeg en geschikt zijn voor het gebruik van reddingsmiddelen met het oog op de verlening van noodhulp aan personen.
1.6.3. Onderbreking van de energietoevoer
Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken. Deze inrichtingen moeten duidelijk te herkennen zijn. Zij moeten kunnen worden vergrendeld indien het opnieuw aansluiten van de machines of verwante producten personen in gevaar zou kunnen brengen. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle bereikbare plaatsen kan nagaan of de energietoevoer nog altijd onderbroken is.
Bij machines en verwante producten die met behulp van een stekker van elektriciteit kunnen worden voorzien, volstaat het de stekker te verwijderen, mits de bediener vanaf alle bereikbare plaatsen kan nagaan of de stekker nog altijd verwijderd is.
```

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0)

```text
Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat.
In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen.
1.6.4. Ingreep door de bediener
Machines en verwante producten moeten zodanig zijn ontworpen, gebouwd en uitgerust dat de bediener slechts in beperkte mate hoeft in te grijpen. Wanneer de bediener toch moet ingrijpen, moet de ingreep gemakkelijk en veilig kunnen verlopen.
1.6.5. Reiniging van inwendige delen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de inwendige delen ervan die voorheen gevaarlijke stoffen of mengsels bevatten, kunnen worden gereinigd zonder dat de inwendige delen betreden hoeven te worden; eventuele blokkering moet ook van buitenaf kunnen worden verholpen. Indien het betreden van de inwendige delen onvermijdelijk is, moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat zij op een veilige manier kunnen worden gereinigd.
1.7. Informatie
1.7.1. Informatie en waarschuwingen op machines en verwante producten
Informatie en waarschuwingen op machines en verwante producten moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen.
Schriftelijke of verbale informatie en waarschuwingen moeten worden gesteld in een taal die de gebruikers gemakkelijk verstaan, zoals bepaald door de betrokken lidstaat.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor de bediening van machines en verwante producten, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Deze informatie mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen die bestemd zijn voor communicatie tussen de bediener en de machine of het verwante product, moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Waarschuwingssystemen
Indien de gezondheid of veiligheid van personen in gevaar kan komen als gevolg van de gebrekkige werking van machines of verwante producten die zonder toezicht werken, moeten die machines en verwante producten zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal afgeeft.
Indien machines of verwante producten zijn uitgerust met een waarschuwingssysteem, moeten de signalen die daardoor worden afgegeven ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet te allen tijde kunnen nagaan of deze waarschuwingssystemen naar behoren functioneren.
De voorschriften van de specifieke rechtshandelingen van de Unie inzake kleuren en veiligheidssignalen moeten in acht worden genomen.
1.7.2. Waarschuwing voor restrisico’s
Indien er ondanks de maatregelen die eigen zijn aan een veilig ontwerp en de genomen en aanvullende beschermingsmaatregelen risico’s blijven bestaan, moet in de nodige waarschuwingen en waarschuwingssystemen worden voorzien.
1.7.3. Markeringen op machines en verwante producten
```

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622)

```text
In aanvulling op de in de artikelen 10 en 24 vastgestelde markeringseisen moeten op machines en verwante producten zichtbare, duidelijk leesbare en onuitwisbare markeringen worden aangebracht.
Machines en verwante producten die onder de hoofdstukken 2 tot en met 6 van deze bijlage vallen, moeten ook overeenkomstig de in die hoofdstukken vastgestelde aanvullende eisen worden gemarkeerd.
Indien een machine of verwant product is ontworpen en gebouwd om gebruikt te worden in een omgeving met ontploffingsgevaar, moet dit eveneens worden vermeld.
Op machines en verwante producten moet bovendien volledige informatie worden vermeld over het type machine of verwant product, alsook essentiële informatie voor het veilige gebruik ervan. Deze informatie is onderworpen aan de in punt 1.7.1 opgenomen eisen.
Indien tijdens het gebruik van een machine of verwant product een onderdeel moet worden verplaatst met behulp van hijs- of hefwerktuigen, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
In aanvulling op de in artikel 10, lid 7, vastgestelde verplichtingen moet een gebruiksaanwijzing worden opgesteld, zoals hieronder uiteengezet.
In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt.
1.7.4.1. Algemene beginselen voor de opstelling van de gebruiksaanwijzing
a)
In de inhoud van de gebruiksaanwijzing mag niet alleen worden uitgegaan van het beoogde gebruik van machines en verwante producten, maar moet tevens rekening worden gehouden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
b)
Indien machines of verwante producten bestemd zijn voor gebruik door niet-professionele bedieners, moet bij de formulering en presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en inzicht dat redelijkerwijs van deze bedieners kan worden verwacht.
1.7.4.2. Inhoud van de gebruiksaanwijzing
1. De gebruiksaanwijzing moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
de firmanaam en het volledige adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant;
b)
de typeaanduiding van de machine of het verwante product als aangegeven op de machine of het verwante product zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
```

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0)

```text
1.5.9. Trillingen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s die voortvloeien uit door de machines of verwante producten veroorzaakte trillingen tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee de trillingen kunnen worden verminderd, in het bijzonder bij de bron.
Voor de beoordeling van de waarde van de geproduceerde trillingen kan worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines en verwante producten.
1.5.10. Straling
De ongewenste emissie van straling van machines en verwante producten moet worden geëlimineerd of beperkt tot een niveau dat geen schadelijke gevolgen heeft voor personen.
De emissie van functionele ioniserende straling moet worden beperkt tot het laagste niveau dat toereikend is voor de goede werking van machines en verwante producten tijdens de installatie, de werking en de reiniging ervan. In geval van risico’s moeten de nodige beschermingsmaatregelen worden genomen.
De emissie van functionele niet-ioniserende straling die tijdens de installatie, werking of reiniging vrijkomt, moet worden beperkt tot een niveau dat geen schadelijke gevolgen heeft voor personen.
1.5.11. Uitwendige straling
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat uitwendige straling de werking ervan niet kan verstoren.
1.5.12. Laserstraling
Bij gebruik van laserapparatuur moeten de volgende voorschriften in acht worden genomen:
a)
laserapparatuur op machines en verwante producten moet zodanig zijn ontworpen en gebouwd dat geen onopzettelijke straling kan vrijkomen;
b)
laserapparatuur op machines en verwante producten moet zodanig zijn beveiligd dat noch nuttige straling, noch straling door reflectie of diffusie, noch secundaire straling schade aan de gezondheid toebrengt;
c)
optische apparatuur voor de waarneming of afstelling van laserapparatuur op machines en verwante producten moet van dien aard zijn dat de vrijkomende laserstraling geen risico voor de gezondheid oplevert.
1.5.13. Uitstoot van gevaarlijke materialen en stoffen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat het risico op inademing, inslikken en contact met de huid, ogen en slijmvliezen van en doordringing van de huid door de gevaarlijke materialen en stoffen die zij produceren, wordt vermeden.
Indien dergelijke gevaren niet kunnen worden geëlimineerd, moeten machines en verwante producten zijn uitgerust met voorzieningen om gevaarlijke materialen en stoffen op te vangen, af te vangen, af te zuigen, neer te slaan door waterverneveling, te filteren of met een andere, even doeltreffende methode te behandelen.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ .
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CATEGORIEËN VAN MACHINES EN VERWANTE PRODUCTEN WAARVOOR EEN VAN DE IN ARTIKEL 25, LEDEN 2 EN 3, BEDOELDE PROCEDURES MOET WORDEN GEVOLGD
DEEL A
Categorieën machines en verwante producten waarvoor een procedure als bedoeld in artikel 25, lid 2, moet worden gevolgd
1.
Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
2.
Afschermingen voor verwijderbare mechanische overbrengingssystemen.
3.
Hefbruggen voor voertuigen.
4.
Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
5.
Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
6.
Machines met geïntegreerde, niet onafhankelijk in de handel gebrachte systemen met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen, enkel met betrekking tot die systemen.
DEEL B
Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
1.
De volgende types cirkelzagen (eenbladig of meerbladig) voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2.
Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3.
Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4.
De volgende types lintzagen, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd, lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (context by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4)

```text
Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines of verwante producten waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen van lasten tijdens behandeling daarvan
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico’s in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, bekneld kunnen raken tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of door mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
```

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (cited by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343)

```text
Risico’s in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Die afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting met een door de positie van de drager gecontroleerde vergrendeling van de afscherming, ter voorkoming van:
a)
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn;
b)
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
4.1.3.
Geschiktheid voor het beoogde gebruik
De fabrikant moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van hijs- of hefmachines of verwante producten, waaronder hijs- of hefgereedschappen alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare machines of verwante producten, waaronder bedrijfsklare hijs- of hefgereedschappen, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten.
Wanneer de machines of verwante producten niet kunnen worden gemonteerd in de lokalen van de fabrikant, moeten de nodige maatregelen worden genomen op de plaats van gebruik door de fabrikant. In het tegengestelde geval kunnen zij worden genomen hetzij in de ruimten van de fabrikant hetzij op de plaats van gebruik.
4.2. Eisen voor andere dan met mankracht aangedreven machines of verwante producten
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of het verwante product of de uitrusting ervan worden bestuurd, moeten van het “hold-to-run”-type (besturing waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine of verwant product, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines en verwante producten waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
a)
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
b)
overschrijding van het kantelmoment.
```

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (context by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343)

```text
4.2.3. Door kabels geleide installaties
Draag-, trek- of draag-trekkabels moeten worden gespannen door een tegengewicht of door een inrichting waarmee permanent de spanning kan worden geregeld.
4.3. Informatie en merktekens
4.3.1. Kettingen, kabels en banden
Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant, alsmede de identificatie van het desbetreffende certificaat.
Het hierboven genoemde certificaat moet de volgende minimumgegevens bevatten:
a)
naam en adres van de fabrikant;
b)
een beschrijving van de ketting of kabel met vermelding van:
i)
de nominale afmetingen;
ii)
de uitvoering;
iii)
het fabricagemateriaal;
iv)
elke speciale metallurgische behandeling van het materiaal;
c)
de toegepaste testmethode;
```

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Een verbintenis om de relevante informatie over deze niet voltooide machine door te geven indien de nationale autoriteiten daar een met redenen omkleed verzoek toe doen. Deze verbintenis moet ook een vermelding bevatten van de wijze van doorgifte en moet de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet laten.
8.
Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard.
9.
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
INTERNE PRODUCTIECONTROLE
(Module A)
1.
Met “interne productiecontrole” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 4 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product in kwestie voldoet aan de toepasselijke eisen van deze verordening.
2.
Technische documentatie
De fabrikant moet de technische documentatie opstellen die is beschreven in bijlage IV, deel A.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het vervaardigde verwante product conform is met de in punt 2 bedoelde technische documentatie en met de toepasselijke eisen van deze verordening.
4.
```

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
CE-markering en EU-conformiteitsverklaring
4.1. De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet.
4.2. De fabrikant moet overeenkomstig artikel 21 voor elk model van machine of verwant product een EU-conformiteitsverklaring opstellen en moet deze verklaring, samen met de technische documentatie, tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking houden van de nationale autoriteiten. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
5.
Gemachtigde
De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE VII
EU-TYPEONDERZOEK
(Module B)
1.
Met “EU-typeonderzoek” wordt dat gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de aangemelde instantie het technisch ontwerp van een machine of verwant product onderzoekt om te controleren of de machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet, en zulks attesteert.
2.
Het EU-typeonderzoek moet worden verricht door middel van een beoordeling van de geschiktheid van het technisch ontwerp van de machine of het verwante product via een onderzoek van de technische documentatie, plus een onderzoek van een voor de betrokken productie representatief monster van de machine of het verwante product (productietype).
3.
Aanvraag voor het EU-typeonderzoek
De fabrikant moet een aanvraag voor het EU-typeonderzoek indienen bij een aangemelde instantie van zijn of haar keuze.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
```

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
b)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;
c)
de technische documentatie zoals beschreven in bijlage IV, deel A;
d)
toegang tot de voor de geplande productie representatieve monsters van de machine of het verwante product. De aangemelde instantie kan meer exemplaren verlangen als dit voor het testprogramma nodig is. Voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, moeten monsters worden verstrekt die representatief zijn voor het hele gamma van verschillende gebruikers, terwijl voor machines en verwante producten die individueel zijn vervaardigd om te voldoen aan de bijzondere behoeften van een individuele gebruiker, een basismodel moet worden verstrekt.
4.
EU-typeonderzoek
De aangemelde instantie moet de volgende handelingen verrichten:
a)
de technische documentatie onderzoeken om te beoordelen of het technisch ontwerp van de machine of het verwante product geschikt is. Bij dat onderzoek hoeft geen rekening te worden gehouden met bijlage IV, deel A, tweede alinea, punten h) en l);
b)
voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, de beschrijving van de maatregelen onderzoeken om te beoordelen of zij toereikend zijn;
c)
controleren of de monsters in overeenstemming met de technische documentatie zijn vervaardigd en vaststellen welke elementen overeenkomstig de toepasselijke bepalingen van de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties zijn ontworpen, alsook welke elementen zijn ontworpen overeenkomstig andere technische specificaties;
d)
de nodige onderzoeken en tests verrichten of laten verrichten om, wanneer de fabrikant ervoor heeft gekozen de oplossingen uit de desbetreffende geharmoniseerde normen of de gemeenschappelijke specificaties die de Commissie overeenkomstig artikel 20, lid 3, heeft vastgesteld, toe te passen, te controleren of deze op de juiste wijze zijn toegepast;
e)
de nodige onderzoeken en tests verrichten of laten verrichten om, ingeval de oplossingen uit de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet zijn toegepast, te controleren of de door de fabrikant gekozen oplossingen, met inbegrip van oplossingen uit andere technische specificaties, aan de desbetreffende essentiële gezondheids- en veiligheidseisen voldoen en correct zijn toegepast.
5.
```

### eu-machinery-regulation-2023-1230 p-ca75f58fe122a5869e3a4a0d (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Artikel 23
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
Artikel 24
Voorschriften voor het aanbrengen van de CE-markering op machines en verwante producten
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine of het verwante product aangebracht. Indien dit door de aard van de machine of het verwante product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking en in de documenten die de machine of het verwante product vergezellen.
2.
De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt.
3.
Wanneer de conformiteit van een machine of verwant product wordt beoordeeld volgens de conformiteitsbeoordelingsprocedure als bedoeld in artikel 25, lid 2, punten a), b) en c), en artikel 25, lid 3, punten b), c) en d), wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die bij die procedure betrokken is.
Het identificatienummer van die aangemelde instantie wordt aangebracht door die instantie zelf, dan wel door de fabrikant of diens gemachtigde overeenkomstig de instructies van de aangemelde instantie.
4.
Na de CE-markering en in voorkomend geval het identificatienummer van de aangemelde instantie, kan een pictogram of een ander teken dat een bijzonder risico of gebruik aanduidt, worden aangebracht.
5.
De lidstaten bouwen voort op bestaande mechanismen om te zorgen voor een juiste toepassing van de voorschriften inzake de CE-markering en nemen passende maatregelen tegen oneigenlijk gebruik van die markering.
HOOFDSTUK IV
CONFORMITEITSBEOORDELING
```

### eu-machinery-regulation-2023-1230 p-204768b46726578da6f94b94 (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
Artikel 25
Conformiteitsbeoordelingsprocedures voor machines en verwante producten
1.
Fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen passen een van de in de leden 2, 3 en 4 genoemde conformiteitsbeoordelingsprocedures toe.
2.
Als de categorie machines of verwante producten in bijlage I, deel A, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
b)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
c)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
3.
Als de machine of het verwante product in bijlage I, deel B, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
interne productiecontrole (module A) als vastgesteld in bijlage VI;
b)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
c)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
```

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-341b9466-a601-443e-9f40-148c1c495a88)

```text
1.1.8. Zitplaatsen
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine of het verwante product uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine of het verwante product uitmaakt, moet op de machine of het verwante product een zitplaats zijn aangebracht.
De zitplaats moet de bediener de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine of het verwante product aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een antislip-bekleding.
1.1.9. Bescherming tegen corruptie
De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat de verbinding ervan met een ander apparaat, via een functie van het aangesloten apparaat zelf of via een apparaat op afstand dat communiceert met de machine of het verwante product, niet tot een gevaarlijke situatie leidt.
Een hardwarecomponent die een signaal of gegevens uitzendt die relevant zijn voor aansluiting op of toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product met de relevante essentiële veiligheids- en gezondheidseisen, moet zodanig ontworpen zijn dat deze afdoende beschermd is tegen al dan niet opzettelijke corruptie. De machine of het verwante product moet bewijzen verzamelen van al dan niet rechtmatige ingrepen in de bovenvermelde hardwarecomponent indien deze relevant zijn voor de aansluiting op of de toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product.
Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie.
De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken.
De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen.
1.2. Besturingssystemen
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan.
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat:
a)
zij, gezien de omstandigheden en de risico’s, bestand zijn tegen de voorziene bedrijfsbelasting en tegen al dan niet voorziene invloeden van buitenaf, met inbegrip van redelijkerwijs voorzienbare kwaadwillige pogingen van derden die tot een gevaarlijke situatie leiden;
b)
een storing in de hardware of de besturingslogica niet tot een gevaarlijke situatie leidt;
c)
```

### eu-machinery-regulation-2023-1230 p-408fbc5a955f22c12f08ff08 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-341b9466-a601-443e-9f40-148c1c495a88)

```text
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden;
d)
de grenzen van de veiligheidsfuncties moeten worden vastgesteld in het kader van de risicobeoordeling door de fabrikant, en er geen wijzigingen mogelijk zijn aan de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook niet in de leerfase van de machine of het verwante product, indien dergelijke wijzigingen tot een gevaarlijke situatie zouden kunnen leiden;
e)
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden;
f)
het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet.
De besturingssystemen van machines en verwante producten met volledig of gedeeltelijk zelfontwikkelend gedrag of volledig of gedeeltelijk zelfontwikkelende logica die zijn ontworpen om met verschillende niveaus van autonomie te werken, zijn zodanig ontworpen en gebouwd dat:
a)
zij de machine of het verwante product geen handelingen laten uitvoeren buiten zijn vastgelegde taak en bewegingsruimte;
b)
gegevens worden geregistreerd over het veiligheidsgerelateerde besluitvormingsproces voor op software gebaseerde veiligheidssystemen die veiligheidsfuncties waarborgen, met inbegrip van veiligheidscomponenten, nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, en dat dergelijke gegevens gedurende één jaar na de verzameling ervan worden bewaard, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet;
c)
het te allen tijde mogelijk is de machine of het verwante product te corrigeren om de intrinsieke veiligheid ervan te handhaven.
De volgende punten verdienen bijzondere aandacht:
a)
de machine of het verwante product mag niet onverwacht starten;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties zou kunnen leiden;
c)
```

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-313791f8-55f8-4d16-b1a3-2c22894d4380)

```text
wijzigingen van de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook in de leerfase van de machine of het verwante product, moeten worden voorkomen indien dergelijke wijzigingen tot gevaarlijke situaties zouden kunnen leiden;
d)
het stopzetten van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
e)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
f)
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
g)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een opdracht tot stopzetten geven;
h)
de veiligheidsgerelateerde elementen van het besturingssysteem gelden op een coherente wijze voor een samenstel van machines of verwante producten, of deels voltooide machines of een combinatie daarvan.
In het geval van draadloze besturing mag een storing in de communicatie of verbinding of een gebrekkige verbinding niet tot een gevaarlijke situatie leiden.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
a)
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen;
b)
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan gebeuren;
c)
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect;
```

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

```text
“blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
“bediener”: persoon die een machine of een verwant product installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
“risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel dat of een aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
“afscherming”: een onderdeel van een machine of een verwant product dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
“beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
“beoogd gebruik”: gebruik van een machine of een verwant product overeenkomstig de informatie in de gebruiksaanwijzing;
i)
“redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine of een verwant product op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
DEEL B
Algemene beginselen
1. De fabrikant van een machine of een verwant product moet ervoor zorgen dat een risicobeoordeling wordt uitgevoerd om na te gaan welke essentiële veiligheids- en gezondheidseisen op die machine of op dat verwant product van toepassing zijn. Bij het ontwerpen en bouwen van de machine of het verwante product wordt vervolgens rekening gehouden met de resultaten van deze risicobeoordeling om gevaren weg te nemen of, indien dat niet mogelijk is, alle relevante risico’s tot een minimum te beperken.
Via het herhalen van in de eerste alinea bedoelde risicobeoordeling en -beperking moet de fabrikant:
a)
de grenzen van de machine of het verwante product bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan;
b)
```

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

```text
nagaan welke gevaren door de machine of het verwante product kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn;
c)
de risico’s inschatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat het letsel of de aantasting zich voordoet;
d)
de risico’s beoordelen teneinde, overeenkomstig de doelstelling van deze verordening, te bepalen of risicoreductie vereist is;
e)
de gevaren wegnemen of de aan deze gevaren verbonden risico’s verminderen door de toepassing van beschermingsmaatregelen in de in punt 1.1.2, b), vastgestelde volgorde.
De risicobeoordeling en de risicoreductie omvatten de gevaren die tijdens de levenscyclus van de machine of het verwante product zouden kunnen optreden en die, op het moment dat de machine of het verwante product in de handel wordt gebracht, voorzienbaar zijn, omdat het de beoogde ontwikkeling betreft van het volledig of gedeeltelijk zelfontwikkelende gedrag of de volledig of gedeeltelijk zelfontwikkelende logica van de machine of het verwante product dat ontworpen is om met variërende niveaus van autonomie te functioneren. De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d).
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid die zijn vastgesteld in punt 1.1.2 en de voorschriften inzake markering van machines en verwante producten als bedoeld in punt 1.7.3 en inzake de gebruiksaanwijzing als bedoeld in punt 1.7.4 gelden echter in alle gevallen.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd.
4. Deze bijlage bestaat uit zes hoofdstukken. Het eerste hoofdstuk heeft een algemene werkingssfeer en is van toepassing op alle machines en verwante producten. De andere hoofdstukken betreffen bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle relevante essentiële veiligheids- en gezondheidseisen is voldaan. Bij het ontwerpen van een machine of een verwant product worden de eisen van het eerste hoofdstuk en de eisen van één of meer andere hoofdstukken in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines of verwante producten als bedoeld in punt 2.4.
5. Deze algemene beginselen zijn van toepassing op de risicobeoordeling die door de fabrikant van niet voltooide machines wordt verricht.
1. ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN
1.1. Algemeen
1.1.1. Toepasbaarheid
De verplichtingen uit hoofde van de essentiële veiligheids- en gezondheidseisen zijn van toepassing op niet voltooide machines, voor zover die eisen relevant zijn.
De relevante eisen met betrekking tot niet voltooide machines hebben geen betrekking op de eisen waaraan alleen kan worden voldaan op het moment dat de niet voltooide machine wordt ingebouwd. De in punt 1.1.2 vastgestelde beginselen van geïntegreerde veiligheid zijn echter in alle gevallen van toepassing.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat zij geschikt zijn voor hun functie, en bediend, afgesteld en onderhouden kunnen worden zonder dat personen aan een risico worden blootgesteld, waarbij niet alleen rekening wordt gehouden met de omstandigheden tijdens het beoogde gebruik, maar ook met redelijkerwijs voorzienbaar verkeerd gebruik. De beschermingsmaatregelen zijn erop gericht elk risico gedurende de te verwachten levensduur van de machine of het verwante product, met inbegrip van de fasen van het vervoer, het monteren, het ontmantelen, de buitenbedrijfstelling en de sloop, uit te sluiten.
```

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-350e4c06-2e51-4098-967e-f8b784f0ded1, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

```text
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant de volgende beginselen toepassen, in de aangeduide volgorde:
i)
de gevaren wegnemen, of, indien dat niet mogelijk is, de risico’s tot een minimum beperken (veiligheid in het ontwerp en de bouw van de machine of het verwante product integreren);
ii)
de noodzakelijke beschermingsmaatregelen treffen voor risico’s die niet kunnen worden uitgesloten;
iii)
de gebruikers informeren over de restrisico’s ten gevolge van een tekortkoming van de getroffen beschermingsmaatregelen, aangeven of een bijzondere opleiding vereist is en aangeven of en wanneer het nodig is om persoonlijke beschermingsmiddelen te verstrekken.
c)
Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden. De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt.
d)
Bij ontwerp en bouw van machines of verwante producten moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of voorzienbaar gebruik van persoonlijke beschermingsmiddelen.
e)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat de gebruiker de veiligheidsfuncties in voorkomend geval kan testen. De machine of het verwante product moet worden geleverd met alle speciale uitrusting en toebehoren en, in voorkomend geval, met een beschrijving van specifieke functionele testprocedures die essentieel zijn om die machine of dat product veilig te kunnen testen, afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen die zijn gebruikt om een machine of een verwant product te bouwen of producten die zijn gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de gezondheid of de veiligheid van personen opleveren. Met name bij het gebruik van fluïda moeten machines en verwante producten ontworpen en gebouwd zijn om risico’s als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
Machines en verwante producten moeten worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
Een machine of een verwant product moet zodanig ontworpen en gebouwd zijn dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde onderdelen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting voorzien zijn; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
```

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (context by lk-341b9466-a601-443e-9f40-148c1c495a88)

```text
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:
a)
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners;
b)
het vermijden van de noodzakelijkheid van veeleisende werkhoudingen of bewegingen en van krachtinspanningen die de capaciteit van de bediener te boven gaan;
c)
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen;
d)
het vermijden dat de machine het werktempo bepaalt;
e)
het vermijden dat langdurige concentratie is vereist;
f)
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners, ook met betrekking tot een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken;
g)
waar relevant, het aanpassen van een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken om adequaat en passend te reageren op mensen (bijvoorbeeld verbaal via woorden en non-verbaal door middel van gebaren, gezichtsuitdrukkingen of lichaamsbewegingen) en om haar of zijn geplande handelingen (bijvoorbeeld wat de machine of het verwant product gaat doen en waarom) op begrijpelijke wijze aan de bedieners mee te delen.
1.1.7. Bedienerspost
De bedienerspost moet zodanig ontworpen en gebouwd zijn dat ieder risico door uitlaatgassen of zuurstofgebrek wordt vermeden.
Indien de machine of het verwante product bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico’s voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine of het verwante product zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
```

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-350e4c06-2e51-4098-967e-f8b784f0ded1)

```text
1.1.5. Ontwerp van een machine of een verwant product om het hanteren ervan gemakkelijker te maken
Een machine of een verwant product of elk van de componenten daarvan moet:
a)
veilig kunnen worden gehanteerd en vervoerd;
b)
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine of het verwante product of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen en mag er geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine of het verwante product of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van een machine of een verwant product of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet ervoor worden gezorgd dat de machine of het verwante product of elk samenstellend deel:
a)
voorzien is van bevestigingspunten voor een hefinrichting, of
b)
zodanig is ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
c)
een vorm heeft die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer een machine of een verwant product of een van de samenstellende delen daarvan met de hand wordt verplaatst, moet deze/dit:
a)
gemakkelijk verplaatsbaar zijn, of
b)
uitgerust zijn om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines of verwante producten die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
```

### eu-machinery-regulation-2023-1230 p-175441637636aa3749e2e1e0 (context by lk-350e4c06-2e51-4098-967e-f8b784f0ded1)

```text
energieopnemende buffers, met niet-lineaire karakteristiek of met terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits en als vanginrichtingen gebruikt;
g)
veiligheidsschakelaars met elektronische componenten.
18. Software voor de werking van veiligheidsfuncties.
19. Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
20. Filtersystemen die bestemd zijn om in machinecabines te worden ingebouwd om bedieners of andere personen te beschermen tegen gevaarlijke materialen en stoffen waaronder gewasbeschermingsmiddelen, en filters voor dergelijke filtersystemen.
BIJLAGE III
ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN BETREFFENDE HET ONTWERP EN DE BOUW VAN MACHINES EN VERWANTE PRODUCTEN
DEEL A
Definities
Voor de toepassing van deze bijlage wordt verstaan onder:
a)
“gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
“gevarenzone”: zone in en/of rondom een machine of een verwant product waarin een persoon blootstaat aan gevaar voor zijn of haar veiligheid of gezondheid;
c)
```

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (cited by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
Indien er ondanks de aanwezigheid van dergelijke voorzieningen een risico op ontsporing of op een defect aan een geleiding of loopspoor blijft bestaan, moeten er voorzieningen zijn die verhinderen dat uitrustingen, componenten of lasten vallen of dat de machine kantelt.
4.1.2.3. Mechanische sterkte
Machines en verwante producten, waaronder hijs- of hefgereedschappen en de componenten ervan, moeten bestand zijn tegen de belastingen waaraan zij tijdens hun levensduur in en eventueel buiten bedrijf en in alle mogelijke desbetreffende configuraties worden onderworpen onder de aangegeven installatie- en bedrijfsomstandigheden, waarbij in voorkomend geval rekening wordt gehouden met de effecten van klimatologische omstandigheden en door personen uitgeoefende krachten. Aan deze eis moet ook gedurende het vervoer, het monteren en het demonteren worden voldaan.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat er, rekening houdend met het beoogde gebruik en redelijkerwijs voorzienbaar verkeerd gebruik, geen defecten ten gevolge van moeheid of slijtage optreden.
De keuze van de gebruikte materialen moet zijn afgestemd op de verwachte gebruiksomstandigheden, met name waar het gaat om corrosie, slijtage, schokken, extreme temperaturen, moeheid, broosheid, straling en veroudering.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat zij de overbelasting waaraan zij bij statische test worden blootgesteld, zonder blijvende vervorming of kennelijk defect kunnen doorstaan. Bij de berekeningen van de sterkte moet worden gebruikgemaakt van de waarden van de statische-testcoëfficiënt, die zodanig wordt gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Die coëfficiënt heeft in de regel de volgende waarden:
a)
met fysieke kracht bediende machines of verwante producten, waaronder hijs- of hefgereedschappen: 1,5;
b)
andere machines of verwante producten: 1,25.
De machines of de verwante producten moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische test, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-testcoëfficiënt, kunnen doorstaan. Deze dynamische-testcoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1. Deze tests worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine of het verwante product meerdere gelijktijdige bewegingen toelaat, moeten de tests worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd.
4.1.2.4. Schijven, trommels, rollen, kabels en kettingen
De diameter van de schijven, trommels en rollen moet zijn afgestemd op de afmetingen van de kabels of kettingen waarmee zij kunnen worden uitgerust.
De trommels en schijven moeten zodanig zijn ontworpen, gebouwd en aangebracht dat de kabels of kettingen waarmee zij zijn uitgerust, kunnen oprollen zonder dat zij er zijdelings aflopen.
De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast.
De gebruikscoëfficiënt van het geheel van kabel en uiteinden wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 5.
De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4.
Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende tests verrichten of laten verrichten.
4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan
Bij de bepaling van de afmetingen van de hijs- of hefgereedschappen en de componenten ervan moet rekening zijn gehouden met moeheids- en verouderingsverschijnselen over een met de beoogde levensduur overeenkomend aantal bedrijfscycli onder de voor de aangegeven toepassing gespecificeerde bedrijfsomstandigheden.
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (cited by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van het zwakste deel, het aantal delen en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk van de in de punten a) tot en met d) genoemde typen onderdelen de passende tests verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine of het verwante product waarop zij zijn aangebracht, veilig blijft.
a)
Machines of verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van de componenten ervan binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval van tevoren aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
```

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

```text
een lichtsignaleringssysteem dat is afgestemd op de voorziene gebruiksomstandigheden; deze laatste eis is niet van toepassing op machines en verwante producten die uitsluitend voor ondergrondse werkzaamheden zijn bestemd en die geen elektriciteit verbruiken;
c)
indien nodig, een aangepaste verbinding tussen de aanhanger en de machine of het verwante product om de signalen te doen werken.
Wanneer bij gebruik van op afstand bestuurde machines of verwante producten onder normale gebruiksomstandigheden personen gevaar lopen op botsingen of beknellingen, moeten deze machines van passende middelen zijn voorzien om hun bewegingen te signaleren of van middelen om personen tegen die risico’s te beschermen. Dit geldt ook voor machines en verwante producten waarvan het gebruik een systematische herhaling van voor- en achteruitbewegingen op één lijn impliceert en wanneer de bestuurder geen rechtstreeks zicht heeft op de zone achter de machine.
Machines en verwante producten moeten zodanig gebouwd zijn dat een ongewilde buitendienststelling van de waarschuwings- en signaleringsinrichtingen onmogelijk is. Als dit met het oog op de veiligheid noodzakelijk is, moeten deze inrichtingen zijn uitgerust met middelen aan de hand waarvan men kan opmaken of alles goed functioneert en die de bediener opmerkzaam maken op elk defect.
Indien de bewegingen van een machine of bijbehorend gereedschap bijzondere gevaren met zich meebrengen, moet op de machine een opschrift zijn aangebracht dat op voldoende afstand leesbaar is voor iemand die de machine nadert en hem of haar in verband met zijn of haar veiligheid verbiedt zich tijdens de werkzaamheden in de nabijheid van de machine te begeven.
3.6.2. Merktekens
1) Machines en verwante producten moeten goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
het nominale vermogen uitgedrukt in kilowatt (kW);
b)
de massa van de meest gangbare configuratie uitgedrukt in kilogram (kg).
2) Daarnaast moeten machines en verwante producten in voorkomend geval goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
de voorziene maximale trekkracht op de trekhaak, uitgedrukt in Newton (N);
b)
de voorziene maximale verticale belasting op de trekhaak, uitgedrukt in Newton (N).
3.6.3. Gebruiksaanwijzing
3.6.3.1. Trillingen
In de gebruiksaanwijzing moeten de volgende gegevens worden vermeld betreffende de trillingen, uitgedrukt als versnelling (m/s2), die door de machine of het verwante product worden doorgegeven aan het hand-armstelsel dan wel aan het gehele lichaam:
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (cited by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4)

```text
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;
d)
de onzekerheid van de metingen.
Deze waarden moeten voor de betrokken machine of het betrokken verwante product daadwerkelijk worden gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat representatief is voor de te vervaardigen machine of het te vervaardigen verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm moeten worden beschreven.
3.6.3.2. Multifunctioneel gebruik
De gebruiksaanwijzing van een machine die of verwant product dat afhankelijk van de gebruikte uitrusting voor verschillende gebruiksdoeleinden geschikt is, en de gebruiksaanwijzing van verwisselbare uitrustingsstukken moeten de noodzakelijke gegevens bevatten om de eigenlijke machine of het eigenlijke verwante product en de verwisselbare uitrustingsstukken die erop kunnen worden gemonteerd, zonder gevaar te kunnen monteren en gebruiken.
3.6.3.3. Autonome mobiele machines of verwante producten
In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld.
4. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE AAN HIJS- OF HEFVERRICHTINGEN VERBONDEN RISICO’S TE VERHELPEN
Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
4.1. Algemeen
4.1.1.
Voor de toepassing van punt 4.1. wordt verstaan onder:
```

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (cited by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-719298bb-6914-4ca5-a449-b68b27d4d714)

```text
a)
“hijs- of hefverrichting”: verplaatsing van ladingseenheden bestaande uit goederen en/of personen waarbij op een bepaald moment een verandering van niveau vereist is;
b)
“geleide last”: last waarvan de volledige verplaatsing gebeurt langs starre of soepele geleiders waarvan de plaats in de ruimte door vaste punten wordt bepaald;
c)
“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;
d)
“testcoëfficiënt”: rekenkundige verhouding tussen de last die voor de statische of dynamische test van de machine of het verwante product of het hijs- of hefgereedschap wordt gebruikt, en de maximale werklast die respectievelijk op de machine of het verwante product of het hijs- of hefgereedschap is aangegeven;
e)
“statische test”: test waarbij de machine of het verwante product of het hijs- of hefgereedschap eerst wordt geïnspecteerd, waarbij daarop vervolgens een kracht wordt uitgeoefend overeenkomende met de maximale werklast vermenigvuldigd met de passende statische testcoëfficiënt, en waarbij de machine of het gereedschap nadat de uitoefening van de kracht is stopgezet, opnieuw wordt geïnspecteerd om te verifiëren of er geen schade is opgetreden;
f)
“dynamische test”: test waarbij de machine of het verwante product in alle mogelijke configuraties in werking wordt gesteld met de maximale werklast vermenigvuldigd met de juiste dynamische-testcoëfficiënt, waarbij rekening wordt gehouden met het dynamische gedrag van de hijs- of hefmachine teneinde de goede werking ervan te verifiëren;
g)
“drager”: gedeelte van de machine of het verwante product dat de personen en/of goederen draagt.
4.1.2.
Beveiliging tegen mechanische risico’s
4.1.2.1. Risico’s door onvoldoende stabiliteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de overeenkomstig punt 1.3.1 vereiste stabiliteit in en buiten bedrijf gehandhaafd blijft, met inbegrip van alle stadia van het vervoer, het monteren en het ontmantelen, bij voorzienbare defecten van componenten en ook tijdens de tests die overeenkomstig de gebruiksaanwijzing worden verricht. De fabrikant gebruikt hiertoe de passende verificatiemethoden.
4.1.2.2. Machines en verwante producten die zich over geleide rails en loopsporen bewegen
De machine of het verwante product moet uitgerust zijn met voorzieningen die inwerken op de geleiding of loopsporen om ontsporing te voorkomen.
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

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

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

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

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-395543f0-7531-4e06-809b-1ba081b26f72, lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-395543f0-7531-4e06-809b-1ba081b26f72, lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-395543f0-7531-4e06-809b-1ba081b26f72, lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (context by lk-395543f0-7531-4e06-809b-1ba081b26f72)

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

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (cited by lk-395543f0-7531-4e06-809b-1ba081b26f72)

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

### eu-clp-regulation-1272-2008 p-93d9ad5b93252d10a0390712 (context by lk-395543f0-7531-4e06-809b-1ba081b26f72)

```text
Artikel 19
Gevarenpictogrammen
1. Het etiket bevat de van toepassing zijnde gevarenpictogrammen, bedoeld om specifieke informatie over het desbetreffende gevaar te verstrekken.
2. Onverminderd artikel 33, voldoen de gevarenpictogrammen aan de voorschriften van bijlage I, punt 1.2.1, en bijlage V.
3. Het gevarenpictogram voor elke specifieke indeling is aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-b532059e6d54b9b4ddcafe63 (context by lk-3cea8cff-72ff-411d-aee3-510ad9193933)

```text
Art. 6. § 1. Begeleiding door een politiedienst is verplicht :
1° voor het rijden in tegengestelde zin van het verkeer op openbare wegen waar de toegelaten maximumsnelheid meer dan 70 km per uur bedraagt;
2° voor het oversteken van de opening in de middenberm van een autosnelweg of van een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee zijn bestemd voor elke rijrichting;
3° als tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid meer dan 70 km per uur bedraagt;
4° om een brug over te rijden op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee zijn bestemd voor elke richting en waarop de maximaal toegelaten snelheid hoger is dan 70 km per uur, als de vergunning een overschrijding van maximaal 5 km per uur voorschrijft.
§ 2. De modaliteiten van de begeleiding worden bepaald door de betrokken politiedienst.
De aanvraag tot begeleiding wordt minstens vier werkdagen voor het vertrek van het vervoer ingediend bij de betrokken politiedienst. Bij de aanvraag is altijd een kopie gevoegd van het eerste blad van de vergunning.
Als de voorgestelde uurregeling door de gebruiker niet kan worden gerespecteerd, brengt hij de betrokken politiedienst onmiddellijk daarvan op de hoogte. Als de begeleiding niet dezelfde dag kan worden gereorganiseerd, is een nieuwe aanvraag nodig en wordt het vervoer uitgesteld.
Afdeling 2. [1 - Begeleiding door een begeleidingsonderneming]1
----------
(1)<BVR 2020-10-30/20, art. 36, 003; Inwerkingtreding : 01-04-2022>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-d29ffd2058d82c605b74d2fb (cited by lk-3cea8cff-72ff-411d-aee3-510ad9193933)

```text
Art. 6/1. [1 In de gevallen en onder de voorwaarden, vermeld in artikel 7 van dit besluit, mag de begeleiding van het uitzonderlijk vervoer alleen worden uitgevoerd door een onderneming die voldoet aan al de volgende voorwaarden:
1° ze is erkend als begeleidingsonderneming uitzonderlijk vervoer conform het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer of beschikt over een gelijkwaardige erkenning uit een ander gewest;
2° ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;
3° ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit.]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022>
Onderafdeling 2. [1 Begeleidingsvoertuigen]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 38, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-fffbe15065f518d591668aab (context by lk-3cea8cff-72ff-411d-aee3-510ad9193933)

```text
Art. 7. § 1. Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden :
1° de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
2° de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;
3° de massa is groter dan 90,000 ton.
Het begeleidingsvoertuig rijdt vooraan in het konvooi. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, rijdt het begeleidingsvoertuig achteraan.
§ 2. Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;
2° de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;
3° de hoogte is groter dan 4,80 meter;
4° de massa is groter dan 180,000 ton;
5° het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6, § 1;
6° tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
7° het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt.
Een begeleidingsvoertuig rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen beide begeleidingsvoertuigen achteraan rijden.
§ 3. Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 40,00 meter;
2° de breedte is groter dan 5,00 meter;
3° het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen.
Een van de begeleidingsvoertuigen rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen de drie begeleidingsvoertuigen achteraan rijden.
§ 4. In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
```

### eu-machinery-regulation-2023-1230 p-0cda06421fee36a750866d1a (context by lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

```text
1.3.9. Risico’s in verband met niet-gecontroleerde bewegingen
Wanneer een deel van een machine of verwant product tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen worden voorkomen of dusdanig geschieden dat zij geen gevaar vormt.
1.4. Vereiste kenmerken van afschermingen en beveiligingsinrichtingen
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
a)
moeten stevig in elkaar zitten;
b)
moeten stevig op hun plaats worden gehouden;
c)
mogen geen nieuwe gevaren met zich meebrengen;
d)
mogen niet gemakkelijk omzeild of buiten werking gesteld kunnen worden;
e)
moeten ver genoeg van de gevarenzone verwijderd zijn;
f)
dienen het zicht op de werkzaamheden zo min mogelijk te belemmeren; en
g)
moeten essentiële werkzaamheden met betrekking tot de installatie en/of vervanging van apparatuur alsmede onderhoudswerkzaamheden mogelijk maken door de toegang te beperken tot uitsluitend het gedeelte waar de werkzaamheden moeten worden verricht, indien mogelijk zonder dat de afscherming hoeft te worden verwijderd of de beveiligingsinrichting hoeft te worden uitgeschakeld.
Afschermingen moeten bovendien, voor zover mogelijk, bescherming bieden tegen vallende of uitgeworpen materialen of voorwerpen, alsook tegen emissies die door machines of verwante producten worden uitgestoten.
```

### eu-machinery-regulation-2023-1230 p-2447fa01fa269b432e343afd (cited by lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

```text
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of met de machine of het verwante product verbonden blijven.
Waar mogelijk moet ervoor worden gezorgd dat afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met vergrendeling
Beweegbare afschermingen met vergrendeling moeten:
a)
wanneer zij geopend zijn, zoveel mogelijk met de machine of het verwante product verbonden blijven; en
b)
zodanig worden ontworpen en gebouwd dat zij enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met vergrendeling moeten vergezeld gaan van een vergrendelinrichting die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat die afscherming gesloten is; en
b)
een stopopdracht geeft wanneer die afscherming niet langer gesloten is.
Indien de bediener de gevarenzone kan bereiken voordat het risico dat uit de gevaarlijke functies van de machine of het verwante product voortvloeit, is geweken, moeten de beweegbare afschermingen niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat de afscherming gesloten en vergrendeld is; en
b)
```

### eu-machinery-regulation-2023-1230 p-43e3ec30a5b3d1ae82176111 (context by lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

```text
ervoor zorgt dat de afscherming gesloten en vergrendeld blijft totdat het risico op verwonding door de gevaarlijke functies van de machine of het verwante product is geweken.
Beweegbare afschermingen met vergrendeling moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de gevaarlijke functies van de machine of het verwante product verhindert of deze functies tot stilstand brengt.
1.4.2.3. Afstelbare afschermingen die de toegang beperken
Afstelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
a)
afhankelijk van de aard van de te verrichten werkzaamheden, handmatig of automatisch kunnen worden afgesteld; en
b)
gemakkelijk kunnen worden afgesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en in het bedieningssysteem worden ingebouwd dat:
a)
bewegende delen niet in werking kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
b)
bewegende delen niet door personen kunnen worden bereikt terwijl zij bewegen; en
c)
het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de bewegende delen verhindert of de bewegende delen tot stilstand brengt.
De beveiligingsinrichtingen mogen alleen met een opzettelijke handeling kunnen worden ingesteld.
1.5. Risico’s in verband met andere gevaren
1.5.1. Stroomvoorziening
Indien machines of verwante producten een stroomvoorziening hebben, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4643e0f7-3729-460d-ae2a-71817fdfd129, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### eu-machinery-regulation-2023-1230 p-099f6435f87df3156bc8e3cc (cited by lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

```text
b)
de maximale werklast.
BIJLAGE IV
Technische documentatie
DEEL A
Technische documentatie voor machines en verwante producten
De technische documentatie moet de middelen specificeren die de fabrikant heeft gebruikt om ervoor te zorgen dat de machine of het verwante product voldoet aan de in bijlage III vastgestelde toepasselijke essentiële gezondheids- en veiligheidseisen.
De technische documentatie moet minimaal de volgende elementen omvatten:
a)
een volledige beschrijving van de machine of het verwante product en van het beoogde gebruik ervan;
b)
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de machine of het verwante product van toepassing zijn;
ii)
de beschrijving van de beschermende maatregelen die zijn uitgevoerd om aan alle toepasselijke gezondheids- en veiligheidseisen te voldoen en, in voorkomend geval, informatie over de restrisico’s in verband met de machine of het verwante product;
c)
ontwerp- en fabricagetekeningen, alsmede schema’s van de machine of het verwante product en van de onderdelen, subassemblages en circuits;
d)
de beschrijvingen en toelichtingen die nodig zijn voor het begrijpen van de in punt c) bedoelde tekeningen en schema’s en van de werking van de machine of het verwante product;
```

### eu-machinery-regulation-2023-1230 p-acca3c8ff7457f5ab7b6d0d9 (context by lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

```text
e)
de referenties van de geharmoniseerde normen als bedoeld in artikel 20, lid 1, of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke technische specificaties die zijn toegepast bij het ontwerp en de vervaardiging van de machine of het verwante product. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de technische documentatie worden gespecificeerd welke delen zijn toegepast;
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de machine of het verwante product heeft gebruikt om de overeenstemming van de machine of het verwante product met de ontwerpspecificaties te garanderen;
i)
een kopie van de in punt 1.7.4 van bijlage III vermelde gebruiksaanwijzing en gegevens;
j)
in voorkomend geval, de EU-inbouwverklaring betreffende niet voltooide machines als vastgesteld in bijlage V, deel B, en de montagehandleiding als beschreven in bijlage XI;
k)
in voorkomend geval, kopieën van de EU-conformiteitsverklaringen van de machines of verwante producten, alsmede van alle producten die vallen onder andere harmonisatiewetgeving van de Unie en die in de machine of het verwante product zijn verwerkt;
l)
in geval van in serie vervaardigde machines of verwante producten, de interne bepalingen die zullen worden toegepast ter waarborging dat de machine of het verwante product in overeenstemming met deze verordening blijft;
m)
de broncode of de programmeerlogica van de veiligheidssoftware om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
n)
voor met sensoren gevoede, op afstand aangedreven of autonome machines of verwante producten, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
```

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-2e08b0506fe2aa93d2aeaca6 (context by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:
1.
De machine of het verwante product (product, type, model, partij of serienummer) of de substantieel gewijzigde machine of het verwante product.
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats.
4.
Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
5.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de machine of het verwante product kan worden getraceerd; deze kan, indien nodig voor de identificatie van de machine of het verwante product, een voldoende duidelijke afbeelding in kleur omvatten).
6.
Het in punt 5 bedoelde voorwerp van de verklaring is in overeenstemming met de volgende harmonisatiewetgeving van de Unie.
7.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de bekendmaking van de referentie van geharmoniseerde normen in het Publicatieblad van de Europese Unie of van de gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-conformiteitsverklaring worden gespecificeerd welke delen werden toegepast.
8.
Indien van toepassing: “De aangemelde instantie … (naam, nummer) … heeft het EU-typeonderzoek (module B) verricht en het certificaat van EU-typeonderzoek … (verwijzing naar dat certificaat) afgegeven, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) of conformiteit op basis van eenheidskeuring (module G) of volledige kwaliteitsborging (module H)”.
9.
Indien van toepassing: “De machine of het verwante product is onderworpen aan de conformiteitsbeoordelingsprocedure op basis van interne productiecontrole (module A)”.
10.
```

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (cited by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
DEEL B
EU-inbouwverklaring betreffende niet voltooide machines nr. … ( 7 )
De inbouwverklaring bevat de volgende gegevens:
1.
Niet voltooide machine (product, type, model, partij of serienummer).
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
4.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de niet voltooide machine kan worden getraceerd: deze kan, indien nodig voor de identificatie van de niet voltooide machine, een voldoende duidelijke afbeelding in kleur omvatten).
5.
Een zin om te verklaren welke essentiële gezondheids- en veiligheidseisen van bijlage III bij Verordening (EU) 2023/1230 van het Europees Parlement en de Raad ( 8 ) toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage IV, deel B, zijn opgesteld, alsmede in voorkomend geval een conformiteitsverklaring van de niet voltooide machine met andere toepasselijke harmonisatiewetgeving van de Unie.
6.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de norm of gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-inbouwverklaring worden gespecificeerd welke delen werden toegepast.
7.
```

### eu-machinery-regulation-2023-1230 p-5cfd5955a831fa874906bf0e (context by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Artikel 21
EU-conformiteitsverklaring van machines en verwante producten
1.
In de EU-conformiteitsverklaring wordt vermeld dat is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-conformiteitsverklaring komt qua structuur overeen met het model in bijlage V, deel A, en bevat de in de desbetreffende modules van de bijlagen VI, VIII, IX en X vermelde elementen. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de machine of het verwante product in de handel wordt gebracht, op de markt wordt aangeboden of in bedrijf wordt gesteld.
3.
Als voor een machine of verwant product uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, wordt met betrekking tot al die handelingen één enkele EU-conformiteitsverklaring opgesteld. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de machine of het verwante product met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-6ce89b4a15961aac8fc30b2b (cited by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Artikel 22
EU-inbouwverklaring van niet voltooide machines
1.
In de EU-inbouwverklaring wordt vermeld dat is aangetoond dat aan de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-inbouwverklaring komt qua structuur overeen met het in bijlage V, deel B, opgenomen model. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de niet voltooide machine in de handel wordt gebracht of op de markt wordt aangeboden.
3.
Als voor een niet voltooide machine uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, bevat de EU-inbouwverklaring een verklaring van overeenstemming met die handelingen. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-inbouwverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de niet voltooide machine met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (cited by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f, lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-407b990c209ca3cb527e7000 (context by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Artikel 12
Gemachtigden
1.
Een fabrikant kan van een product dat binnen het toepassingsgebied van deze verordening valt, kan via een schriftelijk mandaat een gemachtigde aanstellen.
De verplichtingen uit hoofde van artikel 10, lid 1, en artikel 11, lid 1, en de verplichting om de in bijlage IV beschreven technische documentatie op te stellen, maken geen deel uit van het mandaat van de gemachtigde.
2.
Een gemachtigde voert de taken uit die gespecificeerd zijn in het van de fabrikant ontvangen mandaat. De gemachtigde mag uit hoofde van het mandaat ten minste de volgende taken verrichten:
a)
de technische documentatie en de EU-conformiteitsverklaring van machines en verwante producten of de EU-inbouwverklaring van niet voltooide machines gedurende ten minste tien jaar nadat het product in de handel is gebracht ter beschikking van de nationale markttoezichtautoriteiten houden;
b)
een bevoegde nationale autoriteit alle informatie en documentatie verstrekken die nodig zijn om de conformiteit van het product dat binnen het toepassingsgebied van deze verordening valt, aan te tonen, op papier of in digitaal formaat, indien die autoriteit daar een met redenen omkleed verzoek toe doet;
c)
op verzoek van de bevoegde nationale autoriteiten medewerking verlenen aan eventuele getroffen maatregelen om de risico’s van producten die binnen het toepassingsgebied van deze verordening vallen, die onder het mandaat van de gemachtigde vallen weg te nemen.
```

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (context by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2)

```text
Artikel 28
Vernieuwing van de bestuurderskaart
1.
De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt.
2.
Ingeval van vernieuwingen, de autoriteiten van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, verschillen van de autoriteiten die de bestaande kaart hebben afgegeven, en wanneer de autoriteiten van de lidstaat wordt verzocht een door andere autoriteiten afgegeven kaart te vernieuwen, brengen zij de autoriteiten die de bestaande kaart hebben afgegeven op de hoogte van de redenen voor vernieuwing.
3.
Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden.
```

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2)

```text
Artikel 29
Gestolen, verloren of defecte bestuurderskaart
1.
De autoriteit die de kaart afgeeft, houdt een register bij waarin afgegeven, gestolen, verloren en defecte kaarten worden opgetekend, gedurende ten minste de geldigheidstermijn van de kaarten.
2.
Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft. Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden.
3.
Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft.
4.
Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart. Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt.
5.
Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken.
```

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2)

```text
Artikel 30
Wederzijdse erkenning en omwisseling van bestuurderskaarten
1.
De door de lidstaten afgegeven bestuurderskaarten worden onderling erkend.
2.
Ingeval de houder van een door een lidstaat afgegeven geldige bestuurderskaart zijn gewone verblijfplaats in een andere lidstaat vestigt, kan hij verzoeken zijn kaart om te wisselen tegen een gelijkwaardige bestuurderskaart. De lidstaat die de kaart omwisselt, heeft tot taak na te gaan of de ter omwisseling aangeboden kaart nog geldig is.
3.
De lidstaat die de kaart omwisselt, zendt de oude kaart met opgave van redenen terug aan de autoriteiten van de lidstaat die de kaart hebben afgegeven.
4.
Wanneer een lidstaat de bestuurderskaart vervangt of omwisselt, wordt die vervanging of omwisseling, en elke latere vervanging of omwisseling geregistreerd in die lidstaat waar de bestuurderskaart voor het eerst is vervangen of omgewisseld.
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2)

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

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98)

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

### eu-clp-regulation-1272-2008 p-cd0ed5b48853f9812d028a62 (cited by lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98)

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

### eu-clp-regulation-1272-2008 p-d1a2936f6e929413b25e034a (context by lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98)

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

### eu-machinery-regulation-2023-1230 p-c3866b07ceaa4a20d95d95b5 (cited by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
5.
Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6.
Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7.
Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8.
Draagbare kettingzaagmachines voor houtbewerking.
9.
Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10.
Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11.
Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12.
De volgende types machines voor ondergrondse werkzaamheden:
12.1.
locomotieven en remwagens;
12.2.
hydraulische wandelondersteuningen.
```

### eu-machinery-regulation-2023-1230 p-554cb1fd2c55719410786eea (context by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
13.
Met de hand geladen vuilniswagens met perssysteem.
14.
Hijs- en hefwerktuigen voor het heffen van personen of van personen en goederen waarbij een gevaar voor een vrije val van meer dan drie meter bestaat.
15.
Beveiligingsinrichtingen voor de detectie van personen.
16.
Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van dit deel bedoelde machines.
17.
Logische eenheden ter verzekering van veiligheidsfuncties.
18.
Kantelbeveiligingsinrichtingen (ROPS).
19.
Constructies ter bescherming tegen vallende voorwerpen (FOPS).
BIJLAGE II
INDICATIEVE LIJST VAN VEILIGHEIDSCOMPONENTEN
1. Afschermingen voor verwijderbare mechanische overbrengingssystemen.
2. Beveiligingsinrichtingen voor de detectie van personen.
3. Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van deel B van bijlage I bedoelde machines.
4. Logische eenheden ter verzekering van veiligheidsfuncties.
```

### eu-machinery-regulation-2023-1230 p-4f462fe5560cb7231bccf53f (cited by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
d)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
Indien fabrikanten de in punt a) bedoelde procedure voor interne productiecontrole toepassen, ontwerpen en bouwen zij de machine of het verwante product overeenkomstig de voor die categorie machines of verwante producten specifieke geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen bestrijken.
Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe.
4.
Als de categorie machines of verwante producten niet in bijlage I opgenomen is, passen fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, de in bijlage VI vastgestelde procedure voor interne productiecontrole (module A) toe.
5.
De aangemelde instanties houden bij het vaststellen van de tarieven voor conformiteitsbeoordelingen rekening met de specifieke belangen en behoeften van kleine en middelgrote ondernemingen.
▼M1
Hoofdstuk IV bis
Noodprocedures
```

### eu-machinery-regulation-2023-1230 p-ea6e049386eec56992ca7ab2 (context by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
Artikel 25 bis
Toepassing van noodprocedures
1.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende machines en verwante producten heeft vastgesteld.
2.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing op machines en verwante producten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-regulation-2023-1230 p-9f2afd28412b0dcad3c3f6d7 (cited by lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
4.
Keuring
Een door de fabrikant gekozen aangemelde instantie moet de nodige onderzoeken en tests verrichten of laten verrichten als omschreven in de desbetreffende geharmoniseerde normen en/of gemeenschappelijke specificaties, of gelijkwaardige tests, om te controleren of de machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze richtlijn. Indien er geen geharmoniseerde normen en/of gemeenschappelijke specificaties zijn, moet de aangemelde instantie in kwestie over de te verrichten passende tests beslissen.
De aangemelde instantie moet een certificaat afgeven voor de verrichte onderzoeken en tests en haar identificatienummer aanbrengen op de goedgekeurde machine of het verwante product, of dit onder haar verantwoordelijkheid laten aanbrengen.
De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de certificaten ter beschikking houden van de desbetreffende nationale autoriteiten.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet de in artikel 10, lid 2, omschreven vereiste CE-markering, alsmede, onder verantwoordelijkheid van in punt 4 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op de machine die of het verwante product dat voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III.
5.2. De fabrikant moet een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de relevante autoriteiten worden verstrekt indien zij daarom verzoeken.
6.
Gemachtigde
De in de punten 2.1 en 5 vervatte verplichtingen van de fabrikant kunnen worden vervuld door een gemachtigde die namens en onder verantwoordelijkheid van de fabrikant handelt, op voorwaarde dat die verplichtingen in het mandaat zijn gespecificeerd.
BIJLAGE XI
MONTAGEHANDLEIDING VOOR NIET VOLTOOIDE MACHINES
1. De montagehandleiding voor niet voltooide machines moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om ervoor te zorgen dat de niet voltooide machine correct in de machine of andere niet voltooide machine of uitrusting wordt ingebouwd en dat de machine of andere niet voltooide machine of uitrusting waarin de niet voltooide machine is ingebouwd de gezondheid en veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, het milieu niet in gevaar brengt.
2. De handleiding moet relevante informatie bevatten die moet worden gebruikt in de gebruiksaanwijzing van de machine of de andere niet voltooide machine of uitrusting waarin de niet voltooide machine moet worden gemonteerd. Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
een algemene beschrijving van de niet voltooide machine;
b)
```

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (cited by lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de niet voltooide machine in te bouwen in de afgewerkte machine, die te onderhouden en te repareren en om de correcte werking ervan te controleren;
c)
waarschuwingen betreffende te ontraden gebruik van de niet voltooide machine dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
d)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema’s en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de niet voltooide machine moet worden gemonteerd;
e)
informatie over lawaai of trillingen die door het inbouwen waarschijnlijk zullen afnemen;
f)
informatie over de essentiële gezondheids- en veiligheidseisen in bijlage III die op de niet voltooide machine van toepassing zijn;
g)
de essentiële kenmerken van de gereedschappen die op de niet voltooide machine kunnen worden gemonteerd;
h)
de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;
i)
instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;
j)
de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;
k)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook het in acht te nemen preventieve onderhoud waarbij rekening moet worden gehouden met het ontwerp;
l)
```

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (context by lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
instructies met het oog op het veilig afstellen en onderhouden van de niet voltooide machine, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
m)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
n)
een duidelijke beschrijving van de versie van de montagehandleiding die overeenkomt met het niet voltooide machinemodel.
Indien de niet voltooide machine bestemd is om te worden gebruikt in machines waarop bijlage III, hoofdstukken 2 tot en met 6, van toepassing is, moet de montagehandleiding ook relevante informatie bevatten die in de gebruiksaanwijzing voor deze machine moet worden gebruikt.
3. De montagehandleiding voor niet voltooide machines moet de EU-inbouwverklaring, of het internetadres of de machineleesbare code om de EU-inbouwverklaring te raadplegen, bevatten.
BIJLAGE XII
CONCORDANTIETABEL
Richtlijn 2006/42/EG
Deze verordening
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
Met “conformiteit op basis van eenheidskeuring” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product waarop punt 4 van toepassing is, voldoet aan de in bijlage III vermelde essentiële gezondheids- en veiligheidseisen.
2.
Technische documentatie
De fabrikant moet de technische documentatie samenstellen en deze ter beschikking stellen van de in punt 4 bedoelde aangemelde instantie. Aan de hand van deze documentatie moet kunnen worden beoordeeld of de machine of het verwante product voldoet aan de relevante essentiële gezondheids- en veiligheidseisen in bijlage III, en de documentatie moet een adequate risicoanalyse en -beoordeling omvatten. De technische documentatie moet de toepasselijke essentiële gezondheids- en veiligheidseisen vermelden en – voor zover relevant voor de beoordeling – het ontwerp, het vervaardigen en de werking van de machine of het verwante product bestrijken.
De technische documentatie moet, indien van toepassing, ten minste de volgende elementen bevatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie voor de te vervaardigen machine-eenheid of verwante producteenheid.
Bovendien moet de technische documentatie, indien van toepassing, ten minste het volgende bevatten:
i)
de in bijlage IV, deel A, punten a) tot en met g), genoemde elementen;
ii)
de documentatie over het kwaliteitssysteem; en
iii)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.1 De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de technische documentatie ter beschikking houden van de desbetreffende nationale autoriteiten.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricageproces en de monitoring daarvan waarborgt dat de vervaardigde machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze verordening.
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

