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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.4,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-35c189c4-bfe3-412e-9067-b9b62c06d464

- inputSha256: `c8341c6b39e991ca5e198d25bbfd2512b1029ca2897fd828aedac5581619f44b`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-e30bc7d353ac0c5c8c47970d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-c1401d4044114cd1543b979d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b4d242a3bae37ff57541da2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35c189c4-bfe3-412e-9067-b9b62c06d464","kind":"obligation","title":"Brussels Planning Code art. 192, first to third paragraphs: the permit may have a schedule attached that imposes the order in which the authorised works, including any planning charges, must be carried out and the period within which the permit conditions and the planning charges must be met; where a schedule is attached, the works must follow it; compliance may be secured by financial guarantees, which the issuing authority acquires if the schedule is not respected and then uses by priority on the site of the abandoned project, in consultation with the municipality; in unforeseen circumstances the issuing authority may revise the schedule on the permit holder's reasoned request","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c1401d4044114cd1543b979d","quote":"Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c1401d4044114cd1543b979d","quote":"De naleving van de planning kan worden verzekerd door financiële waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financiële waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c1401d4044114cd1543b979d","quote":"In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c1401d4044114cd1543b979d","quote":"(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>"}],"actor":{"text":"The holder of a permit to which a schedule is attached (the permitting authority decides whether to attach one). The contractor is not named; it is concerned only in practice, as the party executing the works for the holder.","evidenceIds":["e1"]},"action":{"text":"Where the permit attaches a schedule, the authorised works and planning charges must be carried out in the order, and the permit conditions and charges met within the period, that the schedule sets.","evidenceIds":["e1"]},"conditions":[{"text":"The schedule is optional: the permit 'may' have one attached.","evidenceIds":["e1"]},{"text":"Compliance may be secured by financial guarantees; if the schedule is not respected they are acquired by the issuing authority, which uses the amount by priority on the site of the abandoned project, in consultation with the municipality.","evidenceIds":["e2"]}],"exceptions":[{"text":"In unforeseen circumstances and on a reasoned request of the permit holder, the issuing authority may revise the schedule.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The schedule, its dates and any guarantee amount come from the individual permit; Flie could record them from the permit, not derive them. Art. 101/1 sets the lapse periods per phase for permits executed in phases (record lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207). The fourth paragraph (period set in a permit ending an art. 300 infringement) is a separate record (same split).","Split on 16 December 2026 from the compound record lk-927153b1-e363-4cd7-89b6-787dea1c567a; this record states the optional permit schedule with its guarantees and revision under art. 192, first to third paragraphs. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-08-01","evidenceIds":["e1","e4"],"note":"Probably later than strictly necessary. Latest start of an amendment that Justel marks in art. 192: 1 August 2014 (ordinance of 3 April 2014, art. 6). The mark is on the fourth paragraph only. The change list also names art. 192 under the ordinance of 6 May 2010, without a mark in the text, so the first three paragraphs may have changed then. The Code itself started on 5 June 2004."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-927153b1-e363-4cd7-89b6-787dea1c567a","evidenceIds":["e1"],"note":"Atomic successor: art. 192, first to third paragraphs (optional schedule, guarantees, revision)."}]}
```

## lk-07b9dd7a-4908-456e-a626-19e753788037

- inputSha256: `2181369ba81c19e88c64c8ad474061205b2ebaa38ad190d1d9241e172b1c6831`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-371f92e2ff434ace082234ce (context), brussels-planning-code-cobat-2004/p-59cd865bcd108f44ec8632ad (cited), brussels-planning-code-cobat-2004/p-30de0b0bf12fef96722a3583 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07b9dd7a-4908-456e-a626-19e753788037","kind":"obligation","title":"Brussels Planning Code art. 193, first paragraph: the college of mayor and aldermen, the delegated official and the Government impose compliance with the conditions set in the opinion of the Fire and Emergency Medical Service (DBDMH/SIAMU), unless those conditions harm the heritage interest of a property that is protected, on the safeguard list, or under a pending protection or listing procedure","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-59cd865bcd108f44ec8632ad","quote":"Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1 ...]1 en de Regering leggen de naleving op van de bij advies van de Dienst Brandweer en Dringende Medische Hulp opgelegde voorwaarden, tenzij deze voorwaarden afbreuk doen aan het patrimoniaal belang van een onroerend goed dat beschermd is, ingeschreven is op de bewaarlijst, of waarvan de bescherming of inschrijving hangende is."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-59cd865bcd108f44ec8632ad","quote":"(1)<ORD 2009-05-14/09, art. 94, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The permitting authorities: the college of mayor and aldermen, the delegated official and the Government. The permit holder and its contractor are not addressed; they are affected only because the conditions become part of the permit.","evidenceIds":["e1"]},"action":{"text":"Must impose compliance with the conditions set in the fire service's opinion.","evidenceIds":["e1"]},"exceptions":[{"text":"Conditions that harm the heritage interest of a property that is protected, on the safeguard list, or whose protection or listing is pending are not imposed.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","When the fire service must be consulted is set elsewhere: art. 177 § 2, 1° and § 3, a) (delegated-official procedure; read, not quoted) require its opinion in all cases subject to the Government's exemption list of § 4. From 20 August 2026, applications under chapter IIIter concerning only small solar installations and/or non-geothermal heat pumps (art. 197/19 § 1, 1° to 3°) are not submitted to the advisory bodies, in derogation from art. 177 § 2 (art. 197/21, fourth paragraph, record lk-8926333a-3849-4fe7-86d8-51a9458ed729); for those applications there may be no fire service opinion to impose. How the conditions are then worded in the permit is not settled by these passages.","The fire service's control visit after completion (second paragraph of art. 193) is a separate record (same split). The amendment of 2009 deleted words in the list of authorities (marked '[1 ...]1'); what was deleted was not checked.","Split on 16 December 2026 from the compound record lk-7d9338ea-4dd7-4d8d-b876-45fa4877e935; this record states the permitting authorities' duty to impose the fire service conditions under art. 193, first paragraph. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e2","e1"],"note":"Latest amendment that Justel marks in this paragraph: art. 94 of the ordinance of 14 May 2009, in force on 1 January 2010, which deleted words in the list of authorities. The duty itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7d9338ea-4dd7-4d8d-b876-45fa4877e935","evidenceIds":["e1"],"note":"Atomic successor: art. 193, first paragraph (authorities impose the fire service conditions, heritage exception)."}]}
```

## lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec

- inputSha256: `f26af7d8ebc2a1fd6937b51b7055f3a37af93b072201bea205bdabc7a754404c`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-c1401d4044114cd1543b979d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b4d242a3bae37ff57541da2d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-00c87efe94cce066d7d86daf (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-36f6b1848ef591e6fe8e1e48 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-0d27dd99ca5c6a788b325d5a (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-da9e807ef054df2f636703cb (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-71c34687f4478bcb2c52c7d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec","kind":"obligation","title":"Brussels Planning Code art. 193, second paragraph: as soon as acts and works subject to an urban planning permit are completed and before any use, the Fire and Emergency Medical Service (DBDMH/SIAMU) carries out a control visit, which may or may not end with a certificate of conformity, unless the Government has exempted those acts and works from it; the visit before use does not apply to acts and works covered by a simplified regularisation permit (art. 330 § 3)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-b4d242a3bae37ff57541da2d","quote":"Van zodra de aan stedenbouwkundige vergunning onderworpen handelingen en werken voltooid zijn en vóór alle gebruik, brengt de Dienst Brandweer en Dringende Medische Hulp een controlebezoek dat al dan niet bezegeld wordt met een eenvormigheidsattest, tenzij het gaat om handelingen en werken die ervan zijn vrijgesteld door de Regering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0d27dd99ca5c6a788b325d5a","quote":"Artikel 125, met uitzondering van het tweede lid en artikel 193, met uitzondering van de vereiste om vóór elke bezetting over te gaan tot een controlebezoek, zijn van toepassing op de aanvragen voor een vereenvoudigde stedenbouwkundige regularisatievergunning."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-36f6b1848ef591e6fe8e1e48","quote":"De handelingen en werken die aan een voorafgaande stedenbouwkundige vergunning onderworpen waren op het moment van hun uitvoering voor 1 januari 2000, zonder dat een dergelijke vergunning verkregen was, maken het voorwerp uit van een vereenvoudigde stedenbouwkundige regularisatievergunning"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0d27dd99ca5c6a788b325d5a","quote":"(2)<ORD 2017-11-30/19, art. 230, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The Fire and Emergency Medical Service (Dienst Brandweer en Dringende Medische Hulp). The permit holder and its contractor are not addressed; they are affected because the visit takes place after completion and before any use.","evidenceIds":["e1"]},"action":{"text":"Carries out a control visit of the completed permitted acts and works, which may or may not end with a certificate of conformity (eenvormigheidsattest).","evidenceIds":["e1"]},"conditions":[{"text":"Acts and works subject to an urban planning permit that are completed.","evidenceIds":["e1"]}],"exceptions":[{"text":"Acts and works that the Government has exempted from the control visit.","evidenceIds":["e1"]},{"text":"Simplified regularisation permit (art. 330 § 3, second paragraph, as replaced by ORD 2017-11-30/19, art. 230, in force 1 September 2019): art. 193 applies to applications for a simplified urban planning regularisation permit, which covers acts and works that required a prior urban planning permit when carried out before 1 January 2000 without one, except for the requirement of a control visit before any occupation.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"As soon as the works are completed and before any use.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The Government decree exempting acts and works from the control visit is not archived; which works are exempt stays unknown. The text does not say who requests the visit, within what period it takes place, or whether use before the visit or without a certificate is an offence; none of this was established.","A site handover checklist could record 'fire service control visit requested/held' with the date and outcome as the company's own data; it is not proof of conformity. The fire service conditions in the permit (first paragraph of art. 193) are a separate record (same split).","Split on 16 December 2026 from the compound record lk-7d9338ea-4dd7-4d8d-b876-45fa4877e935; this record states the fire service control visit after completion under art. 193, second paragraph. The original keeps its text and history.","The archived extraction labels the passage holding the second paragraph of art. 330 § 3 as 'Art. 125' (p-c7c0164964e9e855d8101c04) because the paragraph begins with 'Artikel 125'; it follows the first paragraph of art. 330 § 3 in p-f088ab7783b911cb33ae949e and carries the art. 330 Justel markers. The same paragraph requires the regularisation file to contain the prior fire service opinion unless exempted under art. 126 § 4 or 177 § 4, and the further conditions of art. 330 § 3 (conformity, no impact assessment) are not restated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4","e2","e1"],"note":"Later than strictly necessary. Latest start among the parts: the exception of art. 330, § 3, comes from the ordinance of 30 November 2017, in force on 1 September 2019. The second paragraph of art. 193 has no amendment mark, so the control visit itself probably dates from the start of the Code on 5 June 2004 or earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7d9338ea-4dd7-4d8d-b876-45fa4877e935","evidenceIds":["e1"],"note":"Atomic successor: art. 193, second paragraph (fire service control visit after completion and before use)."}]}
```

## lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9

- inputSha256: `19f1d7d3e3d979e88f05d5e05511bb04561ced3c3fe45d5a47829a5da203fc65`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6338035900330658213df422 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-330d6e7b4749839691b8d499 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ba07a35df2e7beff7df81491 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ea2542d610460097593de8f0 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-ffd356074a94e32e196a4d7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9","kind":"definition","title":"Brussels Planning Code art. 198: the urban planning certificate (stedenbouwkundig attest) is a document that may be requested before the urban planning permit or the subdivision permit and does not exempt from obtaining that permit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6338035900330658213df422","quote":"Het stedebouwkundig attest is een document dat mag aangevraagd worden vóór de stedenbouwkundige vergunning of vóór de verkavelingsvergunning en dat niet tot vrijstelling van het verkrijgen van deze vergunningen leidt."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ea2542d610460097593de8f0","quote":"Inwerkingtreding : 5 juni 2004"}],"actor":{"text":"Anyone who may apply for an urban planning or subdivision permit (in practice the owner or developer) and wants a certificate first.","evidenceIds":["e1"]},"action":{"text":"May request an urban planning certificate before the permit; the certificate does not exempt from obtaining the permit.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Flie must not treat a certificate as a permit to start works. The lapse of the certificate (art. 204) and its effects on the later permit procedure (art. 205 §§ 1 and 2) are separate records (same split).","Split on 16 December 2026 from the compound record lk-89998fb4-a27a-44c1-bb5c-59c614b95cff; this record states the definition of the urban planning certificate in art. 198. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-06-05","evidenceIds":["e1","e2"],"note":"Entry into force that the Justel header shows for the Code. Art. 198 has no amendment mark and is not in the change list, so it is read as original text; that is an inference. The Code brought together older ordinances, so the rule may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-89998fb4-a27a-44c1-bb5c-59c614b95cff","evidenceIds":["e1"],"note":"Atomic successor: art. 198 (nature of the urban planning certificate)."}]}
```

## lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f

- inputSha256: `32592ee57aa73e10a469aab59395d96ca64682cfda2ed865fca88df54f022bda`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-a460fe75395a9f9a3df2e0b4 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-eec2b77c66db91a1f9068101 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1a6ac01a69d6f69ae2216960 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ba07a35df2e7beff7df81491 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ea2542d610460097593de8f0 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-ffd356074a94e32e196a4d7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f","kind":"deadline","title":"Brussels Planning Code art. 204: the urban planning certificate lapses if no permit application is filed within two years of its issue, or if the application filed within that period is later finally refused; for a mixed project the certificate is suspended, and the two-year period with it, until a final environmental certificate is obtained, and a negative environmental certificate makes the urban planning certificate void by law","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-eec2b77c66db91a1f9068101","quote":"Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-eec2b77c66db91a1f9068101","quote":"§ 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.\nHet afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.\nDe in § 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ea2542d610460097593de8f0","quote":"Inwerkingtreding : 5 juni 2004"}],"actor":{"text":"Holder of an urban planning certificate (in practice the owner or developer).","evidenceIds":["e1"]},"action":{"text":"The certificate lapses unless a permit application is filed within two years of its issue; it also lapses when the application filed within that period is finally refused.","evidenceIds":["e1"]},"exceptions":[{"text":"Mixed project: the certificate is suspended, and the two-year period with it, as long as no final environmental certificate has been obtained; a negative environmental certificate makes the urban planning certificate void by law.","evidenceIds":["e2"]}],"timing":[{"text":"Two years from the issue of the certificate, suspended for a mixed project until the final environmental certificate.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Two years.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","What a 'mixed project' is (urban planning and environmental permit) is defined elsewhere in the Code and was not re-read. The exemptions that a certificate gives the later permit application (art. 205) are separate records (same split).","Split on 16 December 2026 from the compound record lk-89998fb4-a27a-44c1-bb5c-59c614b95cff; this record states the two-year lapse of the urban planning certificate and its suspension for mixed projects under art. 204. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-06-05","evidenceIds":["e1","e2","e3"],"note":"Entry into force that the Justel header shows for the Code. Art. 204 has no amendment mark and is not in the change list, so it is read as original text; that is an inference. The Code brought together older ordinances, so the rule may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-89998fb4-a27a-44c1-bb5c-59c614b95cff","evidenceIds":["e1"],"note":"Atomic successor: art. 204 (lapse of the certificate; mixed projects)."}]}
```

## lk-ff385896-bfb7-4140-8e74-ac8e9560855b

- inputSha256: `a1a49c408f455c5922b65a905a07fa54226f0e409344cf4cd0b1e9e1e8c14a8f`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-4ac4efe40d47e88d026e4c19 (context), brussels-planning-code-cobat-2004/p-b431338dee4f067749534853 (cited), brussels-planning-code-cobat-2004/p-d6b0a1409dc6339dd6fad51e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff385896-bfb7-4140-8e74-ac8e9560855b","kind":"exception","title":"Brussels Planning Code art. 205 § 1: where the application for an urban planning certificate was subject to special publicity measures, the later permit application is exempt from them, provided that no new reasons justifying such measures have arisen; the consultation committee's opinion remains required where a provision of a plan or of an urban planning regulation prescribes it","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b431338dee4f067749534853","quote":"Wanneer de aanvraag om een stedenbouwkundig attest aan speciale regelen van openbaarmaking is onderworpen, is de vergunningsaanvraag daarvan vrijgesteld, op voorwaarde dat er geen nieuwe redenen die dergelijke maatregelen zouden rechtvaardigen, zijn ontstaan."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b431338dee4f067749534853","quote":"Het advies van de overlegcommissie blijft evenwel vereist indien dat wordt voorgeschreven door een in een plan, of in een stedenbouwkundige verordening opgenomen bepaling."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b431338dee4f067749534853","quote":"(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Applicant for an urban planning or subdivision permit whose project was the subject of a certificate application that went through special publicity measures.","evidenceIds":["e1"]},"action":{"text":"The permit application is exempt from the special publicity measures.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate application was itself subject to special publicity measures, and no new reasons justifying such measures have arisen since.","evidenceIds":["e1"]}],"exceptions":[{"text":"The consultation committee's opinion remains required where a provision in a plan or an urban planning regulation prescribes it.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","§ 1 does not itself refer to the art. 204 period; whether the exemption survives a lapsed certificate is not stated here (art. 204, separate record of the same split). Who decides whether new reasons have arisen is not stated.","The paragraph number '§ 1' was added by ORD 2017-11-30/19, art. 183 (in force 1 September 2019, e3); the wording of the rule is older and its start date was not established.","Split on 16 December 2026 from the compound record lk-89998fb4-a27a-44c1-bb5c-59c614b95cff; this record states the exemption from special publicity measures under art. 205 § 1. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e3","e1"],"note":"Later than strictly necessary. Latest amendment that Justel marks in art. 205: art. 183 of the ordinance of 30 November 2017, in force on 1 September 2019, which added the number § 1. The wording of the rule is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-89998fb4-a27a-44c1-bb5c-59c614b95cff","evidenceIds":["e1"],"note":"Atomic successor: art. 205 § 1 (exemption from special publicity measures)."}]}
```

## lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143

- inputSha256: `936e44554e3524c88a4e0ead36097c83f0bb686ee55c23269a678b09eb90c7f8`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-ef8db2864c0522c761c7d447 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5e0d85917107f5e296f7b741 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b02bbde55e063ff8e93ae03d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-5449e72d52f920338614885a (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-50df5124090cfdcdbfbd5abc (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-33dc4297ba43871e95dd36e1 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-f634e3e557a719a703402779 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-2be0e752327bc1879ea58558 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e0af9477a16e33c68affd5b9 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f1bd254ea3209e9ccec96720 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-d0eba18ae3ff0f073948c471 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-29201f2b12cd9975d529ee4f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-005e7a01954ee91d154b0028 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0e606b3cfe7f234ee518b7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ed8679f4b90e192ed02150e1 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e1c912297a0209db010d0f21 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-cdbf8898f370633049a6a5f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143","kind":"obligation","title":"Brussels Planning Code art. 218, with art. 231 for protected property: before permits required by legislative provisions are issued for a property on the safeguard list (or, by art. 231, a protected property), the advice of the Royal Commission for Monuments and Sites must be requested; except where that advice is already required and organised by those provisions, the Government organises the advice procedure, and the Commission is deemed to have given favourable advice if it does not respond within the set period","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5e0d85917107f5e296f7b741","quote":"De Koninklijke Commissie voor Monumenten en Landschappen (468) moet om advies worden gevraagd alvorens de vergunningen worden afgegeven die krachtens bepalingen van wetgevende aard, vastgesteld in de aangelegenheden bedoeld in artikel 38 van de Grondwet, vereist zijn voor een goed dat behoort tot het op de bewaarlijst ingeschreven onroerende erfgoed."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5e0d85917107f5e296f7b741","quote":"Uitgezonderd de gevallen waarin dit advies reeds vereist en georganiseerd is krachtens bovengenoemde bepalingen van wetgevende aard, organiseert de regering de adviesprocedure met de duidelijke vermelding dat bij ontstentenis van een uitspraak, binnen een bepaalde termijn, de Koninklijke Commissie voor Monumenten en Landschappen geacht wordt een gunstig advies te hebben uitgebracht."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-50df5124090cfdcdbfbd5abc","quote":"De artikelen 214, 217 en 218 zijn van toepassing op de gevolgen van de bescherming."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-b02bbde55e063ff8e93ae03d","quote":"Alle gevolgen van de inschrijving op de bewaarlijst zijn van toepassing op de tot het onroerende erfgoed behorende goederen die het voorwerp uitmaken van een procedure voor de inschrijving op de bewaarlijst, en dit voor de duur van deze procedure en vanaf de bekendmaking in het Belgisch Staatsblad van de beslissing van de Regering om deze procedure aan te vatten of vanaf de datum van kennisgeving van deze beslissing als dit vroeger gebeurde, tot het einde van deze procedure."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0af9477a16e33c68affd5b9","quote":"Alle gevolgen van de bescherming gelden voor de goederen die behoren tot het onroerende erfgoed waarvoor een beschermingsprocedure aan de gang is, tijdens de duur van die procedure en te rekenen vanaf de bekendmaking in het Belgisch Staatsblad van het besluit tot het instellen van de beschermingsprocedure of de kennisgeving ervan aan de eigenaar, indien deze eraan voorafgaat."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"2° de Koninklijke Commissie voor Monumenten en Landschappen, indien de aanvraag betrekking heeft op handelingen en werken betreffende de beschermde delen van een goed dat op de bewaarlijst ingeschreven is of beschermd is, of waarvoor de inschrijvings- of beschermingsprocedure geopend is; dit advies is in zoverre eensluidend voor de gemachtigd ambtenaar;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"Onder voorbehoud van § 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ed8679f4b90e192ed02150e1","quote":"wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-005e7a01954ee91d154b0028","quote":"(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ed8679f4b90e192ed02150e1","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The authority that issues the permit must request the advice (passive wording: 'moet om advies worden gevraagd'). The applicant is affected because the permit cannot be issued first.","evidenceIds":["e1"]},"action":{"text":"The Royal Commission for Monuments and Sites must be asked for advice before the permit is issued.","evidenceIds":["e1"]},"conditions":[{"text":"Permits required by legislative provisions (matters of art. 38 of the Constitution) for a property on the safeguard list.","evidenceIds":["e1"]},{"text":"By art. 231, art. 218 also applies to protected property.","evidenceIds":["e3"]},{"text":"During a listing procedure (art. 219) or a protection procedure (art. 236), the effects of listing or protection already apply, from publication of the decision to start the procedure or earlier notification to the owner.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Before the permit is issued. Only where legislation does not already require and organise the advice does the Government organise the procedure, with the Commission deemed to have given favourable advice if it does not respond within the set period.","evidenceIds":["e1","e2"]},{"text":"Bound on the deemed-favourable rule: for urban planning permits concerning listed or protected property (or property under procedure), which the delegated official issues (art. 123/2 § 1, 3°), the Commission's advice is already required and organised by art. 177 (§ 2, 2°: protected parts only, binding on the delegated official to that extent, subject to the § 4 exemption list; § 3: 30-day period after which the procedure continues without late advice, or 60 further days for an additional study), so the art. 218 Government-organised procedure does not govern that advice (see limitations).","evidenceIds":["e2","e6","e7","e8","e9"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The Government decree organising the advice procedure and its period was not read. From 20 August 2026, art. 197/21, fourth paragraph (record lk-8926333a-3849-4fe7-86d8-51a9458ed729) provides that applications concerning only small solar installations and/or non-geothermal heat pumps (art. 197/19 § 1, 1° to 3°) are not submitted to the advisory bodies, in derogation from arts. 177 § 2 and 237 § 1; for a property that is itself listed, protected or under procedure (art. 123/2 § 1, 3°), chapter IIIter applies only to the solar applications of art. 197/19 § 1, 1° (art. 197/19 § 1, second subparagraph). Art. 197/21 does not name art. 218, so how it bears on this advice stays unknown.","Urban planning permits concerning a property that is wholly or partly listed, protected or under procedure are issued by the delegated official (art. 123/2 § 1, 3°). For those permits the Commission's advice is already required and organised by art. 177: under § 2, 2°, subject to the Government's exemption list of § 4, the Commission is consulted where the application concerns acts and works on the protected parts of the property, and its advice binds the delegated official to that extent; § 3 sets the periods (30 days, after which the procedure continues without late advice, or 60 further days where the Commission decides on an additional study). On this reading the second paragraph of art. 218 (Government-organised procedure with deemed favourable advice) does not govern that advice. Whether art. 218 requires the advice for works on parts of a listed or protected property that are not themselves protected stays unknown; art. 177 § 2, 2° is not stated as a separate record.","The safeguard-zone advice of art. 237, with the Government's exemption list, is a separate record (same split); that list does not concern this advice. For a contractor this matters for planning the start date: works on listed or protected property cannot start before the permit.","Split on 16 December 2026 from the compound record lk-a396b3e7-504f-48da-a9b7-1bc57b0c16b8; this record states the Royal Commission advice for listed and protected property under arts. 218 and 231. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e1","e3","e10","e11"],"note":"Later than strictly necessary. Latest start among the quoted parts: arts. 177 and 123/2, which show where the advice is already organised, have their quoted wording from 1 September 2019 (ordinance of 30 November 2017). Arts. 218, 219, 231 and 236 have no amendment mark, so the advice duty itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a396b3e7-504f-48da-a9b7-1bc57b0c16b8","evidenceIds":["e1"],"note":"Atomic successor: arts. 218 and 231 (Royal Commission advice for listed and protected property)."}]}
```

## lk-d1debbad-1d85-4564-8893-8d95e5736f30

- inputSha256: `d40f4304da065c42020f98f9af513ceee764929aab31d400fad76e4b1fc50134`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-e0af9477a16e33c68affd5b9 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-f1bd254ea3209e9ccec96720 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-af646c4878f9f126f9ea4290 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-1d354370e17e5145058380c1 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-38223a1c23b207c85e0f4e2f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-65b1a3573193e2633d8bdc4b (context), brussels-permit-architect-exemption-decree-2008-11-13/p-032a1d2c1452d346d1eb3a99 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-76af17ec996967a6b2fbbbb7 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-951dad7813f780a083785661 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b9d64b0f4581d5906ce4d5b8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-64f96c328452505fd58f69a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0e606b3cfe7f234ee518b7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ed8679f4b90e192ed02150e1 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e1c912297a0209db010d0f21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1debbad-1d85-4564-8893-8d95e5736f30","kind":"obligation","title":"Brussels Planning Code art. 237: in the safeguard zone set around a protected property under art. 228, all acts and works that may change the view of or from the heritage property require the advice of the Royal Commission for Monuments and Sites and of the consultation committee; acts and works that the Government, after the Commission's advice, has listed as needing no Commission advice because of their minor size or the lack of relevance of the requirement are also exempt from special publicity measures and from the consultation committee's advice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"In de vrijwaringszone bedoeld in artikel 228 zijn alle handelingen en werkzaamheden, die van die aard zijn dat ze het uitzicht op het goed dat tot het onroerende erfgoed behoort, of vanaf dat goed wijzigen, gebonden aan het advies van de Koninklijke Commissie voor Monumenten en Landschappen, evenals aan het advies van de overlegcommissie."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"De Regering kan, na het advies van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen, de lijst vaststellen van de handelingen en werken die, wegens hun gering omvang [1 of het gebrek aan relevantie van deze vereiste voor de beschouwde handelingen en werken]1, geen advies van de Koninklijke Commissie voor Monumenten en Landschappen vereisen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"De handelingen en werken die zijn vrijgesteld van het voorafgaand advies van de Koninklijke Commissie voor Monumenten en Landschappen, zijn eveneens vrijgesteld van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-38223a1c23b207c85e0f4e2f","quote":"Het besluit stelt, in voorkomend geval rondom ieder beschermd goed een vrijwaringszone vast, waarvan het de grenzen bepaalt."},{"id":"e5","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-76af17ec996967a6b2fbbbb7","quote":"Afdeling 2. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO, van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie.]1"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f1bd254ea3209e9ccec96720","quote":"(1)<ORD 2017-11-30/19, art. 193, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ed8679f4b90e192ed02150e1","quote":"3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;\n2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;\n3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"}],"actor":{"text":"The permitting authority, which must obtain both opinions; the applicant is affected because its acts and works in the safeguard zone are subject to them.","evidenceIds":["e1"]},"action":{"text":"Acts and works that may change the view of or from the heritage property in the safeguard zone are subject to the advice of the Royal Commission for Monuments and Sites and of the consultation committee.","evidenceIds":["e1"]},"conditions":[{"text":"The safeguard zone is the zone that the protection decree sets, where applicable, around a protected property (art. 228).","evidenceIds":["e1","e4"]},{"text":"The acts and works are of a kind that changes the view of or from the heritage property.","evidenceIds":["e1"]}],"exceptions":[{"text":"Acts and works on the Government's list (adopted after the Commission's advice, for their minor size or the lack of relevance of the requirement) need no Commission advice and are then also exempt from special publicity measures and the consultation committee's advice. The list is in sections of the Government decree of 13 November 2008 headed as exempting acts and works from the Commission advice prescribed by art. 237.","evidenceIds":["e2","e3","e5"]},{"text":"From 20 August 2026, applications concerning only solar installations of 100 kW or less, only non-geothermal heat pumps under 50 MW, or a combination (art. 197/19 § 1, 1° to 3°) are not submitted to the advisory bodies or the art. 188/7 special publicity measures, in derogation from art. 237 § 1 (record lk-8926333a-3849-4fe7-86d8-51a9458ed729). Within the safeguard zone, for property that is wholly or partly on the safeguard list or protected, or for which a listing or protection procedure is under way (art. 123/2 § 1, 3°), this covers only the applications concerning exclusively solar installations of 100 kW or less (art. 197/19 § 1, second paragraph): heat-pump and combined applications for such property still need the advice of the Commission and of the consultation committee.","evidenceIds":["e6","e10","e11","e8","e9"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The individual sections of the decree of 13 November 2008 (archived Justel text) list the exempt acts and works by type and some apply only to non-protected or protected parts; they were not restated here and must be read for a given project. The words 'or the lack of relevance' in § 2 were inserted by ORD 2017-11-30/19, art. 193 (in force 1 September 2019, e7).","Failure to respect the safeguard zone where the art. 237 formalities apply is an offence under art. 300, 5°, c) (read). The art. 218/231 advice for listed and protected property is a separate record (same split); the exemption list of § 2 concerns only the safeguard-zone advice. Whether art. 237 also reaches acts and works that need no permit was not established.","Split on 16 December 2026 from the compound record lk-a396b3e7-504f-48da-a9b7-1bc57b0c16b8; this record states the safeguard-zone advice of art. 237 with its exemption list. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e11","e6","e7"],"note":"Later than strictly necessary. Latest start among the parts: the exception for small solar installations and heat pumps (art. 197/21) applies from 20 August 2026. The rest of art. 237 has its present wording from 1 September 2019, and the advice duty itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Justel text (updated to 27 October 2026) shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a396b3e7-504f-48da-a9b7-1bc57b0c16b8","evidenceIds":["e1"],"note":"Atomic successor: art. 237 (safeguard-zone advice and the Government's exemption list)."}]}
```

## lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40

- inputSha256: `27fe2df9ded1d3fd315dead9275baf5a82360421f8fe170f67194f975ba10ad3`
- dependencyDigests: `{}`
- passages: constitutional-court-2025-115/p-b9604698bf1afeaacebbe95b (cited), constitutional-court-2025-115/p-ef1129257c2a4cb844ac767e (cited), constitutional-court-2025-115/p-1abbf3ac6e8423684d63b527 (context), constitutional-court-2025-115/p-74414279c0b51514fc5b119a (cited), constitutional-court-2025-115/p-b9806dd2968d24968255078b (context), constitutional-court-2025-115/p-ae0af05f60a9316e567e5e1f (context), constitutional-court-2025-115/p-848737e7de9143a25a85f6f6 (cited), constitutional-court-2025-115/p-ba5eb31563d4e1dd9f135686 (context), constitutional-court-2025-115/p-0044d4165e5e12f33d3c25f9 (context), constitutional-court-2025-115/p-2a0cea71dfd73dce31d2a3d0 (context), constitutional-court-2025-115/p-fa947e697992a8e8dd648408 (cited), constitutional-court-2025-115/p-960652c733b00668b10c3222 (context), constitutional-court-special-act-1989-01-06/p-27a60c693ce915afcc55ca46 (context), constitutional-court-special-act-1989-01-06/p-ac4c02f8947a9fc05243bcc2 (cited), constitutional-court-special-act-1989-01-06/p-72cf2204ec8fe90189ec36f0 (cited), brussels-lez-ordinance-2025-03-21/p-b218540c683a6283251cb8f2 (context), brussels-lez-ordinance-2025-03-21/p-ffb3db71292e218e228cca60 (cited), brussels-lez-ordinance-2025-03-21/p-9f91352cb13d910475d73183 (context), constitutional-court-special-act-1989-01-06/p-0d1ab8839847f8de1b15b9db (context), constitutional-court-special-act-1989-01-06/p-c3615120f92e2778333bf984 (context), constitutional-court-special-act-1989-01-06/p-5e8ce41780f34ff015886051 (cited), constitutional-court-special-act-1989-01-06/p-ba12bfa95c182f776ff21336 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40","kind":"reference","title":"Constitutional Court ruling 115/2025 of 11 September 2025 (historical: suspension in effect from 16 September 2025 until the annulment was published on 30 January 2026): the Court suspended the Brussels ordinance of 21 March 2025 that had re-admitted certain vehicles to the low-emission zone until 31 December 2026, because the plea under article 23 of the Constitution was serious; ruling 174/2025 has since annulled that ordinance, so it still gives no access. The ruling describes the 2025 timetable, in force since 1 January 2025 (M1, N1 and M2 diesel at least Euro 6; M3, N2 and N3 diesel at least Euro VI; petrol, LPG and CNG at least Euro 3 or Euro III)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"schorst de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025 « tot\nwijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,\nKlimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone\ntot 31 december 2026 »."},{"id":"e2","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"Grondwettelijk Hof, op 11 september 2025."},{"id":"e3","sourceId":"constitutional-court-2025-115","passageId":"p-74414279c0b51514fc5b119a","quote":"omvat dat is vastgesteld in de tabel van artikel 5, § 1, 3°, die in werking is getreden op 1 januari\n2025. Dat tijdschema voorziet erin dat enkel de volgende categorieën van voertuigen in de lage-\nemissiezone zijn toegelaten : M1, N1-I, N1-II, N1-III en M2 (Diesel minimum Euro 6, Benzine,\nLPG, CNG minimum Euro 3); M3 van klasse I, II, en A, M3 van klasse III en B, N2 en N3\n(Diesel minimum Euro VI, Benzine, LPG, CNG minimum Euro III); L1, L2 (Benzine, LPG,\nCNG minimum Euro 5); L3, L4 en L5 (Benzine, LPG, CNG minimum Euro 3)."},{"id":"e4","sourceId":"constitutional-court-2025-115","passageId":"p-74414279c0b51514fc5b119a","quote":"B.9.2. Met de bestreden ordonnantie worden bepaalde voertuigen die niet in de lage-\nemissiezone mochten rondrijden op 1 januari 2025, opnieuw tot die zone toegelaten, met\nterugwerkende kracht tot die datum, tot 31 december 2026."},{"id":"e5","sourceId":"constitutional-court-2025-115","passageId":"p-74414279c0b51514fc5b119a","quote":"kan die inwerkingtreding niet worden betwist, niettegenstaande de bedoeling waarop de\nordonnantie van 17 oktober 2024 steunt en het feit dat de administratie feitelijk de verkeerde\nwetgeving heeft toegepast. De zin van een wetsbepaling kan immers niet worden omgebogen\ndoor verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan op de\nduidelijke tekst van die bepaling."},{"id":"e6","sourceId":"constitutional-court-2025-115","passageId":"p-848737e7de9143a25a85f6f6","quote":"- de middelen die worden aangevoerd moeten ernstig zijn;\n- de onmiddellijke uitvoering van de bestreden maatregel moet een moeilijk te herstellen\nernstig nadeel kunnen berokkenen."},{"id":"e7","sourceId":"constitutional-court-2025-115","passageId":"p-b9604698bf1afeaacebbe95b","quote":"dient het middel dat is afgeleid uit de schending\nvan artikel 23 van de Grondwet als ernstig te worden beschouwd"},{"id":"e8","sourceId":"constitutional-court-2025-115","passageId":"p-fa947e697992a8e8dd648408","quote":"Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals\nthuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder\nkwetsbaar."},{"id":"e9","sourceId":"constitutional-court-2025-115","passageId":"p-b9604698bf1afeaacebbe95b","quote":"B.12. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,\nmet name van de context van het er bestaande drukke wegverkeer, en bij ontstentenis van een\nverplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het\ntijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke\nachteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een\ngezond leefmilieu op zich niet verantwoorden."},{"id":"e10","sourceId":"constitutional-court-2025-115","passageId":"p-b9604698bf1afeaacebbe95b","quote":"B.14. Daar is voldaan aan de twee in artikel 20, 1°, van de bijzondere wet van 6 januari"},{"id":"e11","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"1989 voorgeschreven grondvoorwaarden om tot de schorsing te kunnen besluiten, dient deze te\nworden bevolen."},{"id":"e12","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-ac4c02f8947a9fc05243bcc2","quote":"Het heeft gevolg vanaf de dag van zijn bekendmaking."},{"id":"e13","sourceId":"brussels-lez-ordinance-2025-03-21","passageId":"p-ffb3db71292e218e228cca60","quote":"Arrest Grondwettelijk Hof van 11-09-2025 gepubliceerd op 16-09-2025"},{"id":"e14","sourceId":"brussels-lez-ordinance-2025-03-21","passageId":"p-ffb3db71292e218e228cca60","quote":"Arrest Grondwettelijk Hof van 11-12-2025 gepubliceerd op 30-01-2026"},{"id":"e15","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-72cf2204ec8fe90189ec36f0","quote":"Het Hof wijst zijn arrest op de hoofdvordering binnen drie maanden na de uitspraak van het arrest dat de schorsing beveelt."},{"id":"e16","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-5e8ce41780f34ff015886051","quote":"De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad."}],"actor":{"text":"Constitutional Court, on an application to suspend the Brussels ordinance of 21 March 2025; relevant to owners and drivers of vehicles in the Brussels low-emission zone.","evidenceIds":["e1"]},"action":{"text":"Suspended, from 16 September 2025, the ordinance of 21 March 2025 that admitted certain vehicles to the low-emission zone until 31 December 2026. The suspension was replaced by the annulment of the same ordinance.","evidenceIds":["e1","e2","e12","e13","e14"]},"conditions":[{"text":"Suspension requires both a serious plea and a risk of serious harm that is difficult to repair; the Court found the plea based on article 23 of the Constitution serious and held both conditions met (B.14).","evidenceIds":["e6","e7","e10","e11"]},{"text":"The Court describes the timetable of the 2018 decree, as replaced by the decree of 30 June 2022 (table of art. 5, § 1, 3°), as having entered into force on 1 January 2025: only M1, N1-I, N1-II, N1-III and M2 with diesel at least Euro 6 or petrol, LPG or CNG at least Euro 3; M3, N2 and N3 with diesel at least Euro VI or petrol, LPG or CNG at least Euro III; and listed L categories are admitted.","evidenceIds":["e3","e5"]},{"text":"The suspended ordinance re-admitted, retroactively from 1 January 2025 until 31 December 2026, vehicles not allowed in the zone on 1 January 2025.","evidenceIds":["e4"]},{"text":"The postponement's justification in the preparatory works named contractors and craftsmen among professionals needing their own vehicle; the Court did not find the other regions' postponements a sufficient justification.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Ruling of 11 September 2025, published on 16 September 2025. A suspension takes effect on the day of publication.","evidenceIds":["e2","e12","e13"]},{"text":"A suspension is provisional: the Court must rule on the annulment within three months. It did so on 11 December 2025 (ruling 174/2025), published on 30 January 2026; an annulment judgment has absolute authority from its publication.","evidenceIds":["e15","e14","e16"]}],"limitations":["Research package rq-20eaa290fc66e91ba120bd26f30d3709 and rq-fed3332268f742cae60f94ae2284ef41 (batch P1-104). Source: Dutch PDF of ruling 115/2025 from the Court's website as archived; case law, not a statutory rule.","Historical: superseded by ruling 174/2025 of 11 December 2025, which annulled the same ordinance; see the successor proposition lk-33a546b7-bec6-41cf-934f-40b783a71a78. The Euro criteria quoted are the Court's summary of the decree table; Flie must take vehicle criteria from the decree itself (REG-a369e077-a654-4e3f-b307-d2831aaaa87f, ADR 0035), not from this judgment. The listed L categories and their limits were not checked against the decree.","Passages describing a minor applicant's health and other applicants' identity were read for the harm condition but deliberately not quoted (no personal data).","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or effects exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-09-16","evidenceIds":["e12","e13"],"note":"A suspension takes effect on the day of its publication (special act of 6 January 1989, art. 24); the ruling was published on 16 September 2025."},"applicationUntil":{"status":"KNOWN","value":"2026-01-30","evidenceIds":["e14","e16"],"note":"Exclusive. On 30 January 2026 the annulment by ruling 174/2025 was published and took over (lk-33a546b7-bec6-41cf-934f-40b783a71a78). The end of the suspension does not bring the ordinance back."},"verifiedOn":"2026-12-25"}}
```

## lk-33a546b7-bec6-41cf-934f-40b783a71a78

- inputSha256: `c394f3055bc6dfab3f48438145afbbf4c750612e1db60dc3ca09b9bdfca13afe`
- dependencyDigests: `{}`
- passages: constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (cited), constitutional-court-2025-174/p-ee1cc3c310caaa96f0602bce (cited), constitutional-court-2025-174/p-2352f17391c74f369ea3e84b (context), constitutional-court-2025-174/p-24597d4f0198aaf6dcc52e61 (context), constitutional-court-2025-174/p-5bf9fb43b75c349e611280a7 (cited), constitutional-court-2025-174/p-78ce7d1ec3f043a1bcb97167 (context), constitutional-court-2025-174/p-3dc8d06fbe7c4a8250ad52e9 (context), constitutional-court-2025-174/p-2a5f9962e09dbc20f88ea347 (cited), constitutional-court-2025-174/p-2645d44cfd0e9fd4825ad150 (context), constitutional-court-2025-174/p-1a0a04a2f338394a190e6b99 (context), constitutional-court-2025-174/p-296fd802d3b3106f5ccc4b7f (cited), constitutional-court-2025-174/p-30c725e45c95e6032c456f1e (context), constitutional-court-2025-174/p-f715ccabbc32588a3164d4d3 (context), constitutional-court-2025-174/p-63ff331061057ae2d3ca66bd (cited), constitutional-court-special-act-1989-01-06/p-8c2195896ca316d073d7f76a (context), constitutional-court-special-act-1989-01-06/p-c3615120f92e2778333bf984 (cited), constitutional-court-special-act-1989-01-06/p-5e8ce41780f34ff015886051 (cited), constitutional-court-special-act-1989-01-06/p-ba12bfa95c182f776ff21336 (context), brussels-lez-ordinance-2025-03-21/p-b218540c683a6283251cb8f2 (context), brussels-lez-ordinance-2025-03-21/p-ffb3db71292e218e228cca60 (cited), brussels-lez-ordinance-2025-03-21/p-9f91352cb13d910475d73183 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33a546b7-bec6-41cf-934f-40b783a71a78","kind":"amendment","title":"Constitutional Court ruling 174/2025 of 11 December 2025: the Court annulled the Brussels ordinance of 21 March 2025 that had re-admitted to the low-emission zone until 31 December 2026, with retroactive effect to 1 January 2025, M and N1 vehicles with a Euro 5 diesel or Euro 2 petrol or gas engine and all N2, N3 and L vehicles; the Court holds that the 2025 stage of the zone entered into force on 1 January 2025 and that the postponement was an unjustified significant step back under article 23 of the Constitution","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025\n« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,\nKlimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone\ntot 31 december 2026 »."},{"id":"e2","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"B.10. Het enige middel is gegrond."},{"id":"e3","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing\nzijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e4","sourceId":"constitutional-court-2025-174","passageId":"p-395aca3b886c5ccf844cb3b5","quote":"1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,\nKlasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een\ndieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of\naardgasmotor hebben die ten minste voldoet aan euronorm II of 2;\n2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7."},{"id":"e5","sourceId":"constitutional-court-2025-174","passageId":"p-ee1cc3c310caaa96f0602bce","quote":"Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 »."},{"id":"e6","sourceId":"constitutional-court-2025-174","passageId":"p-5bf9fb43b75c349e611280a7","quote":"heeft de inwerkingtreding\nvan de fase 2025 van de lage-emissiezone wel degelijk plaatsgevonden, niettegenstaande de\nbedoeling van de ordonnantiegever om ze uit te stellen – waarop de ordonnantie van\n17 oktober 2024 steunt ‒, en ofschoon de administratie feitelijk heeft geoordeeld dat de\nvooropgestelde deadline was verschoven. De zin van een wetsbepaling kan immers niet worden\nomgebogen door verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan\nop de duidelijke tekst van die bepaling."},{"id":"e7","sourceId":"constitutional-court-2025-174","passageId":"p-5bf9fb43b75c349e611280a7","quote":"Het gaat met name om Euro 5-\ndieselvoertuigen (ingeschreven tussen 1 januari 2011 en 31 augustus 2015) en Euro 2-benzine-,\nLPG- en CNG-voertuigen (ingeschreven tussen 1 januari 1997 en 31 december 2000)."},{"id":"e8","sourceId":"constitutional-court-2025-174","passageId":"p-2a5f9962e09dbc20f88ea347","quote":"B.7.4. Bijgevolg betekent het opnieuw toelaten in de lage-emissiezone, gedurende twee\njaar, van voertuigen die tot 28 jaar geleden konden zijn ingeschreven, rekening houdend met\nhet feit dat de oudere voertuigen eveneens de meest vervuilende voertuigen zijn, een\naanzienlijke achteruitgang van het beschermingsniveau"},{"id":"e9","sourceId":"constitutional-court-2025-174","passageId":"p-296fd802d3b3106f5ccc4b7f","quote":"Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals\nthuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder\nkwetsbaar."},{"id":"e10","sourceId":"constitutional-court-2025-174","passageId":"p-63ff331061057ae2d3ca66bd","quote":"In dat verband is het door de bestreden maatregel ingevoerde uitstel algemeen en niet\ndoelgericht."},{"id":"e11","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"kan de omstandigheid dat de andere gewesten het\ntijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke\nachteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een\ngezond leefmilieu niet verantwoorden."},{"id":"e12","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"Grondwettelijk Hof, op 11 december 2025."},{"id":"e13","sourceId":"constitutional-court-2025-174","passageId":"p-5bf9fb43b75c349e611280a7","quote":"Bovendien verdwijnt het beschermingsniveau dat wordt\ngeboden door de van toepassing zijnde wetgeving, in de zin van artikel 23 van de Grondwet,\nniet om reden dat die wetgeving bepalingen bevat, zoals de gedoogperiode en de\novergangsperiode, die ertoe strekken de draagwijdte ervan voor een beperkte tijd te verlichten."},{"id":"e14","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-c3615120f92e2778333bf984","quote":"Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt."},{"id":"e15","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-5e8ce41780f34ff015886051","quote":"De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad."},{"id":"e16","sourceId":"brussels-lez-ordinance-2025-03-21","passageId":"p-ffb3db71292e218e228cca60","quote":"Arrest Grondwettelijk Hof van 11-12-2025 gepubliceerd op 30-01-2026"}],"actor":{"text":"Constitutional Court, on an action for annulment of the Brussels ordinance of 21 March 2025 amending art. 3.2.16 of the Brussels Code of Air, Climate and Energy Management (BWLKE); affects owners and drivers of vehicles in the Brussels low-emission zone, including contractors' vans and lorries.","evidenceIds":["e1","e4"]},"action":{"text":"Annuls the ordinance of 21 March 2025 'teneinde bepaalde voertuigen toe te laten in de lage-emissiezone tot 31 december 2026'.","evidenceIds":["e1","e12"]},"conditions":[{"text":"The annulled ordinance had admitted until 31 December 2026, besides vehicles already admitted after 1 January 2025 under the government decree of 25 January 2018, M1, M2, M3 and N1 vehicles with a diesel engine of at least Euro V/5 or a petrol or natural-gas engine of at least Euro II/2, and all N2, N3 and L1 to L7 vehicles, with effect from 1 January 2025.","evidenceIds":["e4","e5"]},{"text":"The Court holds that the LEZ access restrictions of the timetable introduced by the decree of 30 June 2022 entered into force on 1 January 2025, despite the legislator's intention to postpone them and although the administration in fact treated the deadline as moved. The Court adds that the protection level does not disappear because the legislation contains provisions, such as the tolerance period and the transition period, that soften its scope for a limited time.","evidenceIds":["e3","e6","e13"]},{"text":"The re-admitted vehicles were notably Euro 5 diesel vehicles registered between 1 January 2011 and 31 August 2015 and Euro 2 petrol, LPG and CNG vehicles registered between 1 January 1997 and 31 December 2000; re-admitting them for two years was a significant reduction of the protection level of the right to health and to a healthy environment.","evidenceIds":["e7","e8"]},{"text":"The single plea under article 23 of the Constitution was upheld: the general, untargeted postponement was not justified by protecting low-income households or certain professions (the preparatory works named contractors and craftsmen among them), nor by other regions postponing their own zones.","evidenceIds":["e2","e9","e10","e11"]}],"timing":[{"text":"Judgment of 11 December 2025. The operative part as extracted annuls the ordinance and contains no clause maintaining any of its effects; under art. 8, third paragraph, of the special act of 6 January 1989 on the Constitutional Court, the Court indicates by general provision the effects of annulled provisions to be maintained where it considers this necessary. Under art. 9, § 1 of that act an annulment judgment has absolute authority of res judicata from its publication in the Belgian Official Gazette; this judgment was published on 30 January 2026.","evidenceIds":["e1","e12","e14","e15","e16"]}],"limitations":["Research package rq-38a0a8239897ab949703a87b05520608 (batch P1-104), with context passages of the same judgment outside the package (operative part, B.6, the text of the annulled ordinance). Source: Dutch PDF of ruling 174/2025 from the Court's website as archived; case law, not a statutory rule.","This proposition does not list the 2025 LEZ criteria themselves; those are in the government decree of 25 January 2018 as amended on 30 June 2022 (art. 5, § 1, 3°), read under REG-a369e077-a654-4e3f-b307-d2831aaaa87f and ADR 0035. The quoted Euro classes and registration periods are the Court's description, not a vehicle check. Whether fines issued or not issued in 2025 for the affected vehicles were later regularised, and any later Brussels legislation on the 2025 or 2028 stages after 11 December 2025, were not verified.","Entry into force on 1 January 2025 is the Court's holding on the access criteria; it does not say from which date fines were imposed. The judgment itself mentions a tolerance period and a transition period (B.6.1) and describes the decree's three-month tolerance period (art. 19), day pass (art. 6) and individual derogations (art. 8) in B.1.2 and B.8.2; those rules were not read here and not turned into claims.","Related propositions: lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194 records art. 3.2.16, § 6 of the Code in the wording that the annulled ordinance of 21 March 2025 gave it (Justel consolidation updated to 28 March 2025) and, since the follow-up of 10 December 2026, names this ruling and this proposition as its successor; lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b records art. 20 of the LEZ decree, under which for vehicles excluded from 2025 the transition period (no fine) ends per vehicle on the first day an infringement is found.","Special act of 6 January 1989 (constitutional-court-special-act-1989-01-06, Justel consolidation updated to 29 July 2026): only arts. 8 and 9 were relied on. The publication date of ruling 174/2025 (30 January 2026) comes from the change list in the archived Justel text of the annulled ordinance; the Gazette itself is not archived. The act does not say in the passages read that an annulment works retroactively; that the annulled ordinance is treated as never having existed is the usual reading, not a quotation.","The judgment cites the initial wording of art. 3.2.16 and the decree's day-pass and derogation system as context; those are covered by other propositions on the decree (for example lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93 and lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2). It names no private applicant in the cited passages; personal health details of applicants in other passages were deliberately not quoted.","Successor of the suspension recorded in the proposition on ruling 115/2025 written in the same batch. Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or effects exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-30","evidenceIds":["e15","e16"],"note":"An annulment judgment has absolute authority from its publication in the Belgian Official Gazette, which was on 30 January 2026. The judgment is of 11 December 2025. The annulled ordinance had already been suspended since 16 September 2025, and the ruling keeps none of its effects, so it gives no access right for the time before either."},"applicationUntil":{"status":"OPEN_ENDED","note":"An annulment has no end date. No later ruling or legislation on this point was found in the archive; later changes not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b7347284-c73d-41ed-95bc-f87935637dc9

- inputSha256: `0ca782943a2f5c8c19e98486ad79d6e2bead536650e91c024fb22e8fba6f9baa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (context), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (context), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-fe7addd51d62eafc3924c191 (context), flemish-energy-climate-amending-decree-2026-05-29/p-51f198dffcf852c6d484b71d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-94613dd030b2402ba22a94e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7347284-c73d-41ed-95bc-f87935637dc9","kind":"exception","title":"Flemish Energiebesluit art. 9.1.22, first paragraph, for files notified or applied for up to and including 31 December 2026: the EPB requirements do not apply to a detached building with a total usable floor area under 50 m², unless it contains a care dwelling (zorgwoning)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e4","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-51f198dffcf852c6d484b71d","quote":"29 MEI 2026. - Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen inzake energie en klimaat"}],"actor":{"text":"Builder of a detached building with a total usable floor area under 50 m².","evidenceIds":["e1"]},"action":{"text":"Does not have to meet the EPB requirements for that building, unless the building contains a care dwelling (zorgwoning).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The building is detached and its total usable floor area is under 50 m².","evidenceIds":["e1"]},{"text":"The notification is made, or the environmental permit for urban-development acts is applied for, up to and including 31 December 2026.","evidenceIds":["e3"]}],"exceptions":[{"text":"A building that contains a care dwelling is not exempt under this rule.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The date of the notification or permit application decides, not the date of the works. A file from before 1 January 2027 keeps this rule afterwards.","evidenceIds":["e3"]}],"quantities":[{"text":"Total usable floor area strictly under 50 m².","evidenceIds":["e1"]}],"limitations":["For files from 1 January 2027 the exception for care dwellings no longer applies: lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970. The Codex already shows that new wording from 20 July 2026; art. 68 of the decree of 29 May 2026 limits it to later files.","The complete earlier wording of art. 9.1.22 is not archived. The words on the care dwelling are known from art. 37 of the decree of 29 May 2026, which deletes them; the rest is read in the present text. It applied at the latest on 29 May 2026; when it started, and whether other conditions applied to older files, was not established.","The enabling power is Energy Decree art. 11.1.4, 7° (lk-fc118191-f2d9-475f-9930-09d04bffe484). The second paragraph of art. 9.1.22, on small non-residential units in industrial or agricultural buildings, is not part of this record. How the floor area of several units or a later extension is counted was not examined.","Archived wording only (Codex Vlaanderen); the Belgian Official Gazette texts were not read, except the decree of 29 May 2026 as archived.","LR7 improvement 2026-12-25: a start date \"at the latest\" is recorded from the decree of 29 May 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","evidenceIds":["e1","e3"],"note":"Successor for the exemption of art. 9.1.22, first paragraph, for this file period, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-29","evidenceIds":["e2","e4","e1"],"note":"The rule applied in this wording at the latest on 29 May 2026: on that day the Flemish Government adopted the decree whose art. 37 deletes the words on the care dwelling, so they still stood in art. 9.1.22, first paragraph; the rest of that paragraph is unchanged. The rule is older. Art. 37 names earlier changes of 4 April 2014 and 10 December 2021, but those texts are not archived. For files notified or applied for before 29 May 2026 the wording was not checked."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Exclusive, by date of the file: a file notified or applied for from 1 January 2027 follows the new wording (art. 68 of the decree of 29 May 2026)."},"transitional":[{"text":"Files notified or applied for before 1 January 2027 keep the older wording (art. 68).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-25"}}
```

## lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75

- inputSha256: `1847083bc21d29695c3e234f04f09e8c5f007af5ae1ace100fbe38f02cf1b4e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (cited), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context), flemish-energy-climate-amending-decree-2026-05-29/p-a2799147c5eccb13d660b833 (context), flemish-energy-climate-amending-decree-2026-05-29/p-7a5dfcd6d7f52005ea38504e (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46a7cb1863b8aacbbc52452f (context), flemish-energy-climate-various-provisions-2025-12-12/p-6b9a12aef87133dab30b92ae (context), flemish-energy-climate-various-provisions-2025-12-12/p-aaaf62870bd1d46c21cb9915 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-80678f537bcbf14d5f6a7285 (context), flemish-energy-decree-2010/p-4e7f5b10ad282798cba2110a (context), flemish-energy-decree-2010/p-073daf7decccfdac2a851688 (cited), flemish-energy-decree-2010/p-7f474f39f87c56e8e5237458 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75","kind":"obligation","title":"Flemish Energy Decision art. 9.2.10/2, first and third paragraphs: the user of a public building of at least 250 m² displays the front page of a valid non-residential energy performance certificate where the public can see it; a valid certificate from construction may be used instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-1a55164cf8b94935d4cb9031","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden"},{"id":"e5","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7a5dfcd6d7f52005ea38504e","quote":"Art. 4. In artikel 1.1.1., § 2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:\n1° punt 72° /1/1 wordt opgeheven;\n2° punt 104° wordt opgeheven."},{"id":"e6","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-aaaf62870bd1d46c21cb9915","quote":"Artikel 9. ( 08/01/2026 - ... )\nIn artikel 1.1.1, §2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, worden de volgende wijzigingen aangebracht:"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-073daf7decccfdac2a851688","versionId":"1552302","versionStart":"2027-01-01","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"}],"actor":{"text":"The user of a public building.","evidenceIds":["e1"]},"action":{"text":"Display the front page of a valid energy performance certificate for non-residential buildings in a place visible to the public, in the building or non-residential unit it concerns.","evidenceIds":["e1"]},"conditions":[{"text":"The building is a public building: one that the public visits often because a public organisation is established in it (art. 1.1.1, § 2, 83°).","evidenceIds":["e2","e7"]},{"text":"Its usable floor area is at least 250 m².","evidenceIds":["e1"]}],"exceptions":[{"text":"A user, owner or holder of a right in rem who already has a valid certificate from construction covering the whole building or unit may use that certificate instead.","evidenceIds":["e3"]}],"timing":[{"text":"Ended transitional rule (art. 12.3.23): until 1 January 2025 at the latest an existing, still valid certificate for public buildings could be used for public buildings of at most 500 m² usable floor area.","evidenceIds":["e4"]}],"quantities":[{"text":"At least 250 m² usable floor area.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen text of the Energy Decision, art. 9.2.10/2 in the version that Codex starts on 7 September 2023. The amending decree that made that version, the Gazette text and later changes were not read. The start date in this record is the latest day by which all quoted parts are proven, not the first day of the duty.","The definition of a public building is quoted from the versions of art. 1.1.1 that Codex starts on 20 July 2026 and 1 January 2027; the wording is the same.","How long a certificate stays valid, who may draw it up and what counts as a public organisation are set by other provisions that were not read for this record.","The owner's duty to give the user a copy is a separate rule: lk-f38892ba-f78b-4ede-9c7c-35de470f567c.","LR7-D correction 2026-12-23: split from lk-dedd4148-b177-461e-9a75-4565f64faa8e. The user's duty to display the certificate (first and third paragraphs).","LR7 improvement 2026-12-25: a proven start date and the definition from 1 January 2027 are added; the duty itself does not change.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e1","e5","e6","e7"],"note":"Later than strictly necessary. Latest start that is proven for all parts. Art. 9.2.10/2 of the Energy Decision has its archived Codex wording from 7 September 2023. The definition of public building (art. 1.1.1, § 2, 83°) is archived only in the versions from 20 July 2026 and 1 January 2027, but it is at least as old as 8 January 2026: art. 4 of the decree of 29 May 2026 changes only points 72°/1/1 and 104° and names the decree of 12 December 2025 as the last change before it, and art. 9 of that decree, in force on 8 January 2026, does not touch point 83°. The duty very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date for art. 9.2.10/2, and the definition stays the same in the version from 1 January 2027; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1"],"note":"The user's duty to display the certificate (first and third paragraphs)."}]}
```

## lk-f38892ba-f78b-4ede-9c7c-35de470f567c

- inputSha256: `75be930e05013ad196040703d82d838e6710a2ee35554dc6672ce8b090adb5c6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (cited), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a2799147c5eccb13d660b833 (context), flemish-energy-climate-amending-decree-2026-05-29/p-7a5dfcd6d7f52005ea38504e (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46a7cb1863b8aacbbc52452f (context), flemish-energy-climate-various-provisions-2025-12-12/p-6b9a12aef87133dab30b92ae (context), flemish-energy-climate-various-provisions-2025-12-12/p-aaaf62870bd1d46c21cb9915 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-80678f537bcbf14d5f6a7285 (context), flemish-energy-decree-2010/p-4e7f5b10ad282798cba2110a (context), flemish-energy-decree-2010/p-073daf7decccfdac2a851688 (cited), flemish-energy-decree-2010/p-7f474f39f87c56e8e5237458 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f38892ba-f78b-4ede-9c7c-35de470f567c","kind":"obligation","title":"Flemish Energy Decision art. 9.2.10/2, second and third paragraphs: when the user of a public building of at least 250 m² is not its owner or right holder, the owner or right holder gives the user a copy of the valid non-residential energy performance certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-1a55164cf8b94935d4cb9031","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid."},{"id":"e5","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7a5dfcd6d7f52005ea38504e","quote":"Art. 4. In artikel 1.1.1., § 2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:\n1° punt 72° /1/1 wordt opgeheven;\n2° punt 104° wordt opgeheven."},{"id":"e6","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-aaaf62870bd1d46c21cb9915","quote":"Artikel 9. ( 08/01/2026 - ... )\nIn artikel 1.1.1, §2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, worden de volgende wijzigingen aangebracht:"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-073daf7decccfdac2a851688","versionId":"1552302","versionStart":"2027-01-01","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"}],"actor":{"text":"The owner or the holder of a right in rem; if there is a long lease or a building right on the public building, the leaseholder or the holder of the building right.","evidenceIds":["e1"]},"action":{"text":"Give the user a copy of the valid energy performance certificate for non-residential buildings.","evidenceIds":["e1"]},"conditions":[{"text":"The user of the public building is not also its owner, holder of a right in rem, leaseholder or holder of the building right.","evidenceIds":["e1"]},{"text":"The building is a public building with a usable floor area of at least 250 m², as in the first paragraph; a public building is one that the public visits often because a public organisation is established in it.","evidenceIds":["e2","e3","e7"]}],"exceptions":[{"text":"A user, owner or holder of a right in rem who already has a valid certificate from construction covering the whole building or unit may use that certificate to meet this duty.","evidenceIds":["e4"]}],"quantities":[{"text":"At least 250 m² usable floor area.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen text of the Energy Decision, art. 9.2.10/2 in the version that Codex starts on 7 September 2023. The amending decree that made that version, the Gazette text and later changes were not read. The start date in this record is the latest day by which all quoted parts are proven, not the first day of the duty.","The text sets no period for handing over the copy.","How long a certificate stays valid, who may draw it up and what counts as a public organisation are set by other provisions that were not read for this record.","The user's duty to display the certificate: lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75.","LR7-D correction 2026-12-23: split from lk-dedd4148-b177-461e-9a75-4565f64faa8e. The owner's duty to give the user a copy of the certificate (second and third paragraphs).","LR7 improvement 2026-12-25: a proven start date and the definition from 1 January 2027 are added; the duty itself does not change.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e1","e5","e6","e7"],"note":"Later than strictly necessary. Latest start that is proven for all parts. Art. 9.2.10/2 of the Energy Decision has its archived Codex wording from 7 September 2023. The definition of public building (art. 1.1.1, § 2, 83°) is archived only in the versions from 20 July 2026 and 1 January 2027, but it is at least as old as 8 January 2026: art. 4 of the decree of 29 May 2026 changes only points 72°/1/1 and 104° and names the decree of 12 December 2025 as the last change before it, and art. 9 of that decree, in force on 8 January 2026, does not touch point 83°. The duty very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date for art. 9.2.10/2, and the definition stays the same in the version from 1 January 2027; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1"],"note":"The owner's duty to give the user a copy of the certificate (second and third paragraphs)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e30bc7d353ac0c5c8c47970d (context by lk-35c189c4-bfe3-412e-9067-b9b62c06d464)

```text
Art. 191.[1 § 1. De vergunnende overheid kan voorwaarden opleggen die wijzigingen aan de vergunningsaanvraag impliceren.
De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen.
§ 2. De aanvrager stelt de vergunnende overheid in kennis van de gewijzigde aanvraag, binnen de zes maanden gerekend vanaf de verzending van het in § 1, tweede lid bedoelde verzoek. Bij ontstentenis, mag de vergunnende overheid een beslissing nemen over de aanvraag in haar ongewijzigde vorm.
§ 3. Binnen de dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de vergunnende overheid na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet onderworpen worden aan onderzoekshandelingen, volgens de voorwaarden bedoeld in § 4 en stuurt ze de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval, laat ze aan de aanvrager onder dezelfde voorwaarden weten dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de vergunnende overheid levert het ontvangstbewijs af binnen dertig dagen vanaf de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na kennisgeving van het onvolledige karakter van het dossier, geen enkel van de ontbrekende documenten of inlichtingen meedeelt, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien het ontvangstbewijs niet is verzonden of de onvolledigheid van het dossier niet is meegedeeld binnen de in het eerste lid bedoelde termijnen, wordt de in § 1, tweede lid bedoelde opschorting opgeheven en begint de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 opnieuw te lopen vanaf de dag volgend op het verstrijken van de in het eerste lid bedoelde termijn.
§ 4. Wanneer de wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126 § 11 uit de aanvraag willen schrappen, dan neemt de vergunnende overheid een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 1, tweede lid bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in § 3, en de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 begint opnieuw te lopen.
§ 5. Wanneer de wijzigingen die in het project werden aangebracht op initiatief van het college van burgemeester en schepenen of de gemachtigde ambtenaar niet voldoen aan de in § 4 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de vergunnende overheid bepaalt.
In dat geval, vervalt de in § 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 3.
§ 6. In afwijking van de voorgaande paragrafen, wanneer de Regering de aanvrager wenst te verzoeken om in de vergunningsaanvraag wijzigingen aan te brengen die niet voldoen aan de in § 4 bedoelde voorwaarden, weigert zij de vergunning en verzoekt ze de aanvrager om een nieuwe vergunningsaanvraag in te dienen bij de in eerste instantie bevoegde vergunnende overheid.]1
----------
(1)<ORD 2017-11-30/19, art. 168, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c1401d4044114cd1543b979d (cited by lk-35c189c4-bfe3-412e-9067-b9b62c06d464, lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financiële waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financiële waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan één van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b4d242a3bae37ff57541da2d (cited by lk-35c189c4-bfe3-412e-9067-b9b62c06d464, lk-e0c401ac-6899-438f-8c1f-a7e8315d61ec)

```text
Art. 193. Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1 ...]1 en de Regering leggen de naleving op van de bij advies van de Dienst Brandweer en Dringende Medische Hulp opgelegde voorwaarden, tenzij deze voorwaarden afbreuk doen aan het patrimoniaal belang van een onroerend goed dat beschermd is, ingeschreven is op de bewaarlijst, of waarvan de bescherming of inschrijving hangende is.
Van zodra de aan stedenbouwkundige vergunning onderworpen handelingen en werken voltooid zijn en vóór alle gebruik, brengt de Dienst Brandweer en Dringende Medische Hulp een controlebezoek dat al dan niet bezegeld wordt met een eenvormigheidsattest, tenzij het gaat om handelingen en werken die ervan zijn vrijgesteld door de Regering. (404)
----------
(1)<ORD 2009-05-14/09, art. 94, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-371f92e2ff434ace082234ce (context by lk-07b9dd7a-4908-456e-a626-19e753788037)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financi�le waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financi�le waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan ��n van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-59cd865bcd108f44ec8632ad (cited by lk-07b9dd7a-4908-456e-a626-19e753788037)

```text
Art. 193. Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1 ...]1 en de Regering leggen de naleving op van de bij advies van de Dienst Brandweer en Dringende Medische Hulp opgelegde voorwaarden, tenzij deze voorwaarden afbreuk doen aan het patrimoniaal belang van een onroerend goed dat beschermd is, ingeschreven is op de bewaarlijst, of waarvan de bescherming of inschrijving hangende is.
Van zodra de aan stedenbouwkundige vergunning onderworpen handelingen en werken voltooid zijn en v��r alle gebruik, brengt de Dienst Brandweer en Dringende Medische Hulp een controlebezoek dat al dan niet bezegeld wordt met een eenvormigheidsattest, tenzij het gaat om handelingen en werken die ervan zijn vrijgesteld door de Regering. (404)
----------
(1)<ORD 2009-05-14/09, art. 94, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-30de0b0bf12fef96722a3583 (context by lk-07b9dd7a-4908-456e-a626-19e753788037)

```text
Art. 194.� 1. [2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering weigeren de vergunning wanneer de aanvraag niet conform de voorwaarden is van een besluit van de Regering tot weigering van het instellen van de beschermingsprocedure of van een besluit van de Regering tot weigering van de bescherming van een goed dat het voorwerp uitmaakt van de aanvraag.]2
[2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering]2 kunnen de vergunning weigeren met name :
1� wanneer de Regering beslist heeft het gewestelijk bestemmingsplan [2 of het richtplan van aanleg]2 te wijzigen door, indien nodig, af te wijken van de bepalingen die men beslist heeft te wijzigen en er, voor het grondgebied waarop het goed gelegen is, geen geldend bijzonder bestemmingsplan of niet-vervallen verkavelingsvergunning bestaat;
2� wanneer zij van mening zijn dat de in de vergunningsaanvraag voorziene werken van die aard zijn dat ze de goede plaatselijke ordening in het gedrang brengen, van zodra [2 de gemeenteraad]2 beslist heeft het bijzonder bestemmingsplan te wijzigen of een bijzonder bestemmingsplan op te maken met als gevolg dat de op de vergunningsaanvraag toepasselijke verkavelingsvergunning gewijzigd of vernietigd wordt.
� 2. De op de voorgaande motieven gebaseerde weigering van vergunning vervalt :
1� [2 ...]2
2� [2 ...]2
3� in het geval bedoeld in 1� van het tweede lid van de eerste paragraaf, wanneer het nieuw plan niet in werking is getreden binnen de twee jaar vanaf de inwerkingtreding van het besluit van de Regering houdende beslissing tot wijziging ervan;
4� [2 in het geval bedoeld in het 2� van het tweede lid van de eerste paragraaf, wanneer het plan niet in werking is getreden binnen drie jaar na de beslissing van de gemeenteraad tot opmaak of wijziging van een bijzonder bestemmingsplan.]2
In dat geval is het oorspronkelijk verzoek, op aanvraag van de verzoeker, het voorwerp van een nieuwe beslissing die, in het geval van een weigering, niet meer op voormeld motief gegrond kan worden. (406)
----------
(1)<ORD 2009-05-14/09, art. 95, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 169, 025; Inwerkingtreding : 01-09-2019>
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

### brussels-planning-code-cobat-2004-recopy-2026-12 p-87e2dd8f98c214a041c34b22 (context by lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6338035900330658213df422 (cited by lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9)

```text
Art. 198. Het stedebouwkundig attest is een document dat mag aangevraagd worden vóór de stedenbouwkundige vergunning of vóór de verkavelingsvergunning en dat niet tot vrijstelling van het verkrijgen van deze vergunningen leidt. (414)
Afdeling II. - Afgifteprocedure.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-330d6e7b4749839691b8d499 (context by lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9)

```text
Art. 199. De Regering stelt de samenstelling van het aanvraagdossier en de vorm van de beslissingen inzake het stedenbouwkundig attest vast. (416)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ba07a35df2e7beff7df81491 (context by lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9, lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f)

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
Dossiernummer : 2004040935
Naar boven
Naar boven
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ea2542d610460097593de8f0 (cited by lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9, lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f)

```text
Titel
2004A31182
9 APRIL 2004. - Brussels Wetboek van Ruimtelijke Ordening (BWRO) (NOTA : Raadpleging van vroegere versies vanaf 26-05-2004 en tekstbijwerking tot 27-10-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 mei 2004
Nummer: 2004A31182
bladzijde: 40738
Dossiernummer: 2004-04-09/35
Inwerkingtreding : 5 juni 2004
Deze tekst heeft de volgende teksten gewijzigd:
1995031180 1962032904
32 gearchiveerde versies
166 uitvoeringbesluiten
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ffd356074a94e32e196a4d7b (context by lk-75a415ed-3565-4c3f-98b9-d5b948fe8da9, lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f)

```text
Inhoudstafel
TITEL I. - ALGEMENE BEPALINGEN.
HOOFDSTUK I. - Doelstellingen.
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

### brussels-planning-code-cobat-2004 p-4ac4efe40d47e88d026e4c19 (context by lk-ff385896-bfb7-4140-8e74-ac8e9560855b)

```text
Art. 204. � 1. Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering.
� 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.
Het afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.
De in � 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen. (426)
```

### brussels-planning-code-cobat-2004 p-b431338dee4f067749534853 (cited by lk-ff385896-bfb7-4140-8e74-ac8e9560855b)

```text
Art. 205.[1 � 1.]1 Wanneer de aanvraag om een stedenbouwkundig attest aan speciale regelen van openbaarmaking is onderworpen, is de vergunningsaanvraag daarvan vrijgesteld, op voorwaarde dat er geen nieuwe redenen die dergelijke maatregelen zouden rechtvaardigen, zijn ontstaan. Het advies van de overlegcommissie blijft evenwel vereist indien dat wordt voorgeschreven door een in een plan, of in een stedenbouwkundige verordening opgenomen bepaling.
[1 � 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling.
Wanneer de wijzigingen die in het project werden aangebracht tussen de afgifte van het attest en de indiening van de in het voorgaande lid bedoelde vergunningsaanvraag, vallen onder het toepassingsgebied van :
- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;
- bijlage B van onderhavig Wetboek, moet bij de vergunningsaanvraag een effectenrapport worden gevoegd overeenkomstig de artikelen 175/15 en volgende.]1
----------
(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d6b0a1409dc6339dd6fad51e (context by lk-ff385896-bfb7-4140-8e74-ac8e9560855b)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ef8db2864c0522c761c7d447 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 217.§ 1. De gevolgen van de inschrijving op de bewaarlijst volgen de goederen die tot het onroerende erfgoed behoren in welke handen ze ook overgaan.
§ 2. In geval van overdracht van een goed dat tot het onroerende erfgoed behoort [1 of verhuurd worden voor meer dan negen jaar, of bij vruchtgebruik gecreëerd onder levenden, erfpacht of recht van opstal alsook bij domaniale concessie ervan]1, moet de instrumenterende ambtenaar bij de gemeentebesturen alle informatie verzamelen met betrekking tot de eventuele inschrijving van dit goed op de bewaarlijst.
Hij maakt melding van die inschrijving in de akte die de overdracht vaststelt [1 of de verhuring op meer dan negen jaar, of het vruchtgebruik gecreëerd onder levenden, erfpacht of het ontstaan van een recht van opstal of een domaniale concessie]1.
Bij de publiciteit [1 die gepaard gaat met de verkoop van een op de bewaarlijst ingeschreven goed, de verhuring ervan voor meer dan negen jaar of bij het ontstaan van een vruchtgebruik gecreëerd onder levenden, een recht van opstal of een domaniale concessie]1, is de instrumenterende ambtenaar en eenieder die, voor eigen rekening of als tussenpersoon, verkoopt [1 of verhuurt voor meer dan negen jaar, of een recht op vruchtgebruik gecreëerd onder levenden, erfpachtrecht of recht van opstal of een domaniale concessie voorstelt]1, verplicht te vermelden dat dit onroerende erfgoed op de bewaarlijst is ingeschreven. (466)
----------
(1)<ORD 2017-11-30/19, art. 188, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5e0d85917107f5e296f7b741 (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 218. De Koninklijke Commissie voor Monumenten en Landschappen (468) moet om advies worden gevraagd alvorens de vergunningen worden afgegeven die krachtens bepalingen van wetgevende aard, vastgesteld in de aangelegenheden bedoeld in artikel 38 van de Grondwet, vereist zijn voor een goed dat behoort tot het op de bewaarlijst ingeschreven onroerende erfgoed.
Uitgezonderd de gevallen waarin dit advies reeds vereist en georganiseerd is krachtens bovengenoemde bepalingen van wetgevende aard, organiseert de regering de adviesprocedure met de duidelijke vermelding dat bij ontstentenis van een uitspraak, binnen een bepaalde termijn, de Koninklijke Commissie voor Monumenten en Landschappen geacht wordt een gunstig advies te hebben uitgebracht. (470)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b02bbde55e063ff8e93ae03d (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 219. Alle gevolgen van de inschrijving op de bewaarlijst zijn van toepassing op de tot het onroerende erfgoed behorende goederen die het voorwerp uitmaken van een procedure voor de inschrijving op de bewaarlijst, en dit voor de duur van deze procedure en vanaf de bekendmaking in het Belgisch Staatsblad van de beslissing van de Regering om deze procedure aan te vatten of vanaf de datum van kennisgeving van deze beslissing als dit vroeger gebeurde, tot het einde van deze procedure. (472)
Afdeling III. - Royering van de bewaarlijst en wijziging van de behoudsvoorwaarden.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5449e72d52f920338614885a (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 230.Het beschermingsbesluit wordt tegelijk gezonden aan het Belgisch Staatsblad en [1 aan het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1. Het wordt bindend de dag waarop het bij wege van vermelding wordt bekendgemaakt in het Belgisch Staatsblad.
Ten aanzien van de overheden en personen bedoeld in artikel 229, § 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat.
Het plan tot afbakening van de vrijwaringszone wordt in het Belgisch Staatsblad bekendgemaakt. Dit geldt eveneens voor het plan tot afbakening van het geheel, van het landschap of van de archeologische vindplaats. (508)
----------
(1)<ORD 2018-03-01/09, art. 11, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen van de bescherming.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-50df5124090cfdcdbfbd5abc (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 231. De artikelen 214, 217 en 218 zijn van toepassing op de gevolgen van de bescherming. (510)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-33dc4297ba43871e95dd36e1 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 232. Het is verboden :
1° een goed dat behoort tot het beschermde onroerende erfgoed gedeeltelijk of volledig af te breken;
2° een dergelijk goed te gebruiken of het gebruik ervan zodanig te wijzigen dat het zijn waarde verliest volgens de maatstaven bepaald in artikel 206, 1°;
3° in een dergelijk goed werkzaamheden uit te voeren zonder rekening te houden met bijzondere behoudsvoorwaarden;
4° een goed dat behoort tot het beschermd onroerend erfgoed gedeeltelijk of volledig te verplaatsen, tenzij de materiële vrijwaring van het goed dit absoluut vereist en op voorwaarde dat de nodige garanties voor de afbraak, het overbrengen en de wederopbouw ervan op een geschikte plaats genomen zijn.
[1 De Regering kan evenwel de gedeeltelijke afbraak van een beschermde archeologische vindplaats toestaan binnen de perken die noodzakelijk zijn voor de opgravingen die op deze plaats uitgevoerd dienen te worden.]1 (512)
----------
(1)<ORD 2009-05-14/09, art. 109, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f634e3e557a719a703402779 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 220. § 1. Indien vaststaat dat nieuwe omstandigheden sedert de datum van het besluit dat het goed inschrijft op de bewaarlijst de waarde van het goed dat tot het onroerende erfgoed behoort, verminderen volgens de maatstaven vastgesteld in artikel 206, 1°, kan de Regering, na gunstig advies van de Koninklijke Commissie voor Monumenten en Landschappen (474), een goed behorend tot het onroerende erfgoed van de bewaarlijst royeren of de bijzondere behoudsvoorwaarden waaraan het goed gebonden is, wijzigen.
De Regering stelt de procedure in hetzij op eigen initiatief, hetzij op voorstel van de Koninklijke Commissie voor Monumenten en Landschappen (476), hetzij op aanvraag van :
1° het college van burgemeester en schepenen van de gemeente waar het goed gelegen is;
2° een vereniging zonder winstoogmerk die de handtekening verzameld heeft van honderd vijftig personen die ten minste achttien jaar oud zijn en hun woonplaats hebben in het Gewest. Deze vereniging moet het behoud van het erfgoed tot doel hebben en haar statuten moeten ten minste drie jaar voordien in het Belgisch Staatsblad bekendgemaakt zijn;
3° de eigenaar, wanneer hem een stedenbouwkundige of stedebouwkundig attest geweigerd is louter omdat zijn goed is ingeschreven op de bewaarlijst en aan bijzondere behoudsvoorwaarden gebonden is.
§ 2. De aanvraag tot royering van de bewaarlijst of tot wijziging van de bijzondere behoudsvoorwaarden wordt onderzocht volgens de vormen en procedures voorzien voor de inschrijving op de bewaarlijst.
§ 3. De in § 1, tweede lid, bedoelde overheden en personen aan wie de royering of de wijziging van de voorwaarden inzake behoud werd geweigerd, mogen geen nieuwe aanvraag indienen betreffende hetzelfde goed dat tot het onroerende erfgoed behoort, tenzij andere nieuwe omstandigheden zich voorgedaan hebben.
§ 4. Het tot het onroerende erfgoed behorende goed dat van de lijst geroyeerd werd blijft ingeschreven in de inventaris. (478)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2be0e752327bc1879ea58558 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
Art. 235. Het goed behorende tot het beschermde onroerende erfgoed wordt automatisch opgenomen in de inventaris van het onroerend erfgoed. (518)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e0af9477a16e33c68affd5b9 (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 236. Alle gevolgen van de bescherming gelden voor de goederen die behoren tot het onroerende erfgoed waarvoor een beschermingsprocedure aan de gang is, tijdens de duur van die procedure en te rekenen vanaf de bekendmaking in het Belgisch Staatsblad van het besluit tot het instellen van de beschermingsprocedure of de kennisgeving ervan aan de eigenaar, indien deze eraan voorafgaat. (520)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f1bd254ea3209e9ccec96720 (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 237.§ 1. In de vrijwaringszone bedoeld in artikel 228 zijn alle handelingen en werkzaamheden, die van die aard zijn dat ze het uitzicht op het goed dat tot het onroerende erfgoed behoort, of vanaf dat goed wijzigen, gebonden aan het advies van de Koninklijke Commissie voor Monumenten en Landschappen, evenals aan het advies van de overlegcommissie.
§ 2. De Regering kan, na het advies van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen, de lijst vaststellen van de handelingen en werken die, wegens hun gering omvang [1 of het gebrek aan relevantie van deze vereiste voor de beschouwde handelingen en werken]1, geen advies van de Koninklijke Commissie voor Monumenten en Landschappen vereisen.
De handelingen en werken die zijn vrijgesteld van het voorafgaand advies van de Koninklijke Commissie voor Monumenten en Landschappen, zijn eveneens vrijgesteld van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie. (522)
----------
(1)<ORD 2017-11-30/19, art. 193, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d0eba18ae3ff0f073948c471 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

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

### brussels-planning-code-cobat-2004-recopy-2026-12 p-29201f2b12cd9975d529ee4f (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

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

### brussels-planning-code-cobat-2004-recopy-2026-12 p-005e7a01954ee91d154b0028 (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0e606b3cfe7f234ee518b7 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 123/1. [1 Behalve in de veronderstellingen waar het Wetboek deze bevoegdheid overdraagt aan een andere overheid, levert het college van burgemeester en schepenen de stedenbouwkundige vergunning af.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. [1 - De gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ed8679f4b90e192ed02150e1 (cited by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 123/2.[1 § 1. In de volgende gevallen levert de gemachtigde ambtenaar de stedenbouwkundige vergunning af :
1° wanneer zij volledig of gedeeltelijk wordt aangevraagd door een door de Regering aangewezen publiekrechtelijk rechtspersoon, op voorwaarde dat de handelingen en werken in rechtstreeks verband staan met de uitoefening van zijn opdrachten;
2° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op handelingen en werken van openbaar nut, bepaald door de Regering;
3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming. In deze veronderstelling wordt de vergunningsaanvraag onderzocht en is ze het voorwerp van een beslissing genomen door de gemachtigde ambtenaar voor het erfgoed, beoogd in artikel 5, lid 1;
4° wanneer zij in totaliteit of voor een gedeelte een in de inventaris opgenomen niet-uitgebate bedrijfsruimte betreft;
5° wanneer zij betrekking heeft op handelingen en werken die onderworpen zijn aan de effectenbeoordeling volgens dit Wetboek, of die deel uitmaken van een gemengd project overeenkomstig artikel 176/1[2 ;]2
[2 6° wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2
§ 2. De gemachtigde ambtenaar levert de verkavelingsvergunning af.
§ 3. Indien het college van burgemeester en schepenen, dat bevoegd is krachtens artikel 123/1, geen uitspraak doet binnen de aan dat college toegekende termijn, geeft de gemachtigde ambtenaar de vergunning af in uitvoering van artikel 156/1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 2, 032; Inwerkingtreding : 20-08-2026>
Afdeling III. [1 - De Regering.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e1c912297a0209db010d0f21 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143, lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 123/3. [1 De Regering is bevoegd om de stedenbouwkundige en de verkavelingsvergunningen af te leveren in beroep.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK III. - Indiening en behandeling van de vergunningsaanvragen en beroepen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-cdbf8898f370633049a6a5f7 (context by lk-61de9549-5bdc-4fb6-9d71-2c97bbce6143)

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

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5c92ce64cef171a2218f6d86 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9749a58b754ce73a6f3aaa39 (cited by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b9d64b0f4581d5906ce4d5b8 (context by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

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

### brussels-planning-code-cobat-2004-recopy-2026-12 p-64f96c328452505fd58f69a2 (cited by lk-d1debbad-1d85-4564-8893-8d95e5736f30)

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

### constitutional-court-2025-115 p-b9604698bf1afeaacebbe95b (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
doet aan de rechten van een bepaalde bevolkingscategorie.
B.11.4. Rekening houdend met die elementen, blijkt niet dat het argument dat is afgeleid
uit de bescherming van de gezinnen met een laag inkomen de aanzienlijke achteruitgang kan
verantwoorden van het beschermingsniveau van het recht op gezondheid en van het recht op
een gezond leefmilieu die de bestreden veralgemeende maatregel met zich meebrengt.
B.12. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
met name van de context van het er bestaande drukke wegverkeer, en bij ontstentenis van een
verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu op zich niet verantwoorden. Het is overigens niet aangetoond dat het niet
uitstellen van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een
economische afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van
pendelaars zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt
getroffen, doet daaraan geen afbreuk.
B.13. In het beperkte kader van het onderzoek waartoe het Hof vermag over te gaan bij de
behandeling van de vordering tot schorsing, dient het middel dat is afgeleid uit de schending
van artikel 23 van de Grondwet als ernstig te worden beschouwd in de zin van artikel 20, 1°,
van de bijzondere wet van 6 januari 1989.
B.14. Daar is voldaan aan de twee in artikel 20, 1°, van de bijzondere wet van 6 januari
```

### constitutional-court-2025-115 p-ef1129257c2a4cb844ac767e (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
1989 voorgeschreven grondvoorwaarden om tot de schorsing te kunnen besluiten, dient deze te
worden bevolen.
ECLI:BE:GHCC:2025:ARR.115
22
Om die redenen,
het Hof
schorst de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025 « tot
wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 september 2025.
De griffier, De voorzitter,
Nicolas Dupont Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.115
```

### constitutional-court-2025-115 p-1abbf3ac6e8423684d63b527 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
B.8.2. Artikel 23 van de Grondwet bepaalt dat ieder het recht heeft om een menswaardig
leven te leiden. Daartoe waarborgen de onderscheiden wetgevers, rekening houdend met de
overeenkomstige plichten, de economische, sociale en culturele rechten, waarvan ze de
voorwaarden voor de uitoefening bepalen. Artikel 23 van de Grondwet bepaalt niet wat die
rechten, waarvan enkel het beginsel wordt uitgedrukt, impliceren, waarbij elke wetgever ermee
is belast die rechten te waarborgen, overeenkomstig het tweede lid van dat artikel, rekening
houdend met de overeenkomstige plichten.
B.8.3. Artikel 23, derde lid, 2° en 4°, van de Grondwet draagt de bevoegde wetgevers op
om het recht op bescherming van de gezondheid en het recht op de bescherming van een gezond
ECLI:BE:GHCC:2025:ARR.115
16
leefmilieu te waarborgen. Ter bescherming van de menselijke gezondheid en het leefmilieu, is
het van bijzonder belang dat de uitstoot van schadelijke luchtverontreinigende stoffen wordt
vermeden, voorkomen of verminderd.
B.8.4. Artikel 23 van de Grondwet bevat een standstill-verplichting die eraan in de weg
staat dat de bevoegde wetgever het beschermingsniveau dat wordt geboden door de van
toepassing zijnde wetgeving, in aanzienlijke mate vermindert zonder redelijke verantwoording.
B.9.1. Zoals in B.1.5 is vermeld, is de toepasselijke versie van artikel 3.2.16 van het
Brussels Wetboek van Lucht, Klimaat en Energiebeheersing bij de aanneming van de bestreden
ordonnantie, de versie die ten uitvoer was gelegd bij artikel 5 van het besluit van 25 januari
```

### constitutional-court-2025-115 p-74414279c0b51514fc5b119a (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
2018, zoals vervangen bij het besluit van 30 juni 2022, dat meer in het bijzonder het tijdschema
omvat dat is vastgesteld in de tabel van artikel 5, § 1, 3°, die in werking is getreden op 1 januari
2025. Dat tijdschema voorziet erin dat enkel de volgende categorieën van voertuigen in de lage-
emissiezone zijn toegelaten : M1, N1-I, N1-II, N1-III en M2 (Diesel minimum Euro 6, Benzine,
LPG, CNG minimum Euro 3); M3 van klasse I, II, en A, M3 van klasse III en B, N2 en N3
(Diesel minimum Euro VI, Benzine, LPG, CNG minimum Euro III); L1, L2 (Benzine, LPG,
CNG minimum Euro 5); L3, L4 en L5 (Benzine, LPG, CNG minimum Euro 3). De lage-
emissiezone in het algemeen, en het voormelde tijdschema in het bijzonder, zijn gebaseerd op
de positieve effecten ervan op de vermindering van de broeikasgasemissies, die bijdraagt tot
een doeltreffende bescherming van het leefmilieu en van het klimaat en tot de verbetering van
de luchtkwaliteit.
In tegenstelling tot wat de voorzitter van het Brussels Hoofdstedelijk Parlement aanvoert,
kan die inwerkingtreding niet worden betwist, niettegenstaande de bedoeling waarop de
ordonnantie van 17 oktober 2024 steunt en het feit dat de administratie feitelijk de verkeerde
wetgeving heeft toegepast. De zin van een wetsbepaling kan immers niet worden omgebogen
door verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan op de
duidelijke tekst van die bepaling.
B.9.2. Met de bestreden ordonnantie worden bepaalde voertuigen die niet in de lage-
emissiezone mochten rondrijden op 1 januari 2025, opnieuw tot die zone toegelaten, met
terugwerkende kracht tot die datum, tot 31 december 2026. Het gaat met name om Euro 5-
```

### constitutional-court-2025-115 p-b9806dd2968d24968255078b (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
dieselvoertuigen (ingeschreven tussen 1 januari 2011 en 31 augustus 2015) en Euro 2-benzine-,
ECLI:BE:GHCC:2025:ARR.115
17
LPG- en CNG-voertuigen (ingeschreven tussen 1 januari 1997 en 31 december 2000). Zoals de
Raad van State heeft opgemerkt, vermindert de Brusselse ordonnantiegever, door een dergelijk
uitstel, het beschermingsniveau van het recht op gezondheid en van het recht op een gezond
leefmilieu.
B.10.1. De bescherming van het leefmilieu en de gezondheid vormt een belangrijke
maatschappelijke bekommernis. In dat opzicht passen de normen met betrekking tot de
luchtkwaliteit in een internationale context. Op Europees niveau is de toepasselijke norm de
richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 « betreffende de
luchtkwaliteit en schonere lucht voor Europa », gewijzigd en vervolgens herschikt bij de
richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024
« betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking) » (hierna : de
richtlijn van 23 oktober 2024). De aanhef van die richtlijn vermeldt dat « de Commissie zich
ertoe [heeft] verbonden om de luchtkwaliteit verder te verbeteren en de luchtkwaliteitsnormen
van de Unie beter op de aanbevelingen van de Wereldgezondheidsorganisatie (WHO) af te
stemmen ». De WHO publiceert immers regelmatig richtsnoeren met betrekking tot de
luchtkwaliteit met als hoofddoel « luchtkwaliteitsniveaus voor te leggen die zijn vastgesteld op
basis van gezondheid en uitgedrukt in korte- of langetermijnconcentraties [...] en die worden
```

### constitutional-court-2025-115 p-ae0af05f60a9316e567e5e1f (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
bestaande waarborgniveau dat moet worden afgezet tegenover het waarborgniveau dat het
voorgelegde voorstel biedt, is bepaald in artikel 5, § 1, van het LEZ-besluit dat een ‘ zero-
emissie transitie ’ invoert door het geleidelijk of gefaseerd verstrengen van de toegangscriteria
voor de periode 2025-2035 om te komen tot een volledig verbod van diesel en
benzine/CNG/LPG voor bepaalde categorieën van voertuigen. Door het uitstel van de
inwerkingtreding van de volgende fase van de lage-emissiezone zorgt de ordonnantiegever voor
een achteruitgang in de bescherming van het recht op bescherming van de gezondheid en het
recht van de bescherming van een gezond leefmilieu.
Het strekt tot aanbeveling de toelichting van het voorstel aan te vullen met een beschrijving
van de omvang van de achteruitgang die het voorstel bewerkstelligt, en, voor het geval er sprake
is van een aanzienlijke achteruitgang ten opzichte van de bestaande wetgeving, met een
redelijke verantwoording daarvoor.
6.2. Ook moet rekening gehouden worden met het feit dat het Brusselse Hoofdstedelijke
Gewest in ieder geval gehouden blijft om te voldoen aan de supranationale verplichtingen op
het vlak van de bescherming van de luchtkwaliteit en de strijd tegen klimaatverandering, zoals
die onder meer voortvloeien uit richtlijn 2008/50/EG van het Europees Parlement en de Raad
van 21 mei 2008 ‘ betreffende de luchtkwaliteit en schonere lucht voor Europa ’ en
verordening (EU) 2021/1119 van het Europees Parlement en de Raad van 30 juni 2021 ‘ tot
vaststelling van een kader voor de verwezenlijking van klimaatneutraliteit, en tot wijziging van
Verordening (EG) nr. 401/2009 en Verordening (EU) 2018/1999 (“ Europese klimaatwet ”) ’.
```

### constitutional-court-2025-115 p-848737e7de9143a25a85f6f6 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Het strekt dan ook tot aanbeveling niet alleen te verantwoorden waarom de geplande fase
met ingang van 2025 wordt uitgesteld, maar ook toe te lichten op welke manier de daarmee
beoogde vooruitgang in de luchtkwaliteit en reductie van broeikasemissies alsnog bereikt kan
worden met andere maatregelen » (pp. 6-7).
ECLI:BE:GHCC:2025:ARR.115
13
Ten aanzien van de voorwaarden van de schorsing
B.3. Naar luid van artikel 20, 1°, van de bijzondere wet van 6 januari 1989 op het
Grondwettelijk Hof (hierna : de bijzondere wet van 6 januari 1989) dient aan twee voorwaarden
te zijn voldaan opdat tot schorsing kan worden besloten :
- de middelen die worden aangevoerd moeten ernstig zijn;
- de onmiddellijke uitvoering van de bestreden maatregel moet een moeilijk te herstellen
ernstig nadeel kunnen berokkenen.
Daar de twee voorwaarden cumulatief zijn, leidt de vaststelling dat één van die
voorwaarden niet is vervuld tot verwerping van de vordering tot schorsing.
Wat betreft het risico van een moeilijk te herstellen ernstig nadeel
B.4.1. Wat het risico van een moeilijk te herstellen ernstig nadeel betreft, moet een
schorsing van een wetsbepaling door het Hof kunnen voorkomen dat voor de verzoekende partij
door de onmiddellijke toepassing van de bestreden norm een ernstig nadeel zou ontstaan dat bij
een eventuele vernietiging van die norm niet of nog moeilijk zou kunnen worden hersteld.
```

### constitutional-court-2025-115 p-ba5eb31563d4e1dd9f135686 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
B.4.2. Uit artikel 22 van de bijzondere wet van 6 januari 1989 blijkt dat, om te voldoen
aan de tweede voorwaarde van artikel 20, 1°, van die wet, de persoon die een vordering tot
schorsing instelt, in zijn verzoekschrift concrete en precieze feiten moet uiteenzetten waaruit
voldoende blijkt dat de onmiddellijke toepassing van de bepaling waarvan hij de vernietiging
vordert, hem een moeilijk te herstellen ernstig nadeel kan berokkenen.
Die persoon moet met name het bestaan van het risico van een nadeel, de ernst en de
moeilijk te herstellen aard ervan en het verband tussen dat risico en de toepassing van de
bestreden bepaling aantonen.
ECLI:BE:GHCC:2025:ARR.115
14
B.5.1. Een van de verzoekende partijen, T.J., is een minderjarige die lijdt aan chronische
astma en allergieën. Zij voert aan dat het uitstel met twee jaar van de fase 2025 van de lage-
emissiezone haar ernstige gezondheidsproblemen kan verergeren en het aantal
ziekenhuisopnames en zware medicamenteuze behandelingen die zij al ondergaat, kan doen
toenemen, aangezien de pathologieën waaraan zij lijdt sterk verband houden met
luchtverontreiniging.
B.5.2. Uit het bij het verzoekschrift gevoegde medisch verslag blijkt dat de door T.J.
aangevoerde pathologieën zijn aangetoond. Tal van wetenschappelijke studies tonen aan dat
kinderen een kwetsbare groep vormen die vatbaar is voor de effecten van luchtverontreiniging.
(Sciensano, « Determinanten van Gezondheid: Luchtkwaliteit, Health Status Report »,
```

### constitutional-court-2025-115 p-0044d4165e5e12f33d3c25f9 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
2024, p. 78). Er wordt ook niet verduidelijkt hoeveel het werkelijk kost om van een niet-
toegelaten voertuig over te gaan naar een voertuig dat volgens het oorspronkelijke tijdschema
in de lage-emissiezone is toegelaten. Uit niets blijkt dat de aankoop van een
tweedehandsvoertuig dat enkele jaren nieuwer is dan het oudere voertuig, waarin reeds in 2018
en meer nog in 2022 kon worden voorzien, de door de ordonnantiegever aangevoerde
belangrijke hindernis vormt. Die bewering geldt des te meer voor zelfstandigen, die fiscale
stimuli ter zake genieten. Ten slotte, zoals de verzoekende partij opmerkt, liet de geldende
regeling reeds een zekere flexibiliteit toe voor de gebruikers die het meest afhankelijk zijn van
hun voertuig.
B.11.3. Zoals de verzoekende partijen opmerken en zoals uit tal van studies blijkt, met
name uit een studie van het voormelde Observatorium, is de beoogde bevolkingscategorie
overigens eveneens de categorie die het meest kwetsbaar is voor luchtverontreiniging en de
eruit voortvloeiende gezondheidsproblemen. In dat verband is het door de bestreden maatregel
ingevoerde uitstel algemeen en niet doelgericht. Een groot aantal personen kan bijgevolg
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de opeenvolging van
gezondheids-, energie- en inflatiecrises op zich die wanverhouding niet verantwoorden. Ook
ECLI:BE:GHCC:2025:ARR.115
21
het draagvlak bij de bevolking kan geen verantwoording bieden voor een maatregel die afbreuk
```

### constitutional-court-2025-115 p-2a0cea71dfd73dce31d2a3d0 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
hebben om naar het werk te rijden, en dan in het bijzonder voor de inwoners van de stadsrand
waar de verbindingen met het openbaar vervoer minder goed zijn.
Daardoor kan de volgende fase van de LEZ leiden tot sociale uitsluiting en mensen
economisch kwetsbaar maken, omdat ze niet langer zelf vrij zullen kunnen kiezen hoe ze zich
verplaatsen, maar ze ertoe genoopt zullen zijn hun keuze te laten afhangen van externe en/of
maatschappelijke factoren (voornamelijk sociaal-economisch profiel, leeftijd, handicap,
zorgbehoevendheid en aanwezigheid van kinderen in het gezin, maar ook het algemene
vervoersaanbod, ruimtelijke ordening, werkplek (bijvoorbeeld in de rand), werkuren, financiële
middelen van het gezin, woonkosten en de mate waarin die samenhangen met de
verplaatsingsafstand, gezondheid enzovoort).
Gezinnen met een laag inkomen beschikken doorgaans het minst vaak over een
motorvoertuig, maar tegelijk worden net zij het meest getroffen door de inwerkingtreding van
de nieuwe fase, aangezien zij meestal een oud voertuig bezitten en de grootste moeite
ondervinden om het te vervangen.
Door de toegang voor die voertuigen te beperken, zullen bijgevolg op de eerste plaats
gezinnen met een laag inkomen en eenoudergezinnen worden benadeeld die zich geen ander
voertuig kunnen veroorloven.
Er dient op gewezen dat tal van Brusselse gezinnen economisch zwaar hebben geleden
onder de opeenvolgende crisissen van de voorbije jaren (corona- en energiecrisis) en dat de
huidige werkelijkheid er dus anders uitziet dan in 2018.
```

### constitutional-court-2025-115 p-fa947e697992a8e8dd648408 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
2.2. Een inwerkingtreding op 1 januari 2025 zal grote economische en maatschappelijke
gevolgen hebben.
De hoge aankoopprijs van een nieuw voertuig zou wel eens negatief kunnen doorwegen
voor allerlei werkende mensen die een eigen voertuig nodig hebben om hun beroep te kunnen
uitoefenen. Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals
thuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder
kwetsbaar. Deze mensen moeten zich vaak met grote regelmaat en op wisselende tijdstippen
verplaatsen, wat het voor hen weinig praktisch of zelfs onmogelijk maakt om het openbaar
vervoer te gebruiken. Niet al deze beroepsbeoefenaars hebben echter voldoende financiële
middelen om hun voertuig te vervangen door een exemplaar dat voldoet aan de normen.
Wanneer ze zich geen aangepast voertuig kunnen aanschaffen, dreigen ze terecht te komen in
een situatie waarin ze niet in staat zijn hun beroep verder uit te oefenen, wat niet alleen een
weerslag zou hebben op hun inkomen, maar ook op de kwaliteit van de dienstverlening aan de
bevolking en op het economische weefsel van het gewest in het algemeen.
2.3 Door de inwerkingtreding uit te stellen, moet het mogelijk worden gemaakt samen te
werken met de andere gewesten en te voorkomen dat het gewest economisch wordt
afgezonderd
In de Belgische context is het essentieel om rekening te houden met de beslissingen van de
andere gewesten in verband met lage-emissiezones (LEZ).
Vlaanderen heeft besloten om de volgende fase van de Vlaamse LEZ uit te stellen, terwijl
```

### constitutional-court-2025-115 p-960652c733b00668b10c3222 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Wallonië zijn plannen voor een LEZ heeft ingetrokken. Door vast te houden aan de
ECLI:BE:GHCC:2025:ARR.115
20
vooropgestelde deadline van 31 december 2024 en zo het tegenovergestelde te doen van de
aanpassingen die Vlaanderen en Wallonië hebben doorgevoerd, dreigt de hoofdstad voortaan
economisch geïsoleerd te raken, met alle nadelige gevolgen vandien voor haar economische
weefsel en algemene aantrekkingskracht. De voorgestelde herziening moet het pad effenen om
intenser overleg te plegen over de volgende fasen en beter samen te werken met de andere
gewesten om de uitvoeringstermijnen zo goed mogelijk op elkaar af te stemmen » (Parl. St.,
Brussels Hoofdstedelijk Parlement, G.Z. 2024, A-10/1, pp. 3-4).
B.11.2. Uit de voormelde parlementaire voorbereiding blijkt dat de ordonnantiegever het
uitstel van fase 2025 van de lage-emissiezone die op 1 januari van hetzelfde jaar in werking is
getreden, wil verantwoorden door te verwijzen naar de situatie van de gezinnen met een laag
inkomen en van bepaalde beroepsbeoefenaars. De ordonnantiegever voert echter geen
elementen aan die de bewering staven volgens welke de te beschermen bevolkingscategorie in
werkelijkheid meestal de oudste voertuigen bezit. In dat verband geeft het door de
tussenkomende partij aangevoerde cijfer van 35 000 mogelijk betrokken wagens geen antwoord
op de vraag wie de eigenaars van die wagens zijn. Een dergelijke bewering lijkt daarentegen in
strijd met de conclusies van een verslag van het Observatorium voor Gezondheid en Welzijn
van Brussel-Hoofdstad (Vivalis Brussel, Gezondheidsindicatoren van het Brussels Gewest,
```

### constitutional-court-special-act-1989-01-06 p-27a60c693ce915afcc55ca46 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Art. 23. Onverminderd de bepalingen van de artikelen 70 tot 73 , doet het Hof onverwijld uitspraak op de vordering bij een met redenen omkleed arrest, na de partijen te hebben gehoord.
```

### constitutional-court-special-act-1989-01-06 p-ac4c02f8947a9fc05243bcc2 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Art. 24. Het arrest dat de schorsing beveelt, wordt in het Nederlands, in het Frans en in het Duits gesteld. Ten verzoeke van de griffier wordt het binnen vijf dagen na de uitspraak (in zijn geheel of bij uittreksel) in het Belgisch Staatsblad bekendgemaakt. <W 2003-03-09/47, art. 8, 006; Inwerkingtreding : 21-04-2003>
Het heeft gevolg vanaf de dag van zijn bekendmaking.
```

### constitutional-court-special-act-1989-01-06 p-72cf2204ec8fe90189ec36f0 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Art. 25. Het Hof wijst zijn arrest op de hoofdvordering binnen drie maanden na de uitspraak van het arrest dat de schorsing beveelt. De termijn kan niet worden verlengd.
Indien het arrest op de hoofdvordering niet gewezen is binnen die termijn, houdt de schorsing onmiddellijk op gevolg te hebben.
Afdeling IV. - [1 Beroepen tegen beslissingen van de Controlecommissie inzake de controle van de verkiezingsuitgaven voor de verkiezing van de Kamer van volksvertegenwoordigers]1
----------
(1)<Ingevoegd bij W 2014-01-06/47, art. 2, 011; Inwerkingtreding : 25-05-2014>
```

### brussels-lez-ordinance-2025-03-21 p-b218540c683a6283251cb8f2 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40, lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Handtekening
Kondigen deze ordonnantie af, bevelen dat ze in het Belgisch Staatsblad zal worden bekendgemaakt.
Brussel, 21 maart 2025.
De Minister-President van de Brusselse Hoofdstedelijke Regering, belast met Territoriale Ontwikkeling en Stadsvernieuwing, Toerisme, de promotie van het Imago van Brussel en Biculturele zaken van gewestelijk belang,
R. VERVOORT
De Minister van de Brusselse Hoofdstedelijke Regering, belast met Mobiliteit, Openbare Werken en Verkeersveiligheid,
E. VAN DEN BRANDT
De Minister van de Brusselse Hoofdstedelijke Regering, belast met Klimaattransitie, Leefmilieu, Energie en Participatieve Democratie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering, belast met Financiën, Begroting, Openbaar Ambt, de Promotie van Meertaligheid en van het Imago van Brussel,
S. GATZ
De Minister van de Brusselse Hoofdstedelijke Regering,
belast met Werk en Beroepsopleiding, Digitalisering en de Plaatselijke Besturen,
B. CLERFAYT
```

### brussels-lez-ordinance-2025-03-21 p-ffb3db71292e218e228cca60 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40, lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Wijziging(en)
Arrest Grondwettelijk Hof van 11-12-2025 gepubliceerd op 30-01-2026
Arrest Grondwettelijk Hof van 11-09-2025 gepubliceerd op 16-09-2025
Gewijzigd artikel :1-3
VERNIETIGD DOOR
```

### brussels-lez-ordinance-2025-03-21 p-9f91352cb13d910475d73183 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40, lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Links
https://www.ejustice.just.fgov.be/eli/ordonnantie/2025/03/21/2025002542/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### constitutional-court-special-act-1989-01-06 p-0d1ab8839847f8de1b15b9db (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Art. 25bis. [1 Het Hof doet, bij wege van arrest, uitspraak over de beroepen tot vernietiging wegens schending van hetzij substantiële, hetzij op straffe van nietigheid voorgeschreven vormen, overschrijding of afwending van macht, ingesteld tegen de beslissingen van de Controlecommissie bedoeld in artikel 14/1 van de wet van 4 juli 1989 betreffende de beperking en de controle van de verkiezingsuitgaven voor de verkiezing van de Kamer van volksvertegenwoordigers, de financiering en de open boekhouding van de politieke partijen.
In het kader van het onderzoek van dit beroep beschikt het Hof over de hem in artikel 26, § § 1 en 1bis, toegekende bevoegdheden. ]1
----------
(1)<Ingevoegd bij W 2014-01-06/47, art. 3, 011; Inwerkingtreding : 25-05-2014>
```

### constitutional-court-special-act-1989-01-06 p-c3615120f92e2778333bf984 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40, lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 8.Indien het beroep gegrond is, vernietigt het [1 Grondwettelijk Hof]1 geheel of ten dele de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep is gericht. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
[2 Indien het Hof een decreet of een in artikel 134 van de Grondwet bedoelde regel, die overeenkomstig artikel 92bis/1 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen werd aangenomen, geheel of gedeeltelijk vernietigt, vernietigt het ook de overeenstemmende bepalingen die in het decreet of de decreten, of de regel of regels als bedoeld in artikel 134 van de Grondwet, voorkomen die gelijktijdig werd(en) aangenomen.]2
Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt.
----------
(1)<W 2010-02-21/01, art. 9, 009; Inwerkingtreding : 08-03-2010>
(2)<W 2014-01-06/52, art. 4, 010; Inwerkingtreding : 10-02-2014>
Afdeling II. - Gevolgen van de vernietigingsarresten.
```

### constitutional-court-special-act-1989-01-06 p-5e8ce41780f34ff015886051 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40, lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 9. § 1. De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad.
§ 2. De door het [1 Grondwettelijk Hof]1 gewezen arresten waarbij beroepen tot vernietiging verworpen worden, zijn bindend voor de rechtscolleges wat de door die arresten beslechte rechtspunten betreft.
----------
(1)<W 2010-02-21/01, art. 10, 009; Inwerkingtreding : 08-03-2010>
```

### constitutional-court-special-act-1989-01-06 p-ba12bfa95c182f776ff21336 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40, lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 10.De in kracht van gewijsde gegane beslissing van een strafgerecht kan, in zoverre zij gegrond is op een bepaling van een wet, een decreet of een in (artikel 134 van de Grondwet) bedoelde regel die vervolgens door het [1 Grondwettelijk Hof]1 is vernietigd, of op een verordening ter uitvoering van zodanige wet, decreet of in (artikel 134 van de Grondwet) bedoelde regel, geheel of ten dele worden ingetrokken door het gerecht dat die beslissing heeft gewezen. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
----------
(1)<W 2010-02-21/01, art. 11, 009; Inwerkingtreding : 08-03-2010>
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-ee1cc3c310caaa96f0602bce (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 ».
B.2.1. De parlementaire voorbereiding van de bestreden ordonnantie vermeldt :
« Door de goedkeuring van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027, heeft het parlement reeds de wens geuit om de inwerkingtreding van de nieuwe
fase van de lage-emissiezone uit te stellen.
Deze ordonnantie voegde met name een zesde paragraaf toe aan artikel 3.2.16 van het
BWLKE [Brussels Wetboek van Lucht, Klimaat en Energiebeheersing], die tot doel had om de
inwerkingtreding van de volgende fase van de LEZ uit te stellen van 1 januari 2025 naar
1 januari 2027.
Het is evenwel gebleken dat deze nieuwe zesde paragraaf van artikel 3.2.16 van het
BWLKE die intentie, vanuit juridisch oogpunt, niet duidelijk genoeg vertaalde.
Om alle twijfels of interpretaties met betrekking tot het uitstel van de volgende fase van de
LEZ te voorkomen en om de in de pers aangekondigde gerechtelijke betwistingen hieromtrent
te voorkomen, wordt artikel 3.2.16, § 6, van het BWLKE aangepast.
Deze aanpassing zal, met terugwerkende kracht, in werking treden op 1 januari 2025, de
datum van de inwerkingtreding van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027.
De wil van de wetgever om de volgende fase van de LEZ uit te stellen werd duidelijk
```

### constitutional-court-2025-174 p-2352f17391c74f369ea3e84b (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
uitgedrukt in de voorbereidende werkzaamheden en deze werd ook via de pers aangekondigd
op het moment van de goedkeuring van deze ordonnantie. Het is ook op deze manier dat de
betrokken administraties de ordonnantie hebben geïnterpreteerd. Zij zijn overgegaan tot de
aanpassing van hun communicatie, gedrag en planning. Ook de burgers werden in die zin
geïnformeerd.
ECLI:BE:GHCC:2025:ARR.174
14
Dit voorstel van ordonnantie beoogt dan ook om de rechtszekerheid te garanderen vanaf
1 januari 2025 » (Parl. St., Brussels Hoofdstedelijk Parlement, 2024-2025, A-79/1, p. 2).
B.2.2. In haar advies nr. 77.511/1 van 28 februari 2025 heeft de afdeling wetgeving van
de Raad van State opgemerkt :
« Zelfs wanneer men zich op het standpunt zou stellen dat het relevante tijdstip voor het
beoordelen van de standstill-verplichting zich zou situeren bij de aanname van de ordonnantie
van 17 oktober 2024, mag, anders dan lijkt te worden aangevoerd in de toelichting bij het
voorstel dat daartoe leidde, uit het feit dat de uitgestelde beperkingen nog niet van toepassing
waren, niet worden afgeleid dat er geen achteruitgang in het beschermingsniveau zou kunnen
zijn. Teneinde de inachtneming van de in artikel 23 van de Grondwet vervatte standstill-
verplichting te toetsen, dient rekening te worden gehouden met de eventuele achteruitgang die
zou worden waargenomen tussen het waarborgniveau dat werd geboden door de regelgeving
vóór de wijzigingen en het waarborgniveau dat wordt geboden na diezelfde wijzigingen. Het
```

### constitutional-court-2025-174 p-24597d4f0198aaf6dcc52e61 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Die rechten omvatten inzonderheid :
[…]
2° het recht op […] bescherming van de gezondheid […];
[…]
4° het recht op de bescherming van een gezond leefmilieu;
[…] ».
B.5.2. Artikel 23 van de Grondwet bepaalt dat ieder het recht heeft om een menswaardig
leven te leiden. Daartoe waarborgen de onderscheiden wetgevers, rekening houdend met de
overeenkomstige plichten, de economische, sociale en culturele rechten, waarvan ze de
voorwaarden voor de uitoefening bepalen. Artikel 23 van de Grondwet bepaalt niet wat die
rechten, waarvan enkel het beginsel wordt uitgedrukt, impliceren, waarbij elke wetgever ermee
is belast die rechten te waarborgen, overeenkomstig het tweede lid van dat artikel, rekening
houdend met de overeenkomstige plichten.
ECLI:BE:GHCC:2025:ARR.174
16
B.5.3. Artikel 23, derde lid, 2° en 4°, van de Grondwet draagt de bevoegde wetgevers op
om het recht op bescherming van de gezondheid en het recht op de bescherming van een gezond
leefmilieu te waarborgen. Ter bescherming van de menselijke gezondheid en het leefmilieu is
het van bijzonder belang dat de uitstoot van schadelijke luchtverontreinigende stoffen wordt
vermeden, voorkomen of verminderd.
```

### constitutional-court-2025-174 p-5bf9fb43b75c349e611280a7 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
B.5.4. Artikel 23 van de Grondwet bevat een standstill-verplichting die eraan in de weg
staat dat de bevoegde wetgever het beschermingsniveau dat wordt geboden door de van
toepassing zijnde wetgeving, in aanzienlijke mate vermindert zonder redelijke verantwoording.
B.6.1. In tegenstelling tot wat de tussenkomende partij aanvoert, heeft de inwerkingtreding
van de fase 2025 van de lage-emissiezone wel degelijk plaatsgevonden, niettegenstaande de
bedoeling van de ordonnantiegever om ze uit te stellen – waarop de ordonnantie van
17 oktober 2024 steunt ‒, en ofschoon de administratie feitelijk heeft geoordeeld dat de
vooropgestelde deadline was verschoven. De zin van een wetsbepaling kan immers niet worden
omgebogen door verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan
op de duidelijke tekst van die bepaling. Bovendien verdwijnt het beschermingsniveau dat wordt
geboden door de van toepassing zijnde wetgeving, in de zin van artikel 23 van de Grondwet,
niet om reden dat die wetgeving bepalingen bevat, zoals de gedoogperiode en de
overgangsperiode, die ertoe strekken de draagwijdte ervan voor een beperkte tijd te verlichten.
B.6.2. Ingevolge de bestreden ordonnantie worden bepaalde voertuigen die niet in de lage-
emissiezone mochten rondrijden op 1 januari 2025, opnieuw tot die zone toegelaten, met
terugwerkende kracht tot die datum, tot 31 december 2026. Het gaat met name om Euro 5-
dieselvoertuigen (ingeschreven tussen 1 januari 2011 en 31 augustus 2015) en Euro 2-benzine-,
LPG- en CNG-voertuigen (ingeschreven tussen 1 januari 1997 en 31 december 2000). Zoals de
Raad van State heeft opgemerkt, vermindert de Brusselse ordonnantiegever, door een dergelijk
uitstel, het beschermingsniveau van het recht op gezondheid en van het recht op een gezond
```

### constitutional-court-2025-174 p-78ce7d1ec3f043a1bcb97167 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
leefmilieu.
B.7.1. De bescherming van het leefmilieu en van de gezondheid vormt een belangrijke
maatschappelijke bekommernis. In dat opzicht passen de normen met betrekking tot de
luchtkwaliteit in een internationale context. Op Europees niveau is de toepasselijke norm de
richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 « betreffende de
ECLI:BE:GHCC:2025:ARR.174
17
luchtkwaliteit en schonere lucht voor Europa », gewijzigd en vervolgens herschikt bij de
richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024
« betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking) » (hierna : de
richtlijn van 23 oktober 2024). De aanhef van die richtlijn vermeldt dat « de Commissie zich
ertoe [heeft] verbonden om de luchtkwaliteit verder te verbeteren en de luchtkwaliteitsnormen
van de Unie beter op de aanbevelingen van de Wereldgezondheidsorganisatie (WHO) af te
stemmen ». De WHO publiceert immers regelmatig richtsnoeren met betrekking tot de
luchtkwaliteit met als hoofddoel « luchtkwaliteitsniveaus voor te leggen die zijn vastgesteld op
basis van gezondheid en uitgedrukt in korte- of langetermijnconcentraties […] en die worden
gegeven voor zes belangrijke luchtverontreinigende stoffen : PM2,5-deeltjes, PM10-deeltjes,
ozon, stikstofdioxide, zwaveldioxide en koolmonoxide » (WHO, Lignes directrices OMS
relatives à la qualité de l’air, Résumé d’orientation, 2021, eigen vertaling).
B.7.2. In het licht van de voormelde doelstellingen beoogt het door het besluit van
```

### constitutional-court-2025-174 p-3dc8d06fbe7c4a8250ad52e9 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
30 juni 2022 ingevoerde tijdschema een blijvende en geleidelijke inspanning op lange termijn.
Overeenkomstig artikel 7bis van de Grondwet dienen de federale Staat, de gemeenschappen en
de gewesten bij de uitoefening van hun respectieve bevoegdheden de doelstellingen van een
duurzame ontwikkeling in haar sociale, economische en milieugebonden aspecten na te streven,
rekening houdend met de solidariteit tussen de generaties. Tijdens de parlementaire
voorbereiding van de herziening van de Grondwet tot invoeging van een titel Ibis en een
```

### constitutional-court-2025-174 p-2a5f9962e09dbc20f88ea347 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
artikel 7bis betreffende de duurzame ontwikkeling als algemene beleidsdoelstelling, werd erop
gewezen dat onder de vrijwaring van de « milieugebonden aspecten » ook de « opwarming van
het klimaat » moet worden verstaan, « waarvan anderen de gevolgen zullen moeten dragen »
(Parl. St., Senaat, 2005-2006, nr. 3-1778/2, p. 54). Door geruime tijd op voorhand te voorzien
in een dergelijk tijdschema, dat de inspanningen inzake luchtverontreiniging ononderbroken
spreidt, hebben de ordonnantiegever en de Brusselse Hoofdstedelijke Regering rekening
gehouden met de gevolgen van hun beleid voor de toekomstige generaties.
B.7.3. Uit het verslag 2023 met betrekking tot de evaluatie van de lage-emissiezone door
de Brusselse overheid blijkt dat het tijdschema van die zone, in de periode van 2018 tot eind
2023, het mogelijk heeft gemaakt om de uitstoot van stikstofoxides (NOx) met 36 %, de uitstoot
van roet (black carbon) met 65 % en de NO2-concentratie met 30 % te verminderen langs de
drukste wegen. Het verslag vermeldt eveneens een prospectieve studie waarin was voorzien dat
ECLI:BE:GHCC:2025:ARR.174
18
de impact, volgens hetzelfde tijdschema, van 2022 tot 2025, het grootst zou zijn op de wegen
met een hoge verkeersdichtheid.
B.7.4. Bijgevolg betekent het opnieuw toelaten in de lage-emissiezone, gedurende twee
jaar, van voertuigen die tot 28 jaar geleden konden zijn ingeschreven, rekening houdend met
het feit dat de oudere voertuigen eveneens de meest vervuilende voertuigen zijn, een
aanzienlijke achteruitgang van het beschermingsniveau van het recht op gezondheid en van het
```

### constitutional-court-2025-174 p-2645d44cfd0e9fd4825ad150 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
recht op een gezond leefmilieu.
B.7.5. Die achteruitgang is des te aanzienlijker in het licht van het overzicht van de
wetenschappelijke literatuur dat werd opgesteld door de overheidsinstelling Sciensano, waaruit
blijkt dat tal van studies aantonen dat luchtverontreiniging negatieve effecten heeft op de
gezondheid, in het bijzonder voor de categorie van kwetsbare personen waartoe kinderen
behoren (Sciensano, « Determinanten van Gezondheid : Luchtkwaliteit, Health Status Report »,
25 maart 2024, Brussel, België,
https://www.gezondbelgie.be/nl/gezondheidstoestand/determinanten-van-
gezondheid/luchtkwaliteit). Het uitstel van een maatregel tot verbetering van de luchtkwaliteit,
waarvan de doeltreffendheid is erkend, kan, zelfs indien het tot twee jaar wordt beperkt, tot een
aanzienlijke verslechtering leiden van de gezondheidstoestand van de personen die reeds ernstig
lijden onder de luchtverontreiniging en die zich op het betrokken grondgebied bevinden.
B.8.1. Bij ontstentenis van een bijzondere verantwoording in de parlementaire
voorbereiding van de bestreden ordonnantie, dient, zoals daarin wordt aangegeven, te worden
verwezen naar de parlementaire voorbereiding van de ordonnantie van 17 oktober 2024 :
« 2.1. Een inwerkingtreding op 1 januari 2025 is sociaal onrechtvaardig
De huidige regeling voorziet vanaf 1 januari 2025 immers niet in voldoende geschikte
begeleidende maatregelen voor bepaalde gezinnen en mensen die om beroepsredenen hun
wagen nodig blijven hebben.
De bestaande begeleidende maatregelen (Brussel’Airpremie, mobility coach) zijn erop
```

### constitutional-court-2025-174 p-1a0a04a2f338394a190e6b99 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
gericht gezinnen en bedrijven te helpen afstand te doen van hun voertuig en in plaats daarvan
te opteren voor een alternatief vervoermiddel (openbaar vervoer, fiets, deelauto, taxi).
Tot nu toe konden vooral mensen met voldoende middelen zich een auto van de nieuwe
generatie aanschaffen. Het is echter van het allergrootste belang om aandacht te hebben voor
wie niet zonder voertuig kan en het geld niet heeft om het te vervangen.
ECLI:BE:GHCC:2025:ARR.174
19
Bovendien is de aankoop van een voertuig dat voldoet aan de volgende maatstaven van de
LEZ, een zware investering voor tal van gezinnen die door de hoge levensduurte in het gewest
al krap bij kas zitten. De situatie is nog ingewikkelder voor gezinnen die hun wagen nodig
hebben om naar het werk te rijden, en dan in het bijzonder voor de inwoners van de stadsrand
waar de verbindingen met het openbaar vervoer minder goed zijn.
Daardoor kan de volgende fase van de LEZ leiden tot sociale uitsluiting en mensen
economisch kwetsbaar maken, omdat ze niet langer zelf vrij zullen kunnen kiezen hoe ze zich
verplaatsen, maar ze ertoe genoopt zullen zijn hun keuze te laten afhangen van externe en/of
maatschappelijke factoren (voornamelijk sociaal-economisch profiel, leeftijd, handicap,
zorgbehoevendheid en aanwezigheid van kinderen in het gezin, maar ook het algemene
vervoersaanbod, ruimtelijke ordening, werkplek (bijvoorbeeld in de rand), werkuren, financiële
middelen van het gezin, woonkosten en de mate waarin die samenhangen met de
verplaatsingsafstand, gezondheid enzovoort).
```

### constitutional-court-2025-174 p-296fd802d3b3106f5ccc4b7f (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Gezinnen met een laag inkomen beschikken doorgaans het minst vaak over een
motorvoertuig, maar tegelijk worden net zij het meest getroffen door de inwerkingtreding van
de nieuwe fase, aangezien zij meestal een oud voertuig bezitten en de grootste moeite
ondervinden om het te vervangen.
Door de toegang voor die voertuigen te beperken, zullen bijgevolg op de eerste plaats
gezinnen met een laag inkomen en eenoudergezinnen worden benadeeld die zich geen ander
voertuig kunnen veroorloven.
Er dient op gewezen dat tal van Brusselse gezinnen economisch zwaar hebben geleden
onder de opeenvolgende crisissen van de voorbije jaren (corona- en energiecrisis) en dat de
huidige werkelijkheid er dus anders uitziet dan in 2018.
2.2. Een inwerkingtreding op 1 januari 2025 zal grote economische en maatschappelijke
gevolgen hebben
De hoge aankoopprijs van een nieuw voertuig zou wel eens negatief kunnen doorwegen
voor allerlei werkende mensen die een eigen voertuig nodig hebben om hun beroep te kunnen
uitoefenen. Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals
thuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder
kwetsbaar. Deze mensen moeten zich vaak met grote regelmaat en op wisselende tijdstippen
verplaatsen, wat het voor hen weinig praktisch of zelfs onmogelijk maakt om het openbaar
vervoer te gebruiken. Niet al deze beroepsbeoefenaars hebben echter voldoende financiële
middelen om hun voertuig te vervangen door een exemplaar dat voldoet aan de normen.
```

### constitutional-court-2025-174 p-30c725e45c95e6032c456f1e (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Wanneer ze zich geen aangepast voertuig kunnen aanschaffen, dreigen ze terecht te komen in
een situatie waarin ze niet in staat zijn hun beroep verder uit te oefenen, wat niet alleen een
weerslag zou hebben op hun inkomen, maar ook op de kwaliteit van de dienstverlening aan de
bevolking en op het economische weefsel van het gewest in het algemeen.
2.3 Door de inwerkingtreding uit te stellen, moet het mogelijk worden gemaakt samen te
werken met de andere gewesten en te voorkomen dat het gewest economisch wordt afgezonderd
In de Belgische context is het essentieel om rekening te houden met de beslissingen van de
andere gewesten in verband met lage-emissiezones (LEZ).
ECLI:BE:GHCC:2025:ARR.174
20
Vlaanderen heeft besloten om de volgende fase van de Vlaamse LEZ uit te stellen, terwijl
Wallonië zijn plannen voor een LEZ heeft ingetrokken. Door vast te houden aan de
vooropgestelde deadline van 31 december 2024 en zo het tegenovergestelde te doen van de
aanpassingen die Vlaanderen en Wallonië hebben doorgevoerd, dreigt de hoofdstad voortaan
economisch geïsoleerd te raken, met alle nadelige gevolgen vandien voor haar economische
weefsel en algemene aantrekkingskracht. De voorgestelde herziening moet het pad effenen om
intenser overleg te plegen over de volgende fasen en beter samen te werken met de andere
gewesten om de uitvoeringstermijnen zo goed mogelijk op elkaar af te stemmen » (Parl. St.,
Brussels Hoofdstedelijk Parlement, G.Z. 2024, A-10/1, pp. 3-4).
B.8.2. Uit de voormelde parlementaire voorbereiding blijkt dat de ordonnantiegever het
```

### constitutional-court-2025-174 p-f715ccabbc32588a3164d4d3 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
uitstel van de fase 2025 van de lage-emissiezone, die op 1 januari van hetzelfde jaar in werking
is getreden, wil verantwoorden door te verwijzen naar de situatie van de gezinnen met een laag
inkomen en van bepaalde beroepsbeoefenaars. De ordonnantiegever voert echter geen
elementen aan die de bewering staven volgens welke de te beschermen bevolkingscategorie in
werkelijkheid meestal de oudste voertuigen bezit. In dat verband geeft het door de
tussenkomende partij aangevoerde cijfer van 35 000 mogelijk betrokken wagens geen antwoord
op de vraag wie de eigenaars van die wagens zijn. Een dergelijke bewering lijkt daarentegen in
strijd met de conclusies van het verslag van het Observatorium voor Gezondheid en Welzijn
van Brussel-Hoofdstad (Vivalis Brussel, Gezondheidsindicatoren van het Brussels Gewest,
2024, p. 78).
Er wordt ook niet verduidelijkt hoeveel het werkelijk kost om van een niet-toegelaten
voertuig over te gaan naar een voertuig dat volgens het oorspronkelijke tijdschema in de lage-
emissiezone is toegelaten. Uit niets blijkt dat de aankoop van een tweedehandsvoertuig dat
enkele jaren nieuwer is dan het oudere voertuig, waarin reeds in 2018 en meer nog in 2022 kon
worden voorzien, de door de ordonnantiegever aangevoerde belangrijke hindernis vormt. Die
bewering geldt des te meer voor zelfstandigen, die fiscale stimuli ter zake genieten. Ten slotte,
zoals de verzoekende partijen opmerken, liet de geldende regeling reeds een zekere flexibiliteit
toe voor de gebruikers die het meest afhankelijk zijn van hun voertuig, meer bepaald via een
systeem van afwijkingen op de beperking van het toegangsrecht tot de lage-emissiezones,
volgens de aard, het type en het gebruik van het betreffende motorvoertuig en volgens socio-
```

### constitutional-court-2025-174 p-63ff331061057ae2d3ca66bd (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
economische criteria, evenals in geval van uitzonderlijke situaties die beperkt zijn in de tijd
(artikel 8 van het besluit van 25 januari 2018), maar ook via een « dagpas »-systeem waarmee
toegang wordt verleend tot de zone (artikel 6 van hetzelfde besluit).
ECLI:BE:GHCC:2025:ARR.174
21
In tegenstelling tot wat de tussenkomende partij betoogt, is het middel niet gericht tegen
de ontstentenis van maatregelen waarmee de voorbereiding van de bestreden ordonnantie
gepaard had moeten gaan. Het Hof is niet bevoegd om te oordelen dat aan de aanneming van
een wetskrachtige norm raadplegingen, studies of deskundigenonderzoeken hadden moeten
voorafgaan, maar het kan met dergelijke informatie rekening houden bij zijn onderzoek van de
bestreden ordonnantie in het licht van artikel 23 van de Grondwet.
B.8.3. Zoals de verzoekende partijen opmerken en zoals uit tal van studies blijkt, met name
uit een studie van het voormelde Observatorium, is de beoogde bevolkingscategorie overigens
eveneens de categorie die het meest kwetsbaar is voor luchtverontreiniging en de eruit
voortvloeiende gezondheidsproblemen.
In dat verband is het door de bestreden maatregel ingevoerde uitstel algemeen en niet
doelgericht. De door de tussenkomende partij vermelde studie van Brussel Mobiliteit van
juli 2025, die ertoe strekt autoafhankelijkheid en kansarmoede in de hoofdstad te analyseren,
bevat precies de aanbeveling om « specifieke begeleidingsmaatregelen » in te voeren
(Brussel Mobiliteit, juli 2025, Autoafhankelijkheid en kansarmoede in Brussel, p. 43). Volgens
```

### constitutional-court-special-act-1989-01-06 p-8c2195896ca316d073d7f76a (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 7. De verzoekende partij voegt bij haar verzoekschrift een afschrift van de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep gericht is, en, in voorkomend geval, van de bijlagen ervan. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
Indien het beroep wordt ingesteld door de Ministerraad, door de Executieve van een Gemeenschap of een Gewest of door de voorzitter van een wetgevende vergadering, voegt de verzoekende partij daarenboven bij haar verzoekschrift een voor eensluidend verklaard afschrift van de beslissing waarbij zij besloten heeft het beroep in te stellen.
Indien een rechtspersoon het beroep instelt of in het geding tussenkomt, legt deze partij, op het eerste verzoek, het bewijs voor, (van de beslissing om het beroep in te stellen of voort te zetten of om tussen te komen en, wanneer haar statuten moeten worden bekendgemaakt in de bijlagen bij het Belgisch Staatsblad, een kopie van die bekendmaking). <W 2003-03-09/47, art. 4, 006; Inwerkingtreding : 21-04-2003>
```

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-fe7addd51d62eafc3924c191 (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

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
Belgisch Staatsblad
Inhoudstafel van 10 juli 2026
Numac : 2026005059
2026005059
```

### flemish-energy-climate-amending-decree-2026-05-29 p-51f198dffcf852c6d484b71d (cited by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Vlaamse overheid
29 MEI 2026. - Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen inzake energie en klimaat
Rechtsgronden
Dit besluit is gebaseerd op:
- de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
- de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, artikel 1;
- het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, artikel 8.2.1, § 2, ingevoegd bij het decreet van 14 februari 2014 en artikel 8.2.2, 5°, ingevoegd bij het decreet van 14 februari 2014;
- het Energiedecreet van 8 mei 2009, artikel 4.1.17/5, § 3, tweede lid ingevoegd bij het decreet van 2 april 2021 en gewijzigd bij het decreet van 19 april 2024, artikel 4.1.22, eerste lid, 4° en tweede lid, gewijzigd bij de decreten van 8 juli 2011 en 19 april 2024, artikel 4.1.22/2, ingevoegd bij het decreet van 8 juli 2011, vervangen bij het decreet van 26 april 2019 en gewijzigd bij de decreten van 7 mei 2021 en 4 juni 2021, artikel 4.1.22/5, derde lid ingevoegd bij het decreet van 26 april 2019, artikel 4.3.2, 2° en 4°, artikel 7.5.1, eerste lid, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.3.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013 artikel 8.7.1, eerste lid, gewijzigd bij het decreet van 4 juni 2021, artikel 8.8.1, ingevoegd bij het decreet van 23 december 2022 en gewijzigd bij het decreet van 10 november 2023, artikel 9.1.2, eerste lid, ingevoegd bij het decreet van 16 november 2018 en gewijzigd bij de decreten van 2 april 2021, 6 mei 2022 en 23 december 2022, artikel 10.1.2, gewijzigd bij het decreet van 14 maart 2014, artikel 10.1.3, § 1, eerste lid, gewijzigd bij de decreten van 14 maart 2014, 17 februari 2017, 16 november 2018 en 18 maart 2022, artikel 10.1.4, eerste lid en tweede lid, ingevoegd bij het decreet van 18 november 2011 en gewijzigd bij de decreten van 14 maart 2014 en 17 februari 2017, artikel 10.1.6 artikel 11.1.1, § 1, eerste lid, gewijzigd bij de decreten van 18 november 2011, 14 maart 2014, 25 april 2014 en 17 februari 2017, artikel 11.1.4, het laatst gewijzigd bij het decreet van 18 maart 2022, artikel 11.1.5, eerste lid en derde lid, gewijzigd bij de decreten van 18 november 2011 en 17 februari 2017, artikel 11.1.6, ingevoegd bij het decreet van 16 november 2018, artikel 11.1/1.2., vijfde en zesde lid ingevoegd bij het decreet van 30 oktober 2020 en gewijzigd bij het decreet van 27 februari 2026, artikel 11.2.1, § 1, eerste lid, gewijzigd bij het decreet van 14 maart 2014, 17 februari 2017 en 18 maart 2022, artikel 11.2/2.1, § 1, eerste lid, ingevoegd bij het decreet van 30 oktober 2020 en gewijzigd bij de decreten van 17 december 2021, 18 maart 2022, 23 december 2022 en 10 november 2023,, artikel 13.4.7/1, tweede en vierde lid, ingevoegd bij het decreet van 18 november 2011 en gewijzigd bij de decreten van 21 december 2012, 14 maart 2014, 17 februari 2017 en 4 december 2020 en artikel 14.2.2, § 2, tweede lid, ingevoegd bij het decreet van 19 december 2014;
- het decreet van 29 maart 2024 over het vervoer van koolstofdioxide via pijpleidingen in het Vlaamse Gewest, artikel 19, § 3, tweede lid artikel 21, § 3 eerste lid en § 5, derde lid artikel 22, tweede lid, artikel 39, § 3, artikel 41, § 3, eerste lid en § 5, derde lid, artikel 42, tweede lid, artikel 62, tweede lid gewijzigd bij het decreet van 19 april 2024, artikel 69, § 1, tweede lid, gewijzigd bij het decreet van 19 april 2024 en artikel 70, § 1, tweede lid gewijzigd bij het decreet van 19 april 2024;
- het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat, artikel 75, derde lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 11 januari 2026.
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 13 februari 2026.
- Het ontwerp werd met mededeling nr. 2026/0089/B op 23 februari 2026 meegedeeld aan de Europese Commissie, met toepassing van artikel 5 van richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij.
- De Vlaamse Nutsregulator heeft advies gegeven op 19 maart 2026.
- De Vlaamse Toezichtscommissie voor de verwerking van persoonsgegevens heeft advies gegeven op 20 maart 2026.
- De Raad van State heeft advies 79.195/1 gegeven op 8 mei 2026, met toepassing van artikel 84, § 1, eerste lid, 2° van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-94613dd030b2402ba22a94e1 (context by lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a2799147c5eccb13d660b833 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
Art. 3. In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 8 december 2023, wordt in het derde lid van de inleidende tekst onder de hoofding "Verklaring van de symbolen die gebruikt worden in de kolom 4 tot en met 8", Kolom 4 "opmerkingen", een zin toegevoegd, die luidt als volgt:
"Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, § 2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, § 2bis, tweede lid.".
HOOFDSTUK 3. - Wijzigingen van het Energiebesluit van 19 november 2010
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7a5dfcd6d7f52005ea38504e (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
Art. 4. In artikel 1.1.1., § 2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° punt 72° /1/1 wordt opgeheven;
2° punt 104° wordt opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46a7cb1863b8aacbbc52452f (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
Art. 5. In artikel 3.1.34/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 mei 2022 en vervangen bij het besluit van de Vlaamse Regering van 12 december 2025, wordt het derde lid vervangen door wat volgt:
"In afwijking van het eerste lid ontvangen de netgebruikers aangesloten op laagspanning, vermeld in artikel 3.1.34/1, eerste lid, 3°, in geval van toepassing van gereserveerde technische flexibiliteit ten minste een compensatie waarvan de elektriciteitsdistributienetbeheerder de hoogte jaarlijks tegen 31 oktober bepaalt, rekening houdend met de volgende elementen:
1° de gemiddelde prijs van elektriciteit voor afname en injectie en een productieverlies van 34 kWh/kVA van het gekende omvormervermogen:
a) er wordt uitgegaan van een verlies aan zelfverbruik van 12 kWh/kVA met een afnameprijs die wordt bepaald op basis van de gemiddelde afnameprijs van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de gemiddelde afnameprijs voor die periode van een gezin met een verbruik van 3500 kWh zoals gepubliceerd door de Vlaamse Nutsregulator;
b) er wordt uitgegaan aan een verlies aan injectie van 22 kWh/kVA met een terugleververgoeding die wordt bepaald op basis van de gemiddelde terugleververgoeding van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de terugleververgoeding voor die periode van een woning met een enkelvoudige meter zoals gepubliceerd door de Vlaamse Nutsregulator;
2° de waarde van de gederfde groenestroomcertificaten, er wordt uitgegaan van een productieverlies van 34 kWh/kVA en dit volgens de waarde van groenestroomcertificaten als vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° het vermogen van de decentrale productie-installatie.
De elektriciteitsdistributienetbeheerder publiceert de berekeningswijze en het bedrag van die compensatie jaarlijks op zijn website en betaalt die compensatie jaarlijks tegen 30 november. Het recht op compensatie begint vanaf de melding, vermeld in artikel 3.1.34/1, eerste lid, 3°, en loopt zolang de netgebruiker aangesloten op laagspanning door een lokale congestie wordt getroffen.".
```

### flemish-energy-climate-various-provisions-2025-12-12 p-6b9a12aef87133dab30b92ae (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
Hoofdstuk 4. Wijzigingen van het Energiebesluit van 19 november 2010 (08/01/2026 - ...)
```

### flemish-energy-climate-various-provisions-2025-12-12 p-aaaf62870bd1d46c21cb9915 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
Artikel 9. ( 08/01/2026 - ... )
In artikel 1.1.1, §2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, worden de volgende wijzigingen aangebracht:
1° punt 51° wordt vervangen door wat volgt:
“51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;”;
2° punt 52° wordt vervangen door wat volgt:
“52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;”;
3° punt 81/2°, ingevoegd bij het besluit van de Vlaamse Regering van 12 mei 2017, wordt vernummerd tot punt 81/2/1°;
4° er wordt een punt 81/5° ingevoegd dat luidt als volgt:
"81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse";
5° in punt 94° wordt tussen de zinsnede “site :” en de woorden “de locatie van een kwalitatieve warmtekrachtinstallatie” de zinsnede “voor de toepassing van titel VI, hoofdstuk I tot en met II/1,” ingevoegd;
6° punt 99°/1, ingevoegd bij het besluit van de Vlaamse Regering van 28 juni 2019, wordt vernummerd tot punt 99/1/1°;
7° er worden een punt 100°/0 en een punt 100°/0/1 ingevoegd, die luiden als volgt:
“100°/0 thuisbatterij: voor de toepassing van titel VIII, hoofdstuk V, een stationaire installatie voor elektrochemische opslag van elektriciteit met een nominale capaciteit van meer dan 2 kWh, die geschikt is voor installatie en gebruik in een huishoudelijke omgeving;
100°/0/1 toegang weigeren tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld: de situatie waarin, nadat door de netbeheerder een aangetekende ingebrekestelling verstuurd werd, geen toegang verleend werd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld binnen de door de netbeheerder vooropgestelde termijn;”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-80678f537bcbf14d5f6a7285 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
Artikel 10. ( 08/01/2026 - ... )
```

### flemish-energy-decree-2010 p-4e7f5b10ad282798cba2110a (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
72° /1/1 ...;
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
```

### flemish-energy-decree-2010 p-073daf7decccfdac2a851688 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
```

### flemish-energy-decree-2010 p-7f474f39f87c56e8e5237458 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
```

