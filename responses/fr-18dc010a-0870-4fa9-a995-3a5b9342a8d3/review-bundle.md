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

## lk-2ff0cce2-bae9-43e9-b559-10917188fdb8

- inputSha256: `905a8e26a5ac6a6aa0161ec78c03da730b6c5084c28fa8ee020e2beaff39a9b2`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (context), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (cited), flemish-vlarema-2012/p-1685ef233b4e3e608b882ca5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ff0cce2-bae9-43e9-b559-10917188fdb8","kind":"exception","title":"VLAREMA art. 6.1.2.1 § 2, first paragraph (version from 8 April 2024): municipalities and associations of municipalities that collect household waste and business waste comparable to household waste are registered as carriers of waste by operation of law","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen."}],"actor":{"text":"Municipalities and associations of municipalities that collect household waste and business waste comparable to household waste.","evidenceIds":["e1"]},"action":{"text":"Are registered as carriers of waste by operation of law.","evidenceIds":["e1"]},"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…); art. 6.1.2.1 is shown in a single version (Codex version 1499491, from 8 April 2024) with no end date; the consolidation lists no future version of it, and the archived VLAREMA amending decree of 5 June 2026 does not amend subsection 6.1.2. Amendments after the archive date were not verified.","The carrier registration duty is stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050. Whether the registration by law also covers transports by such a municipality outside its collection of household and comparable business waste is not stated in this paragraph. Art. 6.1.3.1 contains a parallel rule for registration as collector, dealer or broker, which is not stated here.","LR5 improvement 2026-12-24: split from the compound record lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors and triggers; the registration duty itself, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are already stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and are not restated. Quotations re-checked against the archived text. This record states the registration by law of art. 6.1.2.1 § 2, first paragraph; it concerns public actors, not construction companies.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","evidenceIds":["e1"],"note":"Atomic successor: art. 6.1.2.1 § 2, first paragraph (municipalities registered as carriers by law)."}]}
```

## lk-7206f018-40e2-4205-8356-77b6f15687d0

- inputSha256: `0710cdc3a0c579894ddf6daef59bf4bc16b5431689a47c5a47c2b11f95639f8d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7206f018-40e2-4205-8356-77b6f15687d0","kind":"deadline","title":"VLAREM II art. 4.1.9.3.1, first paragraph (section 4.1.9 as replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026), with art. 41, 173°, of that decree: from 3 November 2026 rubric 43.4 (installations burning fuel with a total rated thermal input above 20 MW, except installations burning hazardous waste or municipal waste) carries code M1 in column 6 of the classification list, so a classified installation with such an installation must have an environmental management system by 1 July 2027","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation or activity with a rubric 43.4 installation (fuel combustion with a total rated thermal input above 20 MW), coded M1 in column 6 from 3 November 2026.","evidenceIds":["e1","e7","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027.","evidenceIds":["e1"]},"conditions":[{"text":"M1 means an installation or activity for which the operator, under art. 3.3.2 of the decree of 5 April 1995, must apply an environmental management system checked by an external auditor.","evidenceIds":["e8"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"The M1 code for rubric 43.4 applies from 3 November 2026; the system must be in place by 1 July 2027.","evidenceIds":["e1","e7","e10"]}],"quantities":[{"text":"Total rated thermal input above 20 MW.","evidenceIds":["e9"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, SHA-256 2337a092…); art. 15 replaces section 4.1.9 of VLAREM II, which contains art. 4.1.9.3.1 to 4.1.9.3.5, and the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The consolidated VLAREM II copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 4.1.9.3.1 to 4.1.9.3.5 from 3 November 2026 with no end date and lists no future version of them. The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","The rubric 43.4 row notes possible overlap with rubrics 2.3.4, 31.1, 43.1, 43.2 and 43.3 and carries the codes 'M, Yk' in another column; how the 20 MW total rated thermal input is aggregated over several installations, and how the overlaps are resolved, was not verified.","Art. 3.3.2 of the decree of 5 April 1995 (DABM), to which the M1 legend refers, was not read for this record.","The external audit and annual reporting duties for M1 installations are in lk-d8be49c7-34bd-424a-a4eb-6202b0eef979 (art. 4.1.9.3.4) and lk-ee16fcf7-398c-405d-a717-383ee5324431 (art. 4.1.9.3.5); the minimum content of the system is in art. 4.1.9.3.2, not stated here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject. Comparable records for M2 rubrics: lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c and lk-bbe07675-b935-4698-8625-d16b68fe8b43.","Whether a particular yard, depot or installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company. Most M1 activities are large industrial (IED) installations outside a construction company's normal operations.","LR5 improvement 2026-12-24: split from the compound record lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined three separately operative duties for M1 installations (system deadline, external audit, annual reporting) and the rubric 43.4 classification change. Quotations re-checked against the archived text. This record states the rubric 43.4 M1 code with the system deadline of art. 4.1.9.3.1, first paragraph.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","evidenceIds":["e1","e7"],"note":"Atomic successor: rubric 43.4 coded M1 (art. 41, 173°) and the M1 system deadline of art. 4.1.9.3.1, first paragraph."}]}
```

## lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef

- inputSha256: `683217989d4225926b0b76f2fba3ab9f5aaebc5398197725179dd359543ca638`
- dependencyDigests: `{"lk-98967093-2fbd-482e-8a41-02c99d9e0050": "a63977a7d002213bf06fb0671ea115e45d22d2a5fa5659fba53982315ddaa768"}`
- passages: flemish-vlarema-2012/p-cc71289d54a6887fa5d70a19 (context), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (cited), flemish-vlarema-2012/p-5e18ce4fe9471b877a7668d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef","kind":"obligation","title":"VLAREMA art. 6.1.2.3 (version from 5 March 2018): a carrier of waste registers electronically with OVAM through OVAM's registration web counter on its website; OVAM notifies correct registration through a notification in that web counter, and as long as the applicant has received no electronic notification the application is deemed not submitted; the registration is valid for ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-867f74acdd7bc689d2ffdc24","versionId":"1333900","versionStart":"2018-03-05","quote":"De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.\nDe OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.\nDe registratie geldt voor een periode van tien jaar."}],"actor":{"text":"The carrier of waste that applies for registration; OVAM, which notifies correct registration.","evidenceIds":["e1"]},"action":{"text":"Registers electronically with OVAM through the registration web counter on its website.","evidenceIds":["e1"]},"conditions":[{"text":"As long as the applicant receives no electronic notification of correct registration from OVAM, the application is deemed not submitted.","evidenceIds":["e1"]}],"timing":[{"text":"The registration is valid for ten years.","evidenceIds":["e1"]}],"quantities":[{"text":"Ten years.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…); art. 6.1.2.3 is shown in a single version (Codex version 1333900, from 5 March 2018) with no end date; the consolidation lists no future version of it, and the archived VLAREMA amending decree of 5 June 2026 does not amend subsection 6.1.2. Amendments after the archive date were not verified.","The registration duty is in art. 6.1.2.1 § 1 (lk-98967093-2fbd-482e-8a41-02c99d9e0050); the content of the application is in lk-f9548b46-8728-4e57-b10b-7018ad8dfc00. Renewal after ten years is not regulated in this article.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","LR5 improvement 2026-12-24: split from the compound record lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors and triggers; the registration duty itself, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are already stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and are not restated. Quotations re-checked against the archived text. This record states the electronic procedure, the deemed non-submission and the ten-year validity (art. 6.1.2.3).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","evidenceIds":["e1"],"note":"Atomic successor: art. 6.1.2.3 (electronic registration, deemed non-submission, ten-year validity)."},{"type":"DEPENDS_ON","target":"lk-98967093-2fbd-482e-8a41-02c99d9e0050","evidenceIds":["e1"],"note":"The procedure and validity apply to the carrier registration required by art. 6.1.2.1 § 1, stated in lk-98967093."}]}
```

## lk-d8be49c7-34bd-424a-a4eb-6202b0eef979

- inputSha256: `ce84e7638bb674fe03ea1c6462c8da93605e53ac8600aac73b5379f7cf1d8f56`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8be49c7-34bd-424a-a4eb-6202b0eef979","kind":"obligation","title":"VLAREM II art. 4.1.9.3.4 (section 4.1.9 as replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the environmental management system of an installation or activity coded M1 is subjected to an external audit at least every three years and for the first time by 1 July 2027; the audit checks whether the system and its implementation conform to art. 4.1.9.3.2 and, where applicable, to art. 2.4.1 of title III of VLAREM; the external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as certification body for management systems or a person licensed as environmental verifier under art. 2(20) of the EMAS Regulation (EC) No 1221/2009","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"§2. De externe audit, vermeld in paragraaf 1, gaat na of het milieubeheersysteem en de uitvoering ervan conform artikel 4.1.9.3.2 is en, in voorkomend geval, conform artikel 2.4.1 van titel III van het VLAREM van 16 mei 2014."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93, is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"2° een natuurlijke of rechtspersoon die overeenkomstig artikel 2, lid 20, van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie een vergunning als milieuverificateur heeft verkregen."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"}],"actor":{"text":"Operator of a classified installation or activity with an installation or activity coded M1 in column 6 of the classification list (from 3 November 2026 including rubric 43.4, see lk-7206f018-40e2-4205-8356-77b6f15687d0).","evidenceIds":["e1","e2"]},"action":{"text":"Has the environmental management system externally audited at least every three years, the first time by 1 July 2027.","evidenceIds":["e1"]},"conditions":[{"text":"The audit checks whether the system and its implementation conform to art. 4.1.9.3.2 and, where applicable, to art. 2.4.1 of title III of VLAREM of 16 May 2014.","evidenceIds":["e3"]},{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as certification body for management systems, or a natural or legal person that has obtained a licence as environmental verifier under art. 2(20) of Regulation (EC) No 1221/2009 (EMAS).","evidenceIds":["e4","e5"]}],"timing":[{"text":"First external audit by 1 July 2027; then at least every three years.","evidenceIds":["e1"]}],"quantities":[{"text":"At least every three years.","evidenceIds":["e1"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, SHA-256 2337a092…); art. 15 replaces section 4.1.9 of VLAREM II, which contains art. 4.1.9.3.1 to 4.1.9.3.5, and the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The consolidated VLAREM II copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 4.1.9.3.1 to 4.1.9.3.5 from 3 November 2026 with no end date and lists no future version of them. The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The article is worded passively; the duty is read as lying on the operator, who must have the system (art. 4.1.9.3.1). The system deadline is in lk-7206f018-40e2-4205-8356-77b6f15687d0 (for rubric 43.4) and the reporting duty in lk-ee16fcf7-398c-405d-a717-383ee5324431. Art. 4.1.9.3.2 (content of the system) and art. 2.4.1 of title III of VLAREM were not read for this record.","Art. 3.3.2 of the decree of 5 April 1995 (DABM), to which the M1 legend refers, was not read for this record.","Whether a particular yard, depot or installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company. Most M1 activities are large industrial (IED) installations outside a construction company's normal operations.","LR5 improvement 2026-12-24: split from the compound record lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined three separately operative duties for M1 installations (system deadline, external audit, annual reporting) and the rubric 43.4 classification change. Quotations re-checked against the archived text. This record states the external audit duty of art. 4.1.9.3.4.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.9.3.4 (external audit of the M1 environmental management system)."}]}
```

## lk-ee16fcf7-398c-405d-a717-383ee5324431

- inputSha256: `e31fc40d18b14e1a02c6481bad5df140247ef270154f79158a8853452faf2ad2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee16fcf7-398c-405d-a717-383ee5324431","kind":"obligation","title":"VLAREM II art. 4.1.9.3.5 (section 4.1.9 as replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the operator of a classified installation or activity with an installation or activity coded M1 reports annually in the annual environmental report of section 4.1.8 on the progress in achieving the environmental policy objectives of art. 4.1.9.3.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"}],"actor":{"text":"Operator of a classified installation or activity with an installation or activity coded M1 in column 6 of the classification list (from 3 November 2026 including rubric 43.4, see lk-7206f018-40e2-4205-8356-77b6f15687d0).","evidenceIds":["e1","e2"]},"action":{"text":"Reports every year in the annual environmental report (section 4.1.8) on the progress in achieving the environmental policy objectives of art. 4.1.9.3.2.","evidenceIds":["e1"]},"timing":[{"text":"Annually, in the annual environmental report.","evidenceIds":["e1"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, SHA-256 2337a092…); art. 15 replaces section 4.1.9 of VLAREM II, which contains art. 4.1.9.3.1 to 4.1.9.3.5, and the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The consolidated VLAREM II copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 4.1.9.3.1 to 4.1.9.3.5 from 3 November 2026 with no end date and lists no future version of them. The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The article sets no first reporting year; section 4.1.8 (the annual environmental report and its deadlines) and art. 4.1.9.3.2 (the objectives) were not read for this record. The system deadline is in lk-7206f018-40e2-4205-8356-77b6f15687d0 (for rubric 43.4) and the audit duty in lk-d8be49c7-34bd-424a-a4eb-6202b0eef979.","Art. 3.3.2 of the decree of 5 April 1995 (DABM), to which the M1 legend refers, was not read for this record.","Whether a particular yard, depot or installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company. Most M1 activities are large industrial (IED) installations outside a construction company's normal operations.","LR5 improvement 2026-12-24: split from the compound record lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined three separately operative duties for M1 installations (system deadline, external audit, annual reporting) and the rubric 43.4 classification change. Quotations re-checked against the archived text. This record states the annual reporting duty of art. 4.1.9.3.5.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.9.3.5 (annual reporting on the M1 environmental policy objectives)."}]}
```

## lk-f9548b46-8728-4e57-b10b-7018ad8dfc00

- inputSha256: `bac94e1086dae4683ba23cecb41c413a39f457020cdf6a0e8db171b28544a62e`
- dependencyDigests: `{"lk-98967093-2fbd-482e-8a41-02c99d9e0050": "a63977a7d002213bf06fb0671ea115e45d22d2a5fa5659fba53982315ddaa768"}`
- passages: flemish-vlarema-2012/p-aeeb06b1a4b0111849e023c3 (context), flemish-vlarema-2012/p-cc71289d54a6887fa5d70a19 (cited), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9548b46-8728-4e57-b10b-7018ad8dfc00","kind":"obligation","title":"VLAREMA art. 6.1.2.2 (version from 5 March 2018): an application for registration as carrier of waste must contain administrative data (name, street and number, postcode and municipality, country, telephone number, fax number, contact person, e-mail address, the enterprise number for Belgian companies and the VAT number for foreign companies) and a declaration that the applicant will transport on behalf of others, that the information it gives is complete and correct and that it takes note of the transport conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-cc71289d54a6887fa5d70a19","versionId":"1333899","versionStart":"2018-03-05","quote":"De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :\n1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;\n2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden."}],"actor":{"text":"The applicant for registration as carrier of waste.","evidenceIds":["e1"]},"action":{"text":"Includes the listed administrative data and the declaration in the application.","evidenceIds":["e1"]},"conditions":[{"text":"Administrative data: name, street and number, postcode and municipality, country, telephone number, fax number, contact person, e-mail address, the enterprise number for Belgian companies and the VAT number for foreign companies. Declaration: the applicant will transport on behalf of others (in opdracht), the information given is complete and correct, and it takes note of the transport conditions.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…); art. 6.1.2.2 is shown in a single version (Codex version 1333899, from 5 March 2018) with no end date; the consolidation lists no future version of it, and the archived VLAREMA amending decree of 5 June 2026 does not amend subsection 6.1.2. Amendments after the archive date were not verified.","The registration to which the application leads is required by art. 6.1.2.1 § 1 (lk-98967093-2fbd-482e-8a41-02c99d9e0050); the electronic procedure and validity are in lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef. The 'transport conditions' the applicant takes note of are not specified in this article.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","LR5 improvement 2026-12-24: split from the compound record lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors and triggers; the registration duty itself, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are already stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and are not restated. Quotations re-checked against the archived text. This record states the content of the application (art. 6.1.2.2).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","evidenceIds":["e1"],"note":"Atomic successor: art. 6.1.2.2 (content of the application for carrier registration)."},{"type":"DEPENDS_ON","target":"lk-98967093-2fbd-482e-8a41-02c99d9e0050","evidenceIds":["e1"],"note":"The application content applies to the carrier registration required by art. 6.1.2.1 § 1, stated in lk-98967093."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (context by lk-2ff0cce2-bae9-43e9-b559-10917188fdb8)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (cited by lk-2ff0cce2-bae9-43e9-b559-10917188fdb8)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-1685ef233b4e3e608b882ca5 (context by lk-2ff0cce2-bae9-43e9-b559-10917188fdb8)

```text
Toezichthouders en andere bevoegde inspectiediensten dienen op eenvoudig verzoek online toegang te verkrijgen tot de gegevens van de digitale identificatieformulieren van gecontroleerde transporten.
De gegevens van het digitale identificatieformulier van een gecontroleerd transport moeten door alle toezichthouders en andere bevoegde inspectiediensten onmiddellijk en eenvoudig te consulteren zijn. Het digitale identificatieformulier dient, ook tijdens de controle, voldoende leesbaar te zijn voor controledoeleinden.
Het systeem laat toe dat bij een controle van een transport de gegevens van het identificatieformulier op een scherm getoond kunnen worden aan de toezichthouders en andere bevoegde inspectiediensten en eveneens gevisualiseerd kunnen worden in een documentformaat bijvoorbeeld pdf. Als er een model van formulier in de wetgeving is vastgesteld neemt de visualisatie in documentformaat deze structuur aan.
Alle gegevens van het identificatieformulier en de bijhorende logbestanden met de wijzigingen vanaf de start van het vervoer moeten bij een controle van een transport volledig gevisualiseerd kunnen worden in een documentformaat, ongeacht in welk stadium van het transport de controle plaats vindt. De gegevens in de logbestanden moeten gelijktijdig met de gegevens van het bijhorende identificatieformulier in één bestand gepresenteerd en gevisualiseerd kunnen worden.
De gegevens van alle digitale identificatieformulieren en de bijbehorende logbestanden van transporten die al gestart zijn moeten voor de OVAM, de toezichthouders en andere bevoegde inspectiediensten, toegankelijk zijn met het oog op een effectief en efficiënt toezicht op de maatregelen van dit besluit en voor de tracering van afvalstoffen. De OVAM, de toezichthouders en de andere inspectiediensten moeten daarbij wel rekening houden met het vertrouwelijke karakter van de gegevens op de identificatieformulieren.
De gegevens over afgeronde transporten moeten op verzoek van de OVAM uitgewisseld worden met het materialeninformatiesysteem van de OVAM met het oog op tracering van afvaltransporten en de doelgerichte ontsluiting van informatie om de effectiviteit van de handhaving te verbeteren.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:
1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:
a) de preventie en het beheer van afvalstoffen;
b) het beheer van grondstoffen en circulaire economie;
c) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;
d) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;
e) het optimaliseren van het bodembeheer;
f) het optimaliseren van de externe veiligheid;
g) de vermindering van de impact op het klimaat;
2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;
3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;
4° voor installaties waarvoor de verplichting geldt om een energieaudit uit te voeren of een energiezorgsysteem toe te passen op grond van artikel 6.5.1, 6.5.9 of 6.5.16 van het Energiebesluit van 19 november 2010, de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;
5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig.
Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien.
Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c5248df489af2d1375c21406 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| c) | vervaardigen van papier op basis van oud papier (meer dan 60%) met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| d) | vervaardigen van speciaal papier en karton, met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | - | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| e) | de fabricage, in industriële installaties, van papier of karton met een productiecapaciteit van meer dan 20 ton per dag (Er kan overlapping zijn met rubriek a) tot en met d).) | 1 | E,M,X,Yk | A | M1 | O,S
”;
154° in rubriek 34.1, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
155° in rubriek 34.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-05130386804cfc4eac28da1d (cited by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
156° in rubriek 36.1 en 36.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
157° rubriek 36.3, 2°, wordt opgeheven;
158° in rubriek 38.1 wordt aan kolom 6 de code “M2” toegevoegd;
159° in rubriek 39.5, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
160° in rubriek 41.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
161° in rubriek 41.4, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
162° in rubriek 41.7 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
163° in rubriek 41.9, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
164° in rubriek 41.10 wordt in kolom 2 tussen de woorden “of het verven” en de woorden “van textielvezels” de woorden “of afwerken” ingevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
165° rubriek 41.11 wordt opgeheven;
166° in rubriek 42.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
167° in rubriek 42.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
168° in rubriek 42.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
169° in rubriek 42.5 wordt aan kolom 6 de code “M2” toegevoegd;
170° in rubriek 43.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
171° in rubriek 43.3, 1°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
172° in rubriek 43.3, 2°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;
174° in rubriek 44.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
175° in rubriek 44.2, 3° a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-80a4412a3e8a5f147a7c178e (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
176° rubriek 45.1 wordt vervangen door wat volgt:
“
45.1. | De exploitatie van slachthuizen:
| a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
| | 1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
| | 2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
| b) | voor pluimvee en konijnen:
| | 1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
| | 2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
| c) | rituele slachtingen in het kader van godsdienstbeleving | 3
| d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
”;
177° in rubriek 45.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
178° in rubriek 45.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
179° in rubriek 45.4 wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
180° in rubriek 45.5, wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
181° rubriek 45.6, a), 3°, wordt vervangen door wat volgt:
“
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | | B | M2
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | | B | M2
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0, lk-d8be49c7-34bd-424a-a4eb-6202b0eef979, lk-ee16fcf7-398c-405d-a717-383ee5324431)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-7206f018-40e2-4205-8356-77b6f15687d0, lk-d8be49c7-34bd-424a-a4eb-6202b0eef979, lk-ee16fcf7-398c-405d-a717-383ee5324431)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0, lk-d8be49c7-34bd-424a-a4eb-6202b0eef979, lk-ee16fcf7-398c-405d-a717-383ee5324431)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-1995 p-865393b7d344774e52d9f749 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
42.1. | automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals personenwagens, autobussen, tractoren, opleggers) | 1 | M | B | M2 | A
42.2. | Scheepswerven
42.2.1. | Scheepswerven | 1 | M | B | M2 | A
42.2.2. | inrichtingen voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer opmerking: Er kan een overlapping zijn met subrubriek 42.2.1. | 1 | M | A | M1 | A
42.3. | inrichtingen voor de bouw en reparatie van luchtvaartuigen | 1 | | B | | A
42.4. | inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
42.5. | Spoorwegmaterieelfabrieken | 1 | | B | M2 | A
43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43.
43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:
1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3
b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3
c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2
b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2
3° | meer dan 5000 kW | 1 | M | B | M2 | A
43.2. | […]
```

### flemish-vlarem-ii-1995 p-e1fe4bcb45eb84aa382d5bc3 (cited by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
43.3. | het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1 en 43.4.
1° | meer dan 20 MW tot 50 MW | 1 | M,E | B | M2 | A
2° | 50 MW of meer | 1 | M,E,X | B | M1 | A,S
43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A
44. | Vetten, wassen, oliën, paraffine, glycerine, stearine, harsen en andere niet voor voeding bestemde soortgelijke producten (zie ook rubriek 2.1.1)
44.1. | vetsmelterijen met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | M | B | M2 | A
44.2. | andere inrichtingen voor het vervaardigen of behandelen van plantaardige of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen dan de inrichtingen, vermeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
44.3. | opslagplaatsen voor vetten, wassen, oliën of andere niet-eetbare vetstoffen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T
45. | Voedings- en genotmiddelenindustrie (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1. | De exploitatie van slachthuizen:
a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
```

### flemish-vlarem-ii-1995 p-522f84e840016a5a2a340408 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
b) | voor pluimvee en konijnen:
1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
c) | rituele slachtingen in het kader van godsdienstbeleving | 3
d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
45.2. | smelterijen van voedingsvetten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
45.3. | inrichtingen voor het bereiden van voedingsvetten van plantaardige of dierlijke oorsprong: oliën, vetten, margarines, gelatine enzovoort, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-7206f018-40e2-4205-8356-77b6f15687d0)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarema-2012 p-cc71289d54a6887fa5d70a19 (cited by lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef, lk-f9548b46-8728-4e57-b10b-7018ad8dfc00)

```text
De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;
2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden.
```

### flemish-vlarema-2012 p-867f74acdd7bc689d2ffdc24 (cited by lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef, lk-f9548b46-8728-4e57-b10b-7018ad8dfc00)

```text
De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.
De OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.
De registratie geldt voor een periode van tien jaar.
```

### flemish-vlarema-2012 p-5e18ce4fe9471b877a7668d0 (context by lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef)

```text
Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld. Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM. De OVAM past de gewijzigde gegevens in het register van geregistreerde vervoerders aan.
De registratie kan niet aan derden worden doorgegeven.
Bij stopzetting van de activiteiten kan de geregistreerde vervoerder van afvalstoffen op zijn verzoek de registratie opheffen. De vervoerder wordt dan verwijderd uit het register van geregistreerde vervoerders. De geregistreerde vervoerder meldt de stopzetting van de activiteiten elektronisch aan de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (context by lk-d8be49c7-34bd-424a-a4eb-6202b0eef979)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (cited by lk-d8be49c7-34bd-424a-a4eb-6202b0eef979)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-de873ac9a6863cdfaed9b2b3 (cited by lk-d8be49c7-34bd-424a-a4eb-6202b0eef979, lk-ee16fcf7-398c-405d-a717-383ee5324431)

```text
§2. De externe audit, vermeld in paragraaf 1, gaat na of het milieubeheersysteem en de uitvoering ervan conform artikel 4.1.9.3.2 is en, in voorkomend geval, conform artikel 2.4.1 van titel III van het VLAREM van 16 mei 2014.
De externe auditor is een van de volgende instanties of personen:
1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93, is geaccrediteerd als certificatie-instelling voor managementsystemen;
2° een natuurlijke of rechtspersoon die overeenkomstig artikel 2, lid 20, van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie een vergunning als milieuverificateur heeft verkregen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5236ee39aa5ceed87a2df75f (cited by lk-d8be49c7-34bd-424a-a4eb-6202b0eef979, lk-ee16fcf7-398c-405d-a717-383ee5324431)

```text
Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2.
Onderafdeling 4.1.9.4. EMAS-registratie
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-1e6806025bfe1e9c1da96a6a (context by lk-ee16fcf7-398c-405d-a717-383ee5324431)

```text
Art. 4.1.9.4.1. Voor de toepassing in het Vlaamse Gewest van de EMAS-verordening van 25 november 2009, en rekening houdend met het samenwerkingsakkoord van 12 mei 2017 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijke Gewest betreffende de uitvoering van deze verordening wordt voor het Vlaamse Gewest het Departement Omgeving aangewezen als bevoegde instantie die belast is met de registratie van de organisaties, de weigering en de vernieuwing van de registraties, de inschrijving, schorsing of schrapping van de organisaties uit het register, alsook met de toepassing van de voorschriften voor het registratieproces, vermeld in artikel 12 van de vermelde verordening, en de uitvoering van alle overige opdrachten die ingevolge de vermelde verordening van de bevoegde instantie worden verwacht.
```

### flemish-vlarema-2012 p-aeeb06b1a4b0111849e023c3 (context by lk-f9548b46-8728-4e57-b10b-7018ad8dfc00)

```text
Gesmolten dierlijke vetten afgeleid van categorie 1-, 2- en 3-materiaal mogen verstookt worden als aan al de volgende criteria voldaan wordt:
1° de dierlijke vetten ontstaan in een conform verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 erkende verwerkingsinstallatie;
2° de verbrandingsinstallatie waarin de dierlijke vetten als brandstof verstookt of verbrand worden, is vergund en erkend voor het verstoken of het verbranden van dierlijke vetten;
3° voor de gesmolten dierlijke vetten afgeleid van categorie 3-materiaal werd conform artikel 4.5.3 van dit besluit een afwijking op het verbrandingsverbod verkregen.
In dit artikel wordt verstaan onder:
1° categorie 1-materiaal: categorie 1-materiaal als vermeld in artikel 8 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
2° categorie 2-materiaal: categorie 2-materiaal als vermeld in artikel 9 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002.
```

