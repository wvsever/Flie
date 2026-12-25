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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at b52a12575c4cbe4143df14732ad8348bc4f14f62"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at b52a12575c4cbe4143df14732ad8348bc4f14f62"
 }
]
```

## lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3

- inputSha256: `5e09a39cb51d6e35e12e81708b6221633703209fcd52a17d18fc1354c885907c`
- dependencyDigests: `{"lk-8271c641-bf03-4391-a216-6d2b2ff2c02c": "bed2270246632dd9af3e52d9bb824b29d089bb8ef93d02f17f5f5ad8818cf6e4"}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-d0eba18ae3ff0f073948c471 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-29201f2b12cd9975d529ee4f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-005e7a01954ee91d154b0028 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b9d64b0f4581d5906ce4d5b8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-64f96c328452505fd58f69a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-cdbf8898f370633049a6a5f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3","kind":"obligation","title":"Brussels Planning Code art. 177 § 2, 3° (as replaced with effect from 1 September 2019): in the delegated-official procedure, the delegated official must, subject to the Government's exemption list under § 4, consult Brussels Mobility when the permit application concerns acts and works on roads and public space within the meaning of art. 189/1, for an opinion on conformity with the regional and municipal mobility plans; an opinion not sent within thirty days is disregarded unless Brussels Mobility decided within that period to have an additional study carried out (sixty more days); from 20 August 2026 applications concerning only solar installations of 100 kW or less, only non-geothermal heat pumps under 50 MW, or both, are not submitted to advisory bodies (art. 197/21, fourth paragraph)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"§ 2. Onder voorbehoud van § 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"3° Brussel Mobiliteit, indien de aanvraag handelingen en werken aan wegen en openbare ruimten betreft zoals bedoeld in artikel 189/1. Het advies gaat over de overeenstemming van de aanvraag met het gewestelijke en het gemeentelijke mobiliteitsplan;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"§ 3. Indien, onder voorbehoud van de veronderstellingen bedoeld in het tweede lid, het geraadpleegde bestuur of instelling niet binnen de dertig dagen na ontvangst van de adviesaanvraag zijn advies naar de gemachtigde ambtenaar heeft verzonden of, in de hypothese bedoeld in § 2, 5°, indien het college van burgemeester en schepenen niet binnen vijfenveertig dagen na afsluiting van het openbaar onderzoek zijn advies naar de gemachtigde ambtenaar heeft verzonden, dan wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht, in aanmerking moet worden genomen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"b) kunnen de Koninklijke Commissie voor Monumenten en Landschappen en Brussel Mobiliteit, elk voor wat hen betreft, binnen de in het eerste lid bedoelde termijn beslissen om een aanvullende studie te laten uitvoeren. In dat geval wordt hun een bijkomende termijn van zestig dagen gegeven om hun advies op te sturen. Indien deze termijn niet wordt gerespecteerd, wordt de procedure voortgezet zonder dat een laattijdig uitgebracht advies nog in aanmerking moet worden genomen."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"§ 4. De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;"},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-005e7a01954ee91d154b0028","quote":"(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Delegated official (gemachtigde ambtenaar) handling an urban planning permit application in the art. 177 procedure; Brussels Mobility as consulted body; the applicant is affected by the timing.","evidenceIds":["e1","e2"]},"action":{"text":"Must send a request for an opinion to Brussels Mobility; the opinion concerns the conformity of the application with the regional and municipal mobility plans.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The application concerns acts and works on roads and public space as referred to in art. 189/1 (interventions concerning marking, equipment or layout).","evidenceIds":["e2"]},{"text":"Applies in the delegated-official procedure of art. 177; art. 126 § 2 (municipal procedure) does not list Brussels Mobility among the bodies to be consulted.","evidenceIds":["e1"]}],"exceptions":[{"text":"Subject to § 4: the Government may publish a list of acts and works that, because of their minor scale or lack of relevance, are wholly or partly exempt from the opinions required by art. 177.","evidenceIds":["e1","e5"]},{"text":"From 20 August 2026, in derogation from art. 177 § 2 (and arts. 126 § 11, 207 § 3 and 237 § 1), applications covered by art. 197/19, 1° to 3° (exclusively solar installations of 100 kW or less, exclusively non-geothermal heat pumps under 50 MW, or a combination of both) are not submitted to the administrations and advisory bodies (record lk-8926333a-3849-4fe7-86d8-51a9458ed729). Applications solely for geothermal heat pumps (4°) are not covered by that derogation.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"If Brussels Mobility does not send its opinion within thirty days of receiving the request, the procedure continues and a later opinion need not be taken into account.","evidenceIds":["e3"]},{"text":"Within that thirty-day period Brussels Mobility may decide to have an additional study carried out; it then has a further sixty days to send its opinion, after which a late opinion need not be taken into account.","evidenceIds":["e4"]},{"text":"Art. 177 was replaced by the ordinance of 30 November 2017 with effect from 1 September 2019 (Justel note).","evidenceIds":["e12"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The substantive conformity rule of art. 189/1 and its art. 126 § 11, 3° derogation are stated in record lk-8271c641-bf03-4391-a216-6d2b2ff2c02c. The extension of the delegated official's decision period by sixty days when Brussels Mobility orders an additional study (art. 178 § 4) is stated in record lk-6ceff5ed-2137-4126-a87a-ece2d342a23f.","The exemption decree of 13 November 2008 (archived as brussels-permit-architect-exemption-decree-2008-11-13) names Brussels Mobility in its title among the opinions it exempts from; its detailed lists were not read for this record, so which works are exempt from Brussels Mobility's opinion was not established. Transitional rules of the ordinance of 30 November 2017 and of BESL 2026-07-09/28 for pending applications are not archived and stay unknown.","LR5 improvement 2026-12-16: split from the compound record lk-c05a24bc-7117-4dc2-9529-a736c1778ed7, which a blind Opus initial review pair (run-lr5-opus-w21-97ea-a and -b, package lp-97ea8894074056870669813f) found joined the art. 189/1 conformity rule with this consultation duty of the delegated official (review b: SPLIT, MAJOR; review a: MINOR); this record states the art. 177 § 2, 3° consultation with the § 4 exemption list and the art. 197/21, fourth paragraph, derogation raised by review a, and the § 3 periods. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e12"],"note":"Justel note on art. 177 (ORD 2017-11-30/19, art. 153); the art. 197/21 derogation from 20 August 2026 (BESL 2026-07-09/28, art. 5)."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-c05a24bc-7117-4dc2-9529-a736c1778ed7","evidenceIds":["e2"],"note":"Atomic successor: art. 177 § 2, 3° consultation of Brussels Mobility by the delegated official."},{"type":"DEPENDS_ON","target":"lk-8271c641-bf03-4391-a216-6d2b2ff2c02c","evidenceIds":["e2"],"note":"The consultation applies to applications concerning acts and works on roads and public space 'zoals bedoeld in artikel 189/1', defined in that record."}]}
```

## lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8

- inputSha256: `47448fc86350bab535bfef6af842dc99790eaae02fee583552e627380c351283`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-b9b204cb3c09fdd9f26fc2e7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5fa9ca006f8b4ddc3a1c3ce9 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f00488dae282b22f62f09f76 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c6dada2869b25d7df4ba84df (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3e695e24fd2478a02ea3febe (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b30b4a2b7a457310c52c1338 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2d0658cf287a25b0f33b3d66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8","kind":"deadline","title":"Brussels Planning Code art. 175/5 (in force since 1 September 2019): for a project subject to an impact study (annex A projects, art. 175/2), the steering committee convened by the planning administration must, within fifteen days of sending the complete-file acknowledgement, notify the applicant of its decision on the geographical area to study for each factor, the alternatives or variants to assess, the period for completing the study (at most six months from its decision, save duly reasoned exceptional circumstances linked to the effects) and the choice of the consultant; if it rejects the proposed consultant, it decides within fifteen days of new proposals; if it does not decide in time, the applicant may refer the file to the Government (art. 175/6)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5fa9ca006f8b4ddc3a1c3ce9","quote":"Binnen vijftien dagen na verzending van het ontvangstbewijs voor het volledige dossier bedoeld in artikel 176, stelt het begeleidingscomité de vergunningaanvrager in kennis van zijn beslissing aangaande de volgende punten :\n1° voor elke factor bedoeld in artikel 175/1, § 2, het of de geografische gebied(en) dat onderzocht moet worden in de effectenstudie en, in voorkomend geval, de informatie bedoeld in artikel 175/8, eerste lid, 6° ;\n2° het alternatief of de alternatieven en/of variant(en) die in de effectenstudie beoordeeld moet(en) worden;\n3° de termijn waarin de effectenstudie afgesloten moet worden, met dien verstande dat, tenzij in behoorlijk gemotiveerde uitzonderlijke omstandigheden, verbonden met de te beoordelen effecten, deze termijn niet langer mag zijn dan zes maanden vanaf de verzendingsdatum van de beslissing van het begeleidingscomité;\n4° de keuze van de opdrachthouder van de studie."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5fa9ca006f8b4ddc3a1c3ce9","quote":"Gelijktijdig met de verzending van het ontvangstbewijs voor het volledige dossier bedoeld in artikel 176, convoceert het bestuur belast met stedenbouw het begeleidingscomité."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5fa9ca006f8b4ddc3a1c3ce9","quote":"§ 2. Indien het begeleidingscomité niet instemt met de keuze van de opdrachthouder, verzoekt het de aanvrager nieuwe voorstellen te doen. Het begeleidingscomité spreekt zich uit over de keuze van de opdrachthouder en brengt zijn beslissing ter kennis van de aanvrager, binnen vijftien dagen na de ontvangst van de nieuwe voorstellen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5fa9ca006f8b4ddc3a1c3ce9","quote":"De Regering erkent, met toepassing van artikel 70 en volgende van de ordonnantie van 5 juni 1997 betreffende de [1 milieuvergunningen]1, de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen die als opdrachthouder kunnen worden aangewezen."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f00488dae282b22f62f09f76","quote":"Indien het begeleidingscomité zijn beslissing niet heeft medegedeeld binnen de termijn bedoeld in artikel 175/5, en evenmin de maximale onderzoeksduur heeft verlengd wegens uitzonderlijke omstandigheden overeenkomstig artikel 175/5, § 1, tweede lid, 3°, kan de aanvrager het dossier aanhangig maken bij de Regering."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-b30b4a2b7a457310c52c1338","quote":"Voor de projecten vermeld in bijlage A van dit Wetboek is een effectenstudie vereist."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5fa9ca006f8b4ddc3a1c3ce9","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 114, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The steering committee (begeleidingscomité), convened by the planning administration when it sends the complete-file acknowledgement.","evidenceIds":["e1","e2"]},"action":{"text":"Must notify the permit applicant of its decision on the study area per factor (and, where relevant, the annex F information), the alternatives or variants to assess, the study period and the choice of the consultant.","evidenceIds":["e1"]},"conditions":[{"text":"The project is subject to an impact study: projects listed in annex A of the Code (art. 175/2).","evidenceIds":["e6"]},{"text":"The consultant must be among the persons approved by the Government under arts. 70 ff. of the ordinance of 5 June 1997 on environmental permits.","evidenceIds":["e4"]},{"text":"If the committee does not agree with the proposed consultant, it asks the applicant for new proposals and notifies its decision within fifteen days of receiving them.","evidenceIds":["e3"]}],"exceptions":[{"text":"If the committee has not notified its decision within the period, and has not extended the maximum study period for exceptional circumstances, the applicant may refer the file to the Government (art. 175/6), which decides within sixty days (read, not quoted).","evidenceIds":["e5"]}],"timing":[{"text":"Within fifteen days of sending the complete-file acknowledgement (art. 176); the study period may not exceed six months from the committee's decision, save duly reasoned exceptional circumstances linked to the effects to be assessed.","evidenceIds":["e1"]}],"quantities":[{"text":"Fifteen days; six months maximum study period.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Art. 175/6 further provides a reminder procedure after which the consultant proposed by the applicant is deemed appointed and sets the study's area and alternatives itself, with a six-month maximum (read, not quoted). The applicant's cost and contract duties (art. 175/7) and the minimum contents of the study (art. 175/8) are separate records (same split).","LR5 improvement 2026-12-16: split from the compound record lk-b0124cbe-1a39-4fda-b0ef-06b14d42c9cf, which two blind Opus initial reviews (run-lr5-opus-w21-e9d2-a and -b) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the steering committee's fifteen-day decision on the impact study under art. 175/5. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7"],"note":"Inserted by ORD 2017-11-30/19, art. 114, per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-b0124cbe-1a39-4fda-b0ef-06b14d42c9cf","evidenceIds":["e1"],"note":"Atomic successor: art. 175/5 (steering committee decision and timing), with the art. 175/6 referral."}]}
```

## lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0

- inputSha256: `a0b1af0872d93eb1adffa4d28a3fd9d497784beb18511ec19823aed660743fc8`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-6db9c6b5ae3836e0926f7c10 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-f10391c172b243652dedd857 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c15afedcd549887df0bd8b08 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-619ed63b963878cc2b820e30 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-0567046deea2c336f19f60b6 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-bc1fb0d4f727a93b39202399 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0","kind":"obligation","title":"Brussels Planning Code art. 194/2, second sentence: for as long as the permit notice must be posted (for works: from before they start until their end; for other acts: from their preparation until the end of their execution), the permit and its file, or a copy of them certified by the municipality or the delegated official, must be permanently available to the officers designated in art. 301 at the place where the works or acts are carried out","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f10391c172b243652dedd857","quote":"Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f10391c172b243652dedd857","quote":"Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, vóór de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0567046deea2c336f19f60b6","quote":"Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f10391c172b243652dedd857","quote":"(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f10391c172b243652dedd857","quote":"(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Not named: the sentence is in the passive. It concerns whoever carries out the permitted works or acts (the permit holder and, in practice, a contractor running the site for the holder); that reading is an inference, not stated in the text.","evidenceIds":["e1"]},"action":{"text":"Must keep the permit and its file, or a certified copy, permanently available on the site to the officers designated in art. 301.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Officers designated in art. 301: besides judicial police officers, the officials responsible for road management and police and the technical officials of the municipalities and the Region designated by the Government, who detect and record the offences of art. 300.","evidenceIds":["e3"]},{"text":"A copy must be certified by the municipal administration or the delegated official.","evidenceIds":["e1"]}],"timing":[{"text":"During the posting period: for works from before their start and throughout; for other acts from the preparations and throughout their execution.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Whether a digital copy satisfies 'voortdurend ter beschikking ... op de plaats' was not verified. Failure to observe art. 194/2 is an offence under art. 300, 4° (read; record lk-f817d258-3f2e-4c61-96de-3c9f27a84dec). Posting the notice and the start notification are separate records (same split).","LR5 improvement 2026-12-16: split from the compound record lk-797f65bf-0ee7-4105-be1b-d325590496e8, which the blind Opus initial review run-lr5-opus-w21-e9d2-a (review -b passed it but noted the same three duties) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the duty to keep the permit and its file available on site under art. 194/2. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e4"],"note":"Inserted by ORD 2009-05-14/09, art. 97; the reference to art. 301 was set by ORD 2017-11-30/19, art. 171, in force 1 September 2019 (e5)."},"intervals":[{"from":"2019-09-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e5"]}]},"relationships":[{"type":"SPLIT_FROM","target":"lk-797f65bf-0ee7-4105-be1b-d325590496e8","evidenceIds":["e1"],"note":"Atomic successor: art. 194/2, permit and file kept available on site."}]}
```

## lk-d1debbad-1d85-4564-8893-8d95e5736f30

- inputSha256: `051d5b474f34054a72fa32238f73b2a82a67fac8b1dcf1edeb498ebc4b4d8e54`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-e0af9477a16e33c68affd5b9 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-f1bd254ea3209e9ccec96720 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-af646c4878f9f126f9ea4290 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-1d354370e17e5145058380c1 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-38223a1c23b207c85e0f4e2f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-65b1a3573193e2633d8bdc4b (context), brussels-permit-architect-exemption-decree-2008-11-13/p-032a1d2c1452d346d1eb3a99 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-76af17ec996967a6b2fbbbb7 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-951dad7813f780a083785661 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1debbad-1d85-4564-8893-8d95e5736f30","kind":"obligation","title":"Brussels Planning Code art. 237: in the safeguard zone set around a protected property under art. 228, all acts and works that may change the view of or from the heritage property require the advice of the Royal Commission for Monuments and Sites and of the consultation committee; acts and works that the Government, after the Commission's advice, has listed as needing no Commission advice because of their minor size or the lack of relevance of the requirement are also exempt from special publicity measures and from the consultation committee's advice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"In de vrijwaringszone bedoeld in artikel 228 zijn alle handelingen en werkzaamheden, die van die aard zijn dat ze het uitzicht op het goed dat tot het onroerende erfgoed behoort, of vanaf dat goed wijzigen, gebonden aan het advies van de Koninklijke Commissie voor Monumenten en Landschappen, evenals aan het advies van de overlegcommissie."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"De Regering kan, na het advies van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen, de lijst vaststellen van de handelingen en werken die, wegens hun gering omvang [1 of het gebrek aan relevantie van deze vereiste voor de beschouwde handelingen en werken]1, geen advies van de Koninklijke Commissie voor Monumenten en Landschappen vereisen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"De handelingen en werken die zijn vrijgesteld van het voorafgaand advies van de Koninklijke Commissie voor Monumenten en Landschappen, zijn eveneens vrijgesteld van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-38223a1c23b207c85e0f4e2f","quote":"Het besluit stelt, in voorkomend geval rondom ieder beschermd goed een vrijwaringszone vast, waarvan het de grenzen bepaalt."},{"id":"e5","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-76af17ec996967a6b2fbbbb7","quote":"Afdeling 2. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO, van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie.]1"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"(1)<ORD 2017-11-30/19, art. 193, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The permitting authority, which must obtain both opinions; the applicant is affected because its acts and works in the safeguard zone are subject to them.","evidenceIds":["e1"]},"action":{"text":"Acts and works that may change the view of or from the heritage property in the safeguard zone are subject to the advice of the Royal Commission for Monuments and Sites and of the consultation committee.","evidenceIds":["e1"]},"conditions":[{"text":"The safeguard zone is the zone that the protection decree sets, where applicable, around a protected property (art. 228).","evidenceIds":["e1","e4"]},{"text":"The acts and works are of a kind that changes the view of or from the heritage property.","evidenceIds":["e1"]}],"exceptions":[{"text":"Acts and works on the Government's list (adopted after the Commission's advice, for their minor size or the lack of relevance of the requirement) need no Commission advice and are then also exempt from special publicity measures and the consultation committee's advice. The list is in sections of the Government decree of 13 November 2008 headed as exempting acts and works from the Commission advice prescribed by art. 237.","evidenceIds":["e2","e3","e5"]},{"text":"From 20 August 2026, applications concerning only solar installations of 100 kW or less, only non-geothermal heat pumps under 50 MW, or a combination (art. 197/19 § 1, 1° to 3°) are not submitted to the advisory bodies or the art. 188/7 special publicity measures, in derogation from art. 237 § 1 (record lk-8926333a-3849-4fe7-86d8-51a9458ed729).","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The individual sections of the decree of 13 November 2008 (archived Justel text) list the exempt acts and works by type and some apply only to non-protected or protected parts; they were not restated here and must be read for a given project. The words 'or the lack of relevance' in § 2 were inserted by ORD 2017-11-30/19, art. 193 (in force 1 September 2019, e7).","Failure to respect the safeguard zone where the art. 237 formalities apply is an offence under art. 300, 5°, c) (read). The art. 218/231 advice for listed and protected property is a separate record (same split); the exemption list of § 2 concerns only the safeguard-zone advice. Whether art. 237 also reaches acts and works that need no permit was not established.","LR5 improvement 2026-12-16: split from the compound record lk-a396b3e7-504f-48da-a9b7-1bc57b0c16b8, which two blind Opus initial reviews (run-lr5-opus-w21-e9d2-a and -b) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the safeguard-zone advice of art. 237 with its exemption list. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"UNKNOWN","note":"No Justel insertion marker for art. 237; only the 2017 amendment of § 2 (in force 1 September 2019, e7) is marked. The start date of the rule was not established."},"intervals":[{"from":"2019-09-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e7"]}]},"relationships":[{"type":"SPLIT_FROM","target":"lk-a396b3e7-504f-48da-a9b7-1bc57b0c16b8","evidenceIds":["e1"],"note":"Atomic successor: art. 237 (safeguard-zone advice and the Government's exemption list)."}]}
```

## lk-d22378bb-cc9b-4783-9e04-b51919e8763d

- inputSha256: `e02393d253f1142bfb5eb14647460ccb409f955412fb7944d74de46669581e19`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-94a9105c87b7c77cfb1a4db6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-fb315d43a5e8faecf09c0c46 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2c5890565f28d0e208021f5d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0ac2d0ea1e2ae21bcc8af8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-2275c83eee44a49f5435abc4 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-3ee7d9b602c698452512f5e2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3744a9601261d5ca980046ae (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2a17a4ac5bd5316e3089bcd (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-afdba3a48c441200adee0db9 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1cf8c0e021c3afb25fdd270d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22378bb-cc9b-4783-9e04-b51919e8763d","kind":"obligation","title":"Brussels CoBAT art. 246 § 1, first paragraph: whoever discovers archaeological goods (other than through excavations or surveys) reports the discovery within three days to the owner of the archaeological site and to the Region and, for a discovery made while a planning or subdivision permit is being carried out, also to the permit holder; failing to make the declaration is an offence (art. 300, 11°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-2275c83eee44a49f5435abc4","quote":"alle overblijfselen, voorwerpen en andere sporen van de mens, van zijn activiteiten of van zijn natuurlijke habitat, die een getuige zijn van vervlogen tijden of beschavingen"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-2275c83eee44a49f5435abc4","quote":"het blootleggen van archeologische goederen op een andere manier dan via opgravingen of peilingen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"11° [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-afdba3a48c441200adee0db9","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The finder (vinder/ontdekker) of archaeological goods; on a building site this can be the contractor or its workers, but the text does not say which person counts as the finder.","evidenceIds":["e1","e4"]},"action":{"text":"Reports the discovery within three days to the owner of the archaeological site and to the Region and, for a discovery during the execution of a planning or subdivision permit, also to the permit holder. Failing to make the declaration is an offence (art. 300, 11°).","evidenceIds":["e1","e4"]},"conditions":[{"text":"A discovery means uncovering archaeological goods other than by excavations or surveys (art. 206, 9°); archaeological goods are remains, objects and other traces of humans, their activities or natural habitat bearing witness to past times or civilisations, for which archaeological methods are a main source of information (art. 206, 5°).","evidenceIds":["e2","e3"]},{"text":"The report to the permit holder is required only for a discovery made in the course of executing a planning or subdivision permit.","evidenceIds":["e1"]}],"timing":[{"text":"Within three days of the discovery.","evidenceIds":["e1"]}],"quantities":[{"text":"Three days.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked.","Art. 246 § 1, first paragraph, carries no amendment marker in the archived consolidation; the 2017 amendment (ORD 2017-11-30/19, art. 203, in force 1 September 2019) changed the preservation period in the second paragraph. Whether the three days are calendar days follows the Code's general rules on time limits, which were not read for this record.","Failing to make the declaration is an offence (art. 300, 11°); the penalties (art. 306 and following, administrative fines arts. 313/1 and following) are not restated here. The form or channel of the report to the Region is not set by the article and stays unknown; any Region web form is guidance.","The preservation and access period after the declaration is record lk-c20d0686-24cb-421b-9c76-8a520382fdf7; the notifications after a Government extension are record lk-f917b531-6442-4c6f-a007-c8a25908ba22; the suspension and lapse of the permit are record lk-e89f4232-c7f8-4d2d-b328-593159a9bf43.","Whether the Brussels heritage provisions of title V have been moved into a separate heritage code after 27 October 2026 was not verified.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-665cc7d6-cf86-4002-9656-25239d64fd12, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the finder's report, the preservation period, the extension notifications and the permit suspension; this successor states the finder's three-day report, with the art. 206 definitions quoted and the art. 300, 11° offence moved from the conditions to the limitations (finding f2 of review b). Quotations re-read in p-eea72aef133e190c47573fc7, p-8e046f08c9b193c525444bec and p-3d1af81072f7a12b6fe5693c.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e5"],"note":"Art. 246 § 1, first paragraph itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 11° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-665cc7d6-cf86-4002-9656-25239d64fd12","evidenceIds":["e1"],"note":"Atomic successor: art. 246 § 1, first paragraph (finder's three-day report), with art. 300, 11°."}]}
```

## lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f

- inputSha256: `02830cdeadf3137db7525429ed991596cc8308691ef85529115b6e183e498b2a`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-a460fe75395a9f9a3df2e0b4 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-eec2b77c66db91a1f9068101 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1a6ac01a69d6f69ae2216960 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f","kind":"deadline","title":"Brussels Planning Code art. 204: the urban planning certificate lapses if no permit application is filed within two years of its issue, or if the application filed within that period is later finally refused; for a mixed project the certificate is suspended, and the two-year period with it, until a final environmental certificate is obtained, and a negative environmental certificate makes the urban planning certificate void by law","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-eec2b77c66db91a1f9068101","quote":"Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-eec2b77c66db91a1f9068101","quote":"§ 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.\nHet afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.\nDe in § 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen."}],"actor":{"text":"Holder of an urban planning certificate (in practice the owner or developer).","evidenceIds":["e1"]},"action":{"text":"The certificate lapses unless a permit application is filed within two years of its issue; it also lapses when the application filed within that period is finally refused.","evidenceIds":["e1"]},"exceptions":[{"text":"Mixed project: the certificate is suspended, and the two-year period with it, as long as no final environmental certificate has been obtained; a negative environmental certificate makes the urban planning certificate void by law.","evidenceIds":["e2"]}],"timing":[{"text":"Two years from the issue of the certificate, suspended for a mixed project until the final environmental certificate.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Two years.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","What a 'mixed project' is (urban planning and environmental permit) is defined elsewhere in the Code and was not re-read. The exemptions that a certificate gives the later permit application (art. 205) are separate records (same split).","LR5 improvement 2026-12-16: split from the compound record lk-89998fb4-a27a-44c1-bb5c-59c614b95cff, which two blind Opus initial reviews (run-lr5-opus-w21-e9d2-a and -b) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the two-year lapse of the urban planning certificate and its suspension for mixed projects under art. 204. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"UNKNOWN","note":"No Justel insertion or amendment marker; the start date was not established."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-89998fb4-a27a-44c1-bb5c-59c614b95cff","evidenceIds":["e1"],"note":"Atomic successor: art. 204 (lapse of the certificate; mixed projects)."}]}
```

## lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec

- inputSha256: `9ec1a764e254855040ad39fea5fa541cb6cba22185f0d49ec19c008bb0d445f9`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-c1401d4044114cd1543b979d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b4d242a3bae37ff57541da2d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-00c87efe94cce066d7d86daf (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-36f6b1848ef591e6fe8e1e48 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-0d27dd99ca5c6a788b325d5a (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-da9e807ef054df2f636703cb (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-71c34687f4478bcb2c52c7d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec","kind":"obligation","title":"Brussels Planning Code art. 193, second paragraph: as soon as acts and works subject to an urban planning permit are completed and before any use, the Fire and Emergency Medical Service (DBDMH/SIAMU) carries out a control visit, which may or may not end with a certificate of conformity, unless the Government has exempted those acts and works from it; the visit before use does not apply to acts and works covered by a simplified regularisation permit (art. 330 § 3)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-b4d242a3bae37ff57541da2d","quote":"Van zodra de aan stedenbouwkundige vergunning onderworpen handelingen en werken voltooid zijn en vóór alle gebruik, brengt de Dienst Brandweer en Dringende Medische Hulp een controlebezoek dat al dan niet bezegeld wordt met een eenvormigheidsattest, tenzij het gaat om handelingen en werken die ervan zijn vrijgesteld door de Regering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0d27dd99ca5c6a788b325d5a","quote":"Artikel 125, met uitzondering van het tweede lid en artikel 193, met uitzondering van de vereiste om vóór elke bezetting over te gaan tot een controlebezoek, zijn van toepassing op de aanvragen voor een vereenvoudigde stedenbouwkundige regularisatievergunning."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-36f6b1848ef591e6fe8e1e48","quote":"De handelingen en werken die aan een voorafgaande stedenbouwkundige vergunning onderworpen waren op het moment van hun uitvoering voor 1 januari 2000, zonder dat een dergelijke vergunning verkregen was, maken het voorwerp uit van een vereenvoudigde stedenbouwkundige regularisatievergunning"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0d27dd99ca5c6a788b325d5a","quote":"(2)<ORD 2017-11-30/19, art. 230, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The Fire and Emergency Medical Service (Dienst Brandweer en Dringende Medische Hulp). The permit holder and its contractor are not addressed; they are affected because the visit takes place after completion and before any use.","evidenceIds":["e1"]},"action":{"text":"Carries out a control visit of the completed permitted acts and works, which may or may not end with a certificate of conformity (eenvormigheidsattest).","evidenceIds":["e1"]},"conditions":[{"text":"Acts and works subject to an urban planning permit that are completed.","evidenceIds":["e1"]}],"exceptions":[{"text":"Acts and works that the Government has exempted from the control visit.","evidenceIds":["e1"]},{"text":"Simplified regularisation permit (art. 330 § 3, second paragraph, as replaced by ORD 2017-11-30/19, art. 230, in force 1 September 2019): art. 193 applies to applications for a simplified urban planning regularisation permit, which covers acts and works that required a prior urban planning permit when carried out before 1 January 2000 without one, except for the requirement of a control visit before any occupation.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"As soon as the works are completed and before any use.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The Government decree exempting acts and works from the control visit is not archived; which works are exempt stays unknown. The text does not say who requests the visit, within what period it takes place, or whether use before the visit or without a certificate is an offence; none of this was established.","A site handover checklist could record 'fire service control visit requested/held' with the date and outcome as the company's own data; it is not proof of conformity. The fire service conditions in the permit (first paragraph of art. 193) are a separate record (same split).","LR5 improvement 2026-12-16: split from the compound record lk-7d9338ea-4dd7-4d8d-b876-45fa4877e935, which two blind Opus initial reviews (run-lr5-opus-w21-e9d2-a and -b) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the fire service control visit after completion under art. 193, second paragraph. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fx-fix): blind Opus final review run-lr5-opus-w21-g2-fa (package lp-f1c691b989b39261b734245d) found the art. 330 § 3 exception missing (MAJOR). Added it as an exception. The archived extraction labels the passage holding the second paragraph of art. 330 § 3 as 'Art. 125' (p-c7c0164964e9e855d8101c04) because the paragraph begins with 'Artikel 125'; it follows the first paragraph of art. 330 § 3 in p-f088ab7783b911cb33ae949e and carries the art. 330 Justel markers. The same paragraph requires the regularisation file to contain the prior fire service opinion unless exempted under art. 126 § 4 or 177 § 4, and the further conditions of art. 330 § 3 (conformity, no impact assessment) are not restated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"UNKNOWN","note":"No Justel insertion or amendment marker for this paragraph; the start date of the rule was not established."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-7d9338ea-4dd7-4d8d-b876-45fa4877e935","evidenceIds":["e1"],"note":"Atomic successor: art. 193, second paragraph (fire service control visit after completion and before use)."}]}
```

## lk-e89f4232-c7f8-4d2d-b328-593159a9bf43

- inputSha256: `9589df259490ebfcb92f3b16d21e652e90043194d3eedf7584ba9a13c6e27470`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-94a9105c87b7c77cfb1a4db6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-fb315d43a5e8faecf09c0c46 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2c5890565f28d0e208021f5d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-5f9d7dd184854ffa8b4e337b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e89f4232-c7f8-4d2d-b328-593159a9bf43","kind":"exception","title":"Brussels CoBAT art. 246 § 3: for accidental discoveries of archaeological goods while a planning or subdivision permit is being carried out, a permit whose execution threatens to destroy the goods in whole or in part is suspended during the periods of § 1 and § 2 or for the duration of the procedure to list or protect the site, and lapses when the site is listed or protected; damage from the suspension or lapse must be compensated (art. 247)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de §§ 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-2c5890565f28d0e208021f5d","quote":"bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-2c5890565f28d0e208021f5d","quote":"De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The holder of a planning or subdivision permit and those carrying out the permitted works, whose permit is suspended or lapses.","evidenceIds":["e1"]},"action":{"text":"The permit whose execution threatens to destroy the archaeological goods in whole or in part may not be carried out during the suspension, and lapses if the site is listed or protected. Damage resulting from the suspension or lapse must be compensated; the Government sets the compensation and grants it once the claimant proves the damage (art. 247).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"An accidental discovery of archaeological goods during the execution of a planning or subdivision permit, and execution of the permit threatens their total or partial destruction.","evidenceIds":["e1"]}],"timing":[{"text":"Suspended during the periods of § 1 (at most twenty-one working days, record lk-c20d0686-24cb-421b-9c76-8a520382fdf7) and § 2 (Government extension, record lk-f917b531-6442-4c6f-a007-c8a25908ba22), or for the duration of the listing or protection procedure; lapses when the site is listed or protected.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked.","Art. 247: damage resulting from the suspension or lapse of the permit under art. 246 § 3 must be compensated; the Government sets the compensation and grants it once the claimant proves the damage. The Government's compensation rules are not archived and stay unknown. The parallel suspension after an art. 245 § 3 extension is record lk-14f48186-3d96-4960-8e1f-f030e843d6c8.","The text does not say who decides or notifies that the execution threatens the goods; whether a formal notice is needed before the suspension takes effect stays unknown.","Whether the Brussels heritage provisions of title V have been moved into a separate heritage code after 27 October 2026 was not verified.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-665cc7d6-cf86-4002-9656-25239d64fd12, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the finder's report with this permit suspension and lapse; this successor states § 3 with the art. 247 compensation, quoted. Quotations re-read in p-eea72aef133e190c47573fc7 and p-5ff89f29eaa1adf0fb208f5f.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4"],"note":"Start that Justel shows for Art. 246 § 1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. That change set the period of twenty-one working days, which the record states as the length of the suspension. Arts. 246 § 3 and 247 carry no marker and are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-665cc7d6-cf86-4002-9656-25239d64fd12","evidenceIds":["e1"],"note":"Atomic successor: art. 246 § 3 (suspension and lapse of the permit for accidental finds), with art. 247."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d0eba18ae3ff0f073948c471 (context by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1° moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2° is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3° [1 elk van de in artikel 177, § 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4° de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5° de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van één effectenverslag of van één voorbereidende nota op de effectenstudie, [1 ...]1 en één effectenstudie]1;
6° de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7° [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8° [1 ...]1
[1 9° wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10° de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2°, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-29201f2b12cd9975d529ee4f (cited by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3)

```text
Art. 177.[1 § 1. Op hetzelfde moment dat het bewijs van ontvangst van het volledige dossier wordt verzonden, stuurt de gemachtigde ambtenaar een adviesaanvraag naar de besturen en de instellingen waarvan het advies vereist is met toepassing van het Wetboek of de toepassingsbesluiten ervan en hij voegt er een kopie van het aanvraagdossier bij.
§ 2. Onder voorbehoud van § 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :
1° de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;
2° de Koninklijke Commissie voor Monumenten en Landschappen, indien de aanvraag betrekking heeft op handelingen en werken betreffende de beschermde delen van een goed dat op de bewaarlijst ingeschreven is of beschermd is, of waarvoor de inschrijvings- of beschermingsprocedure geopend is; dit advies is in zoverre eensluidend voor de gemachtigd ambtenaar;
3° Brussel Mobiliteit, indien de aanvraag handelingen en werken aan wegen en openbare ruimten betreft zoals bedoeld in artikel 189/1. Het advies gaat over de overeenstemming van de aanvraag met het gewestelijke en het gemeentelijke mobiliteitsplan;
4° het Brussels Instituut voor Milieubeheer, indien de aanvraag :
a) betrekking heeft op een onroerend goed dat gelegen is in een gebied waar inrichtingen gevestigd kunnen worden die een hoog risico vormen voor personen, goederen of het leefmilieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of nabij een dergelijke inrichting, of betrekking heeft op een dergelijke inrichting;
b) werd onderworpen aan een passende beoordeling van de effecten ervan in overeenstemming met de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
5° het college van burgemeester en schepenen. In afwijking van § 1, als de aanvraag is onderworpen aan een openbaar onderzoek, brengt het college van burgemeester en schepenen op eigen initiatief zijn advies uit na de afsluiting van dit onderzoek.
Indien de aanvraag aan een effectenstudie onderworpen werd en het project werd gewijzigd om rekening te houden met de aanbevelingen van deze studie, dan vraagt de gemachtigde ambtenaar een nieuw advies aan de besturen en de instellingen die voor de oorspronkelijke aanvraag werden geraadpleegd.
§ 3. Indien, onder voorbehoud van de veronderstellingen bedoeld in het tweede lid, het geraadpleegde bestuur of instelling niet binnen de dertig dagen na ontvangst van de adviesaanvraag zijn advies naar de gemachtigde ambtenaar heeft verzonden of, in de hypothese bedoeld in § 2, 5°, indien het college van burgemeester en schepenen niet binnen vijfenveertig dagen na afsluiting van het openbaar onderzoek zijn advies naar de gemachtigde ambtenaar heeft verzonden, dan wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht, in aanmerking moet worden genomen.
In afwijking van het eerste lid :
a) kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;
b) kunnen de Koninklijke Commissie voor Monumenten en Landschappen en Brussel Mobiliteit, elk voor wat hen betreft, binnen de in het eerste lid bedoelde termijn beslissen om een aanvullende studie te laten uitvoeren. In dat geval wordt hun een bijkomende termijn van zestig dagen gegeven om hun advies op te sturen. Indien deze termijn niet wordt gerespecteerd, wordt de procedure voortgezet zonder dat een laattijdig uitgebracht advies nog in aanmerking moet worden genomen.
§ 4. De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies.
§ 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.]1
----------
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-005e7a01954ee91d154b0028 (cited by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5c92ce64cef171a2218f6d86 (context by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9749a58b754ce73a6f3aaa39 (cited by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-87e2dd8f98c214a041c34b22 (context by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b9d64b0f4581d5906ce4d5b8 (context by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1° of 2°, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-64f96c328452505fd58f69a2 (cited by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3)

```text
Art. 197/19. [1 § 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;
4° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°.
§ 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in § 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
§ 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovoltaïsche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-cdbf8898f370633049a6a5f7 (context by lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3)

```text
Art. 177/1.[1 § 1. Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 176, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
§ 2. De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
§ 3. Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
§ 4 Binnen dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de gemachtigde ambtenaar na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan onderzoekshandelingen, gelet op de voorwaarden bedoeld in § 5, en stuurt hij de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt hij hem op dezelfde wijze mee dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen dertig dagen na de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving van het feit dat het dossier onvolledig is, geen enkel van de ontbrekende documenten of inlichtingen aflevert, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn.
§ 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126, § 11 uit de aanvraag willen schrappen, dan neemt de gemachtigde ambtenaar een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in § 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in.
§ 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de in § 5 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de gemachtigde ambtenaar zelf bepaalt.
In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 154, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling III [1 - Bijzondere bepalingen van de verkavelingsvergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b9b204cb3c09fdd9f26fc2e7 (context by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
Art. 175/4. (oud artikel 131) [1 § 1. Het begeleidingscomité moet er op toezien dat de studiegelastigde een volledige en kwaliteitsvolle studie levert.
Het bestaat uit [1 ...]1 één vertegenwoordiger van iedere gemeente op wier grondgebied het project moet worden uitgevoerd, één vertegenwoordiger van het Brussels Instituut voor Milieubeheer [1 één vertegenwoordiger van Brussel Mobiliteit en één vertegenwoordiger van het bestuur belast met stedenbouw]1. [1 Het begeleidingscomité kan andere instanties of experts uitnodigen om deel te nemen aan zijn werkzaamheden, zonder dat deze instanties of experts stemgerechtigd zijn.]1
§ 2. De Regering bepaalt de samenstelling en de werking van het begeleidingscomité, alsook de onverenigbaarheidsregels.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 113, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5fa9ca006f8b4ddc3a1c3ce9 (cited by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
Art. 175/5. (oud artikel 132) [1 § 1. [1 Gelijktijdig met de verzending van het ontvangstbewijs voor het volledige dossier bedoeld in artikel 176, convoceert het bestuur belast met stedenbouw het begeleidingscomité.
Binnen vijftien dagen na verzending van het ontvangstbewijs voor het volledige dossier bedoeld in artikel 176, stelt het begeleidingscomité de vergunningaanvrager in kennis van zijn beslissing aangaande de volgende punten :
1° voor elke factor bedoeld in artikel 175/1, § 2, het of de geografische gebied(en) dat onderzocht moet worden in de effectenstudie en, in voorkomend geval, de informatie bedoeld in artikel 175/8, eerste lid, 6° ;
2° het alternatief of de alternatieven en/of variant(en) die in de effectenstudie beoordeeld moet(en) worden;
3° de termijn waarin de effectenstudie afgesloten moet worden, met dien verstande dat, tenzij in behoorlijk gemotiveerde uitzonderlijke omstandigheden, verbonden met de te beoordelen effecten, deze termijn niet langer mag zijn dan zes maanden vanaf de verzendingsdatum van de beslissing van het begeleidingscomité;
4° de keuze van de opdrachthouder van de studie.]1
§ 2. Indien het begeleidingscomité niet instemt met de keuze van de opdrachthouder, verzoekt het de aanvrager nieuwe voorstellen te doen. Het begeleidingscomité spreekt zich uit over de keuze van de opdrachthouder en brengt zijn beslissing ter kennis van de aanvrager, binnen vijftien dagen na de ontvangst van de nieuwe voorstellen.
§ 3. De Regering erkent, met toepassing van artikel 70 en volgende van de ordonnantie van 5 juni 1997 betreffende de [1 milieuvergunningen]1, de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen die als opdrachthouder kunnen worden aangewezen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 114, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f00488dae282b22f62f09f76 (cited by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
Art. 175/6. (oud artikel133) [1 [1 Indien het begeleidingscomité zijn beslissing niet heeft medegedeeld binnen de termijn bedoeld in artikel 175/5, en evenmin de maximale onderzoeksduur heeft verlengd wegens uitzonderlijke omstandigheden overeenkomstig artikel 175/5, § 1, tweede lid, 3°, kan de aanvrager het dossier aanhangig maken bij de Regering.]1
Binnen zestig dagen te rekenen vanaf de aanhangigmaking spreekt de Regering zich uit [1 ...]1 en brengt zij haar beslissing ter kennis van de aanvrager.
Wanneer de Regering de keuze van de opdrachthouder niet goedkeurt, verzoekt zij de aanvrager haar nieuwe voorstellen te laten geworden. De Regering beslist over de keuze van opdrachthouder en maakt haar beslissing kenbaar aan de aanvrager binnen vijftien dagen na de ontvangst van de nieuwe voorstellen.
Wanneer de Regering haar beslissing niet kenbaar maakt binnen de termijnen, kan de aanvrager, per aangetekend schrijven, een rappelbrief richten aan de Regering. [1 Wanneer er opnieuw dertig dagen verstreken zijn na het indienen bij de post van de aangetekend te verzenden rappelbrief en]1, dan [1 wordt de door de aanvrager voorgestelde opdrachthouder van de studie geacht benoemd te zijn en komt het aan hem toe de kenmerken van de studie te bepalen, zoals bedoeld in artikel 175/5, § 1, tweede lid, 1° en 2°]1 De termijn binnen dewelke de effectenstudie moet uitgevoerd worden, bedraagt maximum zes maanden.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 115, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c6dada2869b25d7df4ba84df (context by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
Art. 175/7. (oud artikel 134) [1 In de overeenkomst tussen de aanvrager en de opdrachthouder moeten de beslissingen die overeenkomstig artikel [1 175/5]1, of artikel [1 175/6]1, zijn genomen, worden nageleefd.
De kosten van de effectenstudie komen ten laste van de aanvrager.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 116, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3e695e24fd2478a02ea3febe (context by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
2° mogen de ontwerpers van voorafgaande milieueffectenrapporten zich niet verzetten tegen het hergebruik, in het raam van later volgende voorafgaande milieueffectenrapporten, van de informatie in de voorafgaande milieueffectenrapporten waarvan zij de ontwerpers zijn en die aan een vergunningsaanvraag werden toegevoegd.
De Regering kan de modaliteiten voor de aanwending van deze paragraaf uitvaardigen.
§ 6. De voorafgaande effectenbeoordeling in het kader van een vergunningsaanvraag is beperkt tot de specifieke aspecten van de aanvraag die niet al in aanmerking werden genomen wanneer de hierna volgende omstandigheden zich voordeden :
1° het beschouwde project situeert zich binnen de perimeter van een planologisch instrument of een stedenbouwkundige verordening die was onderworpen aan een milieueffectenrapport of binnen de perimeter van een verkavelingsvergunning die was onderworpen aan de voorafgaande effectenbeoordeling;
2° het beschouwde project is conform dit planologisch instrument, deze verordening of deze verkavelingsvergunning;
3° dit planologisch instrument of deze verordening is in werking getreden, of deze verkavelingsvergunning werd afgeleverd, minder dan vijf jaar vóór de indiening van de vergunningsaanvraag voor het beschouwde project.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 109, 025; Inwerkingtreding : 01-09-2019>
Onderonderafdeling 1.2. [1 - Aanvragen onderworpen aan een effectenstudie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b30b4a2b7a457310c52c1338 (cited by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
Art. 175/2. (oud artikel 128) [1 § 1. Voor de projecten vermeld in bijlage A van dit Wetboek is een effectenstudie vereist.
[1 De lijst van de projecten hernomen in bijlage A wordt vastgelegd rekening houdend met hun aard, hun afmetingen of hun ligging, evenals met de selectiecriteria opgesomd in bijlage E.]1
§ 2. [1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 110, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2d0658cf287a25b0f33b3d66 (context by lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8)

```text
Art. 175/3. (oud artikel 129) [1 § 1. [1 Bij de vergunningsaanvraag voor een in bijlage A van dit Wetboek vermeld project, wordt een voorbereidende nota voor de effectenstudie gevoegd, die ten minste uit de volgende elementen bestaat :
1° een beschrijving van het project en van zijn doelstellingen, met informatie over de site, de conceptie, de afmetingen en andere relevante kenmerken van het project en van het bouwterrein, met inbegrip van het tijdschema voor de uitvoering;
2° de beschrijving van de bestaande toestand, dat wil zeggen de elementen en het geografische gebied waarvoor het project gevolgen kan hebben;
3° een eerste inventaris van de vermoedelijke aanzienlijke milieueffecten van het project en van het bouwterrein;
4° een beschrijving van de kenmerken van het project en/of de geplande maatregelen om de vermoedelijke aanzienlijke negatieve milieueffecten van het project en van het bouwterrein te vermijden, te voorkomen of te beperken en indien mogelijk te compenseren;
5° een beschrijving van de redelijke alternatieven die de aanvrager heeft onderzocht met het oog op het project en zijn specifieke kenmerken, en een indicatie van de voornaamste redenen voor zijn keuze, gelet op de milieueffecten van het project en het bouwterrein;
6° het EPB-voorstel dat eventueel wordt geëist krachtens de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
7° alle aanvullende informatie, verduidelijkt in bijlage F van het Wetboek, afhankelijk van de specifieke kenmerken van het project of projecttype en van de milieuelementen die effecten zouden kunnen ondergaan. De bevoegde overheden kunnen deze aanvullende informatie eisen tijdens de behandeling van de vergunningsaanvraag indien zij van oordeel zijn dat deze informatie rechtstreeks nuttig is voor de beoordeling van de aanzienlijke milieueffecten van het project;
8° een niet-technische samenvatting van de bovenvermelde elementen;
9° het typebestek voor de effectenstudie, uitgevaardigd door de Regering, dat toepasselijk is op het project;
10° de identiteit en de gegevens van de voorgestelde opdrachthouder voor de realisatie van de effectenstudie.]1
De Regering kan de in het eerste lid bedoelde elementen nader bepalen en aanvullen; ze kan tevens de voorstellingsmodaliteiten van de voorbereidende nota bepalen.
De aanvrager kan, voorafgaandelijk aan de indiening van de aanvraag [1 ...]1 vergunning, de bevoegde overheid om advies vragen over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen. Daartoe raadpleegt de bevoegde overheid het bestuur over de aard en de omvang van de vereiste inlichtingen. Het bestuur maakt zijn advies over aan de aanvrager en aan de bevoegde overheid binnen dertig dagen na de overdracht van de aanvraag en de bevoegde overheid brengt haar advies uit binnen vijfenveertig dagen van de aanvraag. Bij ontstentenis van een advies van de bevoegde overheid binnen de toegestane termijn, baseert de aanvrager zich op het advies van het bestuur.
Het feit dat de bevoegde overheid een advies heeft uitgebracht over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen, belet de bevoegde overheid of de bestuursorganen die in de effectenevaluatieprocedure tussenbeide komen niet om de bouwheer later te vragen bijkomende inlichtingen voor te leggen.
§ 2. De [1 vergunningsaanvraag]1 wordt samen met de voorbereidende nota ingediend overeenkomstig de bepalingen [1 an artikel 176, onder voorbehoud van de bijzondere bepalingen die volgen]1.
[1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 111, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6db9c6b5ae3836e0926f7c10 (context by lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0)

```text
Art. 194/1.[1 § 1. Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten. Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222, § 5.
Wanneer bij de Regering, met toepassing van afdeling III van dit hoofdstuk, reeds beroep is aangetekend op het moment waarop de ontvangst bevestigd is van het volledig dossier van een voorstel of aanvraag tot bescherming, dan worden het onderzoek van de aanvraag en de in de vernoemde afdeling III gestelde termijnen geschorst vanaf de kennisgeving van dit ontvangstbewijs tot de kennisgeving van de beslissing van de Regering om wel of niet de beschermingsprocedure te starten of tot het moment waarop de procedure van rechtswege nietig is met toepassing van artikel 222, § 5. Hetzelfde geldt wanneer de ontvangst van het volledige dossier wordt bevestigd tijdens de termijn geopend om het beroep bij de Regering aan te tekenen.
§ 2. Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.
De opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd.]1
----------
(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f10391c172b243652dedd857 (cited by lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0)

```text
Art. 194/2.[1 Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, vóór de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan.
Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht.
De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c15afedcd549887df0bd8b08 (context by lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0)

```text
Art. 195.De Regering bepaalt de vorm van de vergunningen, van de beslissingen tot weigering van de vergunning, van de schorsingsbeslissingen en van de vernietigingsbeslissingen van de vergunning.
[1 De Regering bepaalt tevens de termijnen waarbinnen en de modaliteiten volgens welke de vergunnende overheden :
- de bevolking en de overheden die werden geraadpleegd tijdens de behandeling van de vergunningsaanvraag moeten informeren over de goedkeuring van hun beslissingen tot verlening of weigering van vergunning;
- deze beslissingen aan hen ter beschikking moeten stellen.]1
----------
(1)<ORD 2017-11-30/19, art. 172, 025; Inwerkingtreding : 01-09-2019>
Afdeling XI.
<Opgeheven bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-619ed63b963878cc2b820e30 (context by lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0)

```text
Art. 300/2. [1 De ambtenaren bedoeld in artikel 301, eerste lid, zijn ook gemachtigd om bij proces-verbaal het einde van de overenkomstig artikelen 300/1 en 301 vastgestelde inbreuken vast te stellen.
Elk proces-verbaal tot vaststelling van het einde van een inbreuk wordt binnen tien dagen na de vaststelling aangetekend verzonden naar de overtreder, naar de Procureur des Konings en naar de sanctionerende ambtenaar als bedoeld in artikel 313/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 219, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-0567046deea2c336f19f60b6 (cited by lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0)

```text
Art. 301.Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen.
De genoemde ambtenaren en beambten hebben toegang tot de bouwplaats en de gebouwen om alle nodige opsporingen en vaststellingen te verrichten. [1 Ze mogen alle inlichtingen opvragen die betrekking hebben op die opsporingen en vaststellingen [2 en iedere persoon ondervragen over alles wat nuttig is om te weten bij de uitvoering van hun opdracht en in verband met deze onderzoeken en vaststellingen.]2 ]1
Wanneer deze verrichtingen de kenmerken van een huiszoeking dragen, mogen ze door de ambtenaren en beambten enkel worden uitgevoerd indien er aanwijzingen voor het bestaan van een misdrijf zijn en [1 de persoon die aanwezig is ter plaatse daarvoor toestemming heeft gegeven of]1 op voorwaarde dat de politierechter hen daartoe heeft gemachtigd.
[3 Voor de ambtenaren en beambten die ze krachtens het eerste lid dient aan te stellen, kan de Regering de voorwaarden vaststellen waaraan ze moeten voldoen om te kunnen worden aangesteld.]3
[2 ...]2
----------
(1)<ORD 2009-05-14/09, art. 114, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>
(3)<ORD 2017-11-30/19, art. 220, 025; Inwerkingtreding : 01-09-2019>
Afdeling III. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-bc1fb0d4f727a93b39202399 (context by lk-d1226acd-0dfa-47c6-a05b-4ef74aba5ca0)

```text
Art. 302.De in artikel 301, eerste lid, bedoelde ambtenaren en beambten kunnen mondeling ter plaatse de onmiddellijke staking van de werken of van het invoeren van handelingen gelasten wanneer zij vaststellen dat deze een misdrijf vormen in toepassing van artikel 300.
Het bevel tot staking van de handelingen of van de werken moet op straffe van verval bekrachtigd worden door de burgemeester of de gemachtigde ambtenaar.
Het in artikel 301, eerste lid, bedoelde proces-verbaal van vaststelling en de bekrachtigingsbeslissing worden binnen tien dagen bij een ter post aangetekende brief met ontvangstbewijs of bij gerechtsdeurwaardersexploot ter kennis gebracht van de opdrachtgever en van de persoon of de aannemer die het werk of de handelingen uitvoert.
[1 Tegelijkertijd wordt een afschrift van deze documenten naar de gemachtigde ambtenaar gezonden [2 , alsook naar de sanctionerende ambtenaar en de gemeente op het grondgebied waarvan het goed is gelegen indien de documenten niet van haar diensten of instellingen afkomstig zijn]2 .]1
De betrokkene kan in kortgeding de opheffing van de maatregel vorderen tegen het Gewest of de gemeente, naargelang de bekrachtigingsbeslissing uitgaat van de gemachtigde ambtenaar of van de burgemeester. De vordering wordt gebracht voor de voorzitter van de rechtbank van eerste aanleg in het ambtsgebied waarvan het werk en de handeling werden uitgevoerd. Boek II, Titel VI, van het Gerechtelijk Wetboek is van toepassing op de inleiding en de behandeling van de vordering. (658)
----------
(1)<ORD 2009-05-14/09, art. 115, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2014-04-03/22, art. 13, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e0af9477a16e33c68affd5b9 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 236. Alle gevolgen van de bescherming gelden voor de goederen die behoren tot het onroerende erfgoed waarvoor een beschermingsprocedure aan de gang is, tijdens de duur van die procedure en te rekenen vanaf de bekendmaking in het Belgisch Staatsblad van het besluit tot het instellen van de beschermingsprocedure of de kennisgeving ervan aan de eigenaar, indien deze eraan voorafgaat. (520)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f1bd254ea3209e9ccec96720 (cited by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 237.§ 1. In de vrijwaringszone bedoeld in artikel 228 zijn alle handelingen en werkzaamheden, die van die aard zijn dat ze het uitzicht op het goed dat tot het onroerende erfgoed behoort, of vanaf dat goed wijzigen, gebonden aan het advies van de Koninklijke Commissie voor Monumenten en Landschappen, evenals aan het advies van de overlegcommissie.
§ 2. De Regering kan, na het advies van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen, de lijst vaststellen van de handelingen en werken die, wegens hun gering omvang [1 of het gebrek aan relevantie van deze vereiste voor de beschouwde handelingen en werken]1, geen advies van de Koninklijke Commissie voor Monumenten en Landschappen vereisen.
De handelingen en werken die zijn vrijgesteld van het voorafgaand advies van de Koninklijke Commissie voor Monumenten en Landschappen, zijn eveneens vrijgesteld van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie. (522)
----------
(1)<ORD 2017-11-30/19, art. 193, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-af646c4878f9f126f9ea4290 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 238. Het beschermde goed dat tot het onroerende erfgoed behoort, kan worden geïdentificeerd.
De Regering bepaalt de grafische vormgeving, de afmetingen en de plaats van de kentekens en borden die kunnen dienen om het beschermde goed te identificeren. (524)
Afdeling III. - Procedure tot opheffing van de bescherming.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1d354370e17e5145058380c1 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 227.[1 Wanneer de aanvraag om inschrijving op de bescherming van de eigenaar uitgaat of wanneer ze, in het geval van mede-eigendom of van splitsing van het eigendomsrecht, unaniem gebeurt, kan de Regering, in plaats van de beslissing van de in artikel 223 bedoelde beschermingsprocedure te openen, het besluit tot bescherming rechtstreeks goedkeuren zoals voorzien in de artikelen 228 tot 230 na het advies te hebben ingewonnen van het college van burgemeester en schepenen van de betreffende gemeente en na het gunstig advies van de Koninklijke Commissie voor Monumenten en Landschappen.
Het college van burgemeester en schepenen van de betreffende gemeente zal binnen vijfenveertig dagen na ontvangst van de aanvraag zijn advies verstrekken en bekendmaken.
De Koninklijke Commissie voor Monumenten en Landschappen zal haar advies verstrekken en bekendmaken binnen de termijn opgegeven onder artikel 222, § 3, tweede lid. In geval van ongunstig advies of bij ontstentenis van advies van de Koninklijke Commissie voor Monumenten en Landschappen, kan de procedure desgevallend worden voortgezet mits naleving van de modaliteiten vastgesteld door de artikelen 223 tot 226.]1
----------
(1)<ORD 2017-11-30/19, art. 191, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-38223a1c23b207c85e0f4e2f (cited by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 228. Het beschermingsbesluit neemt de verplichte vermeldingen bedoeld in artikel 211 over. Het besluit stelt, in voorkomend geval rondom ieder beschermd goed een vrijwaringszone vast, waarvan het de grenzen bepaalt. Wordt toegevoegd aan het besluit, een plan dat het monument, het geheel, het landschap of de archeologische vindplaats, elk met hun eventuele beschermingsperimeter, afbakent. (500)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-65b1a3573193e2633d8bdc4b (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 229. § 1. De Regering brengt het beschermingsbesluit ter kennis van de gemachtigde ambtenaar.
Bovendien geeft de Regering binnen de termijn die zij bepaalt bij een ter post aangetekende brief kennis van dit besluit aan :
1° de Koninklijke Commissie voor Monumenten en Landschappen (502);
2° de gemeente;
3° de eigenaar;
4° de vereniging zonder winstoogmerk bedoeld bij artikel 222, § 2, 2°;
5° alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
§ 2. Binnen vijftien dagen na de kennisgeving van het beschermingsbesluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310. (504)
Deze verplichting dient te worden vermeld in de akte van de kennisgeving van het beschermingsbesluit. (506)
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-032a1d2c1452d346d1eb3a99 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 3.Dit Hoofdstuk is van toepassing op de [1 ...]1 werven.
----------
(1)<BESL 2022-03-17/09, art. 7, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-76af17ec996967a6b2fbbbb7 (cited by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 4.Onverminderd de bepalingen van hoofdstuk VIII en voor zover ze niet afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning zijn de volgende handelingen en werken vrijgesteld van een stedenbouwkundige vergunning :
1° de tijdelijke werken, handelingen en wijzigingen die nodig zijn voor de uitvoering van de werf en voor de duur die nodig is om de werken uit te voeren [3 , voor zover het goed in zijn oorspronkelijke toestand wordt hersteld ten laatste 30 dagen na het einde van de handelingen en werken met betrekking tot de werf]3;
2° [3 ...]3
3° [3 ...]3
[3 2°]3 de ondergronds uitgevoerde handelingen en werken en de werken van uitgraving en aanaarding uit te voeren in het kader van de wetgeving betreffende het beheer en de sanering van verontreinigde bodems voor zover dat deze handelingen en werken zouden [1 nadat zij beëindigd zijn, geen reliëfwijziging veroorzaken]1.
[2 5° [3 ...]3]2
[3 3° het graven, gedurende minder dan 1 maand, van kuilen om de infiltratiecapaciteit van regenwater in de bodem te testen, voor zover deze graafwerken niet leiden tot een wijziging van het bodemreliëf van meer dan 50 cm en dat de bodem na afloop van de test in zijn oorspronkelijke staat wordt hersteld;]3
[3 4° de plaatsing van werfborden tijdens de duur van de werf;]3
[3 5° de plaatsing van uithang- of reclameborden op de omheiningen of op de werfzeilen van het stedenbouwkundige project dat op het perceel loopt of die verband houden met de culturele activiteit of de activiteit van openbaar belang van het gebouw waarop de werken betrekking hebben, tijdens de duur van de werken indien deze niet langer dan zes maanden duren.]3
----------
(1)<BESL 2011-04-07/09, art. 5, 002; Inwerkingtreding : 21-05-2011>
(2)<BESL 2014-06-25/04, art. 2, 005; Inwerkingtreding : 05-09-2014>
(3)<BESL 2022-03-17/09, art. 8, 007; Inwerkingtreding : 30-04-2022>
Afdeling 2. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO, van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie.]1
----------
(1)<BESL 2022-03-17/09, art. 9, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-951dad7813f780a083785661 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 4/1.[1 Zelfs indien ze [2 ...]2 afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, zijn " modulaire " bouwwerken bestemd voor de gewestelijke openbare huisvesting in de zin van artikel 2, § 2 van de Brusselse Huisvestingscode van tijdelijke aard voor een termijn van [2 vijf jaar,]2 vrijgesteld van het advies [2 van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO,]2 evenals van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie . " Deze woningen zijn bestemd voor het tijdelijke onthaal van de bewoners die het voorwerp uitmaken van renovatiewerkenen dit gedurende de duur van de werken.]1
----------
(1)<Ingevoegd bij BESL 2014-06-25/04, art. 4, 005; Inwerkingtreding : 05-09-2014>
(2)<BESL 2022-03-17/09, art. 10, 007; Inwerkingtreding : 30-04-2022>
Afdeling 3. [1 - Handelingen en werken vrijgesteld van het advies van de overlegcommissie, van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO, van het openbaar onderzoek, van het advies van de gemachtigde ambtenaar of van de gemeente, van de medewerking van een architect en van het advies van Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 11, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-94a9105c87b7c77cfb1a4db6 (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d, lk-e89f4232-c7f8-4d2d-b328-593159a9bf43)

```text
Art. 245. § 1. De afgifte van een stedenbouwkundige vergunning of van een verkavelingsvergunning kan worden onderworpen aan bijzondere voorwaarden die verbonden zijn aan de bescherming van het archeologisch erfgoed.
§ 2. Zij kan eveneens afhankelijk worden gemaakt van de voorwaarde om, voorafgaand aan of gelijktijdig met de tenuitvoerlegging van de vergunning, het Gewest of de gemeente de mogelijkheid te geven opgravingen of peilingen uit te voeren.
De vergunning bepaalt de voorwaarden waarin deze handelingen mogen worden uitgevoerd, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen, zonder 21 dagen te overschrijden en, in voorkomend geval, de planning van de volgorde waarin de toegelaten opgravingen of peilingen en de handelingen en werken uitgevoerd moeten worden.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de houder van de vergunning. Het Gewest of de gemeente geven kennis, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
De aan de toegelaten handelingen en werken voorgeschreven voorafgaande peilingen en opgravingen kunnen ondernomen worden van zodra de vergunning afgegeven is.
§ 3. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij.
§ 4. Het Gewest en de gemeente hebben, van bij de indiening van de vergunningsaanvraag, toegang tot de vindplaats waar de handelingen en werken ondernomen moeten worden. Zij kunnen op eigen initiatief prospecties uitvoeren, tijdens het onderzoek van de aanvraag om vergunning, om de onder de §§ 1 en 2 bedoelde voorwaarden te bepalen. (540)
Afdeling IV. - De archeologische vondsten.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-fb315d43a5e8faecf09c0c46 (cited by lk-d22378bb-cc9b-4783-9e04-b51919e8763d, lk-e89f4232-c7f8-4d2d-b328-593159a9bf43)

```text
Art. 246.§ 1. Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning.
De archeologische goederen en hun vindplaats worden in hun toestand behouden, gevrijwaard van schade en vernielingen en toegankelijk gemaakt om het Gewest in staat te stellen de ontdekkingen te onderzoeken en over te gaan tot peilingen of opgravingen op de vindplaats gedurende een termijn die niet meer mag bedragen dan [1 éénentwintig werkdagen]1 vanaf de verklaring.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de eigenaar of van de houder van de vergunning. Het Gewest geeft kennis, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
§ 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 1 bedoelde termijn verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
§ 3. In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de §§ 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning.
§ 4. De archeologische vindplaats moet hersteld worden in de staat waarin zij zich bevond vóór het uitvoeren van de peilingen of opgravingen, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (542)
----------
(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>
Afdeling V. - De vergoedingen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2c5890565f28d0e208021f5d (cited by lk-d22378bb-cc9b-4783-9e04-b51919e8763d, lk-e89f4232-c7f8-4d2d-b328-593159a9bf43)

```text
Art. 247. Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, § 3, en 246, § 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, § 3, en 246, § 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed.
De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft. (544)
Afdeling VI. - Het toezicht op de roerende archeologische goederen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0ac2d0ea1e2ae21bcc8af8 (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2275c83eee44a49f5435abc4 (cited by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 206.Voor de toepassing van deze titel (430) moet worden verstaan onder :
1° onroerend erfgoed : het geheel van de onroerende goederen met een historische, archeologische, artistieke, esthetische, wetenschappelijke, sociale, technische [3 landschappelijke, stedenbouwkundige]3 of volkskundige waarde, te weten :
a) als monument : elk [3 bijzonder]3 merkwaardig werk, met inbegrip van de uitrusting of decoratieve elementen die er integrerend deel van uitmaken;
b) als geheel : iedere groep van onroerende goederen die een stedelijk geheel of een dorpsgeheel vormt dat voldoende samenhangend is om topografisch te worden afgebakend en merkwaardig is door zijn homogeniteit of doordat het in zijn omgeving is geïntegreerd;
c) als landschap : elk werk van de natuur of van de mens of van beide samen, met geen of gedeeltelijke bebouwing en dat een ruimtelijke samenhang vertoont;
d) als archeologische vindplaats : elk terrein, geologische formatie, gebouw, geheel of landschap dat archeologische goederen bevat of kan bevatten;
2° behoud : het geheel van de maatregelen gericht op het identificeren, de studie, de bewaring, de vrijwaring, de bescherming, het onderhoud, het beheer, de restauratie, het verstevigen, de herbestemming en het tot zijn recht doen komen van het onroerende erfgoed, teneinde het te integreren in het hedendaagse leven en het te behouden in een passende omgeving;
3° vrijwaringszone van het onroerende erfgoed : de zone rondom een monument, een geheel, een landschap of een archeologische vindplaats, waarvan de omtrek wordt vastgesteld volgens de vereisten van de vrijwaring van de omgeving van het onroerende erfgoed;
4° eigenaar : de natuurlijke persoon, de privaatrechtelijke of publiekrechtelijke rechtspersoon, houder van een eigendomsrecht, van een vruchtgebruik, van een erfpacht of een recht van opstal op een goed dat tot het onroerende erfgoed behoort, of indien een vrijwaringszone wordt afgebakend, op een onroerend goed gelegen in deze zone;
5° archeologische goederen : alle overblijfselen, voorwerpen en andere sporen van de mens, van zijn activiteiten of van zijn natuurlijke habitat, die een getuige zijn van vervlogen tijden of beschavingen en waarvoor de voornaamste of één van de voornaamste wetenschappelijke informatiebronnen uit de archeologische onderzoeksmethoden afkomstig is;
6° prospectie : handeling bestemd om een archeologische site te lokaliseren zonder er wijzigingen aan aan te brengen;
7° peiling : handeling die een wijziging van de toestand van een site inhoudt, om zich een beeld te vormen van het bestaan, de aard, de uitgestrektheid of de toestand van een archeologische site;
8° opgravingen : het geheel van de handelingen en werken met het oog op de exploratie, de analyse en de studie in situ van het geheel of een deel van een archeologische site;
9° ontdekkingen : het blootleggen van archeologische goederen op een andere manier dan via opgravingen of peilingen.
[1 10° [2 ...]2;
11° [3 klein erfgoed :
a) de bijzonder opmerkelijke sierelementen toegevoegd aan de structuur van het gebouw, bevestigd aan de straatgevel, aan de deur of aan de ramen zoals deurbellen, brievenbussen, glas-in-lood en handgrepen, de bijzonder opmerkelijke elementen die de gevelstructuren aan de straatzijde van het gebouw tooien zoals figuratieve of abstracte kunstwerken uitgevoerd in sgraffiti of polychrome betegeling of met behulp van ongeacht welke behandeling van gevelmaterialen, die bijdragen tot de verfraaiing of de identiteit van de gevel, en de bijzonder opmerkelijke elementen die integraal deel uitmaken van de omheining of de decoratie van de aan de straatzijde gelegen voortuintjes;
b) uitzonderlijk buitenschrijnwerk dat deel uitmaakt van de gevel van het gebouw aan de straatzijde;
c) bomen die zijn ingeschreven in de in artikel 207 tot 209 bedoelde inventaris van het onroerend erfgoed.]3]1
[2 12° sensibilisering : elke maatregel die als doel heeft het bewustzijn van het publiek voor de bescherming van het onroerend erfgoed op te wekken of te vergroten, inzonderheid middels educatie- en informatieprogramma's en iedere andere maatregel om de opleiding te bevorderen voor de verschillende beroepen en ambachten die een rol spelen in het behoud van het onroerend erfgoed en om het wetenschappelijk onderzoek ter zake aan te moedigen.]21 (432)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3ee7d9b602c698452512f5e2 (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
----------
(1)<ORD 2009-05-14/09, art. 101, 005; En vigueur : 55-55-555 en uiterlijk op : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 9, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2017-11-30/19, art. 185, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK II. [1 - De inventaris van het onroerende erfgoed.]1
----------
(1)<ORD 2017-11-30/19, art. 186, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3744a9601261d5ca980046ae (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 299.De goederen die behoren tot het beschermde onroerende erfgoed en die worden geschonken aan het Gewest of aan de stichtingen die het statuut hebben van instelling van openbaar nut, zoals bedoeld in de wet van 27 [1 juni]1 1921, worden vrijgesteld van rechten van successie, en van overgang bij overlijden, op voorwaarde dat ze in het Gewest zijn gelegen en volgens de criteria van artikel 5 van de bijzondere wet van 16 januari 1989 op de financiering van de Gemeenschappen en de Gewesten.
In geval van ontbinding van de instelling van openbaar nut, worden de tot het onroerende erfgoed behorende goederen die aan die instelling zijn vermaakt eigendom van het Gewest, niettegenstaande de eventuele statutaire bepalingen.
De krachtens de vorige leden vermaakte goederen zijn onvervreemdbaar en onoverdraagbaar. (652)
----------
(1)<ORD 2017-11-30/19, art. 217, 025; Inwerkingtreding : 01-09-2019>
TITEL X. - MISDRIJVEN EN STRAFBEPALINGEN.
HOOFDSTUK I. - Misdrijven.
Afdeling I. - Handelingen die als misdrijf gelden.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e2a17a4ac5bd5316e3089bcd (cited by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 300.Volgende handelingen gelden als misdrijf :
1° [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5
2° [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;
[6 2° /1 uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1°, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd.
Deze inbreuk verjaart tien jaar na de datum van ontvangst door de betrokkene van het proces-verbaal dat jegens hem is opgesteld met toepassing van artikel 300/1;]6
3° [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;
3° /1 een bekendmaking te doen die niet overeenstemt met de bepalingen van de artikelen 280, 281 en 281/1;]6
4° de bepalingen [2 van het artikel 194/2]2 niet in acht nemen.
5° [6 wanneer een goed is ingeschreven op de bewaarlijst of beschermd is of, vanaf de dag die is bepaald overeenkomstig artikel 219 of 236, wanneer een goed het voorwerp is van een procedure tot inschrijving op de bewaarlijst of van een beschermingsprocedure :
a) verzuimen om het goed in goede staat te houden, zoals is bepaald in de artikelen 214 en 231, of werken uitvoeren die in strijd zijn met artikel 232;
b) de bijzondere behoudsvoorwaarden die zijn voorgeschreven krachtens artikel 214 niet naleven;
c) de vrijwaringszone die is vastgelegd krachtens artikel 228, waarop de in artikel 237 voorziene formaliteiten van toepassing zijn, niet respecteren;
d) de verordenende voorschriften van een beheersplan voor erfgoed zoals bedoeld in hoofdstuk VIbis van titel V niet naleven;
e) zich niet houden aan de vereisten van artikel 217;
f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, § 4, 212, § 2, 223, § 2 en 229, § 2;]6
9° [2 wanneer iemand]2, zonder de erkenning bedoeld in artikel 243, § 1, of zonder de in artikel 243, § 2, bedoelde voorafgaande machtiging of met overtreding van de in deze machtiging gestelde voorwaarden, peilingen of opgravingen uitvoert;
10° [2 wanneer iemand]2 de in toepassing van de artikelen 244 tot 246 uit te voeren peilingen of opgravingen verhindert;
11° [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2
12° [2 wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 § 1, vierde lid en § 2, tweede lid, 245 § 3, derde lid en 246, § 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;
13° [2 het niet in acht nemen van de bepalingen van Hoofdstuk II van Titel IX betreffende de belasting op de sites die ingeschreven zijn in de inventaris van de niet-uitgebate bedrijfsruimten]2 met frauduleuze bedoelingen of met de bedoeling schade te berokkenen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-afdba3a48c441200adee0db9 (cited by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
[1 14° het feit dat op enigerlei wijze afbreuk wordt gedaan aan de artikelen 263, 264, eerste lid, [4 ...]4 en 269, § 1, eerste en derde lid, en § 2.]1 (654)
[4 15° wanneer een overtreder handelingen of werken in stand houdt na afloop van de termijn die door de rechtbank of de sanctionerende ambtenaar is toegekend om de plaats in haar vroegere staat te herstellen of een einde te maken aan het misdrijf, of wanneer hij de inrichtingswerken niet uitvoert binnen de termijn opgelegd door de rechtbank waartoe hij werd veroordeeld in toepassing van artikelen 307 of 310 of met toepassing van artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu;
16° werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;
17° de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4
[6 18° voor de vergunningaanvrager of de opsteller van de voorafgaande milieueffectbeoordeling betreffende een vergunningsaanvraag, het niet naleven van de verplichtingen inzake de voorafgaande milieueffectbeoordeling die worden opgelegd door titel IV, hoofstuk III, afdeling II, Onderafdeling I van dit Wetboek.]6
----------
(1)<ORD 2009-03-19/43, art. 18, 004; Inwerkingtreding : 17-04-2009>
(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>
(3)<ORD 2013-03-15/02, art. 15, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>
(5)<ORD 2014-05-08/48, art. 12, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1cf8c0e021c3afb25fdd270d (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 300/1. [1 Onverminderd de vordering bedoeld in artikel 310 leiden de misdrijven vermeld in artikel 300 hetzij tot strafrechtelijke vervolging overeenkomstig hoofdstuk II, hetzij tot een administratieve geldboete overeenkomstig hoofdstuk V van deze titel.
Elk proces-verbaal waarin een misdrijf bedoeld in artikel 300 wordt vastgesteld, wordt binnen tien dagen na de vaststelling van het misdrijf per aangetekende zending verstuurd naar de procureur des Konings en naar de sanctionerende ambtenaar bedoeld in artikel 313/3.
De procureur des Konings geeft de sanctionerende ambtenaar binnen vijfenveertig dagen nadat het proces-verbaal is verzonden kennis van zijn beslissing om de vermoedelijke dader van het misdrijf al dan niet te vervolgen.
De beslissing van de procureur des Konings om de overtreder te vervolgen, sluit de toepassing van een administratieve geldboete uit.
De beslissing van de procureur des Konings om de overtreder niet te vervolgen, of het ontbreken van een beslissing binnen de krachtens het derde lid toegekende termijn maakt de toepassing van een administratieve geldboete mogelijk.
De termijn bedoeld in het derde lid wordt geschorst indien de procureur des Konings zijn beslissing om een aanvullend onderzoek te bevelen binnen deze termijn aan de sanctionerende ambtenaar bekendmaakt, teneinde hem toe te staan met alle kennis van zaken te kunnen beoordelen of de overtreder moet worden vervolgd of om hem voor te stellen een einde te maken aan de strafvordering met toepassing van artikelen 216bis en 216ter van het Wetboek van Strafvordering.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 11, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-a460fe75395a9f9a3df2e0b4 (context by lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f)

```text
Art. 203.Onder voorbehoud van de resultaten van de grondige behandeling die zou plaatsvinden indien een vergunningsaanvraag zou worden ingediend, duidt het stedenbouwkundig attest aan in welke mate de [1 ...]1 bestemming [1 en, in voorkomend geval, het voorgenomen gebruik]1 voor het goed en de handelingen en werken die erop zouden worden uitgevoerd, kunnen worden aanvaard. (424)
----------
(1)<ORD 2017-11-30/19, art. 182, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-eec2b77c66db91a1f9068101 (cited by lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f)

```text
Art. 204. § 1. Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering.
§ 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.
Het afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.
De in § 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen. (426)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1a6ac01a69d6f69ae2216960 (context by lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f)

```text
Art. 205.[1 § 1.]1 Wanneer de aanvraag om een stedenbouwkundig attest aan speciale regelen van openbaarmaking is onderworpen, is de vergunningsaanvraag daarvan vrijgesteld, op voorwaarde dat er geen nieuwe redenen die dergelijke maatregelen zouden rechtvaardigen, zijn ontstaan. Het advies van de overlegcommissie blijft evenwel vereist indien dat wordt voorgeschreven door een in een plan, of in een stedenbouwkundige verordening opgenomen bepaling.
[1 § 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling.
Wanneer de wijzigingen die in het project werden aangebracht tussen de afgifte van het attest en de indiening van de in het voorgaande lid bedoelde vergunningsaanvraag, vallen onder het toepassingsgebied van :
- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;
- bijlage B van onderhavig Wetboek, moet bij de vergunningsaanvraag een effectenrapport worden gevoegd overeenkomstig de artikelen 175/15 en volgende.]1
----------
(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c1401d4044114cd1543b979d (context by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financiële waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financiële waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan één van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b4d242a3bae37ff57541da2d (cited by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 193. Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1 ...]1 en de Regering leggen de naleving op van de bij advies van de Dienst Brandweer en Dringende Medische Hulp opgelegde voorwaarden, tenzij deze voorwaarden afbreuk doen aan het patrimoniaal belang van een onroerend goed dat beschermd is, ingeschreven is op de bewaarlijst, of waarvan de bescherming of inschrijving hangende is.
Van zodra de aan stedenbouwkundige vergunning onderworpen handelingen en werken voltooid zijn en vóór alle gebruik, brengt de Dienst Brandweer en Dringende Medische Hulp een controlebezoek dat al dan niet bezegeld wordt met een eenvormigheidsattest, tenzij het gaat om handelingen en werken die ervan zijn vrijgesteld door de Regering. (404)
----------
(1)<ORD 2009-05-14/09, art. 94, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-00c87efe94cce066d7d86daf (context by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 194.§ 1. [2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering weigeren de vergunning wanneer de aanvraag niet conform de voorwaarden is van een besluit van de Regering tot weigering van het instellen van de beschermingsprocedure of van een besluit van de Regering tot weigering van de bescherming van een goed dat het voorwerp uitmaakt van de aanvraag.]2
[2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering]2 kunnen de vergunning weigeren met name :
1° wanneer de Regering beslist heeft het gewestelijk bestemmingsplan [2 of het richtplan van aanleg]2 te wijzigen door, indien nodig, af te wijken van de bepalingen die men beslist heeft te wijzigen en er, voor het grondgebied waarop het goed gelegen is, geen geldend bijzonder bestemmingsplan of niet-vervallen verkavelingsvergunning bestaat;
2° wanneer zij van mening zijn dat de in de vergunningsaanvraag voorziene werken van die aard zijn dat ze de goede plaatselijke ordening in het gedrang brengen, van zodra [2 de gemeenteraad]2 beslist heeft het bijzonder bestemmingsplan te wijzigen of een bijzonder bestemmingsplan op te maken met als gevolg dat de op de vergunningsaanvraag toepasselijke verkavelingsvergunning gewijzigd of vernietigd wordt.
§ 2. De op de voorgaande motieven gebaseerde weigering van vergunning vervalt :
1° [2 ...]2
2° [2 ...]2
3° in het geval bedoeld in 1° van het tweede lid van de eerste paragraaf, wanneer het nieuw plan niet in werking is getreden binnen de twee jaar vanaf de inwerkingtreding van het besluit van de Regering houdende beslissing tot wijziging ervan;
4° [2 in het geval bedoeld in het 2° van het tweede lid van de eerste paragraaf, wanneer het plan niet in werking is getreden binnen drie jaar na de beslissing van de gemeenteraad tot opmaak of wijziging van een bijzonder bestemmingsplan.]2
In dat geval is het oorspronkelijk verzoek, op aanvraag van de verzoeker, het voorwerp van een nieuwe beslissing die, in het geval van een weigering, niet meer op voormeld motief gegrond kan worden. (406)
----------
(1)<ORD 2009-05-14/09, art. 95, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 169, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-36f6b1848ef591e6fe8e1e48 (cited by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 330.§ 1. De bouwvergunningen en administratieve machtigingen betreffende de reclame-inrichtingen en de uithangborden die vóór de inwerkingtreding van de ordonnantie houdende organisatie van de planning en de stedenbouw werden afgegeven, vervallen ten laatste op 31 december 1994. Dit verval geeft aanleiding tot geen enkele schadeloosstelling.
§ 2. De vergunningen betreffende handelingen en werken opgenomen in de lijst van de regering, bedoeld in artikel 102, eerste lid, die voordien geen vergunningen van beperkte duur waren, vervallen binnen de door de regering vastgestelde termijn.
§ 3. [2 De handelingen en werken die aan een voorafgaande stedenbouwkundige vergunning onderworpen waren op het moment van hun uitvoering voor 1 januari 2000, zonder dat een dergelijke vergunning verkregen was, maken het voorwerp uit van een vereenvoudigde stedenbouwkundige regularisatievergunning, mits aan volgende voorwaarden voldaan wordt :
- ze zijn conform hetzij de regelgeving die van kracht was op het moment van hun uitvoering, hetzij de regelgeving die van kracht is de dag waarop het college van burgemeester en schepenen uitspraak doet in het kader van dit artikel;
- krachtens het huidige Wetboek of andere wettelijke of verordenende bepalingen waren ze op het moment van hun uitvoering en zijn ze ook nu niet onderworpen aan een effectenevaluatie wanneer het college van burgemeester en schepenen in het kader van het huidige artikel een uitspraak doet.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-0d27dd99ca5c6a788b325d5a (cited by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Artikel 125, met uitzondering van het tweede lid en artikel 193, met uitzondering van de vereiste om vóór elke bezetting over te gaan tot een controlebezoek, zijn van toepassing op de aanvragen voor een vereenvoudigde stedenbouwkundige regularisatievergunning.
De Regering bepaalt de inhoud van het aanvraagdossier voor de vereenvoudigde stedenbouwkundige regularisatievergunning, dat het voorafgaande advies van de Dienst voor Brandweer en voor Dringende Medische hulp moet bevatten, tenzij het hiervan vrijgesteld was met toepassing van artikel 126, § 4, of 177, § 4. Uit het dossier moet blijken dat de betrokken handelingen en werken voldoen aan de in het eerste lid bedoelde voorwaarden.
In afwijking van de bepalingen van titel IV, hoofdstuk III, brengt het college van burgemeester en schepenen, binnen vijfenveertig dagen vanaf de verzending van het ontvangstbewijs van het volledige dossier, de aanvrager, per aangetekende brief, en de gemachtigde ambtenaar op de hoogte van de vereenvoudigde stedenbouwkundige regularisatievergunning. Deze vergunning kan enkel worden geweigerd :
- indien de in het eerste lid bedoelde handelingen en werken niet in overeenstemming zijn met de regelgeving die van toepassing was op het ogenblik waarop zij zijn uitgevoerd, noch met de regelgeving die van toepassing is op de dag waarop het college van burgemeester en schepenen uitspraak doet;
- indien het voorafgaandelijke advies van de Dienst Brandweer en Dringende Medische Hulp negatief is.]2
----------
(1)<ORD 2014-04-03/22, art. 19, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 230, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-da9e807ef054df2f636703cb (context by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 331. Alle de bepalingen van de uitvoeringsbesluiten van de wet van 29 maart 1962 houdende organisatie van de ruimtelijke ordening en de stedebouw, gewijzigd door de wetten van 22 april 1970, 22 december 1970, 25 juli 1974, 12 juli 1976, 28 juli 1976, 22 december 1977, 28 juni 1978 en 10 augustus 1978 blijven van kracht voor zover ze niet tegenstrijdig zijn met de bepalingen van dit Wetboek en zolang ze niet door de Regering werden opgeheven.
HOOFDSTUK II. - Overgangs- en eindbepalingen van de ordonnantie van 4 maart 1993 inzake het behoud van het onroerend erfgoed.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-71c34687f4478bcb2c52c7d3 (context by lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 329.§ 1. De algemene en gemeentelijke bouwverordeningen, genomen ter uitvoering van de organieke wet van 29 maart 1962 blijven van kracht.
De artikelen 53 tot 55 van Titel XIII " Preventiemaatregelen tegen brand " van de algemene bouwverordening van de Brusselse Agglomeratie van 17 maart 1976 worden opgeheven.
§ 2. De bepalingen van de bouwverordeningen van de Brusselse Agglomeratie die met dit Wetboek overeenstemmen, zijn gewestelijke stedenbouwkundige in de zin van artikel 88.
§ 3. De algemene en gemeentelijke bouwverordeningen kunnen worden gewijzigd bij gewestelijke en gemeentelijke stedenbouwkundige met inachtneming van de bij artikel 97 bepaalde procedure.
§ 4. De Regering is ertoe gemachtigd een gewestelijke stedenbouwkundige verordening goed te keuren, identiek aan de op 3 juni 1999 goedgekeurde, zonder te moeten overgaan tot de onder artikel 89 voorziene modaliteiten. Deze gewestelijke stedenbouwkundige verordening zal ophouden gevolg te hebben op het ogenblik van de volgens de onder artikel 89 voorziene modaliteiten goedgekeurde nieuwe gewestelijke stedenbouwkundige verordening en, uiterlijk binnen de drie jaar na de inwerkingtreding van deze ordonnantie. (712)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5f9d7dd184854ffa8b4e337b (context by lk-e89f4232-c7f8-4d2d-b328-593159a9bf43)

```text
Art. 248. De ontdekte of naar aanleiding van peilingen of opgravingen blootgelegde archeologische goederen worden aan het toezicht van het Gewest toevertrouwd tot aan hun definitieve devolutie. (546)
Afdeling VII. - De toelagen.
```

