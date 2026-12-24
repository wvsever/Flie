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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 }
]
```

## lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e

- inputSha256: `6d1bb1dae02005d5bb55b97e3de841a4ab14c67ff89c6c518bc1d3e9c8cce2ff`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-f0591abae2e1d6c0496f5496 (context), flemish-vlarema-2012/p-269e5311950169d74869f1b2 (cited), flemish-vlarema-2012/p-6e6e53a96c51f31501956aeb (cited), flemish-vlarema-2012/p-193e116f8440408c8b4db640 (cited), flemish-vlarema-2012/p-f6ac685a02d8fcff48aa766a (context), flemish-vlarema-2012/p-0d13ea78a732d303048fc4f1 (context), flemish-vlarema-2012/p-c9d9f71132d2f65ab94518fc (cited), flemish-vlarema-2012/p-b48e87ddf5243640a29ed79a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e","kind":"definition","title":"VLAREMA art. 3.4.4.1 §§ 1-3 (version from 22 September 2014): for waste electrical and electronic equipment the extended producer responsibility takes the form of the take-back obligation, applying among others to discarded photovoltaic panels from 1 January 2013, lighting equipment from 1 January 2004, gas-discharge lamps from 1 July 2005, electrical and electronic garden tools from 1 July 1999 and other electrical and electronic tools from 1 January 2004 (both except large, non-movable industrial installations), professional WEEE from 13 August 2005 and all other WEEE from 15 August 2018; among the exclusions, it does not apply to equipment specifically designed and installed as part of excluded or out-of-scope equipment that can fulfil its function only as part of it, to filament bulbs and, from 15 August 2018, to large stationary industrial tools, large fixed installations (except equipment not specifically designed and installed as part of them), means of transport (except non-type-approved two-wheel electric vehicles) and non-road mobile machinery made available exclusively for professional use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"§ 1. Voor afgedankte EEA wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van de aanvaardingsplicht, vermeld in afdeling 3.2. Met behoud van de uitzonderingen, vermeld in paragraaf 2 en 3, is de aanvaardingsplicht van toepassing op:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"5° de afgedankte fotovoltaïsche zonnepanelen (categorie 4) vanaf 1 januari 2013;\n6° de afgedankte huishoudelijke en niet-huishoudelijke verlichtingsapparatuur (categorie 5) vanaf 1 januari 2004;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"9° ander elektrisch en elektronisch gereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 januari 2004;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"14° de professionele afgedankte EEA (van categorie 1 tot en met 10) vanaf 13 augustus 2005;\n15° alle afgedankte EEA die niet zijn opgenomen in de categorieën, vermeld in punt 1° tot en met 14°, vanaf 15 augustus 2018."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-6e6e53a96c51f31501956aeb","versionId":"1249471","versionStart":"2014-09-22","quote":"3° de gloeilampen."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-193e116f8440408c8b4db640","versionId":"1249471","versionStart":"2014-09-22","quote":"§ 3. Vanaf 15 augustus 2018 is de aanvaardingsplicht bovendien niet van toepassing op:"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-193e116f8440408c8b4db640","versionId":"1249471","versionStart":"2014-09-22","quote":"2° de grote, niet-verplaatsbare industriële werktuigen;\n3° de grote, vaste installaties, met uitzondering van apparatuur die zich in zulke installaties bevindt, maar die niet specifiek is ontworpen en geïnstalleerd als onderdeel van zulke installaties;\n4° de vervoermiddelen voor personen of goederen, uitgezonderd elektrische voertuigen op twee wielen waarvoor geen type goedkeuring is verleend;\n5° de niet voor de weg bestemde mobiele machines die uitsluitend voor beroepsmatig gebruik ter beschikking zijn gesteld;"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-c9d9f71132d2f65ab94518fc","versionId":"1431605","versionStart":"2021-08-27","quote":"§ 1/1. De aanvaardingsplicht voor de eindverkoper houdt in dat hij, als een consument een product aanschaft, verplicht is het overeenstemmende product waarvan de consument zich ontdoet, gratis in ontvangst te nemen. De tussenhandelaars zijn verplicht de door de eindverkopers in ontvangst genomen afvalstoffen gratis te aanvaarden, in verhouding tot de door hen aan de eindverkopers gedane leveringen van producten. De producenten zijn verplicht de door de eindverkopers of door de tussenhandelaars in ontvangst genomen afvalstoffen gratis te aanvaarden en te zorgen voor de nuttige toepassing of de verwijdering ervan, in verhouding tot de door hen aan de eindverkopers of tussenhandelaars gedane leveringen van producten."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"7° de gasontladingslampen (categorie 5) vanaf 1 juli 2005;\n8° het elektrisch en elektronisch tuingereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 juli 1999;"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-6e6e53a96c51f31501956aeb","versionId":"1249471","versionStart":"2014-09-22","quote":"2° de apparatuur die specifiek is ontworpen en geïnstalleerd om deel uit te maken van andere apparatuur die is uitgesloten van de aanvaardingsplicht of niet onder het toepassingsgebied van de aanvaardingplicht valt, en die haar functie alleen kan vervullen als ze deel uitmaakt van die laatst vermelde apparatuur;"}],"actor":{"text":"Final sellers, intermediaries and producers bear the take-back obligation (art. 3.2.1.1 § 1/1); a construction or installation company is concerned as holder of discarded equipment, or as producer or seller where it places such equipment on the market.","evidenceIds":["e1","e8"]},"action":{"text":"Defines which discarded electrical and electronic equipment falls under the take-back obligation and from when.","evidenceIds":["e1","e2","e9","e3","e4"]},"exceptions":[{"text":"Excluded (§ 2): equipment specifically designed and installed to form part of other equipment that is excluded from or outside the scope of the take-back obligation, and that can fulfil its function only as part of that other equipment (§ 2, 2°; both conditions apply, so being installed as a component is not enough); and filament bulbs (§ 2, 3°). § 2, 1° (equipment needed to protect the essential security interests of Member States, including arms, munitions and war material for specifically military purposes) is not summarised further here.","evidenceIds":["e10","e5"]},{"text":"From 15 August 2018 also excluded, among others (§ 3, 2° to 5°; 1°, 6° and 7° on space, research and medical equipment are not summarised): large stationary industrial tools, large fixed installations (except equipment in them not specifically designed and installed as part of them), means of transport (except non-type-approved two-wheel electric vehicles) and non-road mobile machinery made available exclusively for professional use.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Start dates: PV panels 1 January 2013; lighting equipment 1 January 2004; gas-discharge lamps 1 July 2005; electrical and electronic garden tools 1 July 1999; other electrical and electronic tools 1 January 2004; professional WEEE 13 August 2005; all other WEEE 15 August 2018.","evidenceIds":["e2","e9","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 3.4.4.1 is shown in a single version (Codex version 1249471, from 22 September 2014) with no end date, and the consolidation lists no future version of it; the archived VLAREMA amending decree of 5 June 2026 (flemish-vlarema-amendment-decree-2026-06-05, from 23 July 2026) does not amend it (it amends art. 3.4.4.11 only). Amendments after the archive date were not verified.","The take-back obligation itself is in art. 3.2.1.1 (version from 27 August 2021, Codex version 1431605), of which only § 1/1 is quoted here; the definitions of producer, final seller and professional WEEE in art. 1.2.1 were not re-read in full, and whether an installer that supplies and installs PV panels or lighting is a 'producer' or 'final seller' depends on those definitions and was not determined.","Whether a piece of site equipment is 'non-road mobile machinery made available exclusively for professional use' or part of a 'large fixed installation' is a classification for the company and its advisor.","LR5 improvement 2026-12-24: the § 2, 2° exclusion is now stated with its conjunctive condition (the equipment can fulfil its function only as part of the excluded or out-of-scope equipment, e10), the title carries the carve-back for non-type-approved two-wheel electric vehicles, gas-discharge lamps (§ 1, 7°, from 1 July 2005) and electrical and electronic garden tools (§ 1, 8°, from 1 July 1999) are added to the start dates (e9), and the currency limitation records that the archive shows no later or future version. Points 1° to 4° and 10° to 13° of § 1 remain unsummarised ('among others').","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1d9be1b2-6f99-488f-800f-fcf7f7354251

- inputSha256: `550f2d102794625cab61b8f01ba94cce442f85d08aa6ba0086ea60ee19c6563c`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d9be1b2-6f99-488f-800f-fcf7f7354251","kind":"obligation","title":"VLAREMA art. 5.2.8.4, § 1, 3° (version from 1 June 2012): the holder of PCB-containing devices ensures that every device containing more than 1 litre of PCBs is labelled and that a similar label is placed on the doors of rooms where such a device is located (for power capacitors the 1-litre threshold applies to the total of the separate parts of a combined unit); devices reasonably assumed to contain 0.05 to 0.005 % PCBs by weight may carry a label 'verontreinigd met pcb's < 0,05 %'","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding \"verontreinigd met pcb's < 0,05 %\";"}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession.","evidenceIds":["e1","e2"]},"action":{"text":"Ensures that each device with more than 1 litre of PCBs carries a label, and that a similar label is placed on the doors of rooms where such a device is located.","evidenceIds":["e3"]},"conditions":[{"text":"For power capacitors the 1-litre threshold applies to the total of the separate parts of a combined unit.","evidenceIds":["e4"]}],"exceptions":[{"text":"Devices whose fluids can reasonably be assumed to contain between 0.05 and 0.005 % PCBs by weight may carry a label stating 'verontreinigd met pcb's < 0,05 %'.","evidenceIds":["e5"]}],"quantities":[{"text":"Labelling threshold: more than 1 litre of PCBs.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. The holder definition is quoted from art. 1.2.1, § 2, 40° in its version from 23 July 2026.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article. Flie should not record devices as labelled on the company's behalf.","Annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists failing to meet art. 5.2.8.4, § 1, 1° to 3°, and § 2 as an infringement (inbreuk), as did annex VIII to the 2008 enforcement decree reproduced in the VLAREMA Codex item; § 1, 4° and 5° are in neither list. That listing is a rule of another instrument and is quoted in lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, not turned into a claim here; the amount of a fine and who imposes it were not examined.","The other duties of the holder under art. 5.2.8.4 are in lk-815cb006-c17d-4baf-b8bb-92787a73684e (notification and changes) and lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd (removal and cleaning).","LR5 improvement 2026-12-24: split from lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, which a blind Opus review (claude-w25-rev-a) found joined five duties of the PCB holder with different triggers and deadlines and added the infringement listing of another instrument (another, claude-w25-rev-b, asked to move that listing out); this record states the labelling duty of § 1, 3°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","evidenceIds":["e3"],"note":"Atomic successor (art. 5.2.8.4, § 1, 3°, labelling) of the compound original, from the same archived text."}]}
```

## lk-273488b2-e463-4484-85b6-daf04dc5887d

- inputSha256: `a1809905d2ce33023dbc58abec09110fb475cee963fe7a89703fc8922942a55e`
- dependencyDigests: `{"lk-1b318abc-476d-4c28-a902-0282c603ec68": "b561c8c6bca45c726dc551691c6fe1a6ad2064c7922d5005020c8ff2421e4af8"}`
- passages: flemish-vlarema-2012/p-63d32bc8301177d22b5707f8 (context), flemish-vlarema-2012/p-34cd0b34f2846e73073c99e2 (cited), flemish-vlarema-2012/p-d20245a7032a40666e3a4b65 (context), flemish-vlarema-2012/p-5d36d7d7d0e10300824aebc2 (cited), flemish-vlarema-2012/p-65935d2c3645ac4327a4c323 (context), flemish-vlarema-2012/p-3e2de0c4f4ada9c52ea3ef6d (context), flemish-vlarema-2012/p-a835f8c9af82e0e3fa81124b (cited), flemish-vlarema-2012/p-7bffe2a427e8157e565a5fa8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-273488b2-e463-4484-85b6-daf04dc5887d","kind":"obligation","title":"VLAREMA art. 4.3.5 § 1 (version from 8 April 2024): for the rubble fraction of demolition material from the works of art. 4.3.3 § 1, collected separately in execution of a demolition follow-up plan declared conforming (conform verklaard) and taken to a plant producing recycled aggregates under the unit regulation, a recognised demolition management organisation issues a processing permit (verwerkingstoelating) before removal, unless the conformity declaration of the plan provides otherwise; the permit attests the selective collection of the rubble fraction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-34cd0b34f2846e73073c99e2","versionId":"1499355","versionStart":"2024-04-08","quote":"§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-34cd0b34f2846e73073c99e2","versionId":"1499355","versionStart":"2024-04-08","quote":"Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal.."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-34cd0b34f2846e73073c99e2","versionId":"1499355","versionStart":"2024-04-08","quote":"Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"4° de voorwaarden tot het aanvragen en het verkrijgen van een verwerkingstoelating door een erkende sloopbeheersorganisatie binnen vijf werkdagen na de ontvangst van de aanvraag voor de afvoer en verwerking van sloopmateriaal door de uitvoerder van de bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken, voorafgaand aan de afvoer en verwerking van het sloopmateriaal bij de bestemmeling;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-a835f8c9af82e0e3fa81124b","versionId":"1512908","versionStart":"2024-07-01","quote":"§1. De opmaak van een sloopopvolgingsplan volgens de standaardprocedure en de toepassing van het traceerbaarheidssysteem, vermeld in artikel 4.3.5, is verplicht bij:"}],"actor":{"text":"The contractor carrying out the works (uitvoerder) of art. 4.3.3 § 1, which applies for the permit under the ministerial standard procedure (§ 3, 4°), and the recognised demolition management organisation that issues it (and that may also issue one for other selectively collected demolition material, § 1, third paragraph).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Obtains a processing permit from a recognised demolition management organisation before the separately collected rubble fraction is removed to a recycled-aggregates plant under the unit regulation.","evidenceIds":["e2"]},"conditions":[{"text":"Demolition material means material from demolition, dismantling or renovation works.","evidenceIds":["e1"]},{"text":"Only the rubble fraction from the works of art. 4.3.3 § 1, for which a demolition follow-up plan and the traceability system are compulsory: permitted demolition, renovation or dismantling of buildings above the volume thresholds and permitted infrastructure works above 250 m3 (see lk-1b318abc-476d-4c28-a902-0282c603ec68), that is collected separately in execution of a plan declared conforming and is removed to a plant producing recycled aggregates under the unit regulation.","evidenceIds":["e2","e5"]}],"exceptions":[{"text":"Not required where the conformity declaration of the demolition follow-up plan provides otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"The ministerial standard procedure must lay down the conditions for applying for and obtaining a processing permit from a recognised demolition management organisation within five working days of receipt of the application by the contractor, before removal and processing at the destination (§ 3, third paragraph, 4°). The period is a required content of that procedure, which is not archived; it is not a guarantee read from the procedure itself.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.5 is shown in a single version 'vanaf 2024-04-08' (Codex version 1499355) with no end date, and the consolidation lists no future version of it; the archived VLAREMA amending decree of 5 June 2026 (flemish-vlarema-amendment-decree-2026-06-05, from 23 July 2026) does not amend it. Art. 4.3.3 is cited in its version from 1 July 2024 (1512908). The ministerial standard procedure (§ 3) is not archived and was not read.","Art. 4.3.5 § 1, third paragraph (e3), separately allows a recognised demolition management organisation to issue a processing permit before removal also for all other demolition material selectively collected in execution of an approved (goedgekeurd) demolition follow-up plan; this permissive rule is not a condition of the rubble-fraction rule and is not stated here as part of it. The demolition certificate of §§ 2-3 is in lk-60643400-7e62-4f74-84bf-e408f16e89f6.","For Flie: a demolition site could record each processing permit reference before a rubble removal is planned, as the company's own record.","LR5 improvement 2026-12-24: the optional processing permit for other demolition material (§ 1, third paragraph) is moved from the conditions to the limitations with its approved-plan condition; the title and conditions now say 'declared conforming' for the rubble-fraction plan and tie the rule to the works of art. 4.3.3 § 1 (e5, DEPENDS_ON lk-1b318abc); the five working days are labelled as a required content of the ministerial standard procedure. The currency limitation records that the archive shows no later or future version.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-1b318abc-476d-4c28-a902-0282c603ec68","evidenceIds":["e2","e5"],"note":"The rule covers only rubble from the works of art. 4.3.3 § 1, whose scope and volume thresholds are stated in lk-1b318abc."}]}
```

## lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a

- inputSha256: `26556a93409dbad2b873782a4ebfeb70fb8885042b93f9f8b332628020b53fcd`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9d235f647e279acbd9d61269 (context), flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (cited), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (cited), flemish-vlarema-2012/p-1685ef233b4e3e608b882ca5 (context), flemish-vlarema-2012/p-aeeb06b1a4b0111849e023c3 (context), flemish-vlarema-2012/p-cc71289d54a6887fa5d70a19 (cited), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (cited), flemish-vlarema-2012/p-5e18ce4fe9471b877a7668d0 (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","kind":"obligation","title":"VLAREMA arts. 6.1.2.1-6.1.2.3 (versions from 8 April 2024 and 5 March 2018) with art. 1.2.1 § 2, 85° and art. 6.1.1.2 § 1, 5° to 7° (versions from 23 July 2026): a waste carrier, defined as a person who professionally transports waste on behalf of third parties, must be registered for waste transport unless it is transit through Flanders; excluded from the duty are the supplier that takes back packaging or discarded goods on a delivery, the holder that returns waste to its supplier under a take-back scheme, and the reuse centre moving pre-selected discarded equipment; municipalities and their associations collecting household waste are registered by law; the application gives administrative data (with the enterprise number for Belgian firms) and a declaration that the applicant will transport on behalf of others, that the data are complete and correct and that it takes note of the transport conditions; registration is electronic through the OVAM registration web counter, counts as not submitted until OVAM's electronic confirmation, and is valid for ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-cc71289d54a6887fa5d70a19","versionId":"1333899","versionStart":"2018-03-05","quote":"De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :\n1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;\n2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-867f74acdd7bc689d2ffdc24","versionId":"1333900","versionStart":"2018-03-05","quote":"De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.\nDe OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.\nDe registratie geldt voor een periode van tien jaar."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;\n6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;\n7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen."},{"id":"e9","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;"}],"actor":{"text":"A carrier of waste (vervoerder van afvalstoffen): the natural or legal person that professionally transports waste on behalf of third parties, also where this is an occasional part of a broader professional activity.","evidenceIds":["e1","e5"]},"action":{"text":"Hold a registration for waste transport, applied for electronically through OVAM's registration web counter with the listed data and declaration.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The application contains administrative data, including the enterprise number for Belgian firms or the VAT number for foreign firms, and a declaration that the applicant will transport on behalf of others (in opdracht).","evidenceIds":["e3"]},{"text":"The application counts as not submitted until OVAM's electronic confirmation of correct registration is received.","evidenceIds":["e4"]},{"text":"Municipalities and associations of municipalities that collect household waste and comparable business waste are registered as carriers by operation of law; a carrier deemed registered under art. 6.1.4.1 must show this at the request of the competent authority.","evidenceIds":["e7","e8"]},{"text":"A company whose own activities produce the waste is its waste producer (Materials Decree art. 3, 4°); when it moves that waste itself it does not transport 'on behalf of third parties', so the wording of the carrier definition does not reach it. The definition does reach a company that professionally carries waste produced by someone else.","evidenceIds":["e5","e9"]}],"exceptions":[{"text":"No registration for transit transport through the Flemish Region.","evidenceIds":["e1"]},{"text":"The actors listed in art. 6.1.1.2 § 1, first paragraph, 5° to 7°, are excluded from the registration duty: the supplier of goods that, on a delivery, takes empty packaging or discarded goods back to its premises or a collection point under a take-back duty or voluntary take-back; the holder of waste that returns it to its supplier of similar goods under such a scheme; and the reuse centre that moves visually pre-selected discarded electrical equipment to a reuse centre.","evidenceIds":["e2","e6"]}],"timing":[{"text":"The registration is valid for ten years.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 6.1.2.1 is shown in a single version (Codex version 1499491, from 8 April 2024, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Arts. 6.1.2.2 and 6.1.2.3 are shown in their versions from 5 March 2018 (Codex versions 1333899 and 1333900), art. 1.2.1 and art. 6.1.1.2 in their versions from 23 July 2026 (1546414 and 1546449), and art. 3 of the Materials Decree (flemish-materials-decree-2011) in its version from 20 August 2026 (1548713).","Second reading by Fable (10 December 2026): the excluded actors of art. 6.1.1.2 § 1, 5° to 7°, are take-back and reuse actors, not builders, so that exclusion does not help a construction company. On the saved texts a construction company that carries the waste of its own works with its own vehicles is nevertheless not a 'vervoerder van afvalstoffen', because the definition requires transport on behalf of third parties; arts. 6.1.1.1, 2° and 7°, and 6.1.1.3, 4°, treat 'the waste producer that transports its own waste with its own means of transport' separately from the carrier, and art. 6.1.3.1 excludes the producer making its own arrangements from registration as collector, dealer or broker (lk-98967093-2fbd-482e-8a41-02c99d9e0050). That producer still has to follow the transport conditions of art. 6.1.1.1 and the identification-form rules. Not settled by the saved texts: who is the producer when a main contractor, subcontractor or client is involved, and so whether a contractor that carries waste from another party's works acts 'on behalf of third parties'; no OVAM guidance on this is archived. This is a reading of the text, not legal advice.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","LR5 improvement 2026-12-24: split into lk-6ec50650-bd77-4920-91e3-2974e3067536 (exclusion of the art. 6.1.1.2 § 1, 5° to 7° actors, with the own-transport reading as a limitation), lk-2ff0cce2-bae9-43e9-b559-10917188fdb8 (municipalities registered by law), lk-f9548b46-8728-4e57-b10b-7018ad8dfc00 (content of the application, art. 6.1.2.2) and lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef (electronic registration, deemed non-submission and ten-year validity, art. 6.1.2.3). The registration duty, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are left to lk-98967093-2fbd-482e-8a41-02c99d9e0050, which already states them. This record keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors (carrier, municipality, applicant, OVAM) and triggers, and partly overlapping lk-98967093-2fbd-482e-8a41-02c99d9e0050; two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) asked for a split. Original meaning and history are kept.","successorIds":["lk-6ec50650-bd77-4920-91e3-2974e3067536","lk-2ff0cce2-bae9-43e9-b559-10917188fdb8","lk-f9548b46-8728-4e57-b10b-7018ad8dfc00","lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef"]}}
```

## lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc

- inputSha256: `2c2cd0b24487ff261d33b0a8416c9cd468c530bfa7bc0cf77e8d3996b5fa40b9`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-bd6903efacd8a7d94611490d (context), flemish-vlarema-2012/p-483a7feb88a9f61dad92e702 (cited), flemish-vlarema-2012/p-627a6c64531cf4500c92738e (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc","kind":"prohibition","title":"VLAREMA art. 4.6.2 (version from 27 August 2021) with art. 1.2.1 § 2, 91° (version from 23 July 2026): creating litter (zwerfvuil), that is small solid waste found in a place not meant for it, is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-483a7feb88a9f61dad92e702","versionId":"1431637","versionStart":"2021-08-27","quote":"Het is verboden om zwerfvuil te creëren."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats."}],"actor":{"text":"Anyone; for Flie, the company and its workers on sites and on the road.","evidenceIds":["e1"]},"action":{"text":"Must not create litter (zwerfvuil).","evidenceIds":["e1"]},"conditions":[{"text":"'Zwerfvuil' is small solid waste found in a place not meant for it; the definition contains no intent element.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 4.6.2 is shown in a single version (Codex version 1431637, from 27 August 2021, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. The definition is quoted from art. 1.2.1 in its version from 23 July 2026 (Codex version 1546414).","The separate fly-tipping ban (art. 4.6.1) is in lk-dc842b32-fd3e-4308-b671-1444d5b69e64.","Sanctions were not examined. The archived Omgevingshandhavingsbesluit of 23 May 2025 names arts. 4.6.1 and 4.6.2 among the rules for which the remediation authorities of art. 16.1.3 § 1, first paragraph, 2° to 4°, DABM are competent (its annex on the competences of the remediation authorities, art. 1, 7°, texts from 1 April 2026 and 11 December 2026); that text was not turned into a claim here.","Product use: at most a reminder in site or waste guidance; Flie must not monitor workers to detect such behaviour.","LR5 improvement 2026-12-24: split from lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde, which joined two separate prohibitions of two articles with different definitions (the fly-tipping definition requires deliberate evasion of collection, the litter definition has no intent element), as found by a blind Opus review (claude-w25-rev-a, MAJOR) and noted by another (claude-w25-rev-b, MINOR); this record states the litter ban of art. 4.6.2.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde","evidenceIds":["e1","e2"],"note":"Atomic successor (art. 4.6.2, litter ban) of the compound original, from the same archived text."}]}
```

## lk-815cb006-c17d-4baf-b8bb-92787a73684e

- inputSha256: `8975ec3f4f78cf2520f7008b9dcd547fe4402354e70de7ab930f382891b13780`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-815cb006-c17d-4baf-b8bb-92787a73684e","kind":"obligation","title":"VLAREMA art. 5.2.8.4, § 1, 1° and 2°, and § 2 (version from 1 June 2012): the holder of PCB-containing devices must, unless already done under the royal decree of 9 July 1986 or the Flemish decree of 17 March 2000, notify OVAM as soon as possible of at least its name and address, the location and description of the PCB devices it holds and their PCB quantities, the quantities of PCBs and used PCBs it holds and the dates and kinds of treatment or replacement performed or planned (with the changes since an earlier notification), inform OVAM of every change in that situation and report every change of the information in writing within three months","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"a) zijn naam en adres;\nb) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;\nc) de hoeveelheden pcb's die hij in zijn bezit heeft;\nd) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;\ne) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-9542163719486bb27636377c","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession.","evidenceIds":["e1","e2"]},"action":{"text":"Notifies OVAM of the listed data and informs it of every change.","evidenceIds":["e3","e6"]},"conditions":[{"text":"The notification is due only if not made earlier under the royal decree of 9 July 1986 or the Flemish decree of 17 March 2000; it covers name and address, location and description of the devices and their PCB quantities, the quantities of PCBs and used PCBs held, and the dates and kinds of treatment or replacement performed or planned. Where an earlier notification exists, the changes since then are stated.","evidenceIds":["e3","e4","e5"]},{"text":"OVAM is informed of every change in the situation notified under 1°.","evidenceIds":["e6"]}],"timing":[{"text":"Notification as soon as possible; any change in the information under § 1, 1° and 2° in writing within three months.","evidenceIds":["e3","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. The holder definition is quoted from art. 1.2.1, § 2, 40° in its version from 23 July 2026.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article. Flie should not record PCB notifications as filed.","Annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists failing to meet art. 5.2.8.4, § 1, 1° to 3°, and § 2 as an infringement (inbreuk), as did annex VIII to the 2008 enforcement decree reproduced in the VLAREMA Codex item; § 1, 4° and 5° are in neither list. That listing is a rule of another instrument and is quoted in lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, not turned into a claim here; the amount of a fine and who imposes it were not examined.","The other duties of the holder under art. 5.2.8.4 are in lk-1d9be1b2-6f99-488f-800f-fcf7f7354251 (labelling) and lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd (removal and cleaning).","LR5 improvement 2026-12-24: split from lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, which a blind Opus review (claude-w25-rev-a) found joined five duties of the PCB holder with different triggers and deadlines and added the infringement listing of another instrument (another, claude-w25-rev-b, asked to move that listing out); this record states the notification and change-reporting duties of § 1, 1° and 2°, and § 2.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","evidenceIds":["e3","e7"],"note":"Atomic successor (art. 5.2.8.4, § 1, 1°-2°, and § 2, notification and changes) of the compound original, from the same archived text."}]}
```

## lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd

- inputSha256: `3c648fb9e8cdaf4e62d88a79bd623fee7faf703643f94f2d9906906c7f16de44`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd","kind":"obligation","title":"VLAREMA art. 5.2.8.4, § 1, 4° and 5° (version from 1 June 2012): the holder of PCB-containing devices ensures that used PCBs are removed and that PCB-containing devices are cleaned or removed as soon as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd."}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession.","evidenceIds":["e1","e2"]},"action":{"text":"Ensures that used PCBs are removed and that PCB-containing devices are cleaned or removed.","evidenceIds":["e3","e4"]},"timing":[{"text":"As soon as possible.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. The holder definition is quoted from art. 1.2.1, § 2, 40° in its version from 23 July 2026.","For devices that must be inventoried (more than 1 litre of PCBs, art. 5.2.8.1), art. 5.2.8.5, § 1 (version from 27 August 2021) requires immediate taking out of use and cleaning or disposal within at most six months, and § 3 makes the executor of demolition works collect devices freed during demolition separately and take them to a permitted installation; see lk-a12c5c98-b242-47b9-a639-ba164c465ab6. Not restated here.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article. ","Annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists failing to meet art. 5.2.8.4, § 1, 1° to 3°, and § 2 as an infringement (inbreuk), as did annex VIII to the 2008 enforcement decree reproduced in the VLAREMA Codex item; § 1, 4° and 5° are in neither list. That listing is a rule of another instrument and is quoted in lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, not turned into a claim here; the amount of a fine and who imposes it were not examined.","The other duties of the holder under art. 5.2.8.4 are in lk-815cb006-c17d-4baf-b8bb-92787a73684e (notification and changes) and lk-1d9be1b2-6f99-488f-800f-fcf7f7354251 (labelling).","LR5 improvement 2026-12-24: split from lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, which a blind Opus review (claude-w25-rev-a) found joined five duties of the PCB holder with different triggers and deadlines and added the infringement listing of another instrument (another, claude-w25-rev-b, asked to move that listing out); this record states the removal and cleaning duties of § 1, 4° and 5°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","evidenceIds":["e3","e4"],"note":"Atomic successor (art. 5.2.8.4, § 1, 4°-5°, removal and cleaning) of the compound original, from the same archived text."}]}
```

## lk-dc842b32-fd3e-4308-b671-1444d5b69e64

- inputSha256: `94f986db7d8a0790448a8c9f8c2297a393ca81c24cc339f5dd1822b77d09a8d3`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-95dce2c497d24ac81a6416f9 (context), flemish-vlarema-2012/p-bd6903efacd8a7d94611490d (cited), flemish-vlarema-2012/p-483a7feb88a9f61dad92e702 (context), flemish-vlarema-2012/p-0356f74ee647624047d716e0 (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (cited), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc842b32-fd3e-4308-b671-1444d5b69e64","kind":"prohibition","title":"VLAREMA art. 4.6.1 (version from 27 August 2021) with art. 1.2.1 § 2, 77°/2 (version from 23 July 2026): fly-tipping (sluikstorten), that is deliberately evading the household or business waste collection by leaving or dumping waste at non-regulatory places or times or in the wrong containers, is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-bd6903efacd8a7d94611490d","versionId":"1431636","versionStart":"2021-08-27","quote":"Het is verboden om te sluikstorten."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-77b86ac4a5256143eb42db1e","versionId":"1546414","versionStart":"2026-07-23","quote":"77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;"}],"actor":{"text":"Anyone; for Flie, the company and its workers on sites and on the road.","evidenceIds":["e1"]},"action":{"text":"Must not dump waste illegally (sluikstorten).","evidenceIds":["e1"]},"conditions":[{"text":"'Sluikstorten' is deliberately evading the household or business waste collection by leaving or dumping waste at non-regulatory places or times or in the wrong containers.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 4.6.1 is shown in a single version (Codex version 1431636, from 27 August 2021, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. The definition is quoted from art. 1.2.1 in its version from 23 July 2026 (Codex version 1546414).","The separate ban on creating litter (art. 4.6.2) is in lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc.","Sanctions were not examined. The archived Omgevingshandhavingsbesluit of 23 May 2025 names arts. 4.6.1 and 4.6.2 among the rules for which the remediation authorities of art. 16.1.3 § 1, first paragraph, 2° to 4°, DABM are competent (its annex on the competences of the remediation authorities, art. 1, 7°, texts from 1 April 2026 and 11 December 2026); that text was not turned into a claim here.","Product use: at most a reminder in site or waste guidance; Flie must not monitor workers to detect such behaviour.","LR5 improvement 2026-12-24: split from lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde, which joined two separate prohibitions of two articles with different definitions (the fly-tipping definition requires deliberate evasion of collection, the litter definition has no intent element), as found by a blind Opus review (claude-w25-rev-a, MAJOR) and noted by another (claude-w25-rev-b, MINOR); this record states the fly-tipping ban of art. 4.6.1.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde","evidenceIds":["e1","e2"],"note":"Atomic successor (art. 4.6.1, fly-tipping ban) of the compound original, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-f0591abae2e1d6c0496f5496 (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
...
```

### flemish-vlarema-2012 p-269e5311950169d74869f1b2 (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 1. Voor afgedankte EEA wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van de aanvaardingsplicht, vermeld in afdeling 3.2. Met behoud van de uitzonderingen, vermeld in paragraaf 2 en 3, is de aanvaardingsplicht van toepassing op:
1° de grote huishoudelijke apparaten (categorie 1) vanaf 1 juli 1999;
2° de kleine huishoudelijke apparaten (categorie 2) vanaf 1 juli 1999;
3° de IT- en telecommunicatieapparatuur (categorie 3) vanaf 1 juli 1999;
4° de consumentenapparatuur (categorie 4) vanaf 1 juli 1999;
5° de afgedankte fotovoltaïsche zonnepanelen (categorie 4) vanaf 1 januari 2013;
6° de afgedankte huishoudelijke en niet-huishoudelijke verlichtingsapparatuur (categorie 5) vanaf 1 januari 2004;
7° de gasontladingslampen (categorie 5) vanaf 1 juli 2005;
8° het elektrisch en elektronisch tuingereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 juli 1999;
9° ander elektrisch en elektronisch gereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 januari 2004;
10° het speelgoed en de apparatuur voor sport en ontspanning (categorie 7) vanaf 1 januari 2004;
11° de medische hulpmiddelen, met uitzondering van alle geïmplanteerde en geïnfecteerde producten (categorie 8) vanaf 13 augustus 2005;
12° de meet- en controle-instrumenten (categorie 9) vanaf 1 januari 2004;
13° de automaten (categorie 10) vanaf 13 augustus 2005;
14° de professionele afgedankte EEA (van categorie 1 tot en met 10) vanaf 13 augustus 2005;
15° alle afgedankte EEA die niet zijn opgenomen in de categorieën, vermeld in punt 1° tot en met 14°, vanaf 15 augustus 2018.
```

### flemish-vlarema-2012 p-6e6e53a96c51f31501956aeb (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 2. De aanvaardingsplicht is niet van toepassing op de volgende apparatuur:
1° de apparatuur die noodzakelijk is voor de bescherming van de wezenlijke belangen van de veiligheid van lidstaten, met inbegrip van wapens, munitie en oorlogsmateriaal voor specifiek militaire doeleinden;
2° de apparatuur die specifiek is ontworpen en geïnstalleerd om deel uit te maken van andere apparatuur die is uitgesloten van de aanvaardingsplicht of niet onder het toepassingsgebied van de aanvaardingplicht valt, en die haar functie alleen kan vervullen als ze deel uitmaakt van die laatst vermelde apparatuur;
3° de gloeilampen.
```

### flemish-vlarema-2012 p-193e116f8440408c8b4db640 (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 3. Vanaf 15 augustus 2018 is de aanvaardingsplicht bovendien niet van toepassing op:
1° de apparatuur die is ontworpen om de ruimte ingestuurd te worden;
2° de grote, niet-verplaatsbare industriële werktuigen;
3° de grote, vaste installaties, met uitzondering van apparatuur die zich in zulke installaties bevindt, maar die niet specifiek is ontworpen en geïnstalleerd als onderdeel van zulke installaties;
4° de vervoermiddelen voor personen of goederen, uitgezonderd elektrische voertuigen op twee wielen waarvoor geen type goedkeuring is verleend;
5° de niet voor de weg bestemde mobiele machines die uitsluitend voor beroepsmatig gebruik ter beschikking zijn gesteld;
6° de apparatuur die speciaal is ontworpen en uitsluitend dient voor doeleinden van onderzoek en ontwikkeling en die alleen door een bedrijf aan een ander bedrijf ter beschikking wordt gesteld;
7° de medische hulpmiddelen en medische hulpmiddelen voor in-vitrodiagnostiek, als die hulpmiddelen naar verwachting vóór het einde van hun levensduur infectieus zijn en niet gedesinfecteerd kunnen worden, en actieve implanteerbare medische hulpmiddelen.
```

### flemish-vlarema-2012 p-f6ac685a02d8fcff48aa766a (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 4. Distributeurs van EEA die beschikken over een verkoopoppervlak voor EEA van ten minste 400 m2, zorgen in de onmiddellijke nabijheid voor de inzameling, die gratis is voor de laatste houder van heel kleine afgedankte EEA, zonder de verplichting EEA van een vergelijkbaar type te kopen. De producenten van EEA stellen daarvoor gratis een aangepast inzamelrecipiënt ter beschikking. De distributeur van EEA plaatst dat inzamelrecipiënt op een duidelijk zichtbare plaats in zijn verkoopruimte. Deze verplichting vervalt als een onderzoek, voorgelegd aan en goedgekeurd door de OVAM, uitwijst dat alternatieve bestaande of nieuwe inzamelingsregelingen waarschijnlijk minstens even doeltreffend zijn.
```

### flemish-vlarema-2012 p-0d13ea78a732d303048fc4f1 (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
Een stof die of een voorwerp dat het resultaat is van een productieproces dat niet in de eerste plaats bedoeld is voor de productie van die stof of dat voorwerp, kan alleen als bijproduct en niet als afvalstof worden aangemerkt, als wordt voldaan aan de voorwaarden, vermeld in artikel 37 van het Materialendecreet.
De houder van het materiaal beslist op basis van een zelfbeoordeling of aan de bepalingen, vermeld in het eerste lid, is voldaan.
```

### flemish-vlarema-2012 p-c9d9f71132d2f65ab94518fc (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 1. De aanvaardingsplicht is een regeling voor uitgebreide producentenverantwoordelijkheid als vermeld in artikel 21, § 1 en artikel 21/1 van het Materialendecreet.
§ 1/1. De aanvaardingsplicht voor de eindverkoper houdt in dat hij, als een consument een product aanschaft, verplicht is het overeenstemmende product waarvan de consument zich ontdoet, gratis in ontvangst te nemen. De tussenhandelaars zijn verplicht de door de eindverkopers in ontvangst genomen afvalstoffen gratis te aanvaarden, in verhouding tot de door hen aan de eindverkopers gedane leveringen van producten. De producenten zijn verplicht de door de eindverkopers of door de tussenhandelaars in ontvangst genomen afvalstoffen gratis te aanvaarden en te zorgen voor de nuttige toepassing of de verwijdering ervan, in verhouding tot de door hen aan de eindverkopers of tussenhandelaars gedane leveringen van producten.
De verplichting, vermeld in het eerste lid, geldt ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand.
De modaliteiten voor het terugnemen van afgedankte producten in het kader van een verkoop op afstand, dienen voor het sluiten van de koopovereenkomst meegedeeld te worden aan de koper.
```

### flemish-vlarema-2012 p-b48e87ddf5243640a29ed79a (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 2. De eindverkoper, tussenhandelaar en producent moeten de afvalstoffen waarvoor een aanvaardingsplicht geldt, gratis in ontvangst nemen, zelfs als de consument geen vervangende producten aanschaft.
In de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan kan echter van die plicht worden afgeweken :
1° voor huishoudelijke afvalstoffen : als de producenten de gratis inontvangstneming organiseren op de recyclageparken of op andere inzamelpunten met vergelijkbare geografische spreiding en dekking;
2° voor bedrijfsafvalstoffen : als de producenten de gratis inontvangstneming organiseren op een wijze die rekening houdt met de specificiteit van de producten en voldoende garanties biedt voor een milieuverantwoorde behandeling.
```

### flemish-vlarema-2012 p-22bd2265465864ebf8c63819 (context by lk-1d9be1b2-6f99-488f-800f-fcf7f7354251, lk-815cb006-c17d-4baf-b8bb-92787a73684e, lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
```

### flemish-vlarema-2012 p-3111f2c840b02baaa6de3ca8 (cited by lk-1d9be1b2-6f99-488f-800f-fcf7f7354251, lk-815cb006-c17d-4baf-b8bb-92787a73684e, lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
§ 1. De houder van pcb-houdende apparaten moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;
3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %";
4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;
5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (cited by lk-1d9be1b2-6f99-488f-800f-fcf7f7354251, lk-815cb006-c17d-4baf-b8bb-92787a73684e, lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-1d9be1b2-6f99-488f-800f-fcf7f7354251, lk-815cb006-c17d-4baf-b8bb-92787a73684e, lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-1d9be1b2-6f99-488f-800f-fcf7f7354251, lk-815cb006-c17d-4baf-b8bb-92787a73684e, lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-1d9be1b2-6f99-488f-800f-fcf7f7354251, lk-815cb006-c17d-4baf-b8bb-92787a73684e, lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-vlarema-2012 p-63d32bc8301177d22b5707f8 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§2. Voor sloop-, ontmantelings- of renovatiewerken onder het toepassingsgebied van artikel 4.3.3, §1 en bij nieuwbouwwerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m³ voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m³ voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft stelt de opdrachtnemer van de bouw-, sloop-, ontmantelings- of renovatiewerken een afvalbeheer- en sloopplan op. Dit afvalbeheerplan moet beschikbaar zijn voor de start van de bouw-, sloop-, ontmantelings- of renovatiewerken.
Dit afvalbeheer- en sloopplan bevat minstens bepalingen omtrent:
1° de voorafgaande afvoer van de afvalfracties die geen bouw- en sloopafval zijn;
2° de fracties die gescheiden moeten worden ingezameld, conform artikel 4.3.2, en bestemd zijn voor hergebruik en materiaalrecyclage;
3° voor sloopwerken onder het toepassingsgebied van artikel 4.3.3, §1 houdt het afvalbeheer- en sloopplan rekening met het conform verklaard sloopopvolgingsplan en geeft het bijkomend minstens:
a) een beschrijving van de randvoorwaarden bij slopen en ontmantelen waaronder technische uitvoeringsbeperkingen en hinder- en veiligheidsaspecten. Dit gebeurt door een gemotiveerde verklaring van de veiligheidscoördinator dat de respectievelijke fracties niet gescheiden kunnen vrijkomen en kunnen ingezameld worden omwille van veiligheid, stabiliteit of gevaar voor werknemers;
b) een beschrijving van de gebruikte sloopmethode en -technieken en daaruit volgend de bepaling van de mogelijke implicaties op de kwaliteit van de ingezamelde fracties;
4° de organisatie van de gescheiden inzameling op de werf van de verschillende afvalfracties;
5° een overzicht van de verschillende inzamelrecipiënten voor afvalstoffen met aanduiding van welke stoffen dit wel en niet zal bevatten in functie van de afvoer naar daartoe vergunde inrichtingen;
6° de organisatie van de afvoer van de afvalstoffen in functie van het vrijkomen van de verschillende fracties tijdens de bouw-, sloop-, ontmantelings- of renovatiewerken.
Het afvalbeheerplan moet op eerste verzoek ter beschikking gesteld worden van de toezichthouder, de sloopbeheerorganisatie, de deskundige die het controlebezoek uitvoert in kader van de sloopopvolging en de OVAM.
De minister kan de bepalingen omtrent het afvalbeheer- en sloopplan, vermeld in het eerste lid, verder uitwerken. De OVAM kan een template van een afvalbeheer- en sloopplan ter beschikking stellen op zijn website.
```

### flemish-vlarema-2012 p-34cd0b34f2846e73073c99e2 (cited by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken.
Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal..
Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal
```

### flemish-vlarema-2012 p-d20245a7032a40666e3a4b65 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§2. Voor alle sloop-, renovatie- of ontmantelingswerken, vermeld in artikel 4.3.3, paragraaf 1, moet een sloopattest afgegeven worden door een erkende sloopbeheerorganisatie, tenzij het anders bepaald is in de conformverklaring van het sloopopvolgingsplan..
```

### flemish-vlarema-2012 p-5d36d7d7d0e10300824aebc2 (cited by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§3. Het sloopattest attesteert de gescheiden inzameling van het sloopmateriaal en de traceerbaarheid van de herkomst tot aan de gecontroleerde verwerking van de sloopmaterialen. Het sloopattest wordt pas afgeleverd nadat het traceerbaarheidssysteem van een erkende sloopbeheerorganisatie correct is doorlopen.
De voorwaarden waaraan een traceerbaarheidssysteem moet voldoen, worden opgenomen in een standaardprocedure die wordt vastgesteld door de minister, op voorstel van OVAM.
De standaardprocedure bepaalt:
1° ...;
2° de voorwaarden tot het behalen van een conformiteitsverklaring voor het sloopopvolgingsplan door een erkende sloopbeheerorganisatie binnen dertig werkdagen na de ontvangst van het sloopopvolgingsplan. Die conformiteitsverklaring kan een advies bevatten over de hergebruiks- en verwerkingsmogelijkheden van de sloopmaterialen;
2°/1 de voorwaarden waaronder de sloopbeheerorganisatie het sloopopvolgingsplan onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn van dertig werkdagen opnieuw te lopen vanaf de ontvangst van de verduidelijkingen;
3° de voorwaarden waaronder een controleverslag door een deskundige vereist is. Het controleverslag moet worden goedgekeurd door een erkende sloopbeheersorganisatie;
4° de voorwaarden tot het aanvragen en het verkrijgen van een verwerkingstoelating door een erkende sloopbeheersorganisatie binnen vijf werkdagen na de ontvangst van de aanvraag voor de afvoer en verwerking van sloopmateriaal door de uitvoerder van de bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken, voorafgaand aan de afvoer en verwerking van het sloopmateriaal bij de bestemmeling;
5° een controlesysteem dat het mogelijk maakt het transport van herkomst tot aan de gecontroleerde verwerking te traceren. Dit controlesysteem bevat minstens de verplichte vermelding van de aanwezigheid van een verwerkingstoelating in de identificatieformulieren bij het transport van sloopmateriaal en in het acceptatieregister;
6° het opsturen van een ontvangstbevestiging van de geleverde hoeveelheid sloopmateriaal door de bestemmeling van het materiaal naar de erkende sloopbeheersorganisatie;
7° de voorwaarden voor de aflevering en de inhoud van een sloopattest door de erkende sloopbeheerorganisatie binnen een termijn van dertig werkdagen na de ontvangst van de aanvraag;
8° de voorwaarden waaronder de sloopbeheerorganisatie de aanvraag van het sloopattest onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn opnieuw te lopen vanaf de ontvangst van de verduidelijkingen.
De minister kan nadere regels vaststellen voor de procedure tot aanvraag van een sloopattest.
```

### flemish-vlarema-2012 p-65935d2c3645ac4327a4c323 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§ 1. Om als sloopbeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan de volgende voorwaarden voldoen:
1° opgericht zijn als een vereniging zonder winstoogmerk conform de bepalingen van het Wetboek van vennootschappen en verenigingen van 23 maart 2019, en als leden alleen organisaties hebben zonder winstgevend doel;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij de uitvoering van bouw- en sloopwerken. Een sloopbeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties zitten die voldoende representatief zijn voor de sectoren die actief zijn in de uitvoering van bouw- en sloopwerken;
3° de leden van de raad van bestuur kunnen aantonen dat ze voldoende onafhankelijk zijn van individuele bedrijven;
4° als statutair doel `het afleveren van sloopattesten, het leveren van studiewerk over selectieve sloop, het slopen en verwerken van afvalstoffen afkomstig van bouw- en sloopwerken en het verstrekken van informatie en advies over bouw- en sloopmaterialen' hebben;
5° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis hebben van milieu en traceerbaarheidssystemen;
6° voldoen aan een intern systeem dat de organisatie in staat stelt de taken die opgelegd zijn krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en het bijhouden van de volgende registers, die ter inzage van de toezichthoudende overheid op de exploitatiezetel liggen:
a) een klachtenregister;
b) een register van de sloopopvolgingsplannen, met inbegrip van de opmerkingen van de slooporganisatie op die verslagen. De sloopopvolgingsplannen inclusief de opmerkingen van de slooporganisatie worden gedurende een termijn van vijf jaar bewaard;
c) een register van conformverklaringen van selectieve sloop. Die conformverklaringen worden gedurende een termijn van vijf jaar bewaard;
d) een register van de sloopattesten. De sloopattesten worden gedurende een termijn van vijf jaar bewaard;
7° beschikken over een traceerbaarheidssysteem dat minstens voldoet aan de voorwaarden, vermeld in artikel 4.3.5, § 3;
88° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
9° voor de bestuurders en de personen die de rechtspersoon kunnen verbinden: beschikken over burgerlijke en politieke rechten en de laatste vijf jaar geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving in een lidstaat van de Europese Unie;
10° op verzoek van de OVAM de gegevens verstrekken over specifieke transporten;
11° op verzoek van de OVAM de gegevens verstrekken over de aard, de herkomst, de kwaliteit en de kwantiteit van de materiaalstromen, zoals opgenomen in het sloopattest.
In de gevallen, vermeld in het eerste lid, 10° en 11°, worden alle documenten in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
```

### flemish-vlarema-2012 p-3e2de0c4f4ada9c52ea3ef6d (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:
1° het gaat om afval van bouw-, sloop- of renovatiewerken dat voldoet aan de definitie van bouw- en sloopafval volgens artikel 1.2.1, §2, 11°/1 en waarbij aan een van de volgende voorwaarden is voldaan:
a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;
b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;
c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;
2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;
3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;
4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16.
```

### flemish-vlarema-2012 p-a835f8c9af82e0e3fa81124b (cited by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§1. De opmaak van een sloopopvolgingsplan volgens de standaardprocedure en de toepassing van het traceerbaarheidssysteem, vermeld in artikel 4.3.5, is verplicht bij:
1° sloop-, renovatie- of ontmantelingswerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m® voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m® voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft;
2° sloop-, renovatie- of ontmantelingswerken in het kader van infrastructuurwerken waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3 en onderhoudswerken aan infrastructuur waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3.
Het sloopopvolgingsplan wordt opgesteld door een deskundige zoals vermeld in paragraaf 5, vierde lid, in opdracht van de aanvrager van de omgevingsvergunning.
```

### flemish-vlarema-2012 p-7bffe2a427e8157e565a5fa8 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§2. Het sloopopvolgingsplan omvat de identificatie van de werf met daaraan gekoppeld een overzicht van alle afvalstoffen die zullen vrijkomen.
Per afvalstof worden de volgende gegevens opgenomen:
1° de benaming;
2° de bijbehorende EURAL-code, vermeld in bijlage 2.1;
3° de vermoedelijke hoeveelheid, uitgedrukt in hoeveelheid of gewicht;
4° de plaats in het gebouw of infrastructuurwerk waar de afvalstof voorkomt, alsook de verschijningsvorm ervan;
5° de wijze waarop de afvalstof overeenkomstig artikel 4.3.2 tijdens de sloop-, renovatie, onderhouds- en ontmantelingswerken selectief zal worden ingezameld, opgeslagen en afgevoerd.
Het sloopopvolgingsplan wordt opgesteld op basis van een standaardprocedure die wordt vastgesteld door de minister, op voorstel van de OVAM.
De standaardprocedure bepaalt minstens:
1° ...;
2° de wijze van opmaak van een sloopopvolgingsplan door een deskundige;
3° de wijze van opmaak van het controleverslag door een deskundige.
De opdrachtgever voor de opmaak van het sloopopvolgingsplan bezorgt aan de sloopdeskundige de nodige informatie over het gebouw of infrastructuurwerk, geeft de sloopdeskundige toegang tot het gebouw of infrastructuurwerk en verleent de sloopdeskundige zijn medewerking zodat die het sloopopvolgingsplan kan opmaken conform de standaardprocedure.
```

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Het kwaliteitsborgingssysteem bevat naast maatregelen die de naleving van de algemene en specifieke voorwaarden uit deze onderafdeling garanderen, maatregelen die de naleving van andere voorwaarden voor specifieke afvalstoffen als vermeld in dit besluit, waarborgen.
Het kwaliteitsborgingssysteem is gebaseerd op het principe van risicoanalyse, integraal ketenbeheer, traceerbaarheid en zelfcontrole. De inzamelaar, afvalstoffenhandelaar of -makelaar moet zijn kwaliteitsborgingssysteem in al zijn vestigingen beschikbaar houden voor keuring en administratieve controle. Een kopie van het kwaliteitsborgingssysteem kan altijd opgevraagd worden voor administratieve controle. Het kwaliteitsborgingssysteem is van toepassing op alle exploitatiezetels van de inzamelaar, afvalstoffenhandelaar of -makelaar.
Het kwaliteitsborgingssysteem bevat minstens de volgende onderdelen :
1° een werkmethode die aangeeft op welke wijze getoetst wordt of de geaccepteerde afvalstoffen stroken met de eigen registratie als afvalstoffenhandelaar of -makelaar;
2° richtlijnen die aangeven hoe de aard, samenstelling en verpakking van de geaccepteerde afvalstoffen worden beoordeeld en bijgestuurd indien nodig;
3° een werkmethode die aangeeft op welke wijze verzekerd wordt dat de afvalstoffenproducenten de nodige inlichtingen krijgen over de afvalstoffen die zij verplicht gescheiden moeten aanbieden;
4° een werkmethode die weergeeft hoe een geschikte vervoerder gecontacteerd wordt naargelang de aard van de afvalstoffen en de wijze van aanbieding van de afvalstoffen;
5° een werkmethode die aangeeft op welke wijze de traceerbaarheid van de afvalstoffen van bij de afvalstoffenproducent over het vervoer tot bij de vergunde verwerker wordt verzekerd, met daarin onder meer richtlijnen voor het invullen van een identificatieformulier, de vermelding van het systeem dat de digitale identificatieformulieren aflevert en verspreidt een beschrijving van de manier waarop de administratieve medewerkers worden opgeleid en waarop ingeschakelde vervoerders worden geïnstrueerd om de digitale formulieren correct in te vullen;
6° een werkmethode die aangeeft op welke manier het afvalstoffenregister wordt bijgehouden, welke data dat register bevat en waar dat register ter inzage ligt;
7° een werkmethode die aangeeft op welke wijze wordt nagegaan dat de gekozen bestemmeling vergund of erkend is voor de aanvaarding van de aangeboden afvalstoffen;
8° een werkmethode die wettelijke bepalingen over de bestemmingsmogelijkheden en de verwerkingshiërarchie van de afvalstoffen omzet in richtlijnen voor de verantwoordelijke werknemers;
9° voor elk onderdeel van het kwaliteitsborgingssysteem een oplijsting van de verantwoordelijken.
```

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-1685ef233b4e3e608b882ca5 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Toezichthouders en andere bevoegde inspectiediensten dienen op eenvoudig verzoek online toegang te verkrijgen tot de gegevens van de digitale identificatieformulieren van gecontroleerde transporten.
De gegevens van het digitale identificatieformulier van een gecontroleerd transport moeten door alle toezichthouders en andere bevoegde inspectiediensten onmiddellijk en eenvoudig te consulteren zijn. Het digitale identificatieformulier dient, ook tijdens de controle, voldoende leesbaar te zijn voor controledoeleinden.
Het systeem laat toe dat bij een controle van een transport de gegevens van het identificatieformulier op een scherm getoond kunnen worden aan de toezichthouders en andere bevoegde inspectiediensten en eveneens gevisualiseerd kunnen worden in een documentformaat bijvoorbeeld pdf. Als er een model van formulier in de wetgeving is vastgesteld neemt de visualisatie in documentformaat deze structuur aan.
Alle gegevens van het identificatieformulier en de bijhorende logbestanden met de wijzigingen vanaf de start van het vervoer moeten bij een controle van een transport volledig gevisualiseerd kunnen worden in een documentformaat, ongeacht in welk stadium van het transport de controle plaats vindt. De gegevens in de logbestanden moeten gelijktijdig met de gegevens van het bijhorende identificatieformulier in één bestand gepresenteerd en gevisualiseerd kunnen worden.
De gegevens van alle digitale identificatieformulieren en de bijbehorende logbestanden van transporten die al gestart zijn moeten voor de OVAM, de toezichthouders en andere bevoegde inspectiediensten, toegankelijk zijn met het oog op een effectief en efficiënt toezicht op de maatregelen van dit besluit en voor de tracering van afvalstoffen. De OVAM, de toezichthouders en de andere inspectiediensten moeten daarbij wel rekening houden met het vertrouwelijke karakter van de gegevens op de identificatieformulieren.
De gegevens over afgeronde transporten moeten op verzoek van de OVAM uitgewisseld worden met het materialeninformatiesysteem van de OVAM met het oog op tracering van afvaltransporten en de doelgerichte ontsluiting van informatie om de effectiviteit van de handhaving te verbeteren.
```

### flemish-vlarema-2012 p-aeeb06b1a4b0111849e023c3 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Gesmolten dierlijke vetten afgeleid van categorie 1-, 2- en 3-materiaal mogen verstookt worden als aan al de volgende criteria voldaan wordt:
1° de dierlijke vetten ontstaan in een conform verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 erkende verwerkingsinstallatie;
2° de verbrandingsinstallatie waarin de dierlijke vetten als brandstof verstookt of verbrand worden, is vergund en erkend voor het verstoken of het verbranden van dierlijke vetten;
3° voor de gesmolten dierlijke vetten afgeleid van categorie 3-materiaal werd conform artikel 4.5.3 van dit besluit een afwijking op het verbrandingsverbod verkregen.
In dit artikel wordt verstaan onder:
1° categorie 1-materiaal: categorie 1-materiaal als vermeld in artikel 8 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
2° categorie 2-materiaal: categorie 2-materiaal als vermeld in artikel 9 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002.
```

### flemish-vlarema-2012 p-cc71289d54a6887fa5d70a19 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;
2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden.
```

### flemish-vlarema-2012 p-867f74acdd7bc689d2ffdc24 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.
De OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.
De registratie geldt voor een periode van tien jaar.
```

### flemish-vlarema-2012 p-5e18ce4fe9471b877a7668d0 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld. Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM. De OVAM past de gewijzigde gegevens in het register van geregistreerde vervoerders aan.
De registratie kan niet aan derden worden doorgegeven.
Bij stopzetting van de activiteiten kan de geregistreerde vervoerder van afvalstoffen op zijn verzoek de registratie opheffen. De vervoerder wordt dan verwijderd uit het register van geregistreerde vervoerders. De geregistreerde vervoerder meldt de stopzetting van de activiteiten elektronisch aan de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc, lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc, lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc)

```text
§3. Voor de toepassing van onderafdeling 3.4.2 van hoofdstuk 3 en onderafdeling 5.2.4 van hoofdstuk 5 wordt verstaan onder :
1° demontage-informatie : alle informatie die voor een doelmatige en milieuvriendelijke verwerking van een afgedankt voertuig noodzakelijk is. De informatie is opgenomen in handboeken of is beschikbaar in elektronische vorm;
2° hergebruik : elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
3° hergebruiken : het uitvoeren van elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
4° recycleren : terugwinnen van materialen en grondstoffen, afkomstig van de verwerking van afgedankte voertuigen, in het oorspronkelijke productieproces dat aan de basis lag van de afvalstoffen, of in een ander productieproces, niet inbegrepen de terugwinning van energie. In dit kader betekent terugwinning van energie het gebruik van brandbare afvalstoffen om energie op te wekken door directe verbranding met of zonder andere afvalstoffen, maar met terugwinning van warmte;
5° recycling : de handeling van het recycleren;
6° shredder : toestel dat voor het stuktrekken of versnijden van afgedankte voertuigen wordt gebruikt, ook om direct recycleerbaar schroot te verkrijgen;
7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers, ongeacht hoe het voertuig tijdens het gebruik werd onderhouden of gerepareerd en ongeacht of het werd uitgerust met door de producent geleverde onderdelen dan wel met andere onderdelen die als vervangings- of inbouwonderdeel in overeenstemming met de relevante gemeenschapsbepalingen of interne bepalingen werden aangebracht;
8° voertuigproducent : de voertuigfabrikant of de beroepsimporteur van een voertuig in een lidstaat van de Europese Unie.
§3/1. Voor de toepassing van onderafdeling 3.4.4 van hoofdstuk 3 en onderafdeling 5.2.5 van hoofdstuk 5 wordt verstaan onder:
1° actief implanteerbaar medisch hulpmiddel: een actief implanteerbaar medisch hulpmiddel als vermeld in het koninklijk besluit van 15 juli 1997 betreffende de actieve implanteerbare medische hulpmiddelen, dat EEA is;
2° afzondering: de manuele, mechanische, chemische of metallurgische behandeling die ervoor zorgt dat gevaarlijke stoffen, mengsels en onderdelen tijdens het verwerkingsproces in een identificeerbare stroom of als identificeerbaar deel van een stroom zijn afgescheiden. Stoffen, mengsels of onderdelen zijn identificeerbaar als zij kunnen worden gemonitord om te verifiëren dat zij worden verwerkt op een wijze die veilig is voor het milieu;
3° distributeur van EEA: elke natuurlijke persoon of rechtspersoon die deel uitmaakt van de toeleveringsketen en EEA op de markt brengt. Een distributeur van EEA kan tezelfdertijd een producent van EEA als vermeld in 16° zijn;
4° gebruikte EEA: EEA dat al is gebruikt, maar dat niet noodzakelijk een afvalstof is;
5° grote, niet-verplaatsbare industriële werktuigen: een groot geheel van machines, apparatuur en/of onderdelen die samenwerken voor een bepaalde toepassing, op een vaste plaats door vakmensen worden geïnstalleerd of afgebroken, en door vakmensen worden gebruikt en onderhouden in een industriële productieomgeving of een centrum voor onderzoek en ontwikkeling;
6° grote, vaste installatie: een grootschalig samenstel van diverse typen apparaten en eventueel andere hulpmiddelen die cumulatief voldoen aan de volgende voorwaarden:
a) ze wordt door vakmensen gemonteerd, geïnstalleerd en afgebroken;
b) ze is bestemd voor permanent gebruik als onderdeel van een gebouw of een structuur op een vooraf bepaalde en speciaal daarvoor bestemde plaats;
c) ze kan uitsluitend door dezelfde speciaal ontworpen apparatuur vervangen worden;
7° heel kleine afgedankte EEA: afgedankte EEA met buitenafmetingen van ten hoogste 25 cm;
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-materials-decree-2011 p-5c2da223b17177e19e138b40 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 8. Vanaf 1 januari 2019 worden de bedragen, vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per trein worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-vlarema-2012 p-bd6903efacd8a7d94611490d (cited by lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc, lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
Het is verboden om te sluikstorten.
```

### flemish-vlarema-2012 p-483a7feb88a9f61dad92e702 (cited by lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc, lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
Het is verboden om zwerfvuil te creëren.
```

### flemish-vlarema-2012 p-627a6c64531cf4500c92738e (context by lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc)

```text
§ 1. De aanvraag tot erkenning als centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen moet ten minste de volgende gegevens bevatten om volledig te zijn :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon en e-mailadres van de maatschappelijke zetel en van de exploitatiezetel waarop de aanvraag betrekking heeft;
2° gegevens van de deskundige persoon: voornaam, achternaam, straat en nummer, postnummer en gemeente, functie en deskundigheid van de natuurlijke persoon die verantwoordelijk is voor het dagelijkse toezicht op en de dagelijkse leiding van het centrum. De deskundige persoon kan op verzoek van een ambtenaar van de bevoegde overheid op elk moment een actuele lijst bezorgen van de afgedankte voertuigen, alsook van de materialen die aanvaard zijn, van de hand gedaan zijn en aanwezig zijn op de inrichting;
3° ...;
4° in verband met de activiteiten van de aanvrager : een overzicht en omschrijving van de bedrijfsactiviteiten van de aanvrager, met inbegrip van zijn huidige vergunnings- en erkenningstoestand ten aanzien van de milieuwetgeving;
5° een technisch rapport, gebaseerd op een initiële keuring door een onafhankelijke keuringsinstelling, geaccrediteerd op basis van ISO 17020, dat de conformiteit van het centrum voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen met de wettelijke bepalingen attesteert. De voorwaarden voor die conformiteitsverklaring worden nader bepaald door de minister. De keuringsinstelling bezorgt het rapport van de initiële keuring binnen twee maanden aan de OVAM.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context by lk-815cb006-c17d-4baf-b8bb-92787a73684e)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-95dce2c497d24ac81a6416f9 (context by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
16° andere occasionele afvalstoffen, zoals :
a) waswater dat afkomstig is van het cleanen van de ruimen;
b) sediment uit de ballastwatertanks;
c) hull biofouling;
d) antifouling paintresidues;
e) sludge, afkomstig van afvalwaterbehandeling aan boord;
f) afval, afkomstig van apparatuur ter voorkoming van luchtemissies;
g) afgedankte elektrische en elektronische apparatuur;
17° niet recycleerbaar plastic en mengsels van plastics met andere afvalstoffen;
18° recycleerbare plastics, inclusief geëxtrudeerd polystyreen en andere vergelijkbare plastics;
19° aluminium drankblikjes.
In afwijking van het eerste lid mag de inzamelaar, afvalstoffenhandelaar of -makelaar verschillende afvalfracties die in aanmerking komen voor hoogwaardige materiaalrecyclage, alsook houtafval, samenvoegen in hetzelfde recipiënt, onder de volgende cumulatieve voorwaarden:
1° het zijn afvalfracties waarbij de samenvoeging van de fracties het uitsorteren en de hoogwaardige verwerking van de afzonderlijke afvalfracties niet verhindert;
2° het recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd;
3° de afvalstoffenproducent, zijn agent of zijn vertegenwoordiger in de haven, daarover een contract heeft afgesloten met een inzamelaar, afvalstoffenhandelaar of -makelaar, waarin de samengevoegde fracties worden gespecifieerd.
```

### flemish-vlarema-2012 p-0356f74ee647624047d716e0 (context by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
60° /1 onlinemarktplaats: een digitaal platform, portaal of een enig ander gelijkaardig elektronisch middel, applicatie of dienst, die een verkoper in staat stelt een overeenkomst op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, af te sluiten met gebruikers van de onlinemarktplaats;
60° /2 opvulling: een handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om die doelen te bereiken;
61° organisch-biologische afvalstoffen : groenafval, gft-afval of organisch-biologische bedrijfsafvalstoffen;
61° /1 organisch-biologisch bedrijfsafval: het organisch-biologisch afval van bedrijven, met inbegrip van keukenafval en etensresten en levensmiddelenafval;
62° oude en vervallen geneesmiddelen : restanten van geneesmiddelen als vermeld in artikel 1 van de wet van 25 maart 1964 op de geneesmiddelen, met uitzondering van artikel 1bis van die wet, die farmaceutische specialiteiten zijn, en die aan een particulier werden verstrekt en waarvan hij zich ontdoet, wil ontdoen of moet ontdoen. Een specialiteit is elk vooraf bereid geneesmiddel dat onder een speciale benaming en in een bijzondere verpakking in de handel wordt gebracht;
63° pcb-houdend apparaat : elk toestel dat pcb's bevat of heeft bevat, zoals transformatoren, condensatoren, recipiënten die resthoeveelheden bevatten, en dat niet is gereinigd. Tenzij redelijkerwijs het tegendeel kan worden aangenomen, worden toestellen die mogelijk pcb's bevatten als pcb-houdende apparaten beschouwd;
64° pcb's : polychloorbifenylen, polychloorterfenylen, monomethyltetrachloordifenylmethaan, monomethyldichloordifenylmethaan, monomethyldibroomdifenylmethaan en alle mengsels waarvan het totale gehalte aan de bovenvermelde stoffen hoger is dan 0,005 gewichtsprocent;
65° percentage van hergebruik en recyclage : het percentage van het gewicht aan afvalstoffen, onderverdeeld per materiaalsoort als vermeld in artikel 3.4.4.5, die tot grondstof gerecycleerd worden, vermeerderd met de apparatuur, onderverdeeld per materiaalsoort, die wordt voorbereid voor hergebruik, ten opzichte van het totale gewicht van de overeenkomstige materiaalsoort van de afgedankte elektrische en elektronische apparatuur die werd ingezameld;
66° plastic: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
67° pmd-afval: afval van alle plastic verpakkingen, metalen verpakkingen en drankkartons bestemd voor gebruik door huishoudens of vergelijkbaar bedrijfsmatig gebruik, met uitzondering van afval afkomstig van klein gevaarlijk afval, en geëxpandeerd polystyreen verpakkingen voor non-food toepassingen;
68° producent: elke natuurlijke persoon of rechtspersoon die ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand overeenkomstig de bepalingen van artikel I.8, 15° van het Wetboek van economisch recht:
a) is gevestigd op het grondgebied en een product vervaardigt onder zijn eigen naam of merk, of laat een product ontwerpen of vervaardigen dat hij onder zijn naam of merk op het grondgebied verhandelt of bestemt voor eigen gebruik;
b) is gevestigd op het grondgebied en een product op het grondgebied wederverkoopt of bestemt voor eigen gebruik dat door andere leveranciers is geproduceerd onder zijn eigen naam of merk. Daarbij wordt de wederverkoper niet als producent van het product aangemerkt als het merkteken van de producent, vermeld in punt a), op het product zichtbaar is;
c) is gevestigd op het grondgebied en beroepsmatig een product op de markt brengt;
d) is gevestigd buiten het grondgebied en een product via verkoop op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, rechtstreeks of door gebruik van een online marktplaats, aan particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied verkoopt.
Diegene die uitsluitend voorziet in financiering op grond van of in het kader van een financieringsovereenkomst, en die de voor- en nadelen verbonden aan de eigendom niet draagt, wordt niet als producent van het product aangemerkt, tenzij hij ook optreedt als producent als vermeld in punt a) tot en met d);
69° producent van drukwerk : de uitgever of de persoon die handelt in opdracht van een buitenlandse uitgever, die drukwerk verspreidt in het Vlaamse Gewest. De uitgever is de persoon die het drukwerk laat aanmaken en die verantwoordelijk is voor de vorm en de inhoud;
70° puin : steenachtige fractie uit bouw- en sloopafval;
71° reclamedrukwerk : al het drukwerk dat minder dan vijfmaal per week verschijnt en waarin minder dan 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie met uitzondering van flyers ter promotie van activiteiten van lokale verenigingen;
72° recyclagevoet : het percentage van het gewicht aan gerecycleerd drukwerk ten opzichte van het totale gewicht aan drukwerk dat tijdens het voorgaande kalenderjaar door om het even welke producent van om het even welk drukwerk verspreid werd in het Vlaamse Gewest;
```

