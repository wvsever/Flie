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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e

- inputSha256: `8d1381d46eb3008226a544ed2e88998e522480112d4d6811e9985a3d3bf42d98`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-84186d5fbbb3dd1c8bb9820d (context), brussels-planning-code-cobat-2004/p-62f595df2caef1ad2cdd0abf (cited), brussels-planning-code-cobat-2004/p-03724212f03e227ac65f67d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e","kind":"deadline","title":"Brussels Planning Code art. 12/1: time limits under the Code run from the day after receipt of the act, application, opinion or appeal unless another start is set; the expiry day counts, but moves to the next working day when it is a Saturday, Sunday or public holiday; notifications count from the date of sending unless provided otherwise","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"Voor de toepassing van dit Wetboek, worden de termijnen gerekend vanaf de dag na de dag van ontvangst van een akte, een aanvraag, een advies of een beroep, behalve wanneer bepaald is dat een termijn uitdrukkelijk begint te lopen vanaf een andere datum."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"De vervaldag, met inbegrip van de dag van de afsluiting van het openbaar onderzoek, wordt meegerekend in de termijn. Wanneer die dag evenwel een zaterdag, een zondag of een wettelijke feestdag is, wordt de vervaldag verschoven naar de eerstvolgende werkdag."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"De verzending van schriftelijke bezwaren of opmerkingen, van een akte, een aanvraag, een advies, een beroep of een beslissing, moet gebeuren binnen de termijn berekend overeenkomstig het eerste en tweede lid."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"Voor de toepassing van dit Wetboek wordt de kennisgeving gerekend vanaf de datum van verzending, behalve in geval van andersluidende bepaling."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"(2)<ORD 2017-11-30/19, art. 15, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Anyone computing a time limit under the Brussels Planning Code (applicant, permit holder, objector, authority).","evidenceIds":["e1"]},"action":{"text":"Counts the time limit from the day after the day of receipt and includes the expiry day; sending (of objections, acts, applications, opinions, appeals or decisions) must take place within the time limit so computed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies unless the Code expressly makes a time limit start from another date.","evidenceIds":["e1"]}],"exceptions":[{"text":"When the expiry day is a Saturday, Sunday or public holiday, it moves to the next working day.","evidenceIds":["e2"]},{"text":"A notification is counted from the date of sending, unless otherwise provided.","evidenceIds":["e4"]}],"timing":[{"text":"Start: day after receipt; end: expiry day included (also the closing day of a public inquiry).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The Government fixes the school-holiday dates the Code refers to (last sentence of the article, read as context). Inserted by ordinance of 14 May 2009 (in force 1 January 2010), notification rule added by ordinance of 30 November 2017 (in force 1 September 2019), per the Justel notes.","A planning tool could use this rule to show permit deadlines (for example the appeal of art. 188/1 or the extension request of art. 101 § 2), but must not compute legal expiry for the user without the public-holiday calendar and the actual dates of receipt and sending.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5"],"note":"Start that Justel shows for Art. 12/1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. This is the start of the rule on counting from the date of sending; the other counting rules date from 1 January 2010. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20f7ec38-d913-4036-8706-0a565ddbb74e

- inputSha256: `d39773587b48c845a123fbce49b70362a124ca80d076a00023a3d84b5fbbf954`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-3409117934461ffb4d492d91 (context), brussels-planning-code-cobat-2004/p-f3663205304eedc3b690c3f0 (cited), brussels-planning-code-cobat-2004/p-e8deedec846c6b5a8f2e42a9 (cited), brussels-planning-code-cobat-2004/p-5918e3c8f40623e8bc7a8c60 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20f7ec38-d913-4036-8706-0a565ddbb74e","kind":"exception","title":"Brussels Planning Code art. 101 §§ 4-8: the lapse period of an urban planning permit is suspended while the permit is suspended, while prior soil remediation has not been certified by Brussels Environment, during an annulment action at the Council of State or a court action to stop the works, and for a mixed project until the environmental permit is final (whose final refusal voids the urban planning permit); art. 101 does not apply to permits ending a planning infringement","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"In alle gevallen waarin, met toepassing van onderhavig Wetboek, de stedenbouwkundige vergunning wordt opgeschort, wordt ook de vervaltermijn ervan opgeschort, en dit voor de volledige opschortingsduur van de vergunning."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Indien handelingen of werken voor bodemsanering moeten worden uitgevoerd v��r de uitvoering van een stedenbouwkundige vergunning, worden de vergunning en haar vervaltermijn opgeschort tot het Brussels Instituut voor Milieubeheer heeft vastgesteld dat deze voorafgaande handelingen of werken naar behoren werden uitgevoerd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Wanneer een beroep tot nietigverklaring van een stedenbouwkundige vergunning wordt ingediend bij de afdeling administratieve geschillen van de Raad van State, wordt de vervaltermijn van de vergunning van rechtswege opgeschort, van de indiening van het verzoek tot de kennisgeving van de uiteindelijke beslissing."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"De vervaltermijn van de stedenbouwkundige vergunning wordt eveneens van rechtswege opgeschort wanneer een aanvraag tot onderbreking van de vergunde handelingen en werken hangende is voor een rechtscollege van de rechterlijke orde, van de indiening van de inleidende akte tot de kennisgeving van de beslissing."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"In het geval van een gemengd project, in de zin van artikel 176/1, worden de stedenbouwkundige vergunning en de vervaltermijn ervan opgeschort zolang er geen definitieve milieuvergunning werd verkregen.\nDe definitieve weigering van de milieuvergunning houdt van rechtswege de nietigheid van de stedenbouwkundige vergunning in."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e8deedec846c6b5a8f2e42a9","quote":"Deze bepaling is niet van toepassing op de stedenbouwkundige vergunningen indien en in de mate dat zij handelingen en werken vergunnen die zijn bedoeld om een einde te maken aan een inbreuk bedoeld in artikel 300."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"In afwijking van � 1, kan voor de vergunningen die betrekking hebben op gebieden van groene ruimten of die zijn bedoeld in artikel 123/2, � 1, 1� tot 3�, waar terugkerende handelingen en werken zijn toegelaten of die kaderen in een beheersprogramma van het geheel van het betrokken goed, de vervaltermijn worden vastgesteld op tien jaar voor de betrokken handelingen en werken. In deze hypothese heeft de onderbreking van de handelingen en werken gedurende meer dan een jaar niet het verval van de vergunning tot gevolg en is � 2 niet van toepassing."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e8deedec846c6b5a8f2e42a9","quote":"(1)<ORD 2017-11-30/19, art. 81, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit.","evidenceIds":["e1"]},"action":{"text":"The lapse period of art. 101 § 1 does not run (is suspended) in the listed situations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Soil remediation: where remediation acts or works must be carried out before the permit is executed, the permit and its lapse period are suspended until Brussels Environment (BIM/IBGE) has found that they were properly carried out.","evidenceIds":["e2"]},{"text":"Litigation: suspended by law from filing an annulment action at the Council of State until notification of the final decision, and while a request to stop the works is pending before an ordinary court.","evidenceIds":["e3","e4"]},{"text":"Mixed project (art. 176/1): suspended until a final environmental permit; a final refusal of the environmental permit voids the urban planning permit.","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 101 does not apply to the extent the permit authorises works intended to end an infringement under art. 300.","evidenceIds":["e6"]},{"text":"Green-space and certain heritage permits allowing recurring works may get a ten-year lapse period, without lapse for interruption and without § 2 extension.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Paragraph 7 also extends the Council of State and court-action suspensions to the environmental permit (read, not quoted). Art. 116/2 has the same soil remediation suspension for subdivision permits (separate proposition).","The soil remediation duties themselves are in the Brussels soil ordinance, not in this source; whether a parcel requires prior remediation was not verified.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e8"],"note":"Start that Justel shows for Art. 101 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4919c629-82fb-4e6e-81f7-7f4e486ff189

- inputSha256: `6477ffa45260f44d85d09df3f6874f1144be42b7f9738c7633336b5510c2ed13`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-e38310a20cdbab045d85b897 (context), brussels-planning-code-cobat-2004/p-391cf8f2881063a500fe91ca (cited), brussels-planning-code-cobat-2004/p-1e48134b79cd93fc236b08a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4919c629-82fb-4e6e-81f7-7f4e486ff189","kind":"definition","title":"Brussels Planning Code art. 188/12: before filing a permit application the designer may ask the permitting authority for a project meeting, with an invitation within fifteen days; the meeting discusses the main lines of the project, does not anticipate the decision, and neither the meeting nor its minutes are an administrative decision","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-391cf8f2881063a500fe91ca","quote":"Voorafgaand aan de indiening van de vergunningsaanvraag kan de ontwerper de vergunningverlenende overheid vragen dat een projectvergadering gehouden wordt.\nIn dat geval ontvangt de betrokkene binnen de vijftien dagen na de aanvraag een uitnodiging voor deze vergadering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-391cf8f2881063a500fe91ca","quote":"Op de projectvergadering dienen de grote krachtlijnen van het project besproken te worden, zonder evenwel vooruit te lopen op de beslissing van de vergunningverlenende overheid in het kader van de onderzoeksprocedure van de vergunning. De projectvergadering en de eventuele notulen ervan vormen in geen geval een administratieve beslissing."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-391cf8f2881063a500fe91ca","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 164, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Designer (ontwerper) of a project, before filing the permit application.","evidenceIds":["e1"]},"action":{"text":"May request a project meeting with the permitting authority and is invited within fifteen days.","evidenceIds":["e1"]},"conditions":[{"text":"The meeting covers the main lines of the project without anticipating the decision.","evidenceIds":["e2"]}],"exceptions":[{"text":"The meeting and any minutes are in no case an administrative decision.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The Government lists the bodies to be invited and sets the detailed rules (§§ 3 and 5, read); that decree was not read. Inserted by the ordinance of 30 November 2017 (in force 1 September 2019).","Minutes of such a meeting should not be recorded in Flie as a permit or an approval.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e3"],"note":"Start that Justel shows for Art. 188/12 of the Brussels Planning Code (CoBAT/BWRO) inserted by the ordinance of 30 November 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4eb332fc-d483-4440-82ae-7c8608bfbd43

- inputSha256: `126d3265d5dd4fd9740326ae8363a1757aebe734c14c51b7ae88e2c5f143d3d5`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-d65e4dc74642ced21a53caf3 (context), brussels-planning-code-cobat-2004/p-cf86615e2fedae7f1819bc90 (cited), brussels-planning-code-cobat-2004/p-a39c2911a4cd6df49c8526ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4eb332fc-d483-4440-82ae-7c8608bfbd43","kind":"reference","title":"Brussels Planning Code art. 87: regional and municipal urban planning regulations may lay down rules on, among other things, building safety including fire and flood protection, thermal and acoustic quality, utility connections, and the prevention of noise, dust and smoke during works, including a ban on works at certain hours and days","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"De stedenbouw van het Brussels Hoofdstedelijk Gewest wordt door de voldoende verordeningen vastgelegd :\n1. de gewestelijke stedenbouwkundige verordeningen;\n2. de gemeentelijke stedenbouwkundige verordeningen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de woonkwaliteit en het gemak van het langzaam verkeer met name door voorkoming van lawaai, stof en rook bij de uitvoering van werken, en door deze werken op bepaalde uren en dagen te verbieden;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de gezondheid, de instandhouding, de stevigheid en de fraaiheid van de bouwwerken, de installaties en hun omgeving, alsmede hun veiligheid, met name de beveiliging tegen brand en overstroming;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de aanleg van voorzieningen van openbaar nut ten behoeve van de gebouwen, met name wat betreft de water-, gas- en elektriciteitsvoorziening, de verwarming, de telecommunicatie en de vuilnisophaling;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"Deze verordeningen kunnen bepalingen bevatten om onder meer te voorzien in :"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de thermische en akoestische kwaliteit van de bouwwerken, de energiebesparingen en de energieterugwinning;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"(1)<ORD 2017-11-30/19, art. 65, 025; Inwerkingtreding : 30-04-2018>"}],"actor":{"text":"Brussels Government (regional regulations) and municipal councils (municipal regulations); indirectly, contractors carrying out works.","evidenceIds":["e1"]},"action":{"text":"May adopt urban planning regulations with provisions on the quality of life and the convenience of slow traffic, notably by preventing noise, dust and smoke during works and by prohibiting works at certain hours and days.","evidenceIds":["e1","e5","e2"]},"conditions":[{"text":"Other listed subjects include health, upkeep, stability, appearance and safety of buildings (fire and flood protection), the thermal and acoustic quality of buildings, energy saving and energy recovery, and the equipment of buildings with water, gas, electricity, heating, telecommunications and refuse collection.","evidenceIds":["e3","e6","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","This article only empowers regulations; it does not itself set hours or nuisance limits. The actual site rules are in the regional urban planning regulation (RRU/GSV) and municipal regulations, which were not read here. The 2019 Brussels road works decree (art. 39, site hours) is a separate text recorded elsewhere.","Text as replaced by the ordinance of 30 November 2017 (in force 30 April 2018) with a 2022 amendment, per the Justel notes.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-30","evidenceIds":["e7"],"note":"Start that Justel shows for Art. 87 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. The later change of 18 September 2022 only touches words on public roads that the record does not state. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-507e9ebd-e52e-4c76-bc31-36ca83890350

- inputSha256: `b345fa7f4b4d1b6664573d40b4c097d6dd3a2c11de0a94468d4c8af5087f75f4`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-60a3177a619d39426be90fbc (context), brussels-planning-code-cobat-2004/p-f05172a0731e05a25c453ee5 (cited), brussels-planning-code-cobat-2004/p-ca5780f08a00942be2ff741f (context), brussels-planning-code-cobat-2004/p-b8724f9e278cf9af9395e316 (context), brussels-planning-code-cobat-2004/p-8750464401ff9ab1eec40038 (cited), brussels-planning-code-cobat-2004/p-a4afb70eb993354e4196c162 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-507e9ebd-e52e-4c76-bc31-36ca83890350","kind":"obligation","title":"Brussels CoBAT arts. 215 and 234: a mayor may not order the partial or full demolition of a listed or protected property without notifying the decision to the Government and, at the same time, the delegated heritage official; the order needs Government approval and becomes enforceable by law if no contrary decision is issued within forty days of receipt of the notification","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"kan de burgemeester het gedeeltelijk of volledig afbreken van het beschermde goed niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook tegelijkertijd aan de gemachtigde ambtenaar Erfgoed]1."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"De beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"De beslissing van de burgemeester behoeft de goedkeuring van de Regering [1 of, indien de termijn uit het derde lid geheel of gedeeltelijk tijdens de zomervakantie van de scholen loopt, van de Minister die bevoegd is voor de bescherming van monumenten en landschappen]1."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"De beslissing van de burgemeester behoeft de goedkeuring van de Regering."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"(1)<ORD 2017-11-30/19, art. 192, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The mayor ordering demolition of a listed or protected property (for instance for public safety); relevant to a contractor asked to carry out that demolition.","evidenceIds":["e1","e3"]},"action":{"text":"Notify the demolition decision to the Government and simultaneously to the delegated heritage official; the decision needs Government approval.","evidenceIds":["e1","e3","e5","e6"]},"conditions":[{"text":"The property is on the safeguard list (art. 215) or protected (art. 234).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"For protected property, approval may come from the competent minister where the period runs wholly or partly during the school summer holiday.","evidenceIds":["e5"]}],"timing":[{"text":"The decision becomes enforceable by operation of law if no contrary decision is issued within forty days of receipt of the notification.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Forty days.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The articles derogate from arts. 133 and 135 of the New Municipal Law (the mayor's police powers); whether an imminent-danger situation allows any faster route is not stated in the quoted text and was not checked.","A contractor asked to demolish such a property on a mayor's order could check that the order has become enforceable; the quoted text does not place a duty on the contractor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7","e8"],"note":"Start that Justel shows for Arts. 215 and 234 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. This covers the notice to the delegated heritage official and the approval by the minister. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207

- inputSha256: `c7e532ed13c2207924aa2cfeffda34d0b0e26721ad518f2f08a474e917a13780`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-e8deedec846c6b5a8f2e42a9 (context), brussels-planning-code-cobat-2004/p-5918e3c8f40623e8bc7a8c60 (cited), brussels-planning-code-cobat-2004/p-c5bb04c112b26d30bf3c83ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207","kind":"deadline","title":"Brussels Planning Code art. 101/1: where the permit provides for execution of the works (and charges) in phases under art. 192, it fixes for each phase after the first when the lapse period starts; no more than three years may separate the start of two successive phases, and each phase's lapse period can be extended as under art. 101 § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5918e3c8f40623e8bc7a8c60","quote":"In afwijking van artikel 101, wanneer de uitvoering van handelingen en werken en, in voorkomend geval, van stedenbouwkundige lasten is voorzien in fasen, overeenkomstig artikel 192, bepaalt de vergunning, voor elke fase buiten de eerste, het tijdstip waarop de in artikel 101, � 1 bedoelde vervaltermijn ingaat. De tijdspanne tussen het beginpunt van twee opeenvolgende fasen mag niet meer bedragen dan drie jaar."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5918e3c8f40623e8bc7a8c60","quote":"De vervaltermijn voor elke fase kan het voorwerp uitmaken van een verlenging volgens de modaliteiten vermeld in artikel 101, � 2."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5918e3c8f40623e8bc7a8c60","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 82, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit that is to be executed in phases.","evidenceIds":["e1"]},"action":{"text":"Follows, for each phase after the first, the start date of the lapse period that the permit sets.","evidenceIds":["e1"]},"conditions":[{"text":"Execution in phases is provided for in accordance with art. 192.","evidenceIds":["e1"]}],"timing":[{"text":"At most three years between the starting points of two successive phases.","evidenceIds":["e1"]},{"text":"Each phase's lapse period may be extended under the rules of art. 101 § 2.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Inserted by the ordinance of 30 November 2017 (in force 1 September 2019), per the Justel note. Art. 115 has the parallel five-year rule for subdivision permits (p-f6e8d84acce9f72d063ab062, not made a separate proposition).","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e3"],"note":"Start that Justel shows for Art. 101/1 of the Brussels Planning Code (CoBAT/BWRO) inserted by the ordinance of 30 November 2017. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b69c512-b07a-432c-91b6-0944c801e52c

- inputSha256: `813c772532eff49665f11df8ad92ed11eff565bdabdabd4332c240b0df78b0a9`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-001f77f706dfd26db0a86d20 (context), brussels-planning-code-cobat-2004/p-cac60fde8069c591ce81f28e (cited), brussels-planning-code-cobat-2004/p-4633469cea5daead80027b96 (context), brussels-planning-code-cobat-2004/p-2baaa487f193a40c8e69daf4 (cited), brussels-planning-code-cobat-2004/p-1f715a15cb8b4b740e296356 (context), brussels-planning-code-cobat-2004/p-2169fcd629dfc8fcaabb968f (context), brussels-planning-code-cobat-2004/p-e5bad13d84744a72ca1310da (cited), brussels-planning-code-cobat-2004/p-82c11d58acd7db29035f4311 (context), brussels-planning-code-cobat-2004/p-bff701c40e7f7740932d2a74 (context), brussels-planning-code-cobat-2004/p-883e9b0bee2d2c977385f9c8 (cited), brussels-planning-code-cobat-2004/p-9df10246e83da3055dafc389 (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b69c512-b07a-432c-91b6-0944c801e52c","kind":"obligation","title":"Brussels CoBAT arts. 210 § 4, 212 § 2, 223 § 2 and 229 § 2: within fifteen days of being notified that a listing or protection procedure has started, or of the listing or protection decision, the owner must inform the tenant, the occupant and every person the owner, tenant or occupant has instructed or allowed to carry out works on the property, failing which the owner can be held liable for court-ordered repair","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cac60fde8069c591ce81f28e","quote":"Binnen vijftien dagen na de kennisgeving van de beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten, is de eigenaar verplicht om hiervan kennis te geven aan de huurder, de bewoner, alsook elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2baaa487f193a40c8e69daf4","quote":"Binnen vijftien dagen na de kennisgeving van het besluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, de huurder of de bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed, bevolen door de rechtbank krachtens artikelen 301 en 310."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e5bad13d84744a72ca1310da","quote":"Binnen vijftien dagen na de kennisgeving van de beslissing is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van hoofdelijk aansprakelijk te worden gesteld voor herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-883e9b0bee2d2c977385f9c8","quote":"Binnen vijftien dagen na de kennisgeving van het beschermingsbesluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, � 4, 212, � 2, 223, � 2 en 229, � 2;]6"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Owner of a Brussels property for which a listing (bewaarlijst) or protection procedure is started or decided; the contractor instructed to work on it is a person to be informed.","evidenceIds":["e1","e3"]},"action":{"text":"Inform the tenant, the occupant and every person instructed or allowed to carry out works on the property of the start of the procedure or of the decision.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Triggered by the notification to the owner of the decision to start a listing or protection procedure, or of the listing or protection decision itself.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Breach of these notification duties is an offence under art. 300, 5°, f).","evidenceIds":["e5"]}],"timing":[{"text":"Within fifteen days of the notification to the owner.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The sanction wording differs between the articles: art. 223 § 2 says jointly liable ('hoofdelijk') under arts. 307 and 310, art. 212 § 2 refers to arts. 301 and 310 and art. 210 § 4 to arts. 307 'et' 310; check the authentic text. Art. 300, 5°, f) makes breach of these notification duties an offence.","For a contractor this mainly signals that from notification onward the heritage restrictions (arts. 214, 232, 237) may apply to an ongoing job; the quoted text does not oblige the contractor itself to check.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e6"],"note":"Start that Justel shows for Art. 300, 5°, f) of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. It is the latest start among the parts the record states (the offence). The duties to inform in Arts. 210, 212, 223 and 229 carry no marker on the quoted text and are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6690c8fa-1994-48f7-abd7-74be22a8134f

- inputSha256: `e9f1777707efe0a3dcc38ac7bacfb10a0d5e509239c5843f192511075f5f95d4`
- dependencyDigests: `{"lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf": "1b445bfa16bfc63275e23f05b2cde44c0987baaf44f729c8e37a592527e0e300"}`
- passages: brussels-planning-code-cobat-2004/p-c2065c1bcfce6a88fde53529 (cited), brussels-planning-code-cobat-2004/p-285c6a3bf0e9520ae1c7fbe7 (cited), brussels-planning-code-cobat-2004/p-4802489ed9797f53ca9bb29e (cited), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (context), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context), brussels-planning-code-cobat-2004/p-06b38a4961eb1cb911c05dfd (context), brussels-planning-code-cobat-2004/p-7847750ecea0de5632fed44c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6690c8fa-1994-48f7-abd7-74be22a8134f","kind":"obligation","title":"Brussels CoBAT art. 302 (with arts. 300, 16°, and 303): when an official designated in art. 301 finds on site that works or acts constitute a planning offence and orally orders their immediate stop, the client and the person or contractor carrying out the works must stop them; the order lapses unless confirmed by the mayor or the delegated official; the official report and the confirmation decision are served on the client and the contractor within ten days by registered letter with acknowledgement or by bailiff; continuing works in breach of the order or the confirmation is an offence, officials may take all measures including sealing, and the person concerned may seek the lifting of the measure in summary proceedings","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"De in artikel 301, eerste lid, bedoelde ambtenaren en beambten kunnen mondeling ter plaatse de onmiddellijke staking van de werken of van het invoeren van handelingen gelasten wanneer zij vaststellen dat deze een misdrijf vormen in toepassing van artikel 300."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"Het bevel tot staking van de handelingen of van de werken moet op straffe van verval bekrachtigd worden door de burgemeester of de gemachtigde ambtenaar."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"Het in artikel 301, eerste lid, bedoelde proces-verbaal van vaststelling en de bekrachtigingsbeslissing worden binnen tien dagen bij een ter post aangetekende brief met ontvangstbewijs of bij gerechtsdeurwaardersexploot ter kennis gebracht van de opdrachtgever en van de persoon of de aannemer die het werk of de handelingen uitvoert."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"De betrokkene kan in kortgeding de opheffing van de maatregel vorderen tegen het Gewest of de gemeente, naargelang de bekrachtigingsbeslissing uitgaat van de gemachtigde ambtenaar of van de burgemeester."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"De vordering wordt gebracht voor de voorzitter van de rechtbank van eerste aanleg in het ambtsgebied waarvan het werk en de handeling werden uitgevoerd."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4802489ed9797f53ca9bb29e","quote":"De voornoemde ambtenaren en beambten zijn gerechtigd tot het treffen van alle maatregelen, verzegeling inbegrepen, om te voorzien in de toepassing van het bevel tot staking of van de bekrachtigingsbeslissing."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>"}],"actor":{"text":"The client (opdrachtgever) and the person or contractor carrying out the works or acts on a Brussels site, as addressees of an on-site stop order by an official designated in art. 301.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Stop the works or acts immediately when ordered orally on site, and do not continue them in breach of the stop order or of its confirmation decision (an offence under art. 300, 16°); the officials may take all measures, including sealing, to enforce the order or the confirmation (art. 303), and resisting those measures or breaking the seals is an offence (art. 300, 17°).","evidenceIds":["e1","e6","e7","e8"]},"conditions":[{"text":"An official designated in art. 301, first paragraph, finds on site that the works or acts constitute an offence under art. 300 and orders their immediate stop orally.","evidenceIds":["e1","e9"]},{"text":"The order lapses unless it is confirmed by the mayor or the delegated official ('op straffe van verval').","evidenceIds":["e2"]}],"timing":[{"text":"The official report and the confirmation decision are served on the client and on the person or contractor carrying out the works within ten days, by registered letter with acknowledgement of receipt or by bailiff's writ.","evidenceIds":["e3"]},{"text":"The person concerned may at any time seek the lifting of the measure in summary proceedings against the Region or the municipality (depending on who confirmed it), before the president of the court of first instance of the place of the works.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Ten days for service of the report and the confirmation decision.","evidenceIds":["e3"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","Art. 302 was amended by the ordinances of 14 May 2009 (in force 1 January 2010) and 3 April 2014 (in force 1 August 2014), which added copies to the delegated official, the sanctioning official and the municipality; the core stop-order rule is in the archived consolidation without a later marker. The period within which the mayor or delegated official must confirm the oral order is not stated in the article; the ten-day period runs for the service of the report and the confirmation. The French text and case law on the confirmation deadline were not read.","Continuing works in breach of the stop order or confirmation is an offence under art. 300, 16°; obstructing the measures or breaking the seals of art. 303 is an offence under art. 300, 17°. The criminal penalties (art. 306 and following) and administrative fines (arts. 313/1 and following) for these offences are set by the Code and are not restated here; general offence records: lk-f817d258-3f2e-4c61-96de-3c9f27a84dec (art. 300, 1° to 4°). The officials' investigation powers are record lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf.","The summary proceedings are a remedy, not an exception to the duty to stop; while the order stands and has not lapsed, the works stop. Flie could record an on-site stop order and its confirmation date as the company's own site record; it cannot judge whether the order is lawful.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-56d56cdb-47cf-4da4-917f-e2dbd417569e, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the art. 301 investigation powers with the art. 302 stop-order regime; this successor states the stop order addressed to the client and contractor, moves lapse and summary proceedings from exceptions to conditions and timing (finding f2 of both reviews), and adds the art. 300, 16° offence and the art. 303 sealing power. Quotations re-read in p-285c6a3bf0e9520ae1c7fbe7, p-4802489ed9797f53ca9bb29e, p-c2065c1bcfce6a88fde53529 and p-f48f3c2f1b6257a58dd0d3fe.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-08-01","evidenceIds":["e10","e11"],"note":"Start that Justel shows for Art. 300, 16° and 17°, and the present Art. 301 of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 3 April 2014: the latest start among the parts the record states. The stop-order rule of Arts. 302 and 303 itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-56d56cdb-47cf-4da4-917f-e2dbd417569e","evidenceIds":["e1"],"note":"Atomic successor: art. 302 (oral on-site stop order, confirmation on pain of lapse, ten-day service, summary proceedings), with arts. 300, 16°, and 303."},{"type":"DEPENDS_ON","target":"lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf","evidenceIds":["e9"],"note":"The stop order is given by the officials designated in art. 301, first paragraph."}]}
```

## lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf

- inputSha256: `1b445bfa16bfc63275e23f05b2cde44c0987baaf44f729c8e37a592527e0e300`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-7847750ecea0de5632fed44c (context), brussels-planning-code-cobat-2004/p-c2065c1bcfce6a88fde53529 (cited), brussels-planning-code-cobat-2004/p-285c6a3bf0e9520ae1c7fbe7 (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (context), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf","kind":"reference","title":"Brussels CoBAT art. 301: besides judicial police officers, the officials responsible for road management and police and the technical officials of the municipalities and the Region designated by the Government may detect and record planning offences (art. 300); they have access to the building site and buildings for the necessary investigations, may request related information and question any person; operations amounting to a house search require indications of an offence and either the consent of the person present or authorisation by the police judge","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"De genoemde ambtenaren en beambten hebben toegang tot de bouwplaats en de gebouwen om alle nodige opsporingen en vaststellingen te verrichten."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Ze mogen alle inlichtingen opvragen die betrekking hebben op die opsporingen en vaststellingen [2 en iedere persoon ondervragen over alles wat nuttig is om te weten bij de uitvoering van hun opdracht en in verband met deze onderzoeken en vaststellingen.]2"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Wanneer deze verrichtingen de kenmerken van een huiszoeking dragen, mogen ze door de ambtenaren en beambten enkel worden uitgevoerd indien er aanwijzingen voor het bestaan van een misdrijf zijn en [1 de persoon die aanwezig is ter plaatse daarvoor toestemming heeft gegeven of]1 op voorwaarde dat de politierechter hen daartoe heeft gemachtigd."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>"}],"actor":{"text":"Judicial police officers, officials responsible for road management and police, and the technical officials of the municipalities and the Region designated by the Government.","evidenceIds":["e1"]},"action":{"text":"May detect offences under art. 300 and record them in an official report; have access to the building site and the buildings for all necessary investigations and findings; may request all related information and question any person about everything useful for their task. Obstructing the house-search right of art. 301 is an offence (art. 300, 17°).","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The powers serve the detection and recording of the offences defined in art. 300.","evidenceIds":["e1"]}],"exceptions":[{"text":"Operations with the character of a house search may be carried out only if there are indications of an offence and either the person present has consented or the police judge has authorised them.","evidenceIds":["e4"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","The access and information powers were amended by the ordinances of 14 May 2009 (in force 1 January 2010) and 3 April 2014 (in force 1 August 2014); the Government's power to set conditions for designating officials was added by ORD 2017-11-30/19, art. 220 (in force 1 September 2019). The Government decree designating the officials and setting those conditions is not archived; who is designated stays unknown.","Obstructing the house-search right of art. 301, resisting the measures or breaking the seals of art. 303 is an offence (art. 300, 17°). During the works the permit and file must be kept available at the site for the officials designated in art. 301 (art. 194/2, records lk-797f65bf-0ee7-4105-be1b-d325590496e8 and lk-f550e5ce-2796-4d99-9713-ff0d51bb645e). The on-site stop order of art. 302 is record lk-6690c8fa-1994-48f7-abd7-74be22a8134f.","This is an authority power, not a duty of the contractor; a construction company on a Brussels site should expect officials' access and questions, and may refuse a search with the character of a house search unless the police judge authorised it (no consent given).","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-56d56cdb-47cf-4da4-917f-e2dbd417569e, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the art. 301 investigation powers (filed there as a condition of the stop order) with the art. 302 stop-order regime; this successor states the art. 301 powers with the house-search limit and the art. 300, 17° offence. Quotations re-read in p-c2065c1bcfce6a88fde53529 and p-f48f3c2f1b6257a58dd0d3fe.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-08-01","evidenceIds":["e6","e7"],"note":"Start that Justel shows for Arts. 301 and 300, 17° of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 3 April 2014. The later change of 1 September 2019 in Art. 301 only adds a power of the Government that the record does not state. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-56d56cdb-47cf-4da4-917f-e2dbd417569e","evidenceIds":["e1"],"note":"Atomic successor: art. 301 (officials' detection, access, information and questioning powers, house-search limit)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004 p-84186d5fbbb3dd1c8bb9820d (context by lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e)

```text
Art. 12.[1 Er wordt een Stedenbouwkundig College opgericht dat belast wordt met het uitbrengen van een advies in het kader van de procedure tot opschorting en nietigverklaring van de vergunningen [3 ...]3 en van de beroepen die bij de Regering worden ingediend tegen de beslissingen van het college van burgemeester en schepenen of van de gemachtigde ambtenaar [3 ...]3.]1
Het Stedenbouwkundig College bestaat uit negen deskundigen benoemd door de Regering op een dubbele lijst van kandidaten voorgedragen door [2 het Brussels Hoofdstedelijk Parlement]2. De mandaten worden voor zes jaar toegekend en zijn hernieuwbaar. [1 Het Stedenbouwkundig College wordt om de drie jaar voor ��n derde hernieuwd.]1.
De Regering bepaalt de organisatie en de werking van het Stedenbouwkundig College, de vergoeding van zijn leden alsmede de onverenigbaarheidsregels. Het secretariaat wordt door ambtenaren [3 van het bestuur belast met stedenbouw]3 waargenomen. (26)
----------
(1)<ORD 2009-05-14/09, art. 6, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 2, 025; Inwerkingtreding : 01-09-2019>
(3)<ORD 2017-11-30/19, art. 13, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK VI. [1 - Termijnen [2 en communicatiemiddelen]2]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 7, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 14, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-62f595df2caef1ad2cdd0abf (cited by lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e)

```text
Art. 12/1.[1 Voor de toepassing van dit Wetboek, worden de termijnen gerekend vanaf de dag na de dag van ontvangst van een akte, een aanvraag, een advies of een beroep, behalve wanneer bepaald is dat een termijn uitdrukkelijk begint te lopen vanaf een andere datum.
De vervaldag, met inbegrip van de dag van de afsluiting van het openbaar onderzoek, wordt meegerekend in de termijn. Wanneer die dag evenwel een zaterdag, een zondag of een wettelijke feestdag is, wordt de vervaldag verschoven naar de eerstvolgende werkdag.
De verzending van schriftelijke bezwaren of opmerkingen, van een akte, een aanvraag, een advies, een beroep of een beslissing, moet gebeuren binnen de termijn berekend overeenkomstig het eerste en tweede lid.]1
[2 Voor de toepassing van dit Wetboek wordt de kennisgeving gerekend vanaf de datum van verzending, behalve in geval van andersluidende bepaling.
In uitvoering van de bepalingen van dit Wetboek die verwijzen naar deze vakantieperiodes, is de Regering gemachtigd om de begin- en einddata van de zomer-, kerst- en paasvakantie vast te leggen.]2
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 7, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 15, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-03724212f03e227ac65f67d5 (context by lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e)

```text
Art. 12/2. [1 De Regering kan andere, met name elektronische, communicatievormen toestaan en organiseren, voor alle mededelingen waarvoor dit Wetboek een aangetekend schrijven of de overhandiging per bode voorschrijft.
De indiening van vergunningsaanvragen en alle communicatie die er in het kader van het onderzoek van deze aanvragen gebeurt tussen de aanvrager en de bevoegde overheden, kunnen gebeuren via elektronische weg, volgens de modaliteiten die door de Regering moeten worden bepaald.
De Regering kan de modaliteiten organiseren voor de terbeschikkingstelling aan het publiek, op het internet, van elk document dat onder het Wetboek of de uitvoeringsbesluiten van het Wetboek valt, met name de documenten die zijn onderworpen aan het openbaar onderzoek.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 16, 025; Inwerkingtreding : 01-09-2019>
TITEL II. - PLANNING.
HOOFDSTUK I. - Algemene bepalingen.
```

### brussels-planning-code-cobat-2004 p-3409117934461ffb4d492d91 (context by lk-20f7ec38-d913-4036-8706-0a565ddbb74e)

```text
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-f3663205304eedc3b690c3f0 (cited by lk-20f7ec38-d913-4036-8706-0a565ddbb74e)

```text
Art. 101.[1 � 1. Onder voorbehoud van de in � 3 bedoelde hypothesen, vervalt de vergunning indien de vergunninghouder, binnen drie jaar na [1 kennisgeving]1, niet duidelijk met de verwezenlijking van de vergunning van start is gegaan of wanneer hij in de bij artikel 98, � 1, 1�, 2� en 4� bedoelde gevallen niet met de ruwbouw is begonnen of indien hij in voorkomend geval de bij toepassing van artikel 100 opgelegde lasten niet heeft uitgevoerd.
Bij onderbreking van de werken gedurende meer dan een jaar, vervalt de vergunning eveneens. In deze hypothese heeft het verval betrekking op :
- het niet uitgevoerde deel van de vergunning, indien het uitgevoerde deel binnen de vergunning kan worden beschouwd als een autonoom element dat als dusdanig werd beoordeeld en toegelaten door de vergunnende overheid.
- de volledige vergunning, in het andere geval.
Het verval van de vergunning geschiedt van rechtswege.
� 2. Op verzoek van de vergunninghouder, kunnen de termijnen bedoeld in � 1 worden verlengd voor een periode van een jaar, wanneer de aanvrager aantoont dat hetzij hij zijn vergunning niet heeft kunnen aanwenden, hetzij hij de werken heeft moeten onderbreken door een geval van overmacht of door de noodzaak om een of meerdere overheidsopdrachten af te sluiten.
De aanvraag tot verlenging moet, op straffe van verval, minstens twee maanden v��r het verstrijken van de vervaltermijn gebeuren.
Het college van burgemeester en schepenen spreekt zich over de aanvraag tot verlenging uit wanneer het de vergunning heeft uitgereikt. In de andere gevallen spreekt de gemachtigde ambtenaar zich uit over de aanvraag tot verlenging.
Bij ontstentenis van een beslissing van de bevoegde overheid na het verstrijken van de vervaltermijn, wordt de verlenging geacht te zijn goedgekeurd.
De beslissing tot weigering van de verlenging kan geen voorwerp zijn van een beroep bij de Regering.
� 3. In afwijking van � 1, kan voor de vergunningen die betrekking hebben op gebieden van groene ruimten of die zijn bedoeld in artikel 123/2, � 1, 1� tot 3�, waar terugkerende handelingen en werken zijn toegelaten of die kaderen in een beheersprogramma van het geheel van het betrokken goed, de vervaltermijn worden vastgesteld op tien jaar voor de betrokken handelingen en werken. In deze hypothese heeft de onderbreking van de handelingen en werken gedurende meer dan een jaar niet het verval van de vergunning tot gevolg en is � 2 niet van toepassing.
� 4. In alle gevallen waarin, met toepassing van onderhavig Wetboek, de stedenbouwkundige vergunning wordt opgeschort, wordt ook de vervaltermijn ervan opgeschort, en dit voor de volledige opschortingsduur van de vergunning.
� 5. Indien handelingen of werken voor bodemsanering moeten worden uitgevoerd v��r de uitvoering van een stedenbouwkundige vergunning, worden de vergunning en haar vervaltermijn opgeschort tot het Brussels Instituut voor Milieubeheer heeft vastgesteld dat deze voorafgaande handelingen of werken naar behoren werden uitgevoerd.
� 6. Wanneer een beroep tot nietigverklaring van een stedenbouwkundige vergunning wordt ingediend bij de afdeling administratieve geschillen van de Raad van State, wordt de vervaltermijn van de vergunning van rechtswege opgeschort, van de indiening van het verzoek tot de kennisgeving van de uiteindelijke beslissing. Indien de houder van de betwiste vergunning niet de hoedanigheid van partij bij het proces heeft, stelt de overheid die de vergunning heeft uitgereikt de houder ervan in kennis van het einde van de opschortingsperiode van de vervaltermijn.
De vervaltermijn van de stedenbouwkundige vergunning wordt eveneens van rechtswege opgeschort wanneer een aanvraag tot onderbreking van de vergunde handelingen en werken hangende is voor een rechtscollege van de rechterlijke orde, van de indiening van de inleidende akte tot de kennisgeving van de beslissing.
� 7. In het geval van een gemengd project, in de zin van artikel 176/1, worden de stedenbouwkundige vergunning en de vervaltermijn ervan opgeschort zolang er geen definitieve milieuvergunning werd verkregen.
De definitieve weigering van de milieuvergunning houdt van rechtswege de nietigheid van de stedenbouwkundige vergunning in.
Voor de toepassing van dit Wetboek is een beslissing definitief wanneer alle openstaande administratieve beroepen tegen deze beslissing door dit Wetboek of door de ordonnantie betreffende de milieuvergunning uitgeput zijn of de termijnen om deze in te stellen verstreken zijn.
Wanneer een beroep tot nietigverklaring van de milieuvergunning wordt ingediend bij de afdeling administratieve geschillen van de Raad van State, wordt de vervaltermijn van de vergunning van rechtswege opgeschort, van de indiening van het verzoek tot de kennisgeving van de uiteindelijke beslissing. Indien de houder van de betwiste vergunning niet de hoedanigheid van partij bij het proces heeft, stelt de overheid die de vergunning heeft uitgereikt de houder ervan in kennis van het einde van de opschortingsperiode van de vervaltermijn.
De vervaltermijn van de stedenbouwkundige vergunning wordt eveneens van rechtswege opgeschort wanneer een aanvraag tot verbod van uitvoering van de milieuvergunning hangende is voor een rechtscollege van de rechterlijke orde, van de indiening van de inleidende akte tot de kennisgeving van de beslissing.
```

### brussels-planning-code-cobat-2004 p-e8deedec846c6b5a8f2e42a9 (cited by lk-20f7ec38-d913-4036-8706-0a565ddbb74e, lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207)

```text
� 8. Deze bepaling is niet van toepassing op de stedenbouwkundige vergunningen indien en in de mate dat zij handelingen en werken vergunnen die zijn bedoeld om een einde te maken aan een inbreuk bedoeld in artikel 300.]1
----------
(1)<ORD 2017-11-30/19, art. 81, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-5918e3c8f40623e8bc7a8c60 (cited by lk-20f7ec38-d913-4036-8706-0a565ddbb74e, lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207)

```text
Art. 101/1. [1 In afwijking van artikel 101, wanneer de uitvoering van handelingen en werken en, in voorkomend geval, van stedenbouwkundige lasten is voorzien in fasen, overeenkomstig artikel 192, bepaalt de vergunning, voor elke fase buiten de eerste, het tijdstip waarop de in artikel 101, � 1 bedoelde vervaltermijn ingaat. De tijdspanne tussen het beginpunt van twee opeenvolgende fasen mag niet meer bedragen dan drie jaar.
De vervaltermijn voor elke fase kan het voorwerp uitmaken van een verlenging volgens de modaliteiten vermeld in artikel 101, � 2.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 82, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling IV.]1 - Vergunning van beperkte duur.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-e38310a20cdbab045d85b897 (context by lk-4919c629-82fb-4e6e-81f7-7f4e486ff189)

```text
Art. 188/11. [1 � 1. Tenzij de voorschriften van het bijzonder bestemmingsplan ze uitdrukkelijk opleggen, stelt dit plan, indien goedgekeurd na 29 juni 2001, de vergunningsaanvragen vrij van de speciale regelen van openbaarmaking, die vereist zijn door het gewestelijk bestemmingsplan.
De in het eerste lid bedoelde vrijstelling is evenwel niet van toepassing voor de aanvragen betreffende handelingen en werken strekkende tot de aanleg of de wijziging van verkeerswegen.
� 2. De niet-vervallen verkavelingsvergunning, afgegeven na 29 juni 2001, stelt de vergunningsaanvragen vrij van de speciale regelen van openbaarmaking vereist door de plannen.
De in het eerste lid bedoelde vrijstelling is evenwel niet van toepassing op de aanvragen betreffende handelingen en werken strekkende tot de aanleg of de wijziging van verkeerswegen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 163, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling II. [1 - Overige gezamenlijke bepalingen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 164, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-391cf8f2881063a500fe91ca (cited by lk-4919c629-82fb-4e6e-81f7-7f4e486ff189)

```text
Art. 188/12. [1 � 1. Voorafgaand aan de indiening van de vergunningsaanvraag kan de ontwerper de vergunningverlenende overheid vragen dat een projectvergadering gehouden wordt.
In dat geval ontvangt de betrokkene binnen de vijftien dagen na de aanvraag een uitnodiging voor deze vergadering.
� 2. Tijdens deze vergadering ontmoet de ontwerper de vertegenwoordiger(s) van de vergunningverlenende overheid.
� 3. De Regering stelt de lijst vast van de instanties die de vergunningverlenende overheid dient uit te nodigen voor de vergadering.
� 4. Op de projectvergadering dienen de grote krachtlijnen van het project besproken te worden, zonder evenwel vooruit te lopen op de beslissing van de vergunningverlenende overheid in het kader van de onderzoeksprocedure van de vergunning. De projectvergadering en de eventuele notulen ervan vormen in geen geval een administratieve beslissing.
� 5. De Regering stelt de regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 164, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-1e48134b79cd93fc236b08a8 (context by lk-4919c629-82fb-4e6e-81f7-7f4e486ff189)

```text
Art. 188/13. [1 � 1. Als contactpunt begeleidt en helpt het bestuur belast met stedenbouw, indien van toepassing, het bestuur belast met monumenten en landschappen, elke aanvrager van een stedenbouwkundige vergunning voor installaties voor hernieuwbare energie gedurende de administratieve procedure voor de aanvraag tot stedenbouwkundige vergunning, met inbegrip van de fasen betreffende de bescherming van het leefmilieu, tot en met het nemen van een of meerdere beslissingen door de bevoegde autoriteiten, verstrekt de aanvrager alle nodige informatie en betrekt indien nodig andere administratieve autoriteiten bij de procedure. De aanvrager dient gedurende de gehele procedure slechts met ��n contactpunt contact te hebben. Het contactpunt zorgt ervoor dat de door de wetgeving bepaalde termijnen voor de procedures tot toekenning van een stedenbouwkundige vergunning worden nageleefd.
� 2. Het contactpunt stelt een gids ter beschikking over de procedures voor stedenbouwkundige vergunningen voor ontwikkelaars van installaties voor hernieuwbare energie, en verstrekt die informatie eveneens online. De gids is met name ook bedoeld voor kleinschalige projecten op het gebied van hernieuwbare energie en projecten die worden gedragen door zelfverbruikers van hernieuwbare energie of hernieuwbare-energiegemeenschappen. De online-informatie vermeldt het contactpunt dat bevoegd is voor de desbetreffende aanvraag. Het contactpunt met betrekking tot aanvragen tot milieuvergunningen wordt eveneens online meegedeeld.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 4, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-d65e4dc74642ced21a53caf3 (context by lk-4eb332fc-d483-4440-82ae-7c8608bfbd43)

```text
Art. 86. Het recht van huur betreffende ruilverkavelde of herverkavelde goederen, met uitzondering van de pacht, gaat over op de nieuwe kavel die aan de verhuurder is toebedeeld, behoudens verlaging of verhoging van de huurprijs en tenzij de huurder de huurovereenkomst wenst op te zeggen. (188)
TITEL III. - STEDENBOUWKUNDIGE VERORDENINGEN.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004 p-cf86615e2fedae7f1819bc90 (cited by lk-4eb332fc-d483-4440-82ae-7c8608bfbd43)

```text
Art. 87.De stedenbouw van het Brussels Hoofdstedelijk Gewest wordt door de voldoende verordeningen vastgelegd :
1. de gewestelijke stedenbouwkundige verordeningen;
2. de gemeentelijke stedenbouwkundige verordeningen.
[1 Deze verordeningen kunnen bepalingen bevatten om onder meer te voorzien in :
1� de gezondheid, de instandhouding, de stevigheid en de fraaiheid van de bouwwerken, de installaties en hun omgeving, alsmede hun veiligheid, met name de beveiliging tegen brand en overstroming;
2� de thermische en akoestische kwaliteit van de bouwwerken, de energiebesparingen en de energieterugwinning;
3� de instandhouding, de gezondheid, de veiligheid, de bruikbaarheid en de fraaiheid van de wegen, de toegangen en de omgeving ervan;
4� de aanleg van voorzieningen van openbaar nut ten behoeve van de gebouwen, met name wat betreft de water-, gas- en elektriciteitsvoorziening, de verwarming, de telecommunicatie en de vuilnisophaling;
5� de minimumnormen inzake bewoonbaarheid van de woningen;
6� de woonkwaliteit en het gemak van het langzaam verkeer met name door voorkoming van lawaai, stof en rook bij de uitvoering van werken, en door deze werken op bepaalde uren en dagen te verbieden;
7� de toegang voor personen met beperkte mobiliteit tot al dan niet bebouwde onroerende goederen of delen ervan toegankelijk voor het publiek, tot installaties en wegen;
8� de gebruiksveiligheid van een voor het publiek toegankelijk goed;
9� het behoud en de herwaardering van het erfgoed, onverminderd de bepalingen van titel V van dit Wetboek.
Deze verordeningen kunnen met name betrekking hebben op de bouwwerken en installaties boven en onder de grond, op de uithangborden en de reclame-inrichtingen, de antennes, de leidingen, de afsluitingen, de opslagplaatsen, de onbebouwde terreinen, de beplantingen, de wijzigingen van het reli�f van de bodem, en de inrichting van ruimten ten behoeve van het verkeer en het parkeren van voertuigen buiten de [2 openbare wegenis]2.
Ze mogen niet afwijken van de opgelegde voorschriften inzake de grote wegen.]1
----------
(1)<ORD 2017-11-30/19, art. 65, 025; Inwerkingtreding : 30-04-2018>
(2)<ORD 2022-07-06/12, art. 52, 029; Inwerkingtreding : 18-09-2022>
```

### brussels-planning-code-cobat-2004 p-a39c2911a4cd6df49c8526ef (context by lk-4eb332fc-d483-4440-82ae-7c8608bfbd43)

```text
Art. 87/1. [1 Met voorbehoud van de bijzondere gevallen voorzien in dit Wetboek, moeten de uitwerking, de wijziging en de opheffing van de stedenbouwkundige verordeningen bedoeld in artikel 87 het voorwerp uitmaken van een milieueffectenrapport.
Het milieueffectenrapport, waarvan de Regering de structuur vastlegt, bevat de informatie die wordt opgesomd in bijlage C bij dit Wetboek, rekening houdend met de informatie die redelijkerwijze gevraagd kan worden, met de bestaande kennis en beoordelingsmethoden, met de nauwkeurigheidsgraad van de verordening, en met het feit dat bepaalde aspecten ervan ge�ntegreerd moeten kunnen worden op een ander planologisch niveau of verordenend niveau of op het niveau van de latere vergunningsaanvragen, waar het verkieslijk kan zijn de beoordeling te maken om een herhaling ervan te vermijden.
Het milieueffectenrapport houdt rekening met de resultaten die verkregen zijn bij eerder uitgevoerde relevante milieubeoordelingen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 66, 025; Inwerkingtreding : 30-04-2018>
HOOFDSTUK II. - Gewestelijke stedenbouwkundige verordeningen.
```

### brussels-planning-code-cobat-2004 p-60a3177a619d39426be90fbc (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 214. De eigenaar van een goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed is verplicht om dit in goede staat te houden en om de bijzondere behoudsvoorwaarden, die eventueel werden voorgeschreven, na te leven. (460)
```

### brussels-planning-code-cobat-2004 p-f05172a0731e05a25c453ee5 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 215.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering.
Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd. (462)
----------
(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-ca5780f08a00942be2ff741f (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 216. Het goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed wordt automatisch opgenomen in de inventaris. (464)
```

### brussels-planning-code-cobat-2004 p-b8724f9e278cf9af9395e316 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 233. De erfdienstbaarheden die ontstaan uit wets- of verordeningsbepalingen inzake de wegen- en bouwpolitie zijn niet van toepassing op de goederen van het beschermde onroerende erfgoed indien zij maatregelen ten gevolge kunnen hebben die verboden zijn uit hoofde van artikel 232. (514)
```

### brussels-planning-code-cobat-2004 p-8750464401ff9ab1eec40038 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 234.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van het beschermde goed niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook tegelijkertijd aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering [1 of, indien de termijn uit het derde lid geheel of gedeeltelijk tijdens de zomervakantie van de scholen loopt, van de Minister die bevoegd is voor de bescherming van monumenten en landschappen]1.
De beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd.
[1 ...]1
----------
(1)<ORD 2017-11-30/19, art. 192, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-a4afb70eb993354e4196c162 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 235. Het goed behorende tot het beschermde onroerende erfgoed wordt automatisch opgenomen in de inventaris van het onroerend erfgoed. (518)
```

### brussels-planning-code-cobat-2004 p-c5bb04c112b26d30bf3c83ab (context by lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207)

```text
Art. 102. De geldigheidsduur van de vergunning is beperkt voor de handelingen en werken waarvan de aard en het voorwerp zulks vereisen. De regering stelt de lijst vast van de handelingen en werken waarvoor de geldigheidsduur van de vergunning beperkt is.
De geldigheidsduur van de vergunning loopt vanaf de dag waarop de overheid, die ze heeft verleend, ofwel de vergunning zelf ofwel een attest waaruit blijkt dat de afgifte van de vergunning is verleend, aan de aanvrager ter kennis brengt.
Het feit dat de verwezenlijking van de vergunning niet van start is gegaan, leidt niet tot het verval ervan.
De onderbreking gedurende meer dan een jaar van de toegestane handelingen of werken leidt niet tot het verval van de vergunning.
De vergunning kan niet worden verlengd.
Na het verstrijken van de termijn is de vergunninghouder verplicht om de plaats te herstellen in de staat waarin deze zich v��r de uitvoering van de vergunning bevond.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast. (222)
[2 Onderafdeling V.]2 [1 - Wijziging van de stedenbouwkundige vergunning.]1
----------
(1)<ingevoegd bij ORD 2009-05-14/09, art. 33, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-001f77f706dfd26db0a86d20 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 210. � 1. De Regering stelt de bewaarlijst op van de goederen die behoren tot het onroerende erfgoed. Ze vat de procedure voor de inschrijving op de bewaarlijst aan hetzij op eigen initiatief, hetzij op voorstel van de Koninklijke Commissie voor Monumenten en Landschappen. (442)
� 2. Nadat ze, als ze dat nuttig acht, advies gevraagd heeft aan de Koninklijke Commissie voor Monumenten en Landschappen, kan de Regering eveneens de procedure voor de inschrijving op de bewaarlijst aanvatten van elk goed dat tot het onroerende erfgoed behoort :
1� hetzij op verzoek van het college van burgemeester en schepenen van de gemeente waar het goed gelegen is;
2� hetzij op verzoek van een vereniging zonder winstoogmerk die de handtekeningen verzameld heeft van honderd vijftig personen die ten minste achttien jaar oud zijn en hun woonplaats hebben in het Gewest. Deze vereniging moet het behoud van het erfgoed tot doel hebben en haar statuten moeten ten minste drie jaar voordien in het Belgisch Staatsblad bekendgemaakt zijn;
3� hetzij op verzoek van de eigenaar.
De Regering bepaalt de vorm en de inhoud van de in het eerste lid bedoelde verzoeken.
De Koninklijke Commissie voor Monumenten en Landschappen brengt haar advies uit binnen negentig dagen nadat zij hierom verzocht is. Na het verstrijken van die termijn wordt de procedure voortgezet.
� 3. De Regering deelt haar beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten mee aan de gemachtigde ambtenaar. (444)
Zij geeft bij een ter post aangetekende brief kennis van deze beslissing aan :
1� de Koninklijke Commissie voor Monumenten en Landschappen;
2� de gemeente waar het goed gelegen is;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld bij � 2, 2�;
5� alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving bevat volgende elementen :
1� een korte beschrijving alsmede de eventuele benaming van het goed;
2� de kadastrale aanduiding van het goed;
3� de waarde van het goed, volgens de maatstaven bepaald in artikel 206, 1�.
De kennisgeving aan de eigenaar die vermeldt staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
Het besluit van de Regering dat de procedure voor de inschrijving op de bewaarlijst aanvat, wordt bovendien bij wege van vermelding in het Belgisch Staatsblad bekendgemaakt.
```

### brussels-planning-code-cobat-2004 p-cac60fde8069c591ce81f28e (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
� 4. Binnen vijftien dagen na de kennisgeving van de beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten, is de eigenaar verplicht om hiervan kennis te geven aan de huurder, de bewoner, alsook elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed, bevolen door de rechtbank krachtens artikelen 307 et 310 (446). Deze verplichting dient te worden vermeld in de akte van kennisgeving van de beslissing.
� 5. Binnen vijfenveertig dagen na de kennisgeving van de beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten, kan de eigenaar zijn opmerkingen betreffende het ontwerp van inschrijving op de bewaarlijst, bij een ter post aangetekende brief aan de Regering kenbaar maken. Na het verstrijken van die termijn wordt de procedure voortgezet.
[1 � 5/1. De eigenaar van het goed waarop de procedure tot inschrijving op de bewaarlijst van toepassing is, is verplicht dit goed te laten bezoeken door ��n of meer afgevaardigden van het Bestuur.
De afgevaardigden van het Bestuur kunnen, voorzien van de verantwoordingsstukken van hun functie, tussen 8 en 20 uur het betreffende goed bezoeken waarop de inschrijvingsprocedure op de bewaarlijst betrekking heeft, mits de voorafgaande en geschreven toestemming van de eigenaar of van de bewoner van dit goed. Wanneer dit geweigerd wordt, kunnen de afgevaardigden van het Bestuur het goed slechts bezoeken mits de voorafgaande toestemming van de bevoegde vrederechter al naargelang de toestand waarin het betreffende goed zich bevindt.]1
� 6. De Regering neemt het besluit tot inschrijving op de bewaarlijst van een goed dat behoort tot het onroerende erfgoed binnen twee jaar van de bekendmaking in het Belgisch Staatsblad van de beslissing om de procedure aan te vatten. Na het verstrijken van die termijn vervalt de procedure.
� 7. Wanneer de aanvraag om inschrijving op de bewaarlijst van de eigenaar uitgaat of wanneer ze, in het geval van mede-eigendom of van splitsing van het eigendomsrecht, unaniem gebeurt, kan de Regering, in plaats van de beslissing de in � 3 bedoelde inschrijvingsprocedure te openen, het besluit tot inschrijving op de bewaarlijst rechtstreeks goedkeuren zoals voorzien in de artikelen 211 tot 213 na het advies van het college van burgemeester en schepenen van de betrokken gemeente en van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen.
De Koninklijke Commissie voor Monumenten en Landschappen brengt haar advies uit binnen negentig dagen na de aanhangigmaking van de aanvraag. Bij ongunstig advies binnen deze termijn, wordt de procedure voortgezet in naleving van de in de �� 3 tot 6 van dit artikel vastgelegde modaliteiten. (448)
----------
(1)<ORD 2009-05-14/09, art. 103, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-4633469cea5daead80027b96 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 211. � 1. Het besluit tot inschrijving op de bewaarlijst van een goed dat tot het onroerende erfgoed behoort, moet met redenen worden omkleed, om, in voorkomend geval, tegemoet te komen aan de opmerkingen van de eigenaar en moet de volgende gegevens bevatten :
1� een korte beschrijving alsook de eventuele benaming van het goed;
2� de kadastrale aanduiding van het goed;
3� de waarde van het goed, volgens de maatstaven bepaald in artikel 206, 1�.
Met betrekking tot de gehelen, landschappen en archeologische vindplaatsen wordt bij dit besluit een plan van afbakening gevoegd.
� 2. Het besluit tot inschrijving op de bewaarlijst van een goed dat tot het onroerende erfgoed kan bovendien de bijzondere voorwaarden voor het behoud bepalen waaraan het op de bewaarlijst ingeschreven onroerende goed is gebonden.
Deze voorwaarden kunnen beperkingen betreffende het eigendomsrecht inhouden, met inbegrip van het volledig of gedeeltelijk bouwverbod, verbouwverbod of afbraakverbod. (450)
```

### brussels-planning-code-cobat-2004 p-2baaa487f193a40c8e69daf4 (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 212. � 1. De Regering doet het besluit tot inschrijving op de bewaarlijst toekomen aan de gemachtigde ambtenaar.
Bovendien brengt zij dit ter kennis, bij een ter post aangetekende brief, van :
1� de Koninklijke Commissie voor Monumenten en Landschappen (452);
2� de gemeente;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld bij artikel 210, � 2, 2�;
5� eenieder van wie de Regering het nuttig acht dat hij wordt ingelicht.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
� 2. Binnen vijftien dagen na de kennisgeving van het besluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, de huurder of de bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed, bevolen door de rechtbank krachtens artikelen 301 en 310. (454)
Deze verplichting dient te worden vermeld in de akte van kennisgeving van het besluit. (456)
```

### brussels-planning-code-cobat-2004 p-1f715a15cb8b4b740e296356 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 213.Het besluit tot inschrijving op de bewaarlijst wordt gelijktijdig naar het Belgisch Staatsblad [1 en het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1 gestuurd. Het is bindend te rekenen van de dag waarop het bij wege van vermelding in het Belgisch Staatsblad wordt bekendgemaakt.
Ten aanzien van de overheden en personen bedoeld in artikel 212, � 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat. (458)
----------
(1)<ORD 2018-03-01/09, art. 10, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen.
```

### brussels-planning-code-cobat-2004 p-2169fcd629dfc8fcaabb968f (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
� 8. De Regering kondigt het besluit tot weigering van het instellen van de procedure van bescherming aan bij aangetekende brief aan de opsteller van het voorstel of van de aanvraag tot bescherming, aan de eigenaar van het betreffende goed, aan de Koninklijke Commissie voor Monumenten en Landschappen en aan de gemeente waar het goed zich bevindt, alsook, indien er een attestaanvraag of een aanvraag tot stedenbouwkundige vergunning voor dit goed bestaat, aan de aanvrager van het attest of de vergunning, aan de gemachtigde ambtenaar en aan het Stedenbouwkundig College.
Wanneer er krachtens het besluit tot weigering van de instelling van de beschermingsprocedure voorwaarden worden opgelegd overeenkomstig � 6, wordt dit gepubliceerd in het Belgisch Staatsblad.]2
----------
(1)<ORD 2009-05-14/09, art. 105, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 189, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-e5bad13d84744a72ca1310da (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 223. � 1. De Regering brengt haar besluit om de beschermingsprocedure in gang te zetten ter kennis van de gemachtigde ambtenaar. (484)
Bovendien geeft zij er bij een ter post aangetekende brief kennis van aan :
1� de Koninklijke Commissie voor Monumenten en Landschappen (486);
2� de gemeente;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld in [1 artikel 222, � 1, 4�]1;
5� alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving neemt de in artikel 211 bedoelde vermeldingen over.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres wordt geacht geldig te zijn.
Wordt toegevoegd aan het besluit, een plan dat het monument, het geheel, het landschap of de archeologische vindplaats, elk met hun eventuele beschermingsperimeter, afbakent.
Het besluit van de Regering om de beschermingsprocedure in gang te zetten, wordt bovendien bij wege van vermelding in het Belgisch Staatsblad bekendgemaakt.
� 2. Binnen vijftien dagen na de kennisgeving van de beslissing is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van hoofdelijk aansprakelijk te worden gesteld voor herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310. (488)
Deze verplichting dient te worden vermeld in de akte van de kennisgeving van de beslissing. (490)
----------
(1)<ORD 2009-05-14/09, art. 106, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-82c11d58acd7db29035f4311 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 224. Binnen vijfenveertig dagen na de kennisgeving kan de eigenaar zijn opmerkingen betreffende het beschermingsontwerp bij een ter post aangetekende brief aan de Regering meedelen. Na het verstrijken van deze termijn, wordt de procedure voortgezet. (492)
```

### brussels-planning-code-cobat-2004 p-bff701c40e7f7740932d2a74 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 228. Het beschermingsbesluit neemt de verplichte vermeldingen bedoeld in artikel 211 over. Het besluit stelt, in voorkomend geval rondom ieder beschermd goed een vrijwaringszone vast, waarvan het de grenzen bepaalt. Wordt toegevoegd aan het besluit, een plan dat het monument, het geheel, het landschap of de archeologische vindplaats, elk met hun eventuele beschermingsperimeter, afbakent. (500)
```

### brussels-planning-code-cobat-2004 p-883e9b0bee2d2c977385f9c8 (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 229. � 1. De Regering brengt het beschermingsbesluit ter kennis van de gemachtigde ambtenaar.
Bovendien geeft de Regering binnen de termijn die zij bepaalt bij een ter post aangetekende brief kennis van dit besluit aan :
1� de Koninklijke Commissie voor Monumenten en Landschappen (502);
2� de gemeente;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld bij artikel 222, � 2, 2�;
5� alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
� 2. Binnen vijftien dagen na de kennisgeving van het beschermingsbesluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310. (504)
Deze verplichting dient te worden vermeld in de akte van de kennisgeving van het beschermingsbesluit. (506)
```

### brussels-planning-code-cobat-2004 p-9df10246e83da3055dafc389 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 230.Het beschermingsbesluit wordt tegelijk gezonden aan het Belgisch Staatsblad en [1 aan het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1. Het wordt bindend de dag waarop het bij wege van vermelding wordt bekendgemaakt in het Belgisch Staatsblad.
Ten aanzien van de overheden en personen bedoeld in artikel 229, � 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat.
Het plan tot afbakening van de vrijwaringszone wordt in het Belgisch Staatsblad bekendgemaakt. Dit geldt eveneens voor het plan tot afbakening van het geheel, van het landschap of van de archeologische vindplaats. (508)
----------
(1)<ORD 2018-03-01/09, art. 11, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen van de bescherming.
```

### brussels-planning-code-cobat-2004 p-f155e2b972acac8cbb4fc2ae (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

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

### brussels-planning-code-cobat-2004 p-3d1af81072f7a12b6fe5693c (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

```text
Art. 300.Volgende handelingen gelden als misdrijf :
1� [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5
2� [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;
[6 2� /1 uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1�, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd.
Deze inbreuk verjaart tien jaar na de datum van ontvangst door de betrokkene van het proces-verbaal dat jegens hem is opgesteld met toepassing van artikel 300/1;]6
3� [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;
3� /1 een bekendmaking te doen die niet overeenstemt met de bepalingen van de artikelen 280, 281 en 281/1;]6
4� de bepalingen [2 van het artikel 194/2]2 niet in acht nemen.
5� [6 wanneer een goed is ingeschreven op de bewaarlijst of beschermd is of, vanaf de dag die is bepaald overeenkomstig artikel 219 of 236, wanneer een goed het voorwerp is van een procedure tot inschrijving op de bewaarlijst of van een beschermingsprocedure :
a) verzuimen om het goed in goede staat te houden, zoals is bepaald in de artikelen 214 en 231, of werken uitvoeren die in strijd zijn met artikel 232;
b) de bijzondere behoudsvoorwaarden die zijn voorgeschreven krachtens artikel 214 niet naleven;
c) de vrijwaringszone die is vastgelegd krachtens artikel 228, waarop de in artikel 237 voorziene formaliteiten van toepassing zijn, niet respecteren;
d) de verordenende voorschriften van een beheersplan voor erfgoed zoals bedoeld in hoofdstuk VIbis van titel V niet naleven;
e) zich niet houden aan de vereisten van artikel 217;
f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, � 4, 212, � 2, 223, � 2 en 229, � 2;]6
9� [2 wanneer iemand]2, zonder de erkenning bedoeld in artikel 243, � 1, of zonder de in artikel 243, � 2, bedoelde voorafgaande machtiging of met overtreding van de in deze machtiging gestelde voorwaarden, peilingen of opgravingen uitvoert;
10� [2 wanneer iemand]2 de in toepassing van de artikelen 244 tot 246 uit te voeren peilingen of opgravingen verhindert;
11� [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2
12� [2 wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 � 1, vierde lid en � 2, tweede lid, 245 � 3, derde lid en 246, � 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;
13� [2 het niet in acht nemen van de bepalingen van Hoofdstuk II van Titel IX betreffende de belasting op de sites die ingeschreven zijn in de inventaris van de niet-uitgebate bedrijfsruimten]2 met frauduleuze bedoelingen of met de bedoeling schade te berokkenen.
```

### brussels-planning-code-cobat-2004 p-f48f3c2f1b6257a58dd0d3fe (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

```text
[1 14� het feit dat op enigerlei wijze afbreuk wordt gedaan aan de artikelen 263, 264, eerste lid, [4 ...]4 en 269, � 1, eerste en derde lid, en � 2.]1 (654)
[4 15� wanneer een overtreder handelingen of werken in stand houdt na afloop van de termijn die door de rechtbank of de sanctionerende ambtenaar is toegekend om de plaats in haar vroegere staat te herstellen of een einde te maken aan het misdrijf, of wanneer hij de inrichtingswerken niet uitvoert binnen de termijn opgelegd door de rechtbank waartoe hij werd veroordeeld in toepassing van artikelen 307 of 310 of met toepassing van artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu;
16� werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;
17� de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4
[6 18� voor de vergunningaanvrager of de opsteller van de voorafgaande milieueffectbeoordeling betreffende een vergunningsaanvraag, het niet naleven van de verplichtingen inzake de voorafgaande milieueffectbeoordeling die worden opgelegd door titel IV, hoofstuk III, afdeling II, Onderafdeling I van dit Wetboek.]6
----------
(1)<ORD 2009-03-19/43, art. 18, 004; Inwerkingtreding : 17-04-2009>
(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>
(3)<ORD 2013-03-15/02, art. 15, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>
(5)<ORD 2014-05-08/48, art. 12, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004 p-9be592589690f944d17368e4 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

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

### brussels-planning-code-cobat-2004 p-c2065c1bcfce6a88fde53529 (cited by lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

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

### brussels-planning-code-cobat-2004 p-285c6a3bf0e9520ae1c7fbe7 (cited by lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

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

### brussels-planning-code-cobat-2004 p-4802489ed9797f53ca9bb29e (cited by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 303. De voornoemde ambtenaren en beambten zijn gerechtigd tot het treffen van alle maatregelen, verzegeling inbegrepen, om te voorzien in de toepassing van het bevel tot staking of van de bekrachtigingsbeslissing. (660)
```

### brussels-planning-code-cobat-2004 p-06b38a4961eb1cb911c05dfd (context by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 304.
<Opgeheven bij ORD 2014-04-03/22, art. 14, 016; Inwerkingtreding : 01-08-2014>
Afdeling IV. - Ambtshalve uitvoering.
```

### brussels-planning-code-cobat-2004 p-7847750ecea0de5632fed44c (context by lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

```text
Art. 300/2. [1 De ambtenaren bedoeld in artikel 301, eerste lid, zijn ook gemachtigd om bij proces-verbaal het einde van de overenkomstig artikelen 300/1 en 301 vastgestelde inbreuken vast te stellen.
Elk proces-verbaal tot vaststelling van het einde van een inbreuk wordt binnen tien dagen na de vaststelling aangetekend verzonden naar de overtreder, naar de Procureur des Konings en naar de sanctionerende ambtenaar als bedoeld in artikel 313/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 219, 025; Inwerkingtreding : 01-09-2019>
```

