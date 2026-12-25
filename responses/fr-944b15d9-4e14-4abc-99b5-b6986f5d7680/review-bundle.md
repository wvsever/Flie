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
  "seconds": 16.0,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-5ec1c671-8922-4bec-9df4-bf85c939563b

- inputSha256: `c24340f0f66dea9cdcf04d1bc74d8a7e4a8e1c0a9702f3520b8e8e58d88cc95f`
- dependencyDigests: `{}`
- passages: act-2025-12-18-various-tax/p-9d092d09277c37cc30deaefa (context), act-2025-12-18-various-tax/p-2b2861dcd8be52280a248fec (cited), act-2025-12-18-various-tax/p-eeb6c92341895861eb7e4c24 (context), mobility-greening-act-2021-11-25/p-1c66572fe1087d588daafe79 (context), mobility-greening-act-2021-11-25/p-78dcf183b96861ead3d84a27 (cited), mobility-greening-act-2021-11-25/p-d0b8aaad34c28b54ebc1fa48 (context), mobility-greening-act-2021-11-25/p-813dd180ef8f0c4050b2ecb8 (context), mobility-greening-act-2021-11-25/p-f2442ddfa06dc2013ea551e6 (cited), mobility-greening-act-2021-11-25/p-cb56690c50b409575ef277d4 (context), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), various-fiscal-provisions-act-2026-02-10/p-8aa6d1345de630f7de00e4de (cited), various-fiscal-provisions-act-2026-02-10/p-d290849426d5773018517fa4 (context), various-fiscal-provisions-act-2026-02-10/p-0a94ea750d7587eab7351c81 (context), various-fiscal-provisions-act-2026-02-10/p-11cc97f496b772ab84fd1b2c (cited), various-fiscal-provisions-act-2026-02-10/p-9e374a029eb86db7af28051a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ec1c671-8922-4bec-9df4-bf85c939563b","kind":"financial","title":"Professional costs of home-to-work travel with a vehicle covered by ITC art. 66, §§ 1 and 1/1, or art. 550 set at a flat EUR 0.15 per km, except for tax-exempt vehicles and vehicles whose costs are not deductible (Act of 18 December 2025 art. 24, replacing Act of 25 November 2021 art. 3, 8°)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"act-2025-12-18-various-tax","passageId":"p-2b2861dcd8be52280a248fec","quote":"worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald."},{"id":"e2","sourceId":"act-2025-12-18-various-tax","passageId":"p-2b2861dcd8be52280a248fec","quote":"Deze afwijking geldt niet voor voertuigen die"},{"id":"e3","sourceId":"act-2025-12-18-various-tax","passageId":"p-2b2861dcd8be52280a248fec","quote":"van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn."},{"id":"e4","sourceId":"act-2025-12-18-various-tax","passageId":"p-2b2861dcd8be52280a248fec","quote":"In artikel 3 van de wet van 25 november 2021 houdende fiscale en sociale vergroening van de mobiliteit"},{"id":"e5","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-78dcf183b96861ead3d84a27","quote":"worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald."},{"id":"e6","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-78dcf183b96861ead3d84a27","quote":"(1)<W 2025-12-18/06, art. 24, 005; Inwerkingtreding : 09-01-2026>"},{"id":"e7","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-f2442ddfa06dc2013ea551e6","quote":"De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."},{"id":"e8","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-8aa6d1345de630f7de00e4de","quote":"in paragraaf 4 worden de woorden \"In afwijking van paragraaf 1 van dit artikel en artikel 550\" vervangen door de woorden \"In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550\"."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-11cc97f496b772ab84fd1b2c","quote":"De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."}],"actor":{"text":"A taxpayer deducting professional costs of travel between home and the place of work with a vehicle referred to in ITC art. 66, §§ 1 and 1/1, or art. 550.","evidenceIds":["e1","e4"]},"action":{"text":"Those costs are set at a flat EUR 0.15 per kilometre travelled, by way of derogation from the percentage rules.","evidenceIds":["e1"]},"exceptions":[{"text":"Not for vehicles exempt from road tax under art. 5, § 1, 3°, of the Code of taxes assimilated to income taxes, nor for vehicles whose professional costs are not deductible under paragraph 1.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 24 of the Act of 18 December 2025 changed art. 3, 6° to 8°, of the Act of 25 November 2021 with effect on 9 January 2026 (Justel amendment note); art. 3, 5° to 8°, of the 2021 Act, which holds the new ITC art. 66, § 4, enters into force on 1 January 2026 and applies from assessment year 2027 linked to a taxable period starting on or after 1 January 2026 (art. 12 of the 2021 Act).","evidenceIds":["e5","e6","e7"]},{"text":"Art. 56, 3°, of the Act of 10 February 2026 in turn amends ITC art. 66, § 4, replacing the opening words 'In afwijking van paragraaf 1 van dit artikel en artikel 550' by a reference to §§ 1 and 1/1 and art. 550, with effect from 1 January 2026 and from assessment year 2027 (art. 59).","evidenceIds":["e8","e9"]}],"quantities":[{"text":"EUR 0.15 per km.","evidenceIds":["e1"]}],"limitations":["Research package rq-462997f6cc6fb8175dc9c92e6d9937d8 (p-2b2861dcd8be52280a248fec).","Archived Justel text of the Act of 18 December 2025 containing various provisions (act-2025-12-18-various-tax, LEGISLATION; Justel header: published 30 December 2025, in force 9 January 2026, erratum 15 January 2026). This is the amending Act, not a consolidated Income Tax Code (ITC 1992); the ITC provisions read from other saved texts are named in the 9 December 2026 line below.","9 December 2026, archived texts: the consolidated Act of 25 November 2021 on the greening of mobility (mobility-greening-act-2021-11-25) and arts. 56 and 59 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10) were read; the commencement is now in the claims. The consolidated 2021 Act shows only the wording after art. 24, so its earlier art. 3, 8° was not read; the words that art. 56, 3°, of the 2026 Act replaces ('In afwijking van paragraaf 1 van dit artikel en artikel 550') show that ITC art. 66, § 4 already opened with a derogation before § 1/1 was added. Two amending routes now lead to the same reference to §§ 1 and 1/1 and art. 550 (art. 3, 8°, of the 2021 Act as rewritten in 2025, and art. 56, 3°, of the 2026 Act); the consolidated ITC art. 66 is not saved, so its resulting wording was not read.","Income-tax rule for the employer's or taxpayer's tax return, not a payroll, reimbursement or mileage rate that Flie should apply; Flie does not compute taxes. For Flie: this is not a mileage-allowance or reimbursement rate for workers and must not be used as one in E3 mileage or payroll exports.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from mobility-greening-act-2021-11-25 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-09","evidenceIds":["e6","e7"],"note":"Start of the quoted wording of ITC art. 66, § 4: art. 3, 8°, of the Act of 25 November 2021, as replaced by art. 24 of the Act of 18 December 2025, in force on 9 January 2026. The date is deliberately the latest one. For the tax itself, art. 12 of the 2021 Act and art. 59 of the Act of 10 February 2026 apply the rule from assessment year 2027, for taxable periods starting on or after 1 January 2026, so it also covers costs of 1 to 8 January 2026 in such a period. An earlier wording with a flat rate may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a

- inputSha256: `8028a62834c4708da6e1ef9e8797a1a5742ff9380be91e48224f19e82698947f`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-a1f695b402d74d2c96e1d23d (context), arei-amendment-royal-decree-2026-07-20/p-8e019539eb8b91450c2e7f71 (cited), arei-amendment-royal-decree-2026-07-20/p-834d3f92542077d599b40ae9 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context), electrical-installations-book-3-2025-nl/p-e8ce750bd2d80184d07f11df (context), electrical-installations-book-3-2025-nl/p-b13bea05027d943d3d97ae90 (cited), electrical-installations-book-3-2025-nl/p-a305f9c20679c16c12afc74c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a","kind":"amendment","title":"AREI Book 3, subsection 7.1.3.4: from 1 October 2026 supports of temporary high-voltage overhead lines need no anti-climbing device, on condition of measures giving at least equivalent safety (royal decree of 20 July 2026, art. 4)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie)."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"},{"id":"e5","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-b13bea05027d943d3d97ae90","quote":"Al de gemakkelijk te beklimmen steunen voor luchtlijnen op laagspanning van 2e categorie en op\nhoogspanning, worden op een hoogte van ten minste 3 m van de grond en op een afstand van ten minste\n2 m van de geleiders uitgerust met een voorziening die de beklimming zonder speciale hulpmiddelen\nmoeilijk maakt."},{"id":"e6","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-b13bea05027d943d3d97ae90","quote":"Deze klimwering is niet verplicht :\n1. voor steunen van lijnen geplaatst in de aanhorigheden en op de binnenplaatsen van industriële\nbedrijven;"}],"actor":{"text":"Not named in the amendment. It changes AREI Book 3, part 7, chapter 7.1, section 7.1.3, subsection 7.1.3.4.","evidenceIds":["e2"]},"action":{"text":"Lifts the duty to fit an anti-climbing device for the supports of temporary high-voltage overhead lines (new point 3 of the second paragraph of subsection 7.1.3.4). The general rule requires supports that are easy to climb, for overhead lines at low voltage of the second category and at high voltage, to have a device that makes climbing without special aids difficult, at least 3 m above the ground and at least 2 m from the conductors.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Technical measures (with material elements) and/or organisational measures are taken that offer at least an equivalent level of safety. Preventing access by a barrier, camera surveillance and access detection are the examples given.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 October 2026: the decree enters into force on the first day of the second month after the month of its publication in the Belgian Official Gazette (art. 36), and it was published on 10 August 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. The Justel header gives 10 August 2026, the publication date, as the date of entry into force; art. 36 is the legal text and gives 1 October 2026.","The general rule and the opening words that point 3 completes are read in the archived Dutch text of Book 3. The other exemptions of the paragraph (points 1 and 2) are not recorded here. Only the anti-climbing device is lifted, not other safety rules for these lines.","Exact quotations from the successful structured-document artifact. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from arei-amendment-royal-decree-2026-07-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e3","e4"],"note":"Art. 36 of the royal decree of 20 July 2026: in force on the first day of the second month after the month of publication. Published on 10 August 2026, so 1 October 2026. The date is calculated from these two passages. The Justel header gives 10 August 2026 as the start, which does not match art. 36. The general duty to fit an anti-climbing device is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2

- inputSha256: `74959c8afa3b1148eb261d48ca86eda04c6004af94881c6d3b37be632bc75a25`
- dependencyDigests: `{}`
- passages: brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-7f48a6c99ebf53b1651c315b (context), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-dc6e504fc9c3b9843cca56da (cited), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-a5c8ec7c7c3352db25ad1dfe (context), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-dac6dd9601c7b74aa3a3add4 (context), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-91137edda5ba77c602f203be (cited), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-c01884bc31df97c21be7bb01 (context), exceptional-vehicles-royal-decree-2010/p-06301d79508186c104dbcbad (context), exceptional-vehicles-royal-decree-2010/p-3069523122739de0492ae693 (cited), exceptional-vehicles-royal-decree-2010/p-acc35a6ca2ed19098ed35a9d (cited), exceptional-vehicles-royal-decree-2010/p-80036ae54231cfe3bb714904 (context), exceptional-vehicles-royal-decree-2010/p-e8ea9447e9e3ed31d4b04399 (context), exceptional-vehicles-royal-decree-2010/p-9526292f50fab1163582eee9 (cited), exceptional-vehicles-royal-decree-2010/p-798964d1bee400e5f939e274 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2","kind":"exception","title":"Brussels government decree of 3 October 2019 art. 2 (replacing art. 3/1 of the royal decree of 2 June 2010 on exceptional vehicles, in force 24 October 2019): the exceptional-vehicles decree does not apply to exceptional vehicles put on the public road by or on behalf of the army, police, road managers, civil protection or the fire service, to government-organised disaster-relief transport, to double-articulated buses of four or more axles up to 25.25 m and to parade floats under art. 56bis of the Highway Code; in those cases the transport is run under the direction of the authority using the vehicle, which takes all traffic-safety measures","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-dc6e504fc9c3b9843cca56da","quote":"3 OKTOBER 2019. - Besluit van de Brusselse Hoofdstedelijke Regering tot wijziging van artikel 32bis van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen"},{"id":"e2","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-dc6e504fc9c3b9843cca56da","quote":"Bron: Brussels Hoofdstedelijk Gewest"},{"id":"e3","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-dc6e504fc9c3b9843cca56da","quote":"Inwerkingtreding : 24 oktober 2019"},{"id":"e4","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"Art. 2. Artikel 3/1 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, ingevoegd bij het koninklijk besluit van 27 februari 2013, wordt vervangen door wat volgt:"},{"id":"e5","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"\"Art. 3/1. Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:\n1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:\na) het leger;\nb) de politiediensten;\nc) de wegbeheerders;\nd) de civiele bescherming;\ne) de brandweer;"},{"id":"e6","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;\n3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 m;\n4° praalwagens, binnen de voorwaarden vermeld in artikel 56bis van de Wegcode;"},{"id":"e7","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"In de gevallen, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, die het uitzonderlijk voertuig gebruikt. De overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.\""},{"id":"e8","sourceId":"exceptional-vehicles-royal-decree-2010","passageId":"p-3069523122739de0492ae693","quote":"Art. 3/1_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:"},{"id":"e9","sourceId":"exceptional-vehicles-royal-decree-2010","passageId":"p-acc35a6ca2ed19098ed35a9d","quote":"(1)<BESL 2019-10-03/02, art. 2, 007; Inwerkingtreding : 24-10-2019>"},{"id":"e10","sourceId":"exceptional-vehicles-royal-decree-2010","passageId":"p-9526292f50fab1163582eee9","quote":"tekstbijwerking tot 13-08-2024"}],"actor":{"text":"Operators of exceptional vehicles on public roads in the Brussels-Capital Region, including those operating by or on behalf of a road manager.","evidenceIds":["e2","e5"]},"action":{"text":"The royal decree of 2 June 2010 on exceptional vehicles (including its permit system) does not apply to the listed exceptional vehicles; the transport is then run under the direction of the authority that uses the vehicle.","evidenceIds":["e4","e5","e7"]},"conditions":[{"text":"In these cases the authority using the exceptional vehicle directs the transport and takes all measures needed for road safety and for safe and smooth movement of the vehicle.","evidenceIds":["e7"]}],"exceptions":[{"text":"Exempt: exceptional vehicles put on the public road by or on behalf of (a) the army, (b) police services, (c) road managers, (d) civil protection, (e) the fire service.","evidenceIds":["e5"]},{"text":"Also exempt: exceptional vehicles in government-organised disaster-relief transport, double-articulated buses with four or more axles up to 25.25 m, and parade floats within the conditions of art. 56bis of the Highway Code.","evidenceIds":["e6"]}],"timing":[{"text":"Amending decree of the Brussels government of 3 October 2019, in force 24 October 2019.","evidenceIds":["e1","e3"]},{"text":"The archived consolidated royal decree of 2 June 2010 (text updated to 13 August 2024) carries this wording as the Brussels-Capital Region version of art. 3/1, in force since 24 October 2019.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Double-articulated buses: four or more axles, maximum length 25.25 m.","evidenceIds":["e6"]}],"limitations":["Archived Justel page of the amending decree (SHA-256 e92cf727…). The consolidated royal decree of 2 June 2010 is also archived (exceptional-vehicles-royal-decree-2010, updated to 13 August 2024) and prints the same text as the Brussels version of art. 3/1, next to a federal and a Flemish version. Its header note that the decree is repealed for the Brussels-Capital Region cites the Walloon decree of 21 March 2024; docs/legal-sources.md treats that as a labelling error and the 2010 decree as still applicable in Brussels and Flanders. Brussels amendments after 13 August 2024 were not checked.","Whether a contractor carrying out road works for a Brussels road manager operates 'in opdracht van' that manager in the sense of 1°, c), and so needs no exceptional-transport permit, is a legal question not settled by this text; the authority must still direct the transport. Treat it as a question for the road manager, not as a general permit exemption. For comparison, the federal version of art. 3/1, § 1 in the consolidated copy exempts road managers 'voor het uitvoeren van hun opdrachten' and their contractors only for winter snow clearing and gritting; the Brussels text dropped that wording and says 'door of in opdracht van'.","The first sentence of the last paragraph ('In de gevallen, ...') is quoted as published; it does not say to which of the cases it refers.","Art. 1 of the same decree (adding 38,000 kg for double-articulated vehicles with four or more axles to art. 32bis, 2.2 of the royal decree of 15 March 1968) and art. 3 (the government may allow such vehicles up to 25.25 m on routes it sets) concern double-articulated vehicles and are not part of this proposition.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-exceptional-vehicles-amendment-decree-2019-10-03 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-24","evidenceIds":["e3","e9"],"note":"Start of the Brussels version of art. 3/1 of the royal decree of 2 June 2010: art. 2 of the Brussels Government decree of 3 October 2019. That decree has no start clause of its own; the Justel header and amendment note give 24 October 2019, the tenth day after publication on 14 October 2019. The header note that the 2010 decree is repealed for Brussels cites a Walloon decree of 21 March 2024 and is treated in the record as a labelling error; Brussels changes after 13 August 2024 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a

- inputSha256: `fc16e161b3868138708ae3faede57faadc13381551435d11afd9adcab5cce772`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-78e42d1afaa25040170fc066 (context), brussels-public-road-code-2024/p-94aec3bcca184be85361b0dd (cited), brussels-public-road-code-2024/p-265212917169b14e5abf8ceb (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a","kind":"threshold","title":"Brussels Code of the public road art. 11 § 3, 1° (from 1 June 2027): inside built-up areas, vehicles with a maximum authorised mass above 7.5 tonnes may be parked on the public road only with a parking disc and for at most 8 consecutive hours, unless local rules provide otherwise","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-94aec3bcca184be85361b0dd","quote":"De parkeerschijf wordt ook in de volgende gevallen gebruikt:\n1° om, binnen de bebouwde kommen, op de openbare weg voertuigen met een maximale toegelaten massa van meer dan 7,5 ton te parkeren; de maximale parkeertijd is beperkt tot 8 uur na elkaar behoudens plaatselijke reglementering;"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-94aec3bcca184be85361b0dd","quote":"Het voertuig moet de parkeerplaats verlaten hebben uiterlijk bij het verstrijken van de vergunde parkeerduur."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Driver parking a vehicle above 7.5 t maximum authorised mass (for example a truck or tipper) on the public road inside a built-up area in Brussels.","evidenceIds":["e1"]},"action":{"text":"Use the parking disc and leave the place at the latest when the permitted parking time expires.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Inside built-up areas, on the public road.","evidenceIds":["e1"]}],"exceptions":[{"text":"Local regulations may provide otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"At most 8 consecutive hours; applies from 1 June 2027 (art. 26).","evidenceIds":["e1","e3"]}],"quantities":[{"text":"7.5 tonnes; 8 hours.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Parking of site vehicles inside a works zone covered by a road works permit or a parking reservation is governed by those authorisations, which this article does not address.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e3"],"note":"Future rule: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets art. 11 start on 1 June 2027, as changed by the decree of 18 June 2026. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8a22bb26-0240-4997-ba35-cc2bf99c97be

- inputSha256: `bc690ef8c3a60c14a97c649f2801d34aff441c8e20b1067e86282116f6c982a3`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-4a94efe2bb17a0b30d529401 (context), brussels-public-road-code-2024/p-cfe22c4fb6e4dcdf520f3782 (cited), brussels-public-road-code-2024/p-3bf6675c3975c38c03af2dc3 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), public-road-code-royal-decree-2024/p-73f066c1e4f190a0d71b46f1 (context), public-road-code-royal-decree-2024/p-4dc1c75a2f5f2ae36dd0d734 (cited), public-road-code-royal-decree-2024/p-61227a9f347460675afb0e99 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a22bb26-0240-4997-ba35-cc2bf99c97be","kind":"threshold","title":"Brussels Code of the public road art. 8, 5°, b) (from 1 June 2027): trains of vehicles used by works contractors that, by derogation from art. 40 § 1 of the federal Code, tow more than one trailer, are limited to 25 km/h when driving between their depot and the site or from one site to another","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-cfe22c4fb6e4dcdf520f3782","quote":"5° De snelheid van de volgende voertuigen of slepen van voertuigen die in afwijking van art. 40 § 1 van de federale Code van de openbare weg meer dan één aanhangwagen trekken, tot 25 km per uur:"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-cfe22c4fb6e4dcdf520f3782","quote":"b) slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-cfe22c4fb6e4dcdf520f3782","quote":"2° tot 60 km per uur voor andere voertuigen en slepen met luchtbanden en met een maximale toegelaten massa van meer dan 7,5 ton, behalve op openbare wegen binnen de bebouwde kom en op openbare wegen buiten de bebouwde kom verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn"},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken."},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"2° slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;"},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"De totale lengte van de slepen mag niet meer dan 25 m bedragen, behalve voor de voertuigen van de krijgsmacht."},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Driver of a train of vehicles used by a works contractor towing more than one trailer.","evidenceIds":["e1","e2"]},"action":{"text":"Must not exceed 25 km/h.","evidenceIds":["e1"]},"conditions":[{"text":"The train runs between the contractor's depot and the site, or between sites, and tows more than one trailer by derogation from art. 40 § 1 of the federal Code.","evidenceIds":["e1","e2"]},{"text":"The federal Code of the public road (art. 40) lets a motor vehicle tow only one vehicle, but exempts trains used by works contractors driving between their depot and the site or between sites; the total length of such a train may not exceed 25 m.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e4"]}],"quantities":[{"text":"25 km/h for such trains.","evidenceIds":["e1"]},{"text":"Separately, other vehicles and trains with pneumatic tyres above 7.5 t maximum authorised mass are limited to 60 km/h, except inside built-up areas and outside them on roads with four or more lanes, at least two per direction, whose directions are separated otherwise than by road markings.","evidenceIds":["e3"]},{"text":"Total length of a contractor's train at most 25 m (federal Code art. 40 § 2).","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Art. 40 § 2, 2° of the federal Code of the public road (royal decree of 3 June 2024, archived Justel text updated to 31 August 2026) exempts these contractors' trains from the one-towed-vehicle rule and caps their total length at 25 m; the federal Code also enters into force on 1 June 2027 (its art. 86). Technical and exceptional-transport rules for such trains were not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024, public-road-code-royal-decree-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e4","e8"],"note":"Future rule: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets art. 8 start on 1 June 2027, as changed by the decree of 18 June 2026. A further postponement after 29 June 2026 was not checked. Art. 40 of the federal Code of the public road, which the record also quotes, starts on the same day (art. 86 of the royal decree of 3 June 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99ae4790-7439-4249-98d6-c686038d60cc

- inputSha256: `aee6bf74dc042b640984ae8f7168612547339d04b4ab722baf36f72544b60822`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-b08447dd3a2b2922382fe189 (context), brussels-public-road-code-2024/p-94d151ccc05b848c0d093765 (cited), brussels-public-road-code-2024/p-6014fcfd94fdac03bf7afe08 (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (cited), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99ae4790-7439-4249-98d6-c686038d60cc","kind":"obligation","title":"Brussels Code of the public road arts. 16 and 20 § 1 (from 1 June 2027): a vehicle's load must be arranged so that under normal road conditions it does not hinder the driver's view, endanger anyone, damage the road or property, drag or fall on the road, compromise stability or hide lights and plate; long pieces must be tied together and to the vehicle, securing equipment must be in good condition and tight; on breach the driver must unload, unhitch or put the vehicle away at the nearest place, otherwise the vehicle is held","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"De lading van een voertuig is zodanig geschikt dat ze bij normale wegomstandigheden :"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"3° geen schade kan veroorzaken aan de openbare weg, zijn aanhorigheden, zijn kunstwerken of aan openbare of privéeigendommen;\n4° niet op de openbare weg kan slepen of vallen;"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"Bestaat de lading uit lange stukken, dan moeten deze onderling en ook aan het voertuig zo stevig vastgemaakt worden dat zij bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"Al wat dient om de lading vast te maken of te beschutten moet in goede staat zijn en correct worden gebruikt.\nElk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil, een net, enz. moet de lading nauw omsluiten."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-13e7549d444d60ec1ff7f202","quote":"Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden."},{"id":"e6","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"1° de zichtbaarheid voor de bestuurder niet kan hinderen;\n2° geen gevaar voor de bestuurder, de vervoerde personen en de andere weggebruikers kan vormen;"},{"id":"e7","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Driver of a loaded vehicle on the Brussels public road, including vehicles carrying building materials, rubble or long pieces.","evidenceIds":["e1","e5"]},"action":{"text":"Arrange and secure the load so that it cannot obstruct the view, endanger people, damage the road or property, drag or fall, and keep securing equipment in good condition and tight around the load.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Long pieces are tied together and to the vehicle so they stay within the vehicle's widest side outline when swaying.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","The consequence in art. 20 § 1 (unload, unhitch or store at the nearest place, otherwise the vehicle is held) also applies to breaches of the maximum authorised mass in the technical regulation; fines are set elsewhere and were not read.","Exemptions for winter-service, police and military vehicles (arts. 16 § 1 and 20 § 3) are left out as not relevant to contractors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e7"],"note":"Future rule: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets arts. 16 and 20 start on 1 June 2027, as changed by the decree of 18 June 2026. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd843ca7-6425-4ca4-812b-7cec47fcf200

- inputSha256: `ce9d8e4e727592176d026d94cf18e93e318402f1f0296a8d6cc60012613a9272`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-94d151ccc05b848c0d093765 (context), brussels-public-road-code-2024/p-6014fcfd94fdac03bf7afe08 (cited), brussels-public-road-code-2024/p-00285fc7c5d851576fc196d5 (cited), brussels-public-road-code-2024/p-e0ca02d71bce4ed61f081b84 (cited), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd843ca7-6425-4ca4-812b-7cec47fcf200","kind":"threshold","title":"Brussels Code of the public road arts. 17 and 18 (from 1 June 2027): a loaded motor vehicle or trailer may be at most 2.55 m wide (2.6 m where the vehicle itself is 2.6 m wide) and 4 m high, the load may not project in front and may project at most 1 m behind (3 m for long indivisible pieces); a rear projection over 1 m must be marked by a 0.50 m red-and-white striped square board, with a red light and orange side reflectors when lights are required","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-6014fcfd94fdac03bf7afe08","quote":"1° auto, bespannen voertuig of de aanhangwagen ervan: 2,55 meter of 2,6 meter indien het voertuig een breedte heeft 2,6 meter overeenkomstig het Koninklijk besluit van 15 maart 1968"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-6014fcfd94fdac03bf7afe08","quote":"In geen geval mag de lading van voren buiten het vooreinde van het voertuig, of indien het een bespannen voertuig is, buiten de kop van het gespan uitsteken."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-6014fcfd94fdac03bf7afe08","quote":"De lading van de andere voertuigen mag niet verder dan 1 meter buiten het achtereinde van het voertuig uitsteken.\nHet uitstekende gedeelte mag evenwel neerkomen op:\n1° 3 meter, wanneer een van deze voertuigen met lange ondeelbare stukken beladen is;"},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-00285fc7c5d851576fc196d5","quote":"De hoogte van een beladen voertuig mag niet meer dan 4 meter bedragen."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-e0ca02d71bce4ed61f081b84","quote":"Als de voertuigen niet verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door een vierkantig bord"},{"id":"e6","sourceId":"brussels-public-road-code-2024","passageId":"p-e0ca02d71bce4ed61f081b84","quote":"Dit bord heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen moeten voorzien zijn van retro-reflecterende producten."},{"id":"e7","sourceId":"brussels-public-road-code-2024","passageId":"p-e0ca02d71bce4ed61f081b84","quote":"Als de voertuigen verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door het hierboven beschreven bord, aangevuld met een naar achteren gericht rood licht, en een oranje reflector aan elke zijkant."},{"id":"e8","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Driver of a loaded car-type vehicle or its trailer on the Brussels public road.","evidenceIds":["e1"]},"action":{"text":"Keep the loaded vehicle within the width, height and overhang limits and mark rear overhangs over 1 m with the prescribed board (and light and reflectors when lighting is required).","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Marking applies to loads projecting more than one metre behind the vehicle.","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Rear projection up to 3 m when the vehicle carries long indivisible pieces.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e8"]}],"quantities":[{"text":"Width 2.55 m (2.6 m for 2.6 m vehicles); height 4 m; rear overhang 1 m, or 3 m for long indivisible pieces; no front overhang.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Board 0.50 m square with red and white stripes of about 75 mm, red stripes retro-reflective.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Further rules on reflector spacing and side projections in art. 18 § 2 are not restated. Art. 19 sets what an exceptional transport authorisation contains but does not itself say when one is needed; that follows from other rules that were not read here. Art. 20 § 2 exempts the administration's road supervision and maintenance vehicles from art. 17 where it is incompatible with their use.","Special widths for agricultural loads and the limits for bicycles, mopeds and motorcycles are left out as not relevant to contractors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e8"],"note":"Future rule: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets arts. 17 and 18 start on 1 June 2027, as changed by the decree of 18 June 2026. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-15e82393-53b2-415a-a750-9630c41d047e

- inputSha256: `1deddc4cab2cc7696c7022a0eb77377bea044ce49f7015f9354aafc68fc285e2`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15e82393-53b2-415a-a750-9630c41d047e","kind":"obligation","title":"Base decree employee dangerous-goods training records","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"(1)<KB 2012-02-17/02, art. 8, 002; Inwerkingtreding : 02-03-2012>"}],"actor":{"text":"Undertaking employing workers covered by the stated RID/ADR paragraphs.","evidenceIds":["e1"]},"action":{"text":"Retain employee training history for at least five years, available to the employee and competent authority.","evidenceIds":["e1"]},"timing":[{"text":"Minimum five years.","evidenceIds":["e1"]}],"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-02","evidenceIds":["e2"],"note":"Start of the quoted last paragraph of art. 16 of the royal decree of 28 June 2009: inserted by art. 8 of the royal decree of 17 February 2012, in force on 2 March 2012 according to the Justel note. An earlier wording may have applied. For the Brussels-Capital Region the article is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262

- inputSha256: `f118659e5f6617f852742a9a4aa836c35f30de7129294f2e28e6ed9d3034f3a5`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-32b0234a62f79f82921db7d8 (cited), dangerous-goods-royal-decree-2009/p-3576dd0f9a8c05921afaa9f2 (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262","kind":"prohibition","title":"Royal decree of 28 June 2009 on dangerous goods, Art. 4: dangerous goods are not carried where the ADR prohibits it, except under the Chapter IV derogations; the rail (RID) part was repealed from 7 December 2017","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Met uitzondering van de afwijkingen in hoofdstuk IV, worden gevaarlijke goederen niet vervoerd wanneer dat is verboden door het RID of het ADR."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Onverminderd de algemene regels inzake markttoegang of de algemeen toepasselijke regels op het vervoer van goederen, is de toestemming voor het vervoer van gevaarlijke goederen, onderworpen aan de naleving van de voorwaarden van het RID of het ADR en van de bepalingen opgenomen in dit besluit."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Art. 4_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Art. 4 is worded in the passive and names no addressee. Art. 16 contains a related prohibition for the consignor, the forwarding agent, the transport commission agent, the carrier and the driver of the vehicle.","evidenceIds":["e1","e3"]},"action":{"text":"Dangerous goods are not carried when the RID or the ADR prohibits it. For the present reading only the ADR (road) part remains; see the exceptions.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Separate rule in the second paragraph, not a condition of the prohibition: permission to carry dangerous goods is subject to compliance with the conditions of the RID or the ADR and with this decree, without prejudice to the general rules on market access and on the carriage of goods.","evidenceIds":["e2"]}],"exceptions":[{"text":"Derogations in Chapter IV of the decree.","evidenceIds":["e1"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then this archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows Art. 4 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","\"Dangerous goods\" has the restricted meaning of Art. 1, 9°, and Art. 2 excludes some transport; both are stated in lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9. The separate derogations of Chapter IV and the rest of Art. 16 are not restated here. Not an instruction for handling or transporting goods.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the rail repeal and the Brussels repeal are quoted, the second paragraph is marked as a separate rule, and the actor no longer claims that Art. 4 names the transport participants. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e6","e7"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a88e102-5e13-46b9-984f-b47ceea2d92a

- inputSha256: `26cd59101460a50e9d17506c53cafec1e58470f2d082ac636f0811bbb16f9d16`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a88e102-5e13-46b9-984f-b47ceea2d92a","kind":"exception","title":"Base dangerous-goods decree exceptional individual authorisations","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Minister's delegate.","evidenceIds":["e1"]},"action":{"text":"May exceptionally grant individual authorisations for otherwise prohibited or differently conditioned transport.","evidenceIds":["e1"]},"conditions":[{"text":"Safety must not be jeopardised; transports must be clearly defined and temporary. No general exemption is created.","evidenceIds":["e1"]}],"limitations":["Base decree provision only. Verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID, and any successor text before applying. Not an instruction for handling or transporting goods.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-10","evidenceIds":["e2"],"note":"Art. 12 of the royal decree of 28 June 2009 carries no amendment marker in the version quoted, so it applies since the decree entered into force on 10 July 2009 (Justel header; the decree has no start clause of its own). For the Brussels-Capital Region the article is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1bd5a3d8-2465-4473-808c-daf7e71adea4

- inputSha256: `62cb7b9c00c6aa5719ecd42315c9e0abf5f59ef43a2bbc9f4402d4447c1e55f9`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bd5a3d8-2465-4473-808c-daf7e71adea4","kind":"obligation","title":"Archived dangerous-goods annex: IBC inspection authorisation prerequisites","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerciële- en/of productieafdeling."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Owner or holder of intermediate bulk containers seeking permission to conduct own periodic inspections under annex point 2.2.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain applicable ISO 9000-series certification, coverage for inspection-related damage and organisational independence of the inspection unit.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"These are only part of the conditions in point 2.2; other prerequisites and authorisation also apply.","evidenceIds":["e1","e2","e3"]},{"text":"Applicants for authorisation to perform the specified periodic tests and inspections themselves, not ordinary carriers. Read within the authorisation regime in the archived annex; current territorial applicability is not established by this record.","evidenceIds":["e4","e1","e2","e3"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","Product scope (REG-dc47db23-f224-4393-98da-28d731891051): retain as Belgian contextual research, conditional on the specialised authorised IBC self-inspection activity, not an ordinary construction carrier's duty. It is outside the present per-vehicle transport-document, equipment and exemption feature scope. Under LR7 (ADR 0061), product relevance is distinct from legal correctness; do not formally reject solely for this relevance limitation. The existing rejected annual-oversight proposition lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78 needs a separate authorised independent reassessment under the rejection-remediation process. Do not release this record as actionable current law without the requisite regional evidence and independent review.","Regional source follow-up: the Brussels 2009 annex was repealed on 27 October 2022; chapter 4 of the Brussels ministerial decree of 13 October 2023 (numac 2023046501, arts. 13–14, https://etaamb.openjustice.be/nl/ministerieel-besluit-van-13-oktober-2023_n2023046501.html) contains a corresponding road-transport provision. Text reproduction checked; official Justel retrieval was unavailable on 12 December 2026. Flemish Codex and Wallex versions retain annex 2.2–2.7. Archive and version-bind the applicable regional texts, verify commencement, amendments, transitional period and competent authority before any reactivation; no current nationwide or rail obligation is inferred.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from dangerous-goods-royal-decree-2009 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-02","evidenceIds":["e5","e6"],"note":"Annex point 2.2 of the royal decree of 28 June 2009 carries no amendment marker of its own and dates from 10 July 2009. It works only within the self-inspection regime, whose opening point 2.1 was replaced by art. 9 of the royal decree of 17 February 2012, in force on 2 March 2012, so that later date is used. An earlier wording may have applied. For the Brussels-Capital Region the annex is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e

- inputSha256: `6bf63b048b30d84ea3ecc23697ee38ad18986d21fe0508fee9aa263f49b5e657`
- dependencyDigests: `{"lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537": "30315295764fab58f70a2462a1e88f796c42906f6ded1d29143683153d375974", "lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context), dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (cited), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, Art. 20: when a road tank (not for class 2 goods) is checked or inspected again after a negative result, the same institution must do it","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"The institution that carried out the earlier check or inspection. The text is in the passive and does not name who must have the tank rechecked; the rule thereby also limits that person's choice of institution.","evidenceIds":["e1","e2"]},"action":{"text":"The repeated checks or inspections must be carried out by the same institution.","evidenceIds":["e1"]},"conditions":[{"text":"The tank is a fixed or removable tank intended for the carriage by road of dangerous goods other than those of class 2.","evidenceIds":["e2"]},{"text":"The checks or inspections take place again. Read together with the first paragraph, this means after negative results.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows Art. 20 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e3"]}],"limitations":["The text does not itself order a new check or set a time limit for it, and does not say what happens if the same institution is no longer recognised or available. The link to an earlier negative result is a reading of the two paragraphs together; the second paragraph does not repeat it.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","The rail repeal shown in the title note of the decree (from 7 December 2017) does not affect this article, which concerns road tanks only. Not an instruction for handling or transporting goods.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-9617c33c-aec5-4780-a530-76ea183da52f, which joined the notice of negative results with the rule on repeat checks. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9617c33c-aec5-4780-a530-76ea183da52f","evidenceIds":["e1"],"note":"Successor for Art. 20, second paragraph: repeat checks by the same institution."},{"type":"DEPENDS_ON","target":"lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537","evidenceIds":["e1"],"note":"The repeat check follows the negative result dealt with in that record."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e2"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\"."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e3","e4"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b

- inputSha256: `bfcccd42bbcc096322ef8e2b1cf65e2f09a3f2731f64ad2c77452833c2b9e346`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b","kind":"obligation","title":"Archived dangerous-goods annex: IBC inspection register retention","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"IBC owner or holder conducting inspections under annex point 2.","evidenceIds":["e1"]},"action":{"text":"Maintain register of completed inspections and make it available to the recognised institution.","evidenceIds":["e1"]},"conditions":[{"text":"An owner or holder performing authorised self-inspections; the five-year register is not a general transport-document retention rule. Read within the authorisation regime in the archived annex; current territorial applicability is not established by this record.","evidenceIds":["e2","e1"]}],"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","Evidence moved on 10 December 2026 from the Flemish Region version of the annex to the same wording in the base annex (art. N), because the proposition is stated for Belgium; the two versions read the same at these points in the archived copy.","Product scope (REG-dc47db23-f224-4393-98da-28d731891051): retain as Belgian contextual research, conditional on the specialised authorised IBC self-inspection activity, not an ordinary construction carrier's duty. It is outside the present per-vehicle transport-document, equipment and exemption feature scope. Under LR7 (ADR 0061), product relevance is distinct from legal correctness; do not formally reject solely for this relevance limitation. The existing rejected annual-oversight proposition lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78 needs a separate authorised independent reassessment under the rejection-remediation process. Do not release this record as actionable current law without the requisite regional evidence and independent review.","Regional source follow-up: the Brussels 2009 annex was repealed on 27 October 2022; chapter 4 of the Brussels ministerial decree of 13 October 2023 (numac 2023046501, arts. 16 §4, https://etaamb.openjustice.be/nl/ministerieel-besluit-van-13-oktober-2023_n2023046501.html) contains a corresponding road-transport provision. Text reproduction checked; official Justel retrieval was unavailable on 12 December 2026. Flemish Codex and Wallex versions retain annex 2.2–2.7. Archive and version-bind the applicable regional texts, verify commencement, amendments, transitional period and competent authority before any reactivation; no current nationwide or rail obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-02","evidenceIds":["e3","e4"],"note":"Annex point 2.5 of the royal decree of 28 June 2009 carries no amendment marker of its own and dates from 10 July 2009. It works only within the self-inspection regime, whose opening point 2.1 was replaced by art. 9 of the royal decree of 17 February 2012, in force on 2 March 2012, so that later date is used. An earlier wording may have applied. For the Brussels-Capital Region the annex is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3af68da0-0648-4308-bd7d-ca5da78cd368

- inputSha256: `97d490735e87fce8ba231e5992d21b2f1a915ef928b6107a2278121f627760bd`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3af68da0-0648-4308-bd7d-ca5da78cd368","kind":"financial","title":"Archived dangerous-goods annex: IBC oversight cost allocation","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"IBC owner or holder within annex point 2.","evidenceIds":["e1"]},"action":{"text":"Bear costs of inspections by recognised institution.","evidenceIds":["e1"]},"conditions":[{"text":"Costs of the recognised institution's controls in the self-inspection oversight regime, not a general road transport fee. Read within the authorisation regime in the archived annex; current territorial applicability is not established by this record.","evidenceIds":["e2","e1"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","Evidence moved on 10 December 2026 from the Flemish Region version of the annex to the same wording in the base annex (art. N), because the proposition is stated for Belgium; the two versions read the same at these points in the archived copy.","Product scope (REG-dc47db23-f224-4393-98da-28d731891051): retain as Belgian contextual research, conditional on the specialised authorised IBC self-inspection activity, not an ordinary construction carrier's duty. It is outside the present per-vehicle transport-document, equipment and exemption feature scope. Under LR7 (ADR 0061), product relevance is distinct from legal correctness; do not formally reject solely for this relevance limitation. The existing rejected annual-oversight proposition lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78 needs a separate authorised independent reassessment under the rejection-remediation process. Do not release this record as actionable current law without the requisite regional evidence and independent review.","Regional source follow-up: the Brussels 2009 annex was repealed on 27 October 2022; chapter 4 of the Brussels ministerial decree of 13 October 2023 (numac 2023046501, arts. 17, https://etaamb.openjustice.be/nl/ministerieel-besluit-van-13-oktober-2023_n2023046501.html) contains a corresponding road-transport provision. Text reproduction checked; official Justel retrieval was unavailable on 12 December 2026. Flemish Codex and Wallex versions retain annex 2.2–2.7. Archive and version-bind the applicable regional texts, verify commencement, amendments, transitional period and competent authority before any reactivation; no current nationwide or rail obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-02","evidenceIds":["e3","e4"],"note":"Annex point 2.7 of the royal decree of 28 June 2009 carries no amendment marker of its own and dates from 10 July 2009. It works only within the self-inspection regime, whose opening point 2.1 was replaced by art. 9 of the royal decree of 17 February 2012, in force on 2 March 2012, so that later date is used. An earlier wording may have applied. For the Brussels-Capital Region the annex is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7

- inputSha256: `0af88a0ed1d593cae7ceacb0df7ecb3be05388711d171d45a28ae7638cf3bf9c`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1, 1° (not Brussels since 27 October 2022): in vehicles registered in Belgium, the fire extinguishers prescribed by section 8.1.4 of the ADR must also carry the BENOR V conformity mark or a conformity mark recognised by another EU Member State or by an EFTA country party to the EEA Agreement and the ADR","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"The fire extinguishers prescribed by section 8.1.4 of the ADR must, in addition, carry the BENOR V conformity mark or a conformity mark recognised by another EU Member State or by an EFTA country that is party to the EEA Agreement and the ADR.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher is one that section 8.1.4 of the ADR prescribes.","evidenceIds":["e2","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e6"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e7"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e8"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, grant individual permits for transports of dangerous goods on Belgian territory that the decree prohibits, or allow such transports under conditions other than those of the decree, provided that the transports are clearly defined and temporary (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e13"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared. No amendment marker stands inside point 4.1 in either version; the annex as a whole was amended several times, and the wording of 2009 was not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, and which exemptions exist for small quantities are UNKNOWN here. This record does not say that every vehicle carrying dangerous goods needs an extinguisher.","The text does not list the recognised marks. Inspection and sealing rules, if any, in the ADR are not restated.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Vehicles registered outside Belgium are not covered by point 4.","Other rules of point 4: point 4.1, 2° (final validity date) in lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5; point 4.1, 3° (place in the cab) in lk-edc3a459-8300-48cb-84e9-ea87eebfb303; point 4.2 (main switch) in lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","evidenceIds":["e2","e3"],"note":"Successor for the conformity mark (1°)."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e7"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e8","e13"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60b54cf4-1f77-4b86-be15-b758bed71af7

- inputSha256: `550c31020124c700e88df8fb3732c83127c12f7ba9609a0273bcc1d856de69ea`
- dependencyDigests: `{"lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6": "fd701a95f84562311d9f756137cdd8be831c1cf65c60e43cd41b17b36a68e8ac", "lk-f793ddba-9b96-4760-b439-e4d89770c3f3": "c3d8c37915a70ba844f3d3bb3b1e9c690739c2ac3522266bbdf49473982f45d5"}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60b54cf4-1f77-4b86-be15-b758bed71af7","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.6: if the new visit again shows deficiencies, the minister's delegate withdraws the permission of the IBC owner or holder to do its own periodic tests and inspections","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Delegate of the Minister (gemachtigde van de Minister).","evidenceIds":["e1","e2"]},"action":{"text":"Withdraws the permission to carry out the periodic tests and inspections on IBCs.","evidenceIds":["e2"]},"conditions":[{"text":"The owner or holder has the permission under point 2.4 to carry out the periodic tests and inspections itself; it is checked by a recognised institution at least once a year.","evidenceIds":["e3"]},{"text":"Deficiencies were found again during the new visit and the recognised institution informs the delegate of them.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["\"Deze\" in the last sentence is read as the delegate, the person named last and the one who gives the permission under point 2.4. The text sets no time limit for the withdrawal and says nothing on a hearing, an appeal or a new application.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-510c1a3a-0552-412b-bb82-464147b6a031, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-510c1a3a-0552-412b-bb82-464147b6a031","evidenceIds":["e2"],"note":"Successor for point 2.6, third paragraph, second sentence: withdrawal by the delegate."},{"type":"DEPENDS_ON","target":"lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6","evidenceIds":["e1"],"note":"The withdrawal follows the notice of repeated deficiencies."},{"type":"DEPENDS_ON","target":"lk-f793ddba-9b96-4760-b439-e4d89770c3f3","evidenceIds":["e2"],"note":"The permission withdrawn is the one given under point 2.4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e6","e8"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and annex point 2.1, which opens this regime, was replaced from 2 March 2012 (royal decree of 17 February 2012, art. 9). The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### act-2025-12-18-various-tax p-9d092d09277c37cc30deaefa (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 23. In artikel 66 van hetzelfde Wetboek, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 25 november 2021, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, vierde lid, worden de woorden "of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm" ingevoegd tussen de woorden "of een uitstoot heeft van meer dan 50 gram CO2 per kilometer" en de woorden ", dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte";
2° een paragraaf 1/1 wordt ingevoegd, luidende:
"1/1. In afwijking van paragraaf 1, indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, zijn ook de beroepskosten, met uitsluiting van de brandstofkosten, met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: tegen het in paragraaf 1 bedoelde percentage;
b) wat de andere kosten betreft: tegen het percentage bepaald door de volgende formule:
120 pct.. - (0,5 pct. * gram CO2 per kilometer).
Het overeenkomstig het eerste lid, b), vastgestelde percentage mag niet hoger zijn dan 75 pct. indien het een voertuig betreft dat vóór 1 januari 2028 is gekocht, geleased of gehuurd, tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan het in paragraaf 1 bedoelde tarief voor voertuigen die geen CO2 uitstoten.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is, gekocht, geleased of gehuurd vanaf 1 januari 2018, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.";
3° paragraaf 1/1, tweede lid, ingevoegd bij de bepaling onder 2°, wordt vervangen als volgt:
"Het overeenkomstig het eerste lid, b), vastgestelde percentage mag niet hoger zijn dan:
- 75 pct. indien het een voertuig betreft dat vóór 1 januari 2028 is gekocht, geleased of gehuurd, tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan het in paragraaf 1 bedoelde tarief voor voertuigen die geen CO2 uitstoten;
- 65 pct. indien het een voertuig betreft dat in 2028 is gekocht, geleased of gehuurd.";
4° paragraaf 1/1, tweede lid, vervangen bij de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 57,5 pct. indien het een voertuig betreft dat in 2029 is gekocht, geleased of gehuurd.";
5° paragraaf 1/1, tweede lid, vervangen bij de bepaling onder 3° en gewijzigd bij de bepaling onder 4°, wordt aangevuld met een streepje, luidende:
"- 0 pct. indien het een voertuig betreft dat vanaf 1 januari 2030 is gekocht, geleased of gehuurd.".
```

### act-2025-12-18-various-tax p-2b2861dcd8be52280a248fec (cited by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 24. In artikel 3 van de wet van 25 november 2021 houdende fiscale en sociale vergroening van de mobiliteit worden de bepalingen onder 6°, 7° en 8° vervangen als volgt:
"6° in paragraaf 2 worden de woorden "Paragraaf 1 is niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
7° in paragraaf 3 worden de woorden "in paragraaf 1" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
8° paragraaf 4 wordt vervangen als volgt:
" § 4. In afwijking van de paragrafen 1 en 1/1 en artikel 550 worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald. Deze afwijking geldt niet voor voertuigen die, overeenkomstig artikel 5, § 1, 3°, van het Wetboek van de met de inkomstenbelastingen gelijkgestelde belastingen, van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn.".
```

### act-2025-12-18-various-tax p-eeb6c92341895861eb7e4c24 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 25. Artikel 5 van dezelfde wet wordt vervangen als volgt:
"Art. 5. Artikel 198bis van hetzelfde Wetboek, ingevoegd bij de wet van 27 april 2007 en vervangen bij de wet van 25 december 2017, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### mobility-greening-act-2021-11-25 p-1c66572fe1087d588daafe79 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 2. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, eerste lid, 1°, wordt aangevuld met de woorden "of indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen";
2° in paragraaf 1 wordt tussen het derde en het vierde lid, dat het vijfde lid wordt, een lid ingevoegd, luidende:
"Het overeenkomstig het eerste lid, 2°, vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig als bedoeld in artikel 36, § 2, tiende lid.";
3° paragraaf 2 wordt aangevuld met een bepaling onder 5°, luidende:
"5° voor de kosten met betrekking tot laadstations voor elektrische wagens.";
4° paragraaf 3 wordt vervangen als volgt:
" § 3. De in paragraaf 1 bedoelde beroepskosten omvatten:
1° de kosten die zijn gedaan met betrekking tot de in paragraaf 2, 1° en 3°, bedoelde voertuigen die toebehoren aan derden en gedaan worden door de eindgebruiker van deze voertuigen;
2° het bedrag van de in dit artikel bedoelde kosten die aan derden worden terugbetaald;
3° de kosten van een voertuig dat ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, met uitzondering van het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig.".
```

### mobility-greening-act-2021-11-25 p-78dcf183b96861ead3d84a27 (cited by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 3.In artikel 66 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021 en bij artikel 2 van deze wet, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, eerste lid, 2°, wordt aangevuld met een zin, luidende:
"Het tarief wordt afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.";
2° paragraaf 1, tweede lid, wordt vervangen als volgt:
"Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid, 2°, vastgestelde tarief niet lager zijn dan 50 pct., noch hoger zijn dan 100 pct. en bedraagt het minimum 75 pct. voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangeschafte voertuigen.";
3° in paragraaf 1 wordt tussen het tweede en het derde lid, dat het vierde lid wordt, een lid ingevoegd, luidende:
"Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025 wordt, in afwijking van het eerste lid, de in het eerste lid, 2°, bedoelde formule ook toegepast voor de voertuigen bedoeld in het eerste lid, 1°, en kan het overeenkomstig het eerste lid, 2°, vastgestelde tarief niet hoger zijn dan 75 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot. Voor de voertuigen waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen bedraagt het tarief 0 pct.";
4° in paragraaf 1 worden in het vroegere zevende en achtste lid, die het achtste en negende lid worden, de woorden "derde lid" telkens vervangen door de woorden "vierde lid";
5° paragraaf 1 wordt vervangen als volgt:
" § 1. Beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen zijn niet aftrekbaar, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
6° [1 in paragraaf 2 worden de woorden "Paragraaf 1 is niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
7° in paragraaf 3 worden de woorden "in paragraaf 1" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
8° paragraaf 4 wordt vervangen als volgt:
" § 4. In afwijking van de paragrafen 1 en 1/1 en artikel 550 worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald. Deze afwijking geldt niet voor voertuigen die, overeenkomstig artikel 5, § 1, 3°, van het Wetboek van de met de inkomstenbelastingen gelijkgestelde belastingen, van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn."]1;
9° het artikel word aangevuld met een paragraaf 6, luidende:
" § 6. De kosten met betrekking tot vanaf 1 januari 2030 aangekochte, geleasede of gehuurde laadstations voor elektrische wagens zijn slechts ten belope van 75 pct. aftrekbaar.".
----------
(1)<W 2025-12-18/06, art. 24, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-d0b8aaad34c28b54ebc1fa48 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 4. In artikel 66, § 1, van hetzelfde Wetboek, vervangen bij artikel 3 van deze wet, worden de volgende wijzigingen aangebracht:
1° de paragraaf wordt aangevuld met wat volgt:
", in welk geval het tarief van de aftrekbaarheid gebracht wordt op:
- 100 pct. indien het een vóór 1 januari 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 95 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft.";
2° de paragraaf wordt aangevuld met een streepje, luidende:
"- 90 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
3° de paragraaf wordt aangevuld met een streepje, luidende:
"- 82,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
4° de paragraaf wordt aangevuld met een streepje, luidende:
"- 75 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
5° de paragraaf wordt aangevuld met een streepje, luidende:
"- 67,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.".
```

### mobility-greening-act-2021-11-25 p-813dd180ef8f0c4050b2ecb8 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Artikel 2, 3° en 4°, treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad en is van toepassing vanaf het aanslagjaar 2022.
```

### mobility-greening-act-2021-11-25 p-f2442ddfa06dc2013ea551e6 (cited by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Artikel 3, 1° tot 4°, treedt in werking op 1 januari 2025 en is van toepassing vanaf het aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### mobility-greening-act-2021-11-25 p-cb56690c50b409575ef277d4 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Artikel 3, 9°, treedt in werking op 1 januari 2030.
De artikelen 4, 1°, [1 6, 2° en 8°]1, 7, 2°, [1 8, 2° en 8°]1, en 9, 2°, treden in werking op 1 januari 2027.
De artikelen 4, 2°, 6, 3°, en 8, 3°, treden in werking op 1 januari 2028.
De artikelen 4, 3°, 6, 4°, en 8, 4°, treden in werking op 1 januari 2029.
De artikelen 4, 4°, 6, 5°, en 8, 5°, treden in werking op 1 januari 2030.
De artikelen 4, 5°, 6, 6°, en 8, 6°, treden in werking op 1 januari 2031.
[2 Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### various-fiscal-provisions-act-2026-02-10 p-8aa6d1345de630f7de00e4de (cited by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 56. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 18 december 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden "Paragraaf 1 en artikel 550 zijn niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
2° in paragraaf 3 worden de woorden "in paragraaf 1 en in artikel 550" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
3° in paragraaf 4 worden de woorden "In afwijking van paragraaf 1 van dit artikel en artikel 550" vervangen door de woorden "In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550".
```

### various-fiscal-provisions-act-2026-02-10 p-d290849426d5773018517fa4 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 57. Artikel 198bis van hetzelfde Wetboek, vervangen bij de wet van 25 november 2021, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### various-fiscal-provisions-act-2026-02-10 p-0a94ea750d7587eab7351c81 (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Het zesde lid is niet van toepassing voor de hybride- voertuigen die worden aangekocht vóór 1 januari 2018.".
```

### various-fiscal-provisions-act-2026-02-10 p-11cc97f496b772ab84fd1b2c (cited by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Art. 59. De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### various-fiscal-provisions-act-2026-02-10 p-9e374a029eb86db7af28051a (context by lk-5ec1c671-8922-4bec-9df4-bf85c939563b)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K56-1127 Integraal verslag: 5 februari 2026
```

### arei-amendment-royal-decree-2026-07-20 p-a1f695b402d74d2c96e1d23d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 3. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.3., punt b., derde alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten deze kabels tegen mechanische inwerkingen beschermd worden" vervangen door de woorden "worden deze kabels tegen mechanische inwerking beschermd".
```

### arei-amendment-royal-decree-2026-07-20 p-8e019539eb8b91450c2e7f71 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 4. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:
"3. voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie).".
```

### arei-amendment-royal-decree-2026-07-20 p-834d3f92542077d599b40ae9 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 5. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.6., punt c.2., tweede streepje, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet op 4 m gebracht worden" vervangen door de woorden "wordt op 4 m gebracht".
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Inhoudstafel
```

### electrical-installations-book-3-2025-nl p-e8ce750bd2d80184d07f11df (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
regels van goed vakmanschap, is de volledige bescherming tegen rechtstreekse aanraking verzekerd voor
zover daarenboven de overeenstemming tussen de beschermingsinrichtingen en de doorsneden van de
beschermingsstroombanen derwijze is dat de elektrische leidingen voldoende beschermd zijn tegen
beschadigingen veroorzaakt door een aardingsfout of een kortsluiting
Onderafdeling 7.1.3.3. Bescherming door isolatie met verwijderingsmaatregelen of
bijkomende mechanische beschermingsmaatregelen
a. Bij laagspanning
De elektrische bescherming tegen elektrische schokken bij rechtstreekse aanraking is verzekerd door de
isolatie indien de geleiders van de luchtlijnen ten minste van het type CIFVB, VIFB, BXB of BAXB zijn.
De mechanische bescherming van de geleiders of kabels is verzekerd door een kabelbeschermer in
duurzaam en weerstandbiedend materiaal, op alle plaatsen waar zij kunnen beschadigd worden, met
name tot op 2,5 m boven het maaiveld.
b. Bij hoogspanning
Indien de hoogspanningsluchtlijnen van 1e categorie samengesteld zijn uit kabels voorzien van een
geaarde elektrische beschermingsstroombaan, uitgevoerd volgens de regels van goed vakmanschap, dan
is hierdoor een bescherming tegen elektrische schokken bij rechtstreekse aanraking verzekerd voor zover
daarenboven de overeenstemming tussen de beschermingstoestellen en de doorsneden van de
beschermingsstroombanen derwijze is dat de elektrische leidingen voldoende beschermd zijn tegen de
gevolgen van een aardingsfout of een kortsluiting.
Het gebruik van zulke kabels is ondergeschikt aan het aanbrengen van een bescherming tegen
```

### electrical-installations-book-3-2025-nl p-b13bea05027d943d3d97ae90 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
rechtstreekse aanraking door verwijdering, waarbij de minimumafstanden deze zijn, vereist voor blanke
laagspanningslijnen van 1e categorie, aangegeven in onderafdeling 7.1.3.6.
Daar waar, om functionele redenen deze bescherming door verwijdering niet kan geëerbiedigd worden,
moeten deze kabels tegen mechanische inwerkingen beschermd worden door middel van een
kabelbeschermer uit duurzaam en weerstandbiedend materiaal, overal waar zij kunnen beschadigd
worden, namelijk tot op 2,5 m boven het maaiveld.
Onderafdeling 7.1.3.4. Onbereikbaarheid − Beklimming van steunen
Al de gemakkelijk te beklimmen steunen voor luchtlijnen op laagspanning van 2e categorie en op
hoogspanning, worden op een hoogte van ten minste 3 m van de grond en op een afstand van ten minste
2 m van de geleiders uitgerust met een voorziening die de beklimming zonder speciale hulpmiddelen
moeilijk maakt.
Deze klimwering is niet verplicht :
1. voor steunen van lijnen geplaatst in de aanhorigheden en op de binnenplaatsen van industriële
bedrijven;
2. voor steunen die voor hun beklimming speciale hulpmiddelen vereisen, dat is het geval voor :
− betonnen palen die ofwel glad zijn, ofwel gaten hebben met een diameter kleiner dan of gelijk
aan 25 mm ofwel uitsparingen (gaten met een diameter groter dan 30 mm) die ten minste 1 m
van elkaar liggen op de eerste 3 m vanaf de grond;
− gladde metalen palen.
In de gevallen waar een antibeklimmingsinrichting vereist is moet deze efficiënt of tenminste ontradend
```

### electrical-installations-book-3-2025-nl p-a305f9c20679c16c12afc74c (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
zijn.
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 196
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Onderafdeling 7.1.3.5. Principe van bescherming door verwijdering
a. Algemeenheden
De geleiders van luchtlijnen moeten zich op een bepaalde afstand bevinden van het grondvlak van
openbare wegen, van overspannen binnenplaatsen, tuinen en terreinen en van de gebouwen. Deze
afstand wordt «minimumafstand» genoemd.
Deze minimumafstanden worden berekend en gecontroleerd voor ieder van de volgende hypothesen:
− voor metingen in een verticaal vlak: bij windstilte (de geleider wordt dus verondersteld zich in een
verticaal vlak te bevinden) en de maximale bedrijfstemperatuur van de geleider van 40 °C;
− voor metingen in een horizontaal vlak; bij een geleidertemperatuur van 15 °C en de onder normale
omstandigheden meest ongunstige horizontale normale wind zoals bepaald in punten d.2. en d.3.
van onderafdeling 7.1.6.3.
b. Bij hoogspanning
Voor wat betreft de hypothese bedoeld in 1ste streepje van punt a. voor metingen in een verticaal vlak,
moet men rekening houden met de maximale bedrijfstemperatuur voor hoogspanningslijnen van 2e
categorie.
Onderafdeling 7.1.3.6. Minimumafstanden voor verschillende types van lijnen
a. Algemeenheden
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-7f48a6c99ebf53b1651c315b (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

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
Dossiernummer : 2019100302
Naar boven
Naar boven
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-dc6e504fc9c3b9843cca56da (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Titel
2019042183
3 OKTOBER 2019. - Besluit van de Brusselse Hoofdstedelijke Regering tot wijziging van artikel 32bis van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 14 oktober 2019
Nummer: 2019042183
bladzijde: 94018
Dossiernummer: 2019-10-03/02
Inwerkingtreding : 24 oktober 2019
Deze tekst heeft de volgende teksten gewijzigd:
2010014111 1968031501
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-a5c8ec7c7c3352db25ad1dfe (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Inhoudstafel
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-dac6dd9601c7b74aa3a3add4 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Artikel 1. Aan artikel 32bis, 2.2 van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen, ingevoegd bij koninklijk besluit van 23 september 1991 en gewijzigd bij het besluit van de Brusselse Hoofdstedelijke Regering van 14 juni 2018, wordt een punt toegevoegd, dat luidt als volgt:
"voor dubbel gelede voertuigen met vier of meer assen: 38.000 kg.".
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-91137edda5ba77c602f203be (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 2. Artikel 3/1 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, ingevoegd bij het koninklijk besluit van 27 februari 2013, wordt vervangen door wat volgt:
"Art. 3/1. Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:
1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:
a) het leger;
b) de politiediensten;
c) de wegbeheerders;
d) de civiele bescherming;
e) de brandweer;
2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;
3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 m;
4° praalwagens, binnen de voorwaarden vermeld in artikel 56bis van de Wegcode;
In de gevallen, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, die het uitzonderlijk voertuig gebruikt. De overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen."
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-c01884bc31df97c21be7bb01 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 3. De Regering van het Brusselse Hoofdstedelijk Gewest kan de inverkeerstelling van dubbel gelede voertuigen met vier of meer assen toelaten, zolang de maximale lengte hiervan 25,25m niet overschrijdt. De Regering bepaalt de trajecten die deze voertuigen mogen afleggen.
```

### exceptional-vehicles-royal-decree-2010 p-06301d79508186c104dbcbad (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 3.Een uitzonderlijk voertuig is een auto, een aanhangwagen of een sleep, zoals gedefinieerd in artikel 1 van het technisch reglement, die wegens zijn constructie of wegens zijn ondeelbare lading, de grenzen inzake massa of afmetingen overschrijdt vastgesteld in de Wegcode en het technisch reglement.
[1 De vergunning kan, indien het vervoer het vereist, afwijken van artikel 49.1, eerste lid van de Wegcode.]1
----------
(1)<KB 2013-02-27/03, art. 2, 003; Inwerkingtreding : 10-04-2013>
```

### exceptional-vehicles-royal-decree-2010 p-3069523122739de0492ae693 (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 3/1. [1 § 1. Praalwagens zijn, binnen de voorwaarden van artikel 56bis van de Wegcode, niet onderworpen aan de bepalingen van dit besluit, evenals uitzonderlijke voertuigen, op de openbare weg in het verkeer gebracht :
- door het leger;
- door de politiediensten;
- door de wegbeheerders voor het uitvoeren van hun opdrachten;
- door de aannemers van de wegbeheerders die tijdens de winterperiode belast zijn met het ruimen van sneeuw of het strooien, voor zover het uitzonderlijk karakter van het voertuig ontstaat door de sneeuwschop of de strooiïnstallatie;
- door de civiele bescherming;
- door de brandweer;
of opgevorderd door de overheid voor rampenbestrijding.
In deze gevallen gebeurt het uitzonderlijk vervoer onder de leiding van de overheid die het uitzonderlijk voertuig gebruikt. Deze overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsmede om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.
§ 2. De gemeenteraden mogen aanvullende reglementen vaststellen waarbij de toepassing van de bepalingen van dit besluit wordt geschorst of gewijzigd voor het verkeer tussen de laad- en loskaaien, de opslagplaatsen, de hangars en de magazijnen gelegen binnen de zee- of de rivierhavens.]1
----------
(1)<Ingevoegd bij KB 2013-02-27/03, art. 3, 003; Inwerkingtreding : 10-04-2013>
Art. 3/1_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:
1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:
a) het leger;
b) de politiediensten;
c) de wegbeheerders;
d) de civiele bescherming;
e) de brandweer;
2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;
```

### exceptional-vehicles-royal-decree-2010 p-acc35a6ca2ed19098ed35a9d (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 m;
4° praalwagens, binnen de voorwaarden vermeld in artikel 56bis van de Wegcode;
In de gevallen, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, die het uitzonderlijk voertuig gebruikt. De overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.]1
----------
(1)<BESL 2019-10-03/02, art. 2, 007; Inwerkingtreding : 24-10-2019>
Art. 3/1_VLAAMS_GEWEST.
[1 Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:
1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:
a) het leger;
b) de politiediensten;
c) de wegbeheerder;
d) de civiele bescherming;
e) de brandweer;
2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;
3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 meter;
4° praalwagens, binnen de voorwaarden, vermeld in artikel 56bis van de Wegcode.
In de gevallen, vermeld in het eerste lid, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, de natuurlijke persoon of de rechtspersoon die het uitzonderlijk voertuig gebruikt. De overheid, de natuurlijke persoon of de rechtspersoon neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.]1
----------
(1)<BVR 2018-10-26/06, art. 2, 006; Inwerkingtreding : 07-12-2018>
```

### exceptional-vehicles-royal-decree-2010 p-80036ae54231cfe3bb714904 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 4. De categorieën van uitzonderlijke voertuigen zijn de volgende :
1° Categorie 1 : het uitzonderlijk voertuig van deze categorie voldoet aan volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte kleiner dan of gelijk aan 19,00 meter;
b) voor een sleep is zijn lengte kleiner dan of gelijk aan 27,00 meter;
c) zijn breedte is kleiner dan of gelijk aan 3,50 meter;
d) zijn hoogte en zijn massa voldoen aan de Wegcode en het technisch reglement;
2° Categorie 2 : het uitzonderlijk voertuig van deze categorie voldoet aan minstens één van de volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;
b) voor een sleep is zijn lengte groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;
c) zijn breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;
d) zijn hoogte overschrijdt de grenzen voorzien in de Wegcode en het technisch reglement en is kleiner dan of gelijk aan 4,50 meter;
e) zijn massa overschrijdt de grenzen voorzien in het technisch reglement en is kleiner dan of gelijk aan 90,000 ton;
3° Categorie 3 : het uitzonderlijk voertuig van deze categorie voldoet aan minstens één van volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;
b) voor een sleep is zijn lengte groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
c) zijn breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;
d) zijn hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;
e) zijn massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;
4° Categorie 4 : het uitzonderlijk voertuig van deze categorie voldoet aan minstens één van volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte groter dan 28,00 meter;
```

### exceptional-vehicles-royal-decree-2010 p-e8ea9447e9e3ed31d4b04399 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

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
Dossiernummer : 2010060213
Naar boven
Naar boven
```

### exceptional-vehicles-royal-decree-2010 p-9526292f50fab1163582eee9 (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Titel
2010014111
2 JUNI 2010. - Koninklijk besluit betreffende het wegverkeer van uitzonderlijke voertuigen (NOTA: Opgeheven voor het Brussels Hoofdstedelijk Gewest door <BWG 2024-03-21/80, art.49, 009; Inwerkingtreding : 01-03-2024>) (NOTA : Raadpleging van vroegere versies vanaf 14-06-2010 en tekstbijwerking tot 13-08-2024)
Bron: Mobiliteit en Vervoer
Publicatie: 14 juni 2010
Nummer: 2010014111
bladzijde: 37083
Dossiernummer: 2010-06-02/13
Inwerkingtreding : 1 juli 2010
Deze tekst wijzigt de volgende tekst:
1975120109
8 gearchiveerde versies
11 uitvoeringbesluiten
```

### exceptional-vehicles-royal-decree-2010 p-798964d1bee400e5f939e274 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Inleidende bepaling
```

### brussels-public-road-code-2024 p-78e42d1afaa25040170fc066 (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a)

```text
Art. 10. § 1. Op autosnelwegen en autowegen is de verkoop of het te koop aanbieden van enig voorwerp verboden, behoudens toelating van de minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of van zijn gemachtigde.
§ 2. De minister tot wiens bevoegdheid het beheer van de autosnelwegen en autowegen behoort of zijn gemachtigde kan, wegens bijzondere omstandigheden, alle voorlopige maatregelen treffen tot regeling van het verkeer op een bepaalde plaats van een autosnelweg of autoweg.
§ 3. De minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of zijn gemachtigde kan, onder de door hem vastgestelde voorwaarden, het uitzonderlijk vervoer toelaten de autosnelwegen te volgen en er te rijden met een lagere snelheid dan 70 km per uur.
HOOFDSTUK 3. - Parkeren
Afdeling 1. - Beperkte parkeertijd
```

### brussels-public-road-code-2024 p-94aec3bcca184be85361b0dd (cited by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a)

```text
Art. 11. § 1. Het model van de parkeerschijf wordt bepaald door de minister bevoegd voor verkeersveiligheid.
Met de hierboven bedoelde parkeerschijf wordt gelijkgesteld de parkeerschijf die overeenstemt met het model dat is bepaald door de bevoegde overheid van het land waar het voertuig waarin de parkeerschijf wordt aangebracht, is ingeschreven.
§ 2. Wanneer het gebruik ervan verplicht is, wordt de parkeerschijf of de parkeerkaart overeenkomstig de voorschriften die erop zijn vermeld, zichtbaar en leesbaar aangebracht op de binnenkant van de voorruit of, als er geen voorruit is, op het voorste gedeelte van de auto, de vierwielige bromfiets of de drie- of vierwieler met motor.
Behalve wanneer er bijzondere voorwaarden zijn aangebracht op de signalisatie, is het gebruik van de schijf voorgeschreven van 9 uur tot 18 uur, behalve op zondag en feestdagen, en voor een maximumduur van twee uur.
§ 3. De parkeerschijf wordt ook in de volgende gevallen gebruikt:
1° om, binnen de bebouwde kommen, op de openbare weg voertuigen met een maximale toegelaten massa van meer dan 7,5 ton te parkeren; de maximale parkeertijd is beperkt tot 8 uur na elkaar behoudens plaatselijke reglementering;
2° om, op de openbare weg reclamevoertuigen te parkeren voor publicitaire doeleinden; de maximale parkeertijd is beperkt tot 3 uur na elkaar;
3° om op de openbare weg motorvoertuigen die niet meer kunnen rijden en aanhangwagens te laten parkeren; de maximale parkeertijd is beperkt tot 24 uur na elkaar.
§ 4. De bestuurder plaatst de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.
Het is verboden onjuiste aanduidingen op de schijf te laten verschijnen. De aanduidingen van de schijf mogen niet gewijzigd worden voordat het voertuig de parkeerplaats verlaten heeft.
Het voertuig moet de parkeerplaats verlaten hebben uiterlijk bij het verstrijken van de vergunde parkeerduur.
Afdeling 2. - Betalend parkeren
```

### brussels-public-road-code-2024 p-265212917169b14e5abf8ceb (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a)

```text
Art. 12. § 1. Op plaatsen met parkeermeters of parkeerautomaten, of op parkeerplaatsen voorzien van een laadinfrastructuur voor elektrische voertuigen, gebeurt het parkeren op de wijze en onder de voorwaarden die op deze toestellen zijn vermeld.
§ 2. Is de dichtstbijzijnde parkeermeter of parkeerautomaat buiten gebruik, dan is de parkeerschijf gebruikt volgens de nadere regels van artikel 11 van dit besluit.
§ 3. Het betalend parkeren kan eveneens gebeuren op andere wijzen en onder andere voorwaarden die ter plaatse ter kennis van de betrokkenen worden gebracht.
§ 4. Wanneer het gebruik ervan verplicht is, wordt de parkeerkaart overeenkomstig de voorschriften die erop zijn vermeld, zichtbaar en leesbaar aangebracht op de binnenkant van de voorruit of, als er geen voorruit is, op het voorste gedeelte van het motorvoertuig.
Afdeling 3. - Voorbehouden parkeerplaatsen voor houders van een bewonerskaart of een parkeerkaart voor autodelen
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a, lk-8a22bb26-0240-4997-ba35-cc2bf99c97be, lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a, lk-8a22bb26-0240-4997-ba35-cc2bf99c97be, lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a, lk-8a22bb26-0240-4997-ba35-cc2bf99c97be, lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-4a94efe2bb17a0b30d529401 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 7.De snelheid is beperkt volgens het type openbare weg:
1° buiten de bebouwde kommen:
a) tot 120 km per uur op de openbare wegen verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; de snelheid van voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton, van autobussen en autocars, is hier evenwel beperkt tot 90 km per uur; de lagere snelheidsbeperkingen opgelegd door het verkeersbord C43 of voortvloeiend uit artikel 8 blijven van toepassing;
b) tot 70 km per uur op de andere openbare wegen; de lagere of hogere snelheidsbeperkingen opgelegd of toegelaten door verkeersborden, of de beperkingen voortvloeiend uit artikel 8 wanneer deze lager zijn dan de andere snelheidsbeperkingen, blijven van toepassing;
2° binnen de bebouwde kommen tot 30 km per uur; op sommige openbare wegen kan evenwel een lagere of hogere snelheidsbeperking opgelegd of toegelaten worden door verkeersborden; de lagere snelheidsbeperkingen voortvloeiend uit artikel 8 blijven van toepassing;
3° op wegen voorbehouden voor voetgangers, fietsers, ruiters en bestuurders van speedpedelecs afgebakend door de borden R9 en R11 tot 30 km per uur;
4° In [1 fietszones]1 aangeduid door de borden R17 en R19 tot 30 kilometer per uur;
5°[1 binnen de erven afgebakend door de borden R5 en R7 tot 20 km per uur]1;
6° [1 in de voetgangerszones afgebakend door de borden R14 en R15, de speelstraten afgebakend door het verkeersbord C1 met onderbord M63 en de schoolstraten afgebakend door het verkeersbord C1 met onderbord M65]1tot het stapvoets rijden.
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 4, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-cfe22c4fb6e4dcdf520f3782 (cited by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 8.De snelheid van de voertuigen is volgens de aard van het voertuig, beperkt :
1° tot 70 km per uur voor autobussen en autocars behalve op openbare wegen binnen de bebouwde kom en op openbare wegen buiten de bebouwde kom verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden; op de andere openbare wegen buiten de bebouwde kom waar een verkeersbord een hogere snelheid toelaat, blijft de snelheid evenwel beperkt tot 70 km per uur;
[1 1° /1 100 km/u, voor autocars die uitgerust zijn met een snelheidsbegrenzer tot 100 km/u en waarvan alle zitplaatsen zijn uitgerust met een veiligheidsgordel; ]1
2° tot 60 km per uur voor andere voertuigen en slepen met luchtbanden en met een maximale toegelaten massa van meer dan 7,5 ton, behalve op openbare wegen binnen de bebouwde kom en op openbare wegen buiten de bebouwde kom verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; op de andere openbare wegen buiten de bebouwde kom waar een verkeersbord een hogere snelheid toelaat, blijft de snelheid evenwel beperkt tot 60 km per uur;
3° tot de grens vastgesteld in het technische reglement van de auto's of, bij ontstentenis daarvan, tot 40 km per uur voor voertuigen met cushionbanden, met elastische of onbuigzame banden alsook voor de voertuigen die naar bouw en oorsprong niet met een ophanging uitgerust zijn;
4° tot 20 km per uur voor de gemotoriseerde voortbewegingstoestellen;
5° De snelheid van de volgende voertuigen of slepen van voertuigen die in afwijking van art. 40 § 1 van de federale Code van de openbare weg meer dan één aanhangwagen trekken, tot 25 km per uur:
a) slepen van kermisvoertuigen, woonwagens inbegrepen;
b) slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;
c) slepen van landbouwvoertuigen die rijden binnen een straal van 25 km van de hoeve;
d) toeristische miniatuurtreinslepen mits de exploitatie ervan, door de gemeenteoverheid als "openbare ontspanning" wordt toegelaten en zij voldoen aan de voorschriften van de gemeentelijke machtiging;
e) slepen van publiciteitsmaterieel;
f) slepen van folkloristische voertuigen;
g) de voertuigen van de politie of de krijgsmacht;
h) langere en zwaardere slepen die onder de voorwaarden bepaald door de minister bevoegd voor infrastructuur aan het verkeer deelnemen;
i) de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet;
6° Voor de voertuigen die conform artikel 40 § 4 van de federale Code van de openbare weg gebruik maken van noodkoppelingen of hulpkoppelingen, tot 25 km per uur [1 ;]1
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 5, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3bf6675c3975c38c03af2dc3 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Afdeling 3. - Inhaalverbod
```

### public-road-code-royal-decree-2024 p-73f066c1e4f190a0d71b46f1 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 39.Gedrag tegenover georganiseerde groepen weggebruikers.
§ 1. Het is de bestuurder verboden te breken door een georganiseerde groep van weggebruikers, zoals een rij scholieren, een op mars zijnde militaire kolonne, een stoet of samenkomst naar aanleiding van een [1 cultureel, sportief of toeristisch]1 evenement.
§ 2. [1 Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat een wedstrijdkaravaan of een publiciteitskaravaan met een rode vlag aankondigt;
2° bij het naderen van de renner of de groep renners die aan een wielerwedstrijd deelnemen;
3° bij het naderen van het voertuig of de voertuigen van een wedstrijdkaravaan of een publiciteitskaravaan, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten.]1
----------
(1)<KB 2026-06-30/09, art. 24, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-4dc1c75a2f5f2ae36dd0d734 (cited by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 40.Slepen.
§ 1. Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken.
Evenwel:
1° een motorfiets met zijspanwagen mag alleen een aanhangwagen trekken indien het zijspanwiel uitgerust is met een rem;
2° een takelwagen mag een trekkend voertuig met oplegger trekken, uitsluitend [1 met het oog op een herstelling]1.
§ 2. Paragraaf 1 geldt niet voor de hierna genoemde voertuigen:
1° slepen van [1 foorvoertuigen]1, woonwagens inbegrepen;
2° slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;
3° slepen van landbouwvoertuigen die rijden binnen een straal van 25 km van de hoeve;
4° toeristische [1 miniatuurtreinen]1 mits de exploitatie ervan, door de gemeenteoverheid als "openbare ontspanning" wordt toegelaten en zij voldoen aan de voorschriften van de gemeentelijke machtiging;
5° slepen van publiciteitsmaterieel;
6° slepen van folkloristische voertuigen;
7° slepen van voertuigen van de politie of de krijgsmacht, als de bepaling onder paragraaf 1 onverenigbaar is met de aard of met de tijdelijke of vaste aanwending van het voertuig.
De totale lengte van de slepen mag niet meer dan 25 m bedragen, behalve voor de voertuigen van de krijgsmacht.
§ 3. Het is verboden een motorvoertuig te slepen behalve indien dit voertuig zich niet meer op eigen kracht kan verplaatsen of niet meer alle veiligheidswaarborgen biedt.
§ 4. Mogen slechts door de bestuurders van auto's worden gebruikt in geval van overmacht en uitsluitend om het voertuig tot op de plaats van herstelling te brengen:
1° de hulpkoppeling alleen voor een aanhangwagen waarvan de hoofdkoppeling of de bevestiging ervan niet meer de vereiste veiligheid biedt;
2° de noodkoppeling voor een auto of een vierwieler met motor die zich niet meer op eigen kracht kan verplaatsen of die niet alle veiligheidswaarborgen biedt.
§ 5. Zodra de afstand tussen de voorkant van een getrokken voertuig en de achterkant van het trekkend voertuig groter is dan 3 m, moet de koppeling gesignaleerd worden:
1° als het voertuig niet moet verlicht zijn: door een rode lap;
```

### public-road-code-royal-decree-2024 p-61227a9f347460675afb0e99 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
2° als het voertuig moet verlicht zijn: door een van de zijkant zichtbaar oranje-geel licht, tenzij de koppeling verlicht is.
----------
(1)<KB 2026-06-30/09, art. 25, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 4. - Zitplaatsen en veiligheidsuitrusting.
```

### public-road-code-royal-decree-2024 p-bfbcceeb26912ed24f025c9f (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 85.Overgangsbepalingen.
§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
§ 2. [1 In afwijking van § 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.]1
§ 3. In afwijking van § 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding "Fietsstraat" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
----------
(1)<KB 2026-06-30/09, art. 57, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-72333dac1a20a6467933c6d7 (cited by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 86.Inwerkingtreding.
Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<KB 2026-06-30/09, art. 58, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-ddaf971596f2871fb3751c4a (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 87. Uitvoeringsbepaling.
De minister bevoegd voor het Wegverkeer is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108931)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026> Art. N2.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108943)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026>
```

### brussels-public-road-code-2024 p-b08447dd3a2b2922382fe189 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc)

```text
Art. 15. Bij overtreding van de bepalingen van de artikelen 11 tot 14 van dit besluit kan het voertuig met een wielklem worden geïmmobiliseerd.
HOOFDSTUK 4. - Lading
Afdeling 1. - Lading van voertuigen
Onderafdeling 1. - Algemene voorschriften
```

### brussels-public-road-code-2024 p-94d151ccc05b848c0d093765 (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 16.§ 1. De lading van een voertuig is zodanig geschikt dat ze bij normale wegomstandigheden :
1° de zichtbaarheid voor de bestuurder niet kan hinderen;
2° geen gevaar voor de bestuurder, de vervoerde personen en de andere weggebruikers kan vormen;
3° geen schade kan veroorzaken aan de openbare weg, zijn aanhorigheden, zijn kunstwerken of aan openbare of privéeigendommen;
4° niet op de openbare weg kan slepen of vallen;
5° de stabiliteit van het voertuig niet in het gedrang kan brengen;
6° de lichten, de reflectoren en het inschrijvingsnummer niet onzichtbaar kan maken.
Deze bepalingen gelden niet voor winterdienstvoertuigen wanneer de aard van hun opdracht het rechtvaardigt.
§ 2. Ladingen van graangewassen, vlas, stro, paarden- of veevoeder in bulk of in balen, zijn overdekt met een dekzeil of met een net. Deze bepaling geldt echter niet voor vervoer binnen een straal van 25 km van de plaats van lading, voor zover het niet langs een autosnelweg gebeurt.
§ 3. Bestaat de lading uit lange stukken, dan moeten deze onderling en ook aan het voertuig zo stevig vastgemaakt worden dat zij bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen.
§ 4. Al wat dient om de lading vast te maken of te beschutten moet in goede staat zijn en correct worden gebruikt.
Elk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil, een net, enz. moet de lading nauw omsluiten.
§ 5. De bestuurder van het voertuig neemt de nodige maatregelen om te voorkomen dat de lading, alsook al wat dient om de lading vast te maken of te beschutten, door lawaai de bestuurder zou hinderen, het publiek ongemak zou aandoen of de dieren zou doen schrikken.
§ 6. Indien zij- of achterdeuren bij uitzondering moeten openblijven, moeten zij zodanig vastgezet worden dat zij niet uitsteken buiten de grootste zijomtrek van het voertuig.
§ 7. [1 De massa]1 van de aan een fiets gekoppelde aanhangwagen mag niet meer bedragen dan 80 kg, inclusief lading en passagiers.
Een aanhangwagen met een massa van meer dan 80 kg mag evenwel gebruikt worden als deze voorzien is van een remsysteem dat automatisch in werking treedt als de fietser remt.
----------
(1)<BESL 2026-06-18/06, art. 6, 002; Inwerkingtreding : 09-07-2026>
Onderafdeling 2. - Afmetingen
```

### brussels-public-road-code-2024 p-6014fcfd94fdac03bf7afe08 (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 17.§ 1. De breedte van een beladen voertuig, gemeten met al de uitstekende delen inbegrepen, mag de volgende maxima niet te boven gaan :
1° auto, bespannen voertuig of de aanhangwagen ervan: 2,55 meter of 2,6 meter indien het voertuig een breedte heeft 2,6 meter overeenkomstig het Koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens en hun veiligheidstoebehoren moeten voldoen ; evenwel :
a) wanneer de lading bestaat uit graangewassen, vlas, stro, paarden- of veevoeder in bulk, met uitsluiting van de geperste balen, mag de breedte van het geladen voertuig 2,75 meter bedragen;
b) wanneer de lading is samengesteld zoals hierboven aangegeven en vervoerd wordt binnen straal van 25 km van de plaats van lading, mag de breedte van het geladen voertuig 3 meter bedragen;
2° in de onder a) en b) van punt 1° bepaalde gevallen mag geen enkele vaste steun zodanig geplaatst worden dat enig deel van die steun zich op meer dan 1,25 meter van het overlangse vlak van symmetrie van het voertuig bevindt;
3° de bepalingen van punt 1° gelden niet voor winterdienstvoertuigen wanneer de aard van hun opdracht het rechtvaardigt;
4° bromfiets met drie of vier wielen, drie- en vierwieler met of zonder motor of de aanhangwagen ervan : de breedte van de lading mag ten hoogste 0,30 meter meer bedragen dan de breedte van het niet beladen voertuig, met een volstrekt maximum van 2,50 meter;
5° handkar: 2,50 meter;
6° fiets: de breedte van een door een fiets getrokken aanhangwagen voor het vervoer van goederen mag niet meer bedragen dan 1,20 meter, gemeten met inbegrip van alle uitstekende delen;
7° motorfiets, zonder zijspanwagen of zijn aanhangwagen: 1,25 meter;
8° motorfiets met zijspanwagen: de breedte van de lading mag ten hoogste 0,30 meter meer bedragen dan de breedte van het niet-beladen voertuig [1 ;]1
[1 tweewielige bromfiets of hun aanhangwagen: de breedte van de lading mag niet meer bedragen dan 1,00 meter.]1
§ 2. In geen geval mag de lading van voren buiten het vooreinde van het voertuig, of indien het een bespannen voertuig is, buiten de kop van het gespan uitsteken.
Evenwel mag de lading van slepen die uitsluitend bestemd zijn voor het vervoer van auto's van voren ten hoogste 0,50 meter uitsteken.
§ 3. De lading van fietsen, bromfietsen, motorfietsen, drie- en vierwielers met of zonder motor en de bijhorende aanhangwagens mag van achteren niet meer dan 0,50 meter uitsteken buiten het voertuig of de aanhangwagen. De lengte van aanhangwagens, getrokken door rijwielen zonder motor, mag, lading inbegrepen, niet meer bedragen dan 2,50 meter.
§ 4. De lading van de andere voertuigen mag niet verder dan 1 meter buiten het achtereinde van het voertuig uitsteken.
Het uitstekende gedeelte mag evenwel neerkomen op:
1° 3 meter, wanneer een van deze voertuigen met lange ondeelbare stukken beladen is;
2° 1,50 meter, voor de ladingen van slepen die uitsluitend bestemd zijn voor het vervoer van auto's.
Deze bepalingen gelden niet voor winterdienstvoertuigen wanneer de aard van hun opdracht het rechtvaardigt.
```

### brussels-public-road-code-2024 p-0aee095ebe4a522e8c562983 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 19. § 1. De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen.
§ 2. De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien.
Afdeling 3. - Allerhande bepalingen
```

### brussels-public-road-code-2024 p-13e7549d444d60ec1ff7f202 (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc)

```text
Art. 20.§ 1 Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden.
Dit is ook het geval bij overtreding van de bepalingen van het technisch reglement van de auto's betreffende [1 de maximale toegelaten massa of de massa"]1 in beladen toestand van de voertuigen.
§ 2 De artikelen 7, 11, [1 12 en 17]1van dit besluit gelden niet voor de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet, als zij onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
[1 § 3. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren.
Artikelen 16 tot en met 18 zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Artikelen 7 en 8 zijn niet van toepassing op de de bevoegde personen bedoeld in artikel 3, § 1, 2°, bij de uitoefening van hun opdracht, wanneer de aard van die opdracht dit rechtvaardigt en zij zich verplaatsen met een prioritair voertuig dat gebruikmaakt van blauwe lichten.]1
----------
(1)<BESL 2026-06-18/06, art. 8, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3c9f3730c4123846a82daf57 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc)

```text
Art. 21. Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht.
HOOFDSTUK 5. - Technische voorschriften betreffende motorvoertuigen en de aanhangwagens ervan
Afdeling 1. - Drijfwerk, lawaai, rook
```

### brussels-public-road-code-2024 p-00285fc7c5d851576fc196d5 (cited by lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
§ 5. De hoogte van een beladen voertuig mag niet meer dan 4 meter bedragen.
Die van een rijwiel zonder motor mag, lading inbegrepen, niet meer dan 2,50 meter bedragen.
§ 6. De lading van een voortbewegingstoestel mag niet meer dan 0,50 meter vooraan en achteraan en 0,30 meter aan elke kant overschrijden.
De hoogte van een beladen voortbewegingstoestel mag niet meer dan 2,50 meter [1 bedragen]1.
----------
(1)<BESL 2026-06-18/06, art. 7, 002; Inwerkingtreding : 09-07-2026>
Onderafdeling 3. - Signalisatie
```

### brussels-public-road-code-2024 p-e0ca02d71bce4ed61f081b84 (cited by lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 18. § 1. Als de voertuigen niet verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door een vierkantig bord dat zo aan het grootste uitstekende gedeelte van de lading bevestigd wordt dat het zich bestendig in een verticaal vlak loodrecht op het langsvlak door het midden van het voertuig bevindt. Dit bord heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen moeten voorzien zijn van retro-reflecterende producten.
§ 2. Als de voertuigen verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door het hierboven beschreven bord, aangevuld met een naar achteren gericht rood licht, en een oranje reflector aan elke zijkant.
Het hoogste punt van het lichtdoorlatende of weerkaatsend gedeelte van de voor het signaleren van het achtereinde van een lading gebezigde middelen mag zich op niet meer dan 1,60 meter boven de grond bevinden.
Het laagste punt ervan mag zich op niet minder dan 0,40 meter boven de grond bevinden.
Bovendien :
1° bij een voertuig dat krachtens het technisch reglement van de auto's zijreflectoren moet voeren, moeten één of meerdere supplementaire oranje zijreflectoren op de lading aangebracht worden wanneer de afstand tussen de buitenrand van de reflector die het grootste uitstekende gedeelte van de lading signaleert, en de buitenrand van de achterste reflector van het voertuig, groter is dan 3 meter en in geen geval mag de afstand tussen de buitenranden van twee opeenvolgende reflectoren groter zijn dan 3 meter.
2° bij een voertuig dat krachtens het technisch reglement van de auto's geen zijreflectoren moet voeren, mogen één of meer oranje zijreflectoren op de lading aangebracht worden ;
3° wanneer het voertuig verlicht moet zijn, moeten de ladingen die zodanig buiten de zijkant van het voertuig komen dat hun uiterste zijkant zich op meer dan 0,40 meter van de buitenrand van het lichtdoorlatende gedeelte van het standlicht bevindt, door omtreklichten en reflectoren gesignaleerd worden.
De lichten en reflectoren die aan de voorzijde zichtbaar zijn moeten wit zijn, deze die aan de achterzijde zichtbaar zijn, moeten rood zijn.
Het lichtdoorlatende of het lichtweerkaatsende gedeelte van deze lichten of reflectoren bevindt zich op minder dan 0,40 meter van het uitstekende gedeelte.
Afdeling 2. - Uitzonderlijk vervoer
```

### dangerous-goods-royal-decree-2009 p-901b7b3a0766f08a91da8e36 (context by lk-15e82393-53b2-415a-a750-9630c41d047e, lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-826fa182177189b5be79d432 (cited by lk-15e82393-53b2-415a-a750-9630c41d047e, lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (context by lk-15e82393-53b2-415a-a750-9630c41d047e, lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-32b0234a62f79f82921db7d8 (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 4. Met uitzondering van de afwijkingen in hoofdstuk IV, worden gevaarlijke goederen niet vervoerd wanneer dat is verboden door het RID of het ADR.
Onverminderd de algemene regels inzake markttoegang of de algemeen toepasselijke regels op het vervoer van goederen, is de toestemming voor het vervoer van gevaarlijke goederen, onderworpen aan de naleving van de voorwaarden van het RID of het ADR en van de bepalingen opgenomen in dit besluit.
Art. 4_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK III. - Beperkingen
HOOFDSTUK III. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3576dd0f9a8c05921afaa9f2 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 5. Met het oog op de veiligheid van het vervoer kan de Minister, behalve wat constructievoorschriften betreft, strengere bepalingen instellen voor binnenlands vervoer van gevaarlijke goederen dat wordt verzekerd door voertuigen en wagons die in België zijn ingeschreven of in het verkeer zijn gebracht.
Wanneer de Minister of zijn gemachtigde na een ongeval of incident op Belgisch grondgebied van oordeel is dat de toepasselijke veiligheidsvoorschriften onvoldoende zijn gebleken om de gevaren van vervoer te beperken en er dringend maatregelen moeten worden genomen, brengt hij de Europese Commissie, tijdens de voorbereidingsfase, op de hoogte van de maatregelen die hij van plan is te nemen.
Art. 5_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8bfbead62ae3427342db6738 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-8bd8bf993a47b99be8c73b6c (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-3252b7eadadc47d00f15566c (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-aa7aa9fcd7e0706ae4dfb2ab (context by lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

```text
Art. 11. De gemachtigde van de Minister kan een overeenkomstig artikel 8 of 9 verleende afwijking uitbreiden, mits voorafgaand akkoord door de Europese Commissie.
Art. 11_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7fcaf31f04180a26cedb3ea0 (cited by lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

```text
Art. 12. De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn.
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-9cc158736a084b65009435fe (context by lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

```text
Art. 13. Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd.
Art. 13_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (cited by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (cited by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerciële- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1° volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2° datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (cited by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

```text
3° de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4° de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5° de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in België wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in België, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vóór 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-93c9305fa485157711dcf44f (context by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368)

```text
Art. 33.De Minister van Binnenlandse Zaken, de Minister van Financiën en de Minister bevoegd voor het Vervoer te Land, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Art. 33_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
BIJLAGE.
Art. N. Bijlage.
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
```

### dangerous-goods-royal-decree-2009 p-50a4bdcabe1390aa0f0b03c6 (context by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-7dadd6773e21a31e2d23a387 (cited by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-d35b50fc5a1a962ec0f0db1d (context by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4, lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-d5bb16d5b3a3ef3b79f33a92 (context by lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e)

```text
Art. 19. De instellingen dienen de instructies na te leven die hen door de Minister of zijn gemachtigde worden gegeven.
De instellingen melden onverwijld aan de Minister of aan zijn gemachtigde :
- elke wijziging van de statuten van de instelling;
- elke wijziging van organisatorische of technische aard die de naleving van de machtigingsvoorwaarden kunnen beïnvloeden;
- elke intrekking of wijziging van de in artikel 18, tweede alinea bedoelde accreditatie;
- elke aanvraag tot uitbreiding van de in artikel 18, tweede alinea bedoelde accreditatie.
De instellingen dienen, op aanvraag van de Minister of van zijn gemachtigde, onverwijld alle informatie te verstrekken die betrekking heeft op de activiteiten en de werking van de instelling, of die van belang is voor het toezicht op de naleving van de bepalingen van dit besluit.
Art. 19_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-43610a61a2fdbf902244602e (cited by lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e)

```text
Art. 20. Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte.
Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd.
Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-416017f1609beaba3e506541 (context by lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e)

```text
Art. 21. De machtigingsaanvraag moet :
- gericht worden aan de Minister of zijn gemachtigde;
- een gedetailleerde opsomming van de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, evaluaties en toezichten bevatten waarvoor de machtiging wordt aangevraagd;
- vergezeld zijn van :
- stukken waaruit blijkt dat de instelling voldoet aan de bepalingen opgenomen in artikel 18;
- een verklaring waarin de instelling zich ertoe verbindt te voldoen aan de bepalingen van artikelen 19 en 20;
- zo nodig, een kopij van de verslagen van de door de accreditatie-instelling uitgevoerde audits.
Er wordt verondersteld dat de instelling over voldoende technische bekwaamheid beschikt in het domein waarop de aanvraag betrekking heeft, wanneer de in artikel 18, § 2, vermelde accreditatie expliciet verwijst naar het toepassingsgebied van het huidig besluit of wanneer uit het voorwerp van deze accreditatie duidelijk blijkt dat de accreditatie dit toepassingsgebied dekt.
Art. 21_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context by lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b, lk-3af68da0-0648-4308-bd7d-ca5da78cd368, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

```text
- met vacuüm tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR geëiste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacuümtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door één der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

### dangerous-goods-royal-decree-2009 p-56c93f79c554b915537ef928 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-e7b68433930361105849a232 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-3e564a067acfabc3a7d7e47a (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-c7d65d335fca8db241320c1c (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-2a7737000c85e1d7ef2c28f7 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-79996dc48743b4ef480cbd57 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-e124f3e87a65da328fe6b514 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7)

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

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-60b54cf4-1f77-4b86-be15-b758bed71af7)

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

