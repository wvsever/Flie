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
  "detail": "run by the remote factory executor at 376927c8d937e166d9cd1a67866e0d504c5fc6ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 376927c8d937e166d9cd1a67866e0d504c5fc6ea"
 }
]
```

## lk-18acbe6f-bf44-40eb-be35-50c557dffd72

- inputSha256: `95bd2eacfb346ffdc94fc43271b271250bc1fb309f930920652f42270fd0352b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (cited), flemish-vlarem-ii-1995/p-f771d7c29977bd6ad86e3028 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (context), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (cited), flemish-vlarem-ii-1995/p-7f590c72c314921548115c99 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b20980a93014b5f8f4fc5fb2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-54e94804663eee940dbd52ce (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-85f15a1b9dfec46a8858fadb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-44df85eeb306fe6a877bf2c2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-80b387df831c6b424da133d3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd6601a53e231a4e6047da7c (context), flemish-permit-government-decree-2015/p-59740c9f67410e84af050ef4 (context), flemish-permit-government-decree-2015/p-6d10800f956e060dda4fbf82 (cited), flemish-permit-government-decree-2015/p-2ad1f47a5dd1d423a942ac5a (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18acbe6f-bf44-40eb-be35-50c557dffd72","kind":"prohibition","title":"VLAREM II annex 5.2.4.1, appendix A, points 1.2.9 and 2.1 h) (permanent storage of waste in a deep underground space such as a salt mine, under the landfill rules for rubrics 2.3.6 and 2.4.4; annex version from 1 August 2006): waste that contains or can generate dangerous substances that can harm human health, such as germs of contagious diseases, may not be accepted in an underground storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)\nBijlage A\nVEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-188d8e25c16e6961d869ba1a","versionStart":"2014-10-04","quote":"Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-54e94804663eee940dbd52ce","quote":"Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-80b387df831c6b424da133d3","versionStart":"2026-12-12","quote":"\"ondergrondse opslag van afvalstoffen\" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6d10800f956e060dda4fbf82","versionId":"1283782","versionStart":"2017-02-23","quote":"- ondergrondse opslag van afvalstoffen : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;"},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"}],"actor":{"text":"Operator of a permanent deep underground storage for waste (ondergrondse opslagplaats) that falls under the landfill section 5.2.4; the annex does not name the addressee.","evidenceIds":["e4","e5","e6","e8"]},"action":{"text":"Do not accept waste that contains or can generate dangerous substances that can harm human health, such as germs of contagious diseases.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The rule is about underground storage of waste as VLAREM II defines it: a permanent waste storage facility in a deep underground space such as a salt or potash mine (art. 1.1.2). A buried container or tank, or temporary storage of waste on a site, is not such a facility.","evidenceIds":["e8"]},{"text":"Section 5.2.4 (landfills), to which art. 5.2.4.1.11 belongs, applies to the installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e6","e7"]},{"text":"Applies to the acceptance of waste in underground storage, which is allowed only in accordance with the site-specific safety assessment defined in annex 5.2.4.1 (art. 5.2.4.1.11).","evidenceIds":["e5"]}],"timing":[{"text":"Annex version from 1 August 2006.","evidenceIds":["e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Location: annex 5.2.4.1, appendix A ('Veiligheidsbeoordeling voor het aanvaarden van afval in ondergrondse opslagplaatsen'); the passage label 'Art. 5.2.6.10.1 § 3' in the passage index is an extraction artefact. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 5.2.4.1 in its version from 1 August 2006 and art. 5.2.4.1.11 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Actor: the annex does not name the addressee; art. 5.2.4.1.11 makes acceptance of waste in an underground storage depend on the site-specific safety assessment defined in annex 5.2.4.1, so the rule is read as binding whoever accepts waste in an underground storage (its operator). The 'richtlijn afvalstoffen' referred to in point 2.1 is not archived.","Point 2.1 lists further waste excluded from underground storage (for example biodegradable waste, waste with a penetrating odour, waste that can produce a toxic or explosive gas-air mixture); those exclusions are not stated in this record.","LR5 improvement 2026-12-25: split from lk-1e20de52-7da9-406b-a457-2687c9e62d0c: point 1.2.9 of appendix A holds two rules with different objects; this record states the refusal of waste harmful to human health (with point 2.1 h) on germs of contagious diseases). The separation from mining activities is lk-8880ed40-780a-4e85-a44f-5efc8dbb895c. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","evidenceIds":["e1"],"note":"Atomic successor: annex 5.2.4.1, appendix A, point 1.2.9, second sentence, with point 2.1 h) (acceptance ban on waste harmful to human health)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e6","e9","e10"],"note":"Later than strictly necessary. The annex is archived in its version from 1 August 2006, art. 5.2.4.0.1 from 20 September 2013 and art. 5.2.4.1.11 from 4 October 2014. The youngest part is the definition of underground storage in art. 1.1.2, which art. 165 of the Flemish government decree of 27 November 2015 added from 23 February 2017; the version of art. 1.1.2 from 12 December 2026 repeats it. The rule itself applied earlier, without that definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b08

- inputSha256: `7ec5cb4a391b5c452721ecf1061d8c4831069c15580fd08fd8453d7fa7fe3d11`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (cited), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-356339e7db841da8fc21be10 (cited), flemish-vlarem-ii-1995/p-56c3bdc57df0cc3b765c7968 (cited), flemish-vlarem-ii-1995/p-da9b07ef7dad6dc62b77e76b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-436ca262862464e6038104ac (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e1ff4e96fbc29c823ef3fc2 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-00c3228a071f744d1f7de522 (context), flemish-vlarem-ii-1995/p-97435bf480afdf89f06e5804 (context), flemish-vlarem-ii-1995/p-054c2c42b0d559d89f1089df (cited), flemish-vlarem-ii-1995/p-fefde44a994123bf9ab28f43 (context), flemish-vlarem-ii-1995/p-1f98becfea94d2a5dd5b7a33 (context), flemish-vlarem-ii-1995/p-381c7dbe6281b0b164472406 (cited), flemish-vlarem-ii-1995/p-feebab69179e9f13fd57a3ba (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b08","kind":"threshold","title":"VLAREM II annex 4.4.5, part B, II (counted-fibre method for asbestos emissions to air from classified installations), point 6.1: airtightness tests are carried out over the whole sampling line, with the sampling head carefully sealed and the sampling pump running; the leakage may not exceed 1% of the normal sampling flow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-304fc4986021f55039ae74ac","quote":"II. Telbare-vezelmethode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-356339e7db841da8fc21be10","quote":"B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-56c3bdc57df0cc3b765c7968","quote":"BIJLAGE 4.4.5. (vanaf )"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9e1ff4e96fbc29c823ef3fc2","quote":"BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-054c2c42b0d559d89f1089df","versionStart":"2019-10-01","quote":"Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-381c7dbe6281b0b164472406","versionStart":"2019-10-01","quote":"§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Laboratory recognised for air measurements, or the operator, carrying out an asbestos emission measurement by the counted-fibre method (art. 4.4.4.2, §§ 2 and 4; annex 4.4.5, B, II).","evidenceIds":["e6","e7","e2"]},"action":{"text":"Carries out airtightness tests over the whole sampling line so that leaks cause no measurement errors, sealing the sampling head carefully and putting the sampling pump into operation.","evidenceIds":["e1"]},"conditions":[{"text":"The measurement concerns a classified installation: art. 4.4.4.2, which makes annex 4.4.5 apply, stands in part 4 of VLAREM II, the general environmental conditions for classified installations, and its § 4 speaks of measurements prescribed by VLAREM II or by the environmental permit of the classified installation or activity.","evidenceIds":["e9","e7"]},{"text":"The counted-fibre method of annex 4.4.5, part B, II, is used for the measurement of asbestos emissions; art. 4.4.4.2, § 2, requires either the gravimetric or the counted-fibre method of annex 4.4.5.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"An air sample is taken from a duct through which asbestos dust is emitted and passed through a filter, and the asbestos fibres retained on the filter are counted.","evidenceIds":["e8"]}],"quantities":[{"text":"Leak loss must not exceed 1% of the normal sampling flow.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which titles annex 4.4.5 'Lucht: monstername en analysemethode asbest' and holds the same wording; the annex carries no start date in either copy ('vanaf ' blank; '(... - ...)'). Force rests on that consolidation, and the Official Gazette texts were not read.","The passage ID is a generated text range of annex 4.4.5, part B, II, points 6 to 9; the article label 'Art. 2.3.7.9.1' in the generated passage index is an extraction artefact and not the provision. The annex refers to 'de richtlijn' and to Directive 83/477/EEC, which were not read. Art. 4.4.1.1 (scope of chapter 4.4) appears only as '...' in the archived copies.","The annex concerns asbestos emissions to air from a duct; workplace exposure or ambient measurements are not covered here. For non-classified works, such as demolition and asbestos removal, part 6 of VLAREM II has its own article (art. 6.4.0.1). Its § 1 makes the emission limits of annex 4.4.2, 15° apply, but it names no measuring method; whether annex 4.4.5 must be used there is not settled here.","The gravimetric method has the same leak test with the same limit (annex 4.4.5, part B, I, point 7.1); it is not proposed separately.","LR5 improvement 2026-12-25: the annex, its part B, II (counted-fibre method) and art. 4.4.4.2, § 2 (choice of method) and § 4 (who measures) were added as evidence; the title, actor and conditions now name the annex and the method.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e7"],"note":"Later than strictly necessary. The Codex Vlaanderen prints annex 4.4.5 without a start date; the only amendment that it marks in part B took effect on 1 May 1999. The date is that of the archived version of art. 4.4.4.2, which makes the method apply. The same sentence on asbestos emissions was already in the text of that article in the Flemish government decree of 16 May 2014, so the rule applied earlier; since when is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b09

- inputSha256: `be58a8d95b7cefff577e93a22bb134e7b49677cfbd0046550d03368dd1daaa77`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (cited), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-356339e7db841da8fc21be10 (cited), flemish-vlarem-ii-1995/p-56c3bdc57df0cc3b765c7968 (cited), flemish-vlarem-ii-1995/p-da9b07ef7dad6dc62b77e76b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-436ca262862464e6038104ac (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e1ff4e96fbc29c823ef3fc2 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-00c3228a071f744d1f7de522 (context), flemish-vlarem-ii-1995/p-97435bf480afdf89f06e5804 (context), flemish-vlarem-ii-1995/p-054c2c42b0d559d89f1089df (cited), flemish-vlarem-ii-1995/p-fefde44a994123bf9ab28f43 (context), flemish-vlarem-ii-1995/p-1f98becfea94d2a5dd5b7a33 (context), flemish-vlarem-ii-1995/p-381c7dbe6281b0b164472406 (cited), flemish-vlarem-ii-1995/p-feebab69179e9f13fd57a3ba (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b09","kind":"threshold","title":"VLAREM II annex 4.4.5, part B, II (counted-fibre method for asbestos emissions to air from classified installations), point 6.3: the sampling duration depends on the process type and the size of the sampling nozzle, must be long enough for the filter to collect 100 to 600 countable asbestos fibres per mm² and must be representative of the whole process monitored","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-304fc4986021f55039ae74ac","quote":"II. Telbare-vezelmethode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-356339e7db841da8fc21be10","quote":"B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-56c3bdc57df0cc3b765c7968","quote":"BIJLAGE 4.4.5. (vanaf )"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9e1ff4e96fbc29c823ef3fc2","quote":"BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-054c2c42b0d559d89f1089df","versionStart":"2019-10-01","quote":"Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-381c7dbe6281b0b164472406","versionStart":"2019-10-01","quote":"§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Laboratory recognised for air measurements, or the operator, carrying out an asbestos emission measurement by the counted-fibre method (art. 4.4.4.2, §§ 2 and 4; annex 4.4.5, B, II).","evidenceIds":["e6","e7","e2"]},"action":{"text":"Chooses a sampling period long enough for the sampling filter to collect 100 to 600 countable asbestos fibres per mm² and representative of the whole process monitored.","evidenceIds":["e1"]},"conditions":[{"text":"The measurement concerns a classified installation: art. 4.4.4.2, which makes annex 4.4.5 apply, stands in part 4 of VLAREM II, the general environmental conditions for classified installations, and its § 4 speaks of measurements prescribed by VLAREM II or by the environmental permit of the classified installation or activity.","evidenceIds":["e9","e7"]},{"text":"The counted-fibre method of annex 4.4.5, part B, II, is used for the measurement of asbestos emissions; art. 4.4.4.2, § 2, requires either the gravimetric or the counted-fibre method of annex 4.4.5.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"An air sample is taken from a duct through which asbestos dust is emitted and passed through a filter, and the asbestos fibres retained on the filter are counted.","evidenceIds":["e8"]},{"text":"The duration depends on the type of process monitored and the size of the sampling nozzle.","evidenceIds":["e1"]}],"quantities":[{"text":"100–600 countable asbestos fibres per square millimetre.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which titles annex 4.4.5 'Lucht: monstername en analysemethode asbest' and holds the same wording; the annex carries no start date in either copy ('vanaf ' blank; '(... - ...)'). Force rests on that consolidation, and the Official Gazette texts were not read.","The passage ID is a generated text range of annex 4.4.5, part B, II, points 6 to 9; the article label 'Art. 2.3.7.9.1' in the generated passage index is an extraction artefact and not the provision. The annex refers to 'de richtlijn' and to Directive 83/477/EEC, which were not read. Art. 4.4.1.1 (scope of chapter 4.4) appears only as '...' in the archived copies.","The annex concerns asbestos emissions to air from a duct; workplace exposure or ambient measurements are not covered here. For non-classified works, such as demolition and asbestos removal, part 6 of VLAREM II has its own article (art. 6.4.0.1). Its § 1 makes the emission limits of annex 4.4.2, 15° apply, but it names no measuring method; whether annex 4.4.5 must be used there is not settled here.","Under the gravimetric method the duration rule differs: the period must collect enough material for weighing (annex 4.4.5, part B, I, point 7.3).","LR5 improvement 2026-12-25: the annex, its part B, II (counted-fibre method) and art. 4.4.4.2, § 2 (choice of method) and § 4 (who measures) were added as evidence; the title, actor and conditions now name the annex and the method.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e7"],"note":"Later than strictly necessary. The Codex Vlaanderen prints annex 4.4.5 without a start date; the only amendment that it marks in part B took effect on 1 May 1999. The date is that of the archived version of art. 4.4.4.2, which makes the method apply. The same sentence on asbestos emissions was already in the text of that article in the Flemish government decree of 16 May 2014, so the rule applied earlier; since when is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c

- inputSha256: `79d9ba5d6f6b793e5bc8ea67cea59d356c88f4c825bf0cc0762b02db932cccd2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (context), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (cited), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (cited), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-bb774e36514c37f40fcb221f (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-c8f37c4ff8928518442c92f3 (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-f6588a4e5aded8638b697c12 (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-55e06e3adb101c18dde711cb (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-adf02303995314f3cfe5c9de (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-bff798f73c8b1e262f9909a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c","kind":"obligation","title":"VLAREM II art. 5.53.6.1/2.2 (drainage, subrubric 53.3, version from 6 October 2024): unless the environmental permit states otherwise, a drainage built from 1 July 2025, or whose underground construction is completely renewed from that date, is built so that the discharge of soil and groundwater can be controlled according to the use of the land and completely stopped, and no more and no longer is drained than necessary for the intended use; this applies only within areas designated by the Flemish minister on slope, permeability and groundwater supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4026e9f42b4fc21cec648144","versionStart":"2024-10-06","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"ART 5.53.6.1/2.2. (vanaf 2024-10-06)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:\n1° hellingsgraad;\n2° doorlatendheid;\n3° grondwateraanvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3."},{"id":"e6","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19","passageId":"p-c8f37c4ff8928518442c92f3","quote":"de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne."},{"id":"e7","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19","passageId":"p-adf02303995314f3cfe5c9de","quote":"Inwerkingtreding : 13 juni 2025"}],"actor":{"text":"Operator of a drainage classified under subrubric 53.3.","evidenceIds":["e1","e5"]},"action":{"text":"Builds the drainage so that the discharge of soil and groundwater can be controlled on the basis of the use of the land or site and completely stopped, and discharges no more and no longer than necessary for the intended use.","evidenceIds":["e3"]},"conditions":[{"text":"Only within areas the Flemish minister designates, on advice of the groundwater entity of the Flemish Environment Agency (VMM), on the criteria slope, permeability and groundwater supply. The ministerial decree of 19 May 2025 designates these areas on the map in its annex.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3"]}],"timing":[{"text":"Drainages built, or whose underground construction is completely renewed, from 1 July 2025.","evidenceIds":["e3"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1/2.1 to 5.53.6.1/2.3 only in their version from 6 October 2024 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: subsection 5.53.6.1/2 applies to the activities of subrubric 53.3 of the classification list (art. 5.53.6.1/2.1): drainage to make or keep the use or exploitation of land possible, where the drained groundwater is discharged by gravity (VLAREM II annex 1, subrubric 53.3, archived version from 3 November 2026 to 25 September 2027). The archived version of annex 1 from 26 September 2027 keeps the description of subrubric 53.3 but splits point 3° (historical drainage) by distance to a habitat-directive area, which changes the class, not the subrubric.","The minister designated the areas by ministerial decree of 19 May 2025, in force on 13 June 2025 (Belgian Official Gazette of 3 June 2025). The archived text leaves out the map, so this record cannot say whether a given parcel lies in a designated area: check the map. Later changes to the designation, and permit or notification conditions that may depart from this rule, were not checked.","Art. 5.53.6.1/2.3 (no measuring device, a derogation from art. 5.53.3.1) is a separate rule, held in lk-440f909f-6cb9-4470-8f39-052bc6265508. The actor is the operator, as the binding text names no installer.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/2.2 (controllable drainage design in designated areas)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e3","e2","e4","e6","e7"],"note":"VLAREM II art. 5.53.6.1/2.2 is printed in its version from 6 October 2024 but covers only drainages built, or whose underground construction is completely renewed, from 1 July 2025. The areas in which it applies were designated before that day, by the ministerial decree of 19 May 2025, in force on 13 June 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd

- inputSha256: `6f6c4a55f4dab1b3b2ffde76c9873d9a92cf92766506b67bb67fe547d0e854ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (cited), flemish-vlarem-ii-1995/p-f5f2a076f03a6212de1d3216 (context), flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-677b74fb8a6b48494d761b43 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-87a3fb60fe89dd5c6e405aab (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-03d03ed9b84c24281111724f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-1995/p-9e6f5f0d0737485fcb5bdd6c (context), flemish-vlarem-ii-1995/p-ab5c9999bcfb83604d2c17bd (cited), flemish-vlarem-ii-1995/p-475c7bf15ca2c448428309a1 (context), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-822db08c92b0ec348d5a46bc (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-452e2956a4f4902542e4c299 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd","kind":"threshold","title":"VLAREM II art. 4.2.9.1 § 3, 3° (version from 8 April 2025): dewatering water whose discharge is classified in rubric 3.8 of the classification list, discharged into a public sewer connected to a sewage treatment plant, must, unless the permit states otherwise, have pH between 6 and 9.5, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether-extractable substances, must not without express permit contain substances that endanger sewer staff, damage or block pipes, disturb pumps and treatment or pollute the receiving water, and volumes above 10 m³ per hour need the express consent of the treatment plant operator; these limits do not cover discharges that are not classified, for which art. 6.2.2.1.2 § 5 sets stricter pH and suspended-solids limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;\nb) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:\n1) 1 g/l zwevende stoffen;\n2) 0,5 g/l stoffen, extraheerbaar met petroleumether;\nc) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:\n1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\n2) ze kunnen de leidingen beschadigen of verstoppen;\n3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;\n4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec7d9c56113851331edd2d20","versionStart":"2025-04-08","quote":"e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-87a3fb60fe89dd5c6e405aab","versionStart":"2025-04-08","quote":"wordt een afdeling 4.2.9 toegevoegd, die luidt als volgt"},{"id":"e5","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:\n1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\n2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\n3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0b1044a25c32b00e726f689d","versionStart":"2024-10-06","quote":"Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit."},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60"},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5967124b1d41b550b774c5f4","quote":"2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:\n\"Rubriek 3.8.\nrubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO\n3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5."}],"actor":{"text":"Operator discharging dewatering water, classified for its discharge in rubric 3.8 of the classification list, into a public sewer connected to a sewage treatment plant.","evidenceIds":["e1","e6"]},"action":{"text":"Meets the sewer discharge conditions unless the environmental permit states otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"The discharge is classified in rubric 3.8: the water comes from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5, and none of the four exceptions of rubric 3.8 applies.","evidenceIds":["e6","e7"]},{"text":"The steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allow the water to be discharged.","evidenceIds":["e6"]},{"text":"Without express permit the water contains no substances that endanger sewer and treatment staff, can damage or block pipes, hinder pumping and treatment, or can pollute the receiving surface water.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not classified in rubric 3.8, so not covered by these limits: (a) water without annex 2C hazardous substances above the assessment values of art. 4.2.9.1 § 3, 4°; (b) water without such substances above ten times those values, at most 1000 m³ per day, dewatering of at most six months; (c) water other than potentially polluted dewatering water, at most 1000 m³ per day, dewatering of at most six months; (d) water other than potentially polluted dewatering water, at most 1000 m³ per day, dewatering for building public line infrastructure, for the duration of the works.","evidenceIds":["e6","e7"]},{"text":"Dewatering water that is not classified for its discharge falls under art. 6.2.2.1.2 § 5 instead (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): pH between 6.5 and 9 (or the natural groundwater pH where that is outside this range), BOD5 at most 25 mg/l and suspended solids at most 60 mg/l.","evidenceIds":["e8"]}],"timing":[{"text":"Article version applicable from 8 April 2025.","evidenceIds":["e3"]}],"quantities":[{"text":"Only for discharges classified in rubric 3.8: pH between 6 and 9.5; suspended solids at most 1 g/l; petroleum-ether-extractable substances at most 0.5 g/l.","evidenceIds":["e1","e6"]},{"text":"Volumes above 10 m³ per hour only after express consent of the operator of the sewage treatment plant.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. The archived Codex copy of the versions in force on 13 December 2026 has the same text of §§ 1 and 3, of art. 6.2.2.1.2 § 5 and of rubric 3.8. Later amendments were not checked.","Only § 3, 3° is stated here. § 3, 1° (hazardous substances of annex 2C, best available techniques; see lk-ec4a8a8a-9b68-46b4-964a-097304c5c578) and § 3, 4° also apply to these discharges: under 4° annex 2C substances may only be discharged if the permit sets emission limit values for them or if their concentration is below the classification criterion of annex 2.3.1, art. 3. Point d) of 3° refers to the criteria of the Flemish Government decree of 21 February 2014 on discharges to public treatment plants, not read.","Whether the sewer may be used at all is decided first by the dewatering cascade; for construction dewatering of subrubric 53.2 see lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd.","The full rubric 3.8, with its classes, is in lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506. It is quoted here from the version from 3 November 2026; the passage index labels it 'Art. 5.59.1.2 §3', which is an extraction artefact. The scope of art. 6.2.2.1.2 § 5 is described in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac.","The wording of art. 6.2.2.1.2 § 5 from before 8 April 2025, which art. 67 of the decree of 21 June 2024 keeps for running discharges, is not archived; its limits are not known here. The Codex text of that decree dates its art. 47 from 26 September 2025, but the ministerial decree of 30 September 2024 and the consolidated article give 8 April 2025.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e3","e1","e2","e4","e5","e6","e9","e10","e11"],"note":"VLAREM II art. 4.2.9.1 is new from 8 April 2025: art. 7 of the Flemish government decree of 21 June 2024 added it, and the ministerial decree of 30 September 2024 set the start. Rubric 3.8, which sets its scope, was inserted by art. 55, 2° of the same decree and started on the same day. The transitional rule of art. 4.2.9.1, § 4 is only about the test values of § 3, 4°, not about the sewer conditions of 3°. Art. 67 of the decree is about part 6, not about this article: the earlier art. 6.2.2.1.2, § 5 stays applicable to the dewatering discharges of that article that started before 8 April 2025. Permit applications and notifications filed before that date are decided under the old classification list (art. 68)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex texts, the latest with the versions in force on 13 December 2026, show no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
Er is een diepgaand onderzoek naar de hydraulische eigenschappen nodig om het stroompatroon van het grondwater in de omringende lagen te beoordelen op basis van informatie over de hydraulische geleidbaarheid van de gesteentemassa, scheuren en de hydraulische gradiënten.
1.2.4. Geochemische beoordeling
Er is diepgaand onderzoek naar de samenstelling van het gesteente en het grondwater nodig voor een beoordeling van de huidige samenstelling van het grondwater en de mogelijke ontwikkeling daarvan in de tijd, de aard en hoeveelheid van scheuren opvullende mineralen, alsmede een kwantitatieve
mineralogische beschrijving van het opberggesteente. Het effect van variabiliteit op het geochemische systeem dient te worden beoordeeld.
1.2.5. Beoordeling van het effect op de biosfeer
Er is onderzoek nodig naar de biosfeer waarop de ondergrondse opslagplaats effect zou kunnen hebben. Er zijn referentiestudies nodig om plaatselijke natuurlijke achtergrondniveaus van relevante stoffen te definiëren.
1.2.6. Beoordeling van de operationele fase
Voor de operationele fase dient de analyse het volgende aan te tonen :
1. de stabiliteit van de onderaardse ruimten overeenkomstig punt 1.2.2;
2. er is geen onaanvaardbaar risico dat er een route ontstaat van de afvalstoffen naar de biosfeer;
3. er zijn geen onaanvaardbare risico's die van invloed zijn op de exploitatie van de opslagplaats.
Tegelijk met het aantonen van de operationele veiligheid moet een systematische analyse van de exploitatie van de opslagplaats worden gemaakt op basis van specifieke gegevens over de afvalboekhouding, het beheer van de voorziening en het exploitatieplan. Aangetoond dient te worden
dat de afvalstoffen niet op een zodanige chemische of fysische wijze met het gesteente zullen reageren dat de sterkte en dichtheid van het gesteente kunnen worden aangetast en de opslagplaats zelf in gevaar kan worden gebracht. Om deze redenen mogen, naast de krachtens artikel 5, lid 3, van de richtlijn afvalstoffen uitgesloten afvalstoffen, afvalstoffen die onder de opslagomstandigheden(temperatuur, vochtigheid) spontaan kunnen ontbranden, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels niet worden aanvaard.
Nagegaan dient te worden welke specifieke incidenten in de operationele fase kunnen leiden tot het ontstaan van een route tussen de afvalstoffen en de biosfeer. De verschillende typen potentiële operationele risico's dienen in specifieke categorieën te worden ondergebracht. De mogelijke effecten ervan dienen te worden beoordeeld. Aangetoond dient te worden dat er geen onaanvaardbaar risico bestaat dat de opslagplaats zodanig deformeert dat er een verbinding met de biosfeer kan ontstaan.
Er dient te worden gezorgd voor maatregelen voor noodsituaties.
1.2.7. Langetermijnbeoordeling
Teneinde aan de doelstellingen van duurzaam storten te voldoen, moet de risicobeoordeling ook betrekking hebben op de lange termijn. Er dient met zekerheid te worden vastgesteld dat er na beëindiging van de actieve exploitatie van de ondergrondse opslagplaats ook op lange termijn geen routes naar de biosfeer ontstaan.
Ten aanzien van de barrières van de ondergrondse opslaglocatie (bijvoorbeeld de kwaliteit van de afvalstoffen, aangelegde structuren, aanaarding en afdichting van schachten en boorgaten), het gedrag van het opberggesteente, de omringende lagen en de deklaag is een kwantitatieve langetermijnbeoordeling nodig op basis van voor de opslagplaats specifieke gegevens of voldoende voorzichtige veronderstellingen. Daarbij dient rekening te worden gehouden met de geochemische en geohydrologische omstandigheden zoals de grondwaterstroom (zie de punten 1.2.3 en 1.2.4), de doeltreffendheid van de barrière, de natuurlijke binding aan de grond alsmede de uitloging van de gestorte afvalstoffen.
De veiligheid op lange termijn van een ondergrondse opslagplaats dient te worden aangetoond door middel van een veiligheidsbeoordeling. Deze dient een beschrijving te omvatten van de begintoestand op een nauwkeurig omschreven tijdstip (bijvoorbeeld het tijdstip van sluiting) gevolgd door een scenario van belangrijke veranderingen die in de loop van de geologische tijd zijn te verwachten. Ten slotte moeten de gevolgen van het vrijkomen van relevante stoffen uit de ondergrondse opslagplaats worden beoordeeld voor verschillende scenario's waarin rekening wordt gehouden met de mogelijke langetermijnontwikkeling van de biosfeer, de geosfeer en de ondergrondse opslagplaats.
Bij de beoordeling van de langetermijnrisico's van afvalstortplaatsen dient geen rekening te worden gehouden met stutten en de bekleding van de onderaardse ruimten vanwege de beperkte levensduur ervan.
```

### flemish-vlarem-ii-1995 p-1e20de527da9e06bf4572687 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
1.2.8. Milieueffectbeoordeling van de oppervlakte-ontvangstfaciliteiten
Hoewel de op de opslaglocatie aanvaarde afvalstoffen wellicht bestemd zijn voor ondergrondse verwijdering, dienen ze alvorens hun eindbestemming te bereiken aan het oppervlak te worden gelost, getest en mogelijk opgeslagen. De ontvangstfaciliteiten dienen zodanig te worden ontworpen en geëxploiteerd dat schade aan de gezondheid van de mens en het plaatselijke milieu wordt voorkomen. Ze moeten aan dezelfde eisen voldoen als alle andere ontvangstfaciliteiten voor afvalstoffen.
1.2.9. Beoordeling van overige risico's
Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten.
2. AANVAARDINGSCRITERIA VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
2.1. Uitgesloten afvalstoffen
In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden. Hierbij gaat het om de volgende afvalstoffen :
a) afvalstoffen, genoemd in artikel 5, lid 3, van de richtlijn afvalstoffen;
b) afvalstoffen en houders die onder de opslagomstandigheden met water of met het opberggesteente kunnen reageren, wat kan leiden tot :
- een verandering in het volume;
- het ontstaan van ontvlambare of toxische of explosieve stoffen of gassen; of
- andere reacties die de operationele veiligheid en/of de integriteit van de geologische barrière kunnen aantasten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in verenigbaarheidsgroepen worden ingedeeld; de verschillende groepen moeten in de opslagplaats fysiek gescheiden blijven.
c) afvalstoffen die biologisch afbreekbaar zijn;
d) afvalstoffen die een penetrante geur hebben;
e) afvalstoffen die een gas-luchtmengsel kunnen voortbrengen dat toxisch of explosief is; dit geldt in het bijzonder voor afvalstoffen die :
- toxische gasconcentraties teweegbrengen vanwege de partiële druk van hun bestanddelen;
- bij verzadiging binnen een houder concentraties vormen die hoger zijn dan 10 % van de concentratie die met de onderste explosiegrens overeenkomt;
f) afvalstoffen met onvoldoende stabiliteit om aan de geomechanische omstandigheden te beantwoorden;
g) afvalstoffen die onder de opslagomstandigheden ontvlambaar zijn of ontvankelijk zijn voor zelfontbranding, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels;
```

### flemish-vlarem-ii-1995 p-fa2203a8e7942053626ee5ad (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen).
2.2. Lijsten van afvalstoffen die geschikt zijn voor ondergrondse opslagplaatsen
Inerte afvalstoffen, gevaarlijke en niet gevaarlijke afvalstoffen, die niet krachtens 2.1 en 2.2 zijn uitgesloten, kunnen geschikt zijn voor ondergrondse opslagplaatsen.
De lidstaten kunnen lijsten opstellen van afvalstoffen die aanvaardbaar zijn in ondergrondse opslaginstallaties in overeenstemming met de klassen, vermeld in artikel 4 van de richtlijn afvalstoffen.
2.3. Risicobeoordeling van specifieke opslagplaatsen
Aanvaarding van afval op een bepaalde opslagplaats moet worden onderworpen aan een voor die opslagplaats specifieke risicobeoordeling.
De in punt 1.2 beschreven beoordelingen voor de op een ondergrondse opslagplaats te aanvaarden afvalstoffen dienen aan te tonen dat de mate van isolering van de biosfeer aanvaardbaar is. Aan de criteria dient onder opslagomstandigheden te worden voldaan.
2.4. Aanvaardbaarheidsvoorwaarden
Afvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in categorieën worden ingedeeld; de verschillende categorieën moeten in de opslagplaats fysiek gescheiden blijven.
3. AANVULLENDE OVERWEGINGEN : ZOUTMIJNEN
3.1. Belang van de geologische barrière
In de veiligheidsfilosofie voor zoutmijnen vervult het gesteente dat de afvalstoffen omgeeft, een dubbele rol :
- het fungeert als opberggesteente waarin de afvalstoffen worden ingekapseld.
- samen met de boven- en onderliggende ondoordringbare gesteentelagen (bijvoorbeeld anhydriet) werkt het gesteente als een geologische barrière, die is bedoeld om te voorkomen dat grondwater in de stortplaats binnendringt en om waar nodig te voorkomen dat vloeistoffen of gassen uit het opslaggebied ontsnappen. Schachten of boorgaten die door de geologische barrière heen gaan, moeten tijdens de exploitatie zijn afgedicht om binnendringing van water te voorkomen en moeten na beëindiging van de exploitatie van de stortplaats hermetisch worden afgesloten. Als de winning van mineralen langer doorgaat dan de exploitatie van de stortplaats, moet het stortgebied na beëindiging van de exploitatie worden afgedicht met een hydraulisch ondoordringbare dam die dient te worden gebouwd aan de hand van de berekende hydraulische bedrijfsdruk die met de diepte overeenkomt, zodat water dat in de nog geëxploiteerde mijn sijpelt, niet in het stortgebied kan doordringen.
- bij opslag in zoutmijnen wordt ervan uitgegaan dat het zout volledige insluiting biedt. De afvalstoffen zullen alleen met de biosfeer in contact komen bij een calamiteit of een gebeurtenis in de geologische tijd, zoals een aardverschuiving of erosie (bijvoorbeeld ten gevolge van het stijgen van de zeespiegel).
De kans dat de afvalstoffen tijdens de opslag veranderen, moet gering zijn. De gevolgen van dergelijke rampscenario's moeten in aanmerking worden genomen.
3.2. Langetermijnbeoordeling
Het aantonen van de veiligheid op lange termijn van de ondergrondse opslag in zoutgesteente dient voornamelijk te geschieden door het aanwijzen van zoutgesteente als de barrière. Zoutgesteente voldoet aan de eis dat het ondoordringbaar is voor gassen en vloeistoffen, dat het in staat is de afvalstoffen vanwege zijn convergente gedrag te omsluiten en dat het de afvalstoffen aan het einde van het transformatieproces geheel afsluit.
Het convergente gedrag van het zoutgesteente is derhalve niet in tegenspraak met de eis dat de onderaardse ruimten tijdens de exploitatiefase stabiel moeten zijn. De stabiliteit is van belang om de operationele veiligheid te waarborgen en de integriteit van de geologische barrière voor onbepaalde tijd te handhaven, zodat de biosfeer blijvend wordt beschermd. De afvalstoffen moeten permanent van de biosfeer worden geïsoleerd. Gecontroleerde verzakking van de deklaag of andere defecten die na verloop van lange tijd optreden, zijn alleen aanvaardbaar als kan worden aangetoond dat zich uitsluitend breukvrije transformaties zullen voordoen, dat de integriteit van de geologische barrière gehandhaafd blijft en dat er geen routes ontstaan waarlangs water in contact kan komen met de afvalstoffen of waarlangs afvalstoffen of bestanddelen ervan naar de biosfeer kunnen migreren.
```

### flemish-vlarem-ii-1995 p-f771d7c29977bd6ad86e3028 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72; excerpt; retrieve the complete passage with source.passages)

```text
4. AANVULLENDE OVERWEGINGEN : HARD GESTEENTE
Diepe opslag in hard gesteente wordt hier gedefinieerd als ondergrondse opslag op een diepte van enkele honderden meters, waarbij hard gesteente verschillende soorten stollingsgesteenten omvat zoals graniet of gneis, en ook sedimentgesteente zoals kalksteen en zandsteen kan omvatten.
4.1. Veiligheidsfilosofie
Diepe opslag in hard gesteente is een geschikte manier om te voorkomen dat toekomstige generaties met de verantwoordelijkheid voor de afvalstoffen worden belast, aangezien de opslagplaats een zodanige constructie dient te hebben dat deze passief is en geen onderhoud behoeft. Bovendien mag de constructie terugwinning van de afvalstoffen of de mogelijkheid tot het nemen van corrigerende maatregelen in de toekomst niet in de weg staan. Voorts dient de opslagplaats zo te zijn ontworpen, dat negatieve milieueffecten of mogelijke problemen die het resultaat zijn van de activiteiten van de huidige generatie, niet op toekomstige generaties worden afgewenteld.
Het hoofduitgangspunt van de veiligheidsfilosofie ten aanzien van de ondergrondse opslag van afvalstoffen is isolatie van de afvalstoffen van de biosfeer, alsmede natuurlijke binding aan de grond van verontreinigende stoffen die uit het afval weglekken. Voor sommige typen gevaarlijke stoffen en afvalstoffen is de noodzaak gebleken om de samenleving en het milieu te beschermen tegen voortdurende blootstelling gedurende lange perioden. Een lange periode betekent enkele duizenden jaren. Diepe opslag van afvalstoffen in hard gesteente kan inderdaad zulk een beschermingsniveau bieden. Deze opslag kan plaatsvinden in een voormalige mijn, waar de mijnbouwactiviteiten zijn beëindigd, of in een nieuwe opslaginstallatie.
In geval van opslag in hard gesteente is totale insluiting niet mogelijk. In dat geval moet een ondergrondse opslagplaats zodanig worden geconstrueerd, dat natuurlijke binding aan de grond in de omringende lagen de effecten van verontreinigende stoffen dermate opvangt, dat deze geenonomkeerbare negatieve effecten hebben op het milieu. Dit betekent dat het vermogen van de directe omgeving om verontreinigende stoffen af te zwakken en af te breken de aanvaardbaarheid van het vrijkomen van stoffen uit een dergelijke installatie zal bepalen.
Aan de eisen van de waterkaderrichtlijn van de EU (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). De beoordeling van een systeem voor diepe opslag dient op holistische wijze te geschieden, rekening houdend met de coherente functie van verschillende onderdelen van het systeem. Bij diepe opslag in hard gesteente zullen de afvalstoffen onder de grondwaterspiegel liggen. Artikel 11, lid 3, onder j), van de richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen. Voor diepe opslag in hard gesteente wordt aan deze eis voldaan door te voorkomen dat lozingen van gevaarlijke stoffen uit de opslagplaats de biosfeer en de voor de biosfeer toegankelijke bovenste delen van het grondwatersysteem bereiken in hoeveelheden of concentraties die schadelijke effecten zullen hebben. Daarom is een beoordeling van de waterstroombanen naar en in de biosfeer nodig.
Het effect van variabiliteit op het geohydraulische systeem dient te worden beoordeeld.
Bij diepe opslag in hard gesteente kan gasvorming optreden ten gevolge van aantasting van afvalstoffen, verpakking en aangelegde structuren op lange termijn. Hiermee dient rekening te worden gehouden bij het ontwerpen van locaties voor diepe opslag in hard gesteente.
Bijlage B
OVERZICHT VAN DE OPTIESVOOR STORTPLAATSEN WAARIN DE RICHTLIJN STORTEN VAN AFVALSTOFFEN VOORZIET
(Subafdeling 5.2.4.1)
Inleiding
Figuur 1 geeft een overzicht van de opties voor stortplaatsen voor afvalstoffen zoals die in de richtlijn betreffende het storten van afvalstoffen zijn opgenomen, samen met enkele voorbeelden van subcategorieën van de voornaamste stortplaatsklassen. Het uitgangspunt (linkerbovenhoek) is een afvalstof die moet worden gestort. Overeenkomstig artikel 6, onder a), van de richtlijn afvalstoffen is vóór het storten van de meeste afvalstoffen enige vorm van behandeling vereist. De algemene definitie van « behandeling « is vrij ruim en de invulling ervan wordt grotendeels aan de bevoegde instanties in de lidstaten overgelaten. Er wordt van uitgegaan dat de afvalstoffen niet tot een van de in artikel 5, lid 3, van de richtlijn afvalstoffen genoemde categorieën behoren.
Stortplaats voor inerte afvalstoffen
De eerste vraag die een antwoord behoeft, zou kunnen zijn of de afvalstoffen al dan niet als gevaarlijk zijn ingedeeld. Als de afvalstoffen niet gevaarlijk zijn (overeenkomstig de richtlijn betreffende gevaarlijke afvalstoffen (91/689/EG) en de huidige lijst van afvalstoffen), zou de volgende vraag kunnen zijn of de afvalstoffen al dan niet inert zijn. Als de afvalstoffen aan de criteria voor op een inerte stortplaats te storten afvalstoffen voldoen (klasse A, zie figuur 1 en tabel 1), is het toegestaan ze op een stortplaats voor inerte afvalstoffen te storten.
Inerte afvalstoffen kunnen ook op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort, mits ze voldoen aan de daarvoor geldende criteria (wat in het algemeen het geval zal zijn).
Stortplaats voor niet gevaarlijke afvalstoffen, met inbegrip van subcategorieën
Als de afvalstoffen noch gevaarlijk noch inert zijn, zijn ze niet gevaarlijk en moeten ze op een stortplaats voor niet gevaarlijke afvalstoffen worden gestort. De lidstaten kunnen in overeenstemming met hun nationale afvalbeheersstrategieën subcategorieën van stortplaatsen voor niet gevaarlijke afvalstoffen definiëren, zolang aan de eisen van de richtlijn afvalstoffen wordt voldaan. In figuur 1 worden de dr
[... 1670 more characters]
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-16f0a978c65455df75aa2af3 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters
(behalve opgeloste organische koolstof ( « Dissolved Organic Carbon « of « DOC « ) in artikel 5.2.4.1.7, § 4, 1°, artikel 5.2.4.1.8, § 5, artikel 5.2.4.1.9, § 3 en artikel 5.2.4.1.10, § 4, BTEX, PCB's en minerale olie in artikel 5.2.4.1.7, § 4, 2°, totaal organische koolstof ( « Total Organic Carbon « of « TOC « ) en pH in artikel 5.2.4.1.9, § 4 en gewichtsverlies bij gloeien ( « Loss on Ignition « « LOI « ) en/of TOC in artikel 5.2.4.1.10, § 5, en met beperking van de mogelijke verhoging van de grenswaarde voor TOC in artikel 5.2.4.1.7, § 4, 2° tot twee maal de grenswaarde) aanvaardbaar, indien :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving, en
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de in dit punt voor die specifieke parameters genoemde grenswaarden, op basis van een risicoanalyse geen extra risico voor het milieu zullen opleveren.
```

### flemish-vlarem-ii-1995 p-188d8e25c16e6961d869ba1a (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
ART. 5.2.4.1.11. (vanaf 2014-10-04)
Criteria voor ondergrondse opslagplaatsen
Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling.
Op ondergrondse opslagplaatsen voor inerte afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.7 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor niet gevaarlijke afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.8 en artikel 5.2.4.1.9 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor gevaarlijke afvalstoffen is aanvaarding van afvalstoffen alleen toegestaan als ze in overeenstemming zijn met de veiligheidsbeoordeling voor deze specifieke opslagplaatsen. In dit geval zijn de onder artikel 5.2.4.1.10 vermelde criteria niet van toepassing. Wel dienen de afvalstoffen te worden onderworpen aan de in punt A beschreven aanvaardingsprocedure.
```

### flemish-vlarem-ii-1995 p-7f590c72c314921548115c99 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
ART. 5.2.4.6.2. (vanaf 2014-10-04)
Water-, percolaat- en gascontrole
Monsters van percolaat en eventueel aanwezig opper­vlaktewater worden op representatieve plaatsen ver­gaard. Het bemonsteren en meten (volume en samen­stelling) van het percolaat gebeurt afzonderlijk op elk punt waar percolaat uit de stortplaats vrijkomt. De controle van het eventueel aanwezige oppervlakte­water wordt uitgevoerd op ten minste twee punten, één stroomopwaarts en één stroom­af­waarts van de stort­plaats.
De gascontrole moet representatief zijn voor elk gedeel­te van de stortplaats.
Voor percolaat en water wordt voor controle een mon­ster genomen dat representatief is voor de ge­middelde samenstelling.
Voor categorie 1 en 2 stortplaatsen wordt het perco­laatwater volgens de frequentie aangegeven in onder­staande tabel bemonsterd en geanalyseerd door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL. Het gezuiverde percolaat dat wordt geloosd wordt minstens maandelijks bemon­sterd en geanalyseerd. Deze controle (bemonstering en ana­lyse) worden voortgezet gedurende de periode van nazorg tot zolang percolaatwater wordt gevormd. De te analyseren stoffen omvatten ten minste de algemene kwaliteitsparameters (temperatuur, pH, geleidbaarheid, normale kationen en anionen) aange­vuld met de rele­vante verontreinigingsparameters (zware metalen, orga­nische stoffen) die worden vast­gelegd op basis van de samenstelling van de gestorte afvalstoffen. De lijst van parameters die bij de ana­lyses bepaald worden, draagt de goedkeuring van de Openbare Vlaamse Afvalstoffenmaat­schappij .
Op stortplaatsen met een actieve ontgassing wordt de samenstelling van het stortgas bepaald volgens de fre­quentie aangegeven in onderstaande tabel:
| Exploitatiefase | Nazorgfase
1.1 Hoeveelheid percolaat | Maandelijks 1,3 | Halfjaarlijks 3
1.2 Samenstelling percolaat 2 | Driemaandelijks 3 | Halfjaarlijks
1.3 Hoeveelheid en samenstelling van het oppervlaktewater 7 | Driemaandelijks 3 | Halfjaarlijks
2.4 Potentiële gasuitstoot en atmosferische druk 4 (CH4, CO2, O2, H2S, H2 enz...) | Maandelijks 1, 5 | Halfjaarlijks 6
Nota's: (1) De frequentie kan worden aangepast aan de hand van de mofologie van het gestorte afval in tumulusvorm, bedolven, enz. Dit moet in de vergunning worden vermeld. (2) De te meten parameters en te analyseren stoffen variëren naargelang van de samenstelling van het gestorte afval. Ze worden vermeld in de vergunning en weerspiegelen de uitloogkenmerken van de afvalstoffen. (3) Als de evaluatie van de gegevens aangeeft dat langere tussenpozen even effectief zijn, kunnen deze tussenpozen worden aangepast. Voor percolaten wordt de geleidbaarheid minstens eenmaal per jaar bepaald. (4) Deze metingen hebben hoofdzakelijk betrekking op het gehalte organisch materiaal in de afvalstoffen. (5) Ch4, CO2, O2 regelmatig, andere gassen naar behoefte, afhankelijk van de samenstelling van de gestorte afvalstoffen, waarbij ernaar gestreefd wordt de uitloogeigenschappen te weerspiegelen. (6) De doelmatigheid van het gasopvangsysteem wordt regelmatig gecontroleerd. (7) Op grond van de kenmerken van het stortterrein mag de bevoegde instantie bepalen dat deze metingen niet vereist zijn.
| Exploitatiefase | Nazorgfase
1.1 Neerslaghoeveelheid | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.2 Temperatuur min. max., 14.00 h MET) | Dagelijks | Maandgemiddelde
1.3 Heersende windrichting en -kracht | Dagelijks | Niet vereist
1.4 Verdamping lysimeter (1) | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.5 Luchtvochtigheid 14.00 h MET | Dagelijks | Maandgemiddelde
(1) of met een ander geschikte methode
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b20980a93014b5f8f4fc5fb2 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
5.2.3bis.4.13. (20/09/2013 - ...)
5.2.3bis.4.14.
5.2.3bis.4.14. (20/09/2013 - ...)
5.2.3bis.4.15.
5.2.3bis.4.15. (20/09/2013 - ...)
5.2.3bis.4.16.
5.2.3bis.4.16. (20/09/2013 - ...)
5.2.3bis.4.17.
5.2.3bis.4.17. (20/09/2013 - ...)
5.2.3bis.4.18.
5.2.3bis.4.18. (20/09/2013 - ...)
5.2.3bis.4.18bis.
5.2.3bis.4.18bis. (20/09/2013 - ...)
5.2.3bis.4.19.
5.2.3bis.4.19. (20/09/2013 - ...)
5.2.3bis.4.19bis.
5.2.3bis.4.19bis. (20/09/2013 - ...)
5.2.3bis.4.20.
5.2.3bis.4.20. (20/09/2013 - ...)
5.2.3bis.4.20bis.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-54e94804663eee940dbd52ce (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
5.2.3bis.4.20bis. (20/09/2013 - ...)
5.2.3bis.4.21.
5.2.3bis.4.21. (20/09/2013 - ...)
5.2.3bis.4.22.
5.2.3bis.4.22. (20/09/2013 - ...)
Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]
5.2.4.0.1.
5.2.4.0.1. (20/09/2013 - ...)
5.2.4.0.2.
5.2.4.0.2. (... - ...)
5.2.4.0.3.
5.2.4.0.3. (23/02/2017 - ...)
Subafdeling 5.2.4.1. [De aanvaarding van afvalstoffen op de stortplaats]
5.2.4.1.1.
5.2.4.1.1. (01/08/2006 - ...)
5.2.4.1.2.
5.2.4.1.2. (23/02/2017 - ...)
A. Procedure voor het aanvaarden van afvalstoffen op stortplaatsen
5.2.4.1.3.
5.2.4.1.3. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-85f15a1b9dfec46a8858fadb (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
5.2.4.1.4.
5.2.4.1.4. (04/10/2014 - ...)
5.2.4.1.5.
5.2.4.1.5. (04/10/2014 - ...)
B. Criteria voor de aanvaarding van afvalstoffen
5.2.4.1.6.
5.2.4.1.6. (04/10/2014 - ...)
5.2.4.1.7.
5.2.4.1.7. (08/04/2024 - ...)
5.2.4.1.8.
5.2.4.1.8. (08/04/2024 - ...)
5.2.4.1.9.
5.2.4.1.9. (01/10/2019 - ...)
5.2.4.1.10.
5.2.4.1.10. (01/10/2019 - ...)
5.2.4.1.11.
5.2.4.1.11. (04/10/2014 - ...)
5.2.4.1.11/1.
5.2.4.1.11/1. (20/09/2013 - ...)
C. Bemonsterings- en testmethoden
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-44df85eeb306fe6a877bf2c2 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken, waaronder de menselijke gezondheid en klimaatbescherming;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor de menselijke gezondheid en het milieu, hetzij ten minste hetzelfde beschermingsniveau voor de menselijke gezondheid en het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT;
6° milieuprestaties: de prestaties met betrekking tot verbruiksniveaus, hulpbronnenefficiëntie ten aanzien van materialen, water en energiebronnen, het hergebruik van materialen en water, en tot afvalproductie;
7° met BBT geassocieerde milieuprestatieniveaus, afgekort BBT-GMPN: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een BBT of een combinatie van BBT’s, zoals beschreven in de BBT-conclusies;
8° benchmark: de indicatieve bandbreedte van de BBT-GMPN, die als referentie wordt gebruikt in het milieubeheersysteem;
9° emissieniveaus die met technieken in opkomst geassocieerd worden: het bereik van emissieniveaus die verkregen worden onder normale bedrijfsomstandigheden door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, onder specifieke referentieomstandigheden;
10° met technieken in opkomst geassocieerde milieuprestatieniveaus: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies;
11° milieuprestatiegrenswaarde: een prestatiewaarde die in een vergunning opgenomen is, uitgedrukt voor specifieke voorwaarden die gerelateerd zijn aan bepaalde specifieke parameters;
12° ingrijpende industriële transformatie: de toepassing door industriële exploitanten van technieken in opkomst of de BBT die een ingrijpende wijziging in het ontwerp of de technologie van een installatie of een deel daarvan met zich meebrengt of de vervanging van een bestaande installatie door een nieuwe installatie, die een substantiële vermindering van broeikasgasemissies mogelijk maakt die strookt met de doelstelling van klimaatneutraliteit en bijkomende voordelen voor het milieu optimaliseert, ten minste tot het niveau dat kan worden bereikt met de technieken die in de toepasselijke BBT-conclusies vastgesteld zijn, rekening houdend met de effecten op andere milieucompartimenten.
DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens.
DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)
ALGEMEEN
- "werkplan": het geheel van plannen, maatregelen en richtlijnen noodzakelijk voor de organisatie van de uitbating;
- "register": boek met genummerde bladzijden of de dagelijkse uitprint van een genformatiseerd systeem met de gegevens die de exploitant moet noteren overeenkomstig de bepalingen van dit reglement;
- "zwerfvuil": vaste afvalstoffen die ingevolge het verwaaien of een andere ongewilde verspreiding worden aangetroffen op een niet daarvoor bestemde, willekeurige plaats;
- "inerte afvalstoffen": afvalstoffen die geen significante fysische, chemische of biologische veranderingen ondergaan. Inerte afvalstoffen lossen niet op, verbranden niet en vertonen ook geen andere fysische of chemische reacties, worden niet biologisch afgebroken en hebben geen zodanige negatieve effecten op andere stoffen waarmee zij in contact komen dat milieuverontreiniging of schade aan de volksgezondheid dreigt te ontstaan. De totale uitloogbaarheid en het gehalte aan verontreinigende componenten van de afvalstoffen, en de ecotoxiciteit van het percolaat mogen niet significant zijn en met name de kwaliteit van het oppervlaktewater en/of grondwater niet in gevaar brengen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-80b387df831c6b424da133d3 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd6601a53e231a4e6047da7c (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
- nominale capaciteit: de gezamenlijke verbrandingscapaciteit van de ovens waaruit de installatie bestaat, zoals berekend door de fabrikant en bevestigd door de exploitant, met inachtneming van in het bijzonder de calorische waarde van de afvalstoffen, uitgedrukt als de hoeveelheid afvalstoffen die per uur kan worden verbrand of meeverbrand;
- totale capaciteit: de nominale capaciteit per jaar berekend, rekening houdend met de calorische waarde van de afvalstoffen en de gemiddelde beschikbaarheid van de installatie. Deze totale capaciteit wordt bij voorkeur afgeleid uit het stookdiagram;
- residu: een vloeibaar of vast materiaal (met inbegrip van bodemas, slakken, vliegas en ketelas, vaste reactieproducten die ontstaan bij de gasreiniging, zuiveringsslib van de zuivering van afvalwater, afgewerkte katalysatoren en afgewerkte actieve kool) dat valt onder de omschrijving van afvalstoffen, zoals gedefinieerd in artikel 2 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en dat wordt geproduceerd bij het verbrandings- of meeverbrandingsproces, de zuivering van afgassen of afvalwater of andere processen in de verbrandings- of meeverbrandingsinstallatie.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR BIOMASSA-AFVAL
- bestaande verbrandings-of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meeverbrandings-installatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en in werking werd gesteld voor de verbranding of meeverbranding van biomassa-afval;
- nieuwe verbrandings- of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meever-brandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van biomassa-afval;
- nominaal thermisch vermogen: de warmte-inhoud van de nominale hoeveelheid brandstof die per tijdseenheid kan worden toegevoerd aan een verbrandingsinstallatie of meeverbrandingsinstallatie, uitgedrukt in MW, en die is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor de installatie in kwestie;
- « biomassa » : producten die bestaan uit plantaardig landbouw- of bosbouwmateriaal dat gebruikt kan worden als brandstof om de energetische inhoud ervan te benutten alsook biomassa-afval;
- « biomassa-afval » : de volgende afvalstoffen :
a) plantaardig afval van land- en bosbouw;
b) plantaardig afval van de levensmiddelenindustrie, als de opgewekte warmte wordt teruggewonnen;
c) vezelachtig plantaardig afval afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, als het op de plaats van productie wordt meeverbrand en de opgewekte warmte wordt teruggewonnen;
d) kurkafval;
e) onbehandeld of louter mechanisch behandeld houtafval;
f) niet-verontreinigd behandeld houtafval, dus uitgezonderd houtmateriaal dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
-“verontreinigd behandeld houtafval”: houtafval dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
DIERLIJK AFVAL
- "meelproduktie": hierbij wordt meestal het gescheiden materiaal geperst tot een perskoek, tenzij dit reeds vooraf is gebeurd; vervolgens wordt de perskoek/het meel gemalen en wordt voor distributie geschikt meel verkregen.
STORTPLAATSEN
- "stortplaats": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:
```

### flemish-permit-government-decree-2015 p-59740c9f67410e84af050ef4 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
- toezichthouder : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- voertuig : een gemotoriseerd transportmiddel, met uitzondering van vaartuigen.";
3° tussen "DEFINITIES ALGEMEEN" en "DEFINITIES BEDRIJFSINTERNE MILIEUZORG" worden de volgende definities ingevoegd :
"DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.";
4° tussen "DEFINITIES BEDRIJFSINTERNE MILIEUZORG" en "DEFINITIES RISICOBEHEERSING" worden de volgende definities ingevoegd :
"DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies : een document dat bestaat uit de delen van een BREF met de conclusies over BBT, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de met de beste beschikbare technieken geassocieerde emissieniveaus, de daarmee verbonden monitoring, de daarmee verbonden consumptieniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, onafhankelijk van de vraag of die technieken al dan niet op het grondgebied van het Vlaamse Gewest worden toegepast of geproduceerd, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
```

### flemish-permit-government-decree-2015 p-6d10800f956e060dda4fbf82 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor het milieu, hetzij ten minste hetzelfde beschermingsniveau voor het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT.";
5° in "DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)" wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit";
6° aan "DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.) ALGEMEEN" worden de volgende definities toegevoegd :
"- afvalstoffen : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- collectief begraven van krengen van gezelschapsdieren : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- dierenbegraafplaats : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- ondergrondse opslag van afvalstoffen : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak : een voertuig dat een afvalstof is.";
7° in "DEFINITIES AFVALSTOFFENVERWERKING (hoofdstuk 5.2)" wordt aan subtitel "Decontaminatie van infectieus afval (subafdeling 5.2.2.13)" een punt 10° toegevoegd, dat luidt als volgt :
"10° infectieus : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.";
8° tussen "DEFINITIES BEDEKKINGSMIDDELEN" en "DEFINITIES PESTICIDEN" worden de volgende definities ingevoegd :
"DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt.";
9° in "DEFINITIES DIEREN/OPSLAG MEST (hoofdstukken 5.9. en 5.28)" worden de volgende wijzigingen aangebracht :
a) tussen de definitie "zeug" en de definitie "inheemse grote zoogdieren" wordt de volgende definitie ingevoegd :
"- gedekte jonge zeug : een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;";
b) de volgende definitie wordt toegevoegd :
```

### flemish-permit-government-decree-2015 p-2ad1f47a5dd1d423a942ac5a (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
"- gezelschapsdieren : alle dieren van soorten die gewoonlijk door de mens worden gevoed en gehouden, maar die niet gegeten worden, en die niet voor veeteelt gehouden worden.";
10° tussen "DEFINITIES DIEREN/OPSLAG MEST (hoofdstukken 5.9 en 5.28)" en "DEFINITIES EMISSIEJAARVERSLAG (hoofdstuk 4.1 en bijlage 4.1.8)" worden de volgende definities ingevoegd :
"DEFINITIES DIERLIJKE BIJPRODUCTEN (Hoofdstuk 5.2, Afdeling 5.2.1)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn.";
11° aan "DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)" worden de volgende definities toegevoegd :
"AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.";
12° tussen "DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)" en "DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)" worden de volgende definities ingevoegd :
"DEFINITIES GENTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.";
13° in Beleidstaken betreffende de evaluatie en de beheersing van omgevingslawaai (afdeling 2.2.4), "omgevingslawaai", wordt de zinsnede "zoals omschreven in artikel 1,16° van titel I van het VLAREM" opgeheven;
14° aan "DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN" worden de volgende definities toegevoegd :
"- gebruiker : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO) : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
```

### flemish-permit-government-decree-2015 p-b9a945997945e87050914a05 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
...
```

### flemish-permit-government-decree-2015 p-be8f8f533b4e45a3610d7337 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :
1° artikel 3, 4, 5, 39, 40, 141 tot en met 146, die uitwerking hebben vanaf 28 november 2016;
2° artikel 24, § 4, dat in werking treedt op 15 mei 2017;
3° artikel 173, dat in werking treedt op 1 januari 2018.
```

### flemish-permit-government-decree-2015 p-7ebf1380a80dfd92b7d97ffd (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-304fc4986021f55039ae74ac (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
7.4. Indien het bemonsteringsfilter zich niet in de onmiddellijke omgeving van de bemonsteringskop bevindt, moeten de stoffen die in de bemonsteringssonde zijn neergeslagen worden verzameld.
7.5. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden worden bepaald overeenkomstig de gekozen nationale norm.
8. Aard van het bemonsteringsfilter
8.1. Er moet een filter worden gekozen dat past bij de gebruikte analysetechniek. Voor de gravimetrische methode genieten glasvezelfilters de voorkeur.
8.2. Het filtreren dient te geschieden met een doeltreffendheid van ten minste 99%, bepaald met behulp van de DOP-test waarbij gebruik wordt gemaakt van een aërosol [met deeltjes van 0,3 ?m doorsnede. (verv. BVR 19 januari 1999, art. 285, I: 1 mei 1999)]
9. Weging
9.1. Er moet een geschikte precisiebalans worden gebruikt.
9.2. Ten einde de voor de weging vereiste nauwkeurigheid te bereiken moeten de fi1ters voor en na de monsterneming zorgvuldig worden behandeld.
10. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
II. Telbare-vezelmethode
Wanneer vezeltellingsmethoden worden gebruikt om na te gaan of de grenswaarde van artikel 4 van de richtlijn in acht wordt genomen, mag, met inachtneming van de bepalingen van artikel 6, lid 3, van de richtlijn een omrekeningsfactor van 2 vezels/ml gelijk aan 0,1 mg/m3 asbeststof worden gehanteerd.
Als vezel wordt beschouwd een voorwerp met een lengte groter dan 5 ?m, een breedte van minder dan 3 ?m en een lengte/breedteverhouding van meer dan 3: 1, dat kan worden geteld door middel van optische fasecontrastmicroscopie met gebruikmaking van de in bijlage I bij Richtlijn 83/477/EEG beschreven Europese referentiemethode.
Een vezeltellingsmethode moet beantwoorden aan de volgende specificaties:
1. De methode moet geschikt zijn voor het meten van de concentratie van telbare vezels in de geëmitteerde gassen.
De controlerende autoriteiten nemen een besluit over de frequentie van deze metingen, naar gelang van de kenmerken en de produktie van de installatie, doch de metingen dienen tenminste om de 6 maanden plaats te vinden. Indien geen periodieke metingen worden verricht, is de in artikel 4 genoemde grenswaarde van toepassing op de totale stofemissie. De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
3. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
```

### flemish-vlarem-ii-1995 p-26697241269883d3ade2bc06 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
4. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt de nodige openingen en platforms te worden aangebracht.
5. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder ongebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
6. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld.
6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet.
6.2. De bemonstering vindt binnen de emissieleiding onder isokinetische omstandigheden plaats.
6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces.
6.4. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden, worden bepaald overeenkomstig de gekozen nationale norm.
7 Aard van het bemonsteringsfilter
7.1. Er moet een filter worden gekozen dat past bij de gebruikte meettechniek. Voor de telbare vezelmethode dienen membraanfilters (gemengde esters van cellulose of cellulosenitraat) met een nominale poriegrootte van 5?m, met gedrukte rechthoeken en een diameter van 25 mm te worden gebruikt.
7.2. Het bemonsteringsfilter moet een filterefficiëntie van ten minste 99% van de telbare asbestvezels hebben.
8. Vezeltelling
De vezeltellingsmethode dient in overeenstemming te zijn met de Europese referentiemethode die in bijlage I van Richtlijn 83/477/EEG beschreven is.
9. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van de temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
(1) Zie bijlage III van Richtlijn (PB. L. 378 van 31 december 1982, blz. 1).
(2) De definities van deze termen staan in artikel 2 van Richtlijn 79/869/EEG (PB. L. 271 van 29 oktober 1979, blz. 44), gewijzigd bij Richtlijn 81/885/EEG (PB. L. 319 van 7 november 1981, blz. 16).
BIJLAGE 4.5.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-356339e7db841da8fc21be10 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Deze bepaling dient te geschieden met een precisie (2) van ± 5% en een nauwkeurigheid (2) van ± 10%.
B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht
I. Gravimetrische methode
1. Gekozen wordt voor een gravimetrische methode met behulp waarvan de totale hoeveelheden stof die door het lozingskanaal worden geloosd kunnen worden gemeten.
Er wordt rekening gehouden met de concentratie van asbest in stof. Wanneer er concentraties dienen te worden gemeten, wordt de concentratie van asbest in stof gemeten of geschat. De controlerende autoriteit stelt de periodiciteit van deze meting vast in overeenstemming met de kenmerken en de produktie van de installatie: deze meting dient echter aanvankelijk ten minste om de 6 maanden te geschieden. Indien een Lid-Staat heeft geconstateerd dat de concentratie geen noemenswaardige variaties vertoont, kan de meetfrequentie worden verlaagd. Indien er geen periodieke metingen worden uitgevoerd, geldt de in artikel 4 van de richtlijn vastgestelde grenswaarde voor de totale stofemissies.
De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. De monsterneming moet geschieden met een precisie van ± 40% en een nauwkeurigheid van ± 20% bij de grenswaarde. De detectiegrens moet 20% bedragen. Er dienen ten minste twee metingen onder dezelfde omstandigheden te worden verricht om na te gaan of de grenswaarde in acht is genomen.
3. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
4. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
5. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt, de nodige openingen en platforms te worden aangebracht.
6. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder gebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
7. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moet het asbestgehalte van het in het filter achtergebleven stof worden gemeten.
7.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1 % van het normale bemonsteringsdebiet.
7.2. De bemonstering vindt in de regel onder isokinetische omstandigheden plaats.
7.3. De duur van de bemonstering hangt af van het te controleren procestype en van de gebruikte bemonsteringslijn; de bemonsteringsperiode dient voorts lang genoeg te zijn om te waarborgen dat er een voldoende hoeveelheid materiaal voor het wegen wordt verzameld. De bemonstering dient representatief te zijn voor het gehele proces dat wordt gecontroleerd.
```

### flemish-vlarem-ii-1995 p-56c3bdc57df0cc3b765c7968 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
(9) t = basisfrequentie
indien de meetwaarde ? emissiegrenswaarde «GW» is dan dient de volgende controlemeting te worden uitgevoerd met frequentie gelijk aan de basisfrequentie;
(10) controlemeting binnen de 2 weken
indien de meetwaarde de emissiegrenswaarde «GW» overtreft dient:
- nagegaan te worden of de werkvoorwaarden normaal zijn; zo nodig dienen correctieve maatregelen genomen te worden;
- nagegaan te worden of de meetmethodiek in orde is; zo nodig dienen correctieve maatregelen genomen te worden;
- een tweede controlemeting uitgevoerd te worden binnen de 2 weken;
(11) meetwaarde ? emissiegrenswaarde «GW»
indien het resultaat van deze controlemeting de emissiegrenswaarde respecteert komt men terug in het controlemeetprogramma;
(12) meetwaarde > emissiegrenswaarde «GW»
indien het resultaat van de controlemeting de vorige meting bevestigt, dan dienen alle nodige maatregelen genomen te worden opdat de opgelegde emisiegrenswaarde zo snel mogelijk kan worden gerespecteerd;
(13) maatregelen nemen om de emissie te verminderen
indien na de beoordeling blijkt dat de emissiegrenswaarde niet gerespecteerd wordt dienen maatregelen genomen te worden; deze kunnen zowel van technische als van organisatorische aard zijn, zoals bijvoorbeeld, het aanbrengen van verbeteringen zodat de emissiewaarde daalt tot beneden de grenswaarde;
(14) werkvoorwaarden vastleggen
indien voldaan is aan de drempelwaarde dienen de werkingsvoorwaarden en -omstandigheden van de produktie vastgelegd te worden; indien de werkingsvoorwaarden of -omstandigheden wijzigen, wordt de emissietoestand opnieuw geanalyseerd.
BIJLAGE 4.4.5. (vanaf )
Methoden van monsterneming en analyse
A. Lozing van afvalwater
De referentie-analysemethode voor de bepaling van de totale hoeveelheid gesuspendeerde materie (filtreerbare materie uit het niet-neergeslagen monster), uitgedrukt in mg/l, is de filtratie over een filtreermembraan van 0,45 ?m, met droging bij 105° C en weging (1).
De monsters moeten op zodanige wijze worden genomen dat ze representatief zijn voor de lozingen tijdens een periode van 24 uur.
```

### flemish-vlarem-ii-1995 p-da9b07ef7dad6dc62b77e76b (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§ 3. De betekenis van het in § 1 weergegeven schema is de volgende:
1° In dit schema wordt voor de richtingsaanduiding van de verbindingslijnen de volgende conventie aangenomen:
- voor de richtingen van boven naar beneden en deze van links naar rechts wordt geen pijl geplaatst;
- voor de richtingen van beneden naar boven en deze van rechts naar links wordt wel een pijl geplaatst.
2°. Procedurestappen:
(1) bepaling meetwaarde «MW»:
het programma start (aangegeven door «start» bovenaan rechts) met de bepaling van de meetwaarde «MW»; deze bepaling is de eerste die na het eerste jaar voortgaande op de meetfrequentie van het eerste jaar wordt gepland;
(2) meetwaarde «MW» ? drempelwaarde?
indien de meetwaarde «MW» kleiner of gelijk is aan de drempelwaarde gaat men verder naar stap (3), anders naar stap (6);
(3) voldaan aan de drempelwaarde?
indien de meetwaarde «MW» kleiner of gelijk is aan de drempelwaarde en indien reeds minstens 10 metingen zijn uitgevoerd, wordt het geometrisch gemiddelde bepaald van de resultaten van de laatste 10 metingen; indien dit geometrisch gemiddelde kleiner of gelijk is aan de drempelwaarde en slechts 1 individuele waarde groter is dan de drempelwaarde dan is «voldaan aan» drempelwaarde en wordt overgegaan naar stap (5), zo niet naar stap (4);
(4) t = basisfrequentie/4
indien aan de voorwaarde van (3) niet voldaan wordt, dient de volgende controlemeting overeenkomstig de basisfrequentie/4 uitgevoerd te worden;
(5) indien aan de drempelwaarde wordt voldaan, kan de parameter worden verwijderd uit het controlemeetprogramma mits het inachtnemen van de vastgestelde werkvoorwaarde (14);
(6) meetwaarde ? 1/2 van de emissiegrenswaarde «GW»?
er wordt nagezien of de meetwaarde lager is dan de helft van de emissiegrenswaarde; in dit geval gaat men door naar (7) anders naar (8);
(7) t = basisfrequentie/2
indien de meetwaarde ? 1/2 van de emissiegrenswaarde «GW» dan dient de volgende controlemeting te worden uitgevoerd overeenkomstig de basisfrequentie/2;
(8) meetwaarde ? emissiegrenswaarde «GW»?
indien de meetwaarde hoger is dan de helft van de emissiegrenswaarde «GW», wordt nagezien of de meetwaarde zich lager dan de emissiegrenswaarde situeert;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-436ca262862464e6038104ac (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
BIJLAGE 4.2.5.2. Controle en beoordeling van de meetresultaten op lozingen van bedrijfsafvalwater [en koelwater (ing. BVR 16 mei 2014, art. 535, I: 4 oktober 2014)]
Bijlage 4.2.5.2.(deel1)
4.2.5.2.(deel1) (05/12/2025 - ...)
Bijlage 4.2.5.2.(deel 2)
4.2.5.2.(deel 2) (05/03/2010 - ...)
Bijlage 4.2.5.2.(deel 3)
4.2.5.2.(deel 3) (31/03/2012 - ...)
Bijlage 4.2.5.2.(deel 4)
4.2.5.2.(deel 4) (01/10/2019 - ...)
BIJLAGE 4.2.5.4. Controle en beoordeling van de meetresultaten op lozingen van afvalwater van afvalwaterzuiveringsinstallaties waarin stedelijk afvalwater wordt behandeld
Bijlage 4.2.5.4.
4.2.5.4. (01/10/2019 - ...)
BIJLAGE 4.4.1. Verspreidingsberekening ter bepaling van de schoorsteenhoogte
Bijlage 4.4.1.
4.4.1. (04/10/2014 - ...)
BIJLAGE 4.4.2. Algemene emissiegrenswaarden voor lucht
Bijlage 4.4.2.
4.4.2. (05/12/2025 - ...)
BIJLAGE 4.4.3. Lucht: meetfrequentie
Bijlage 4.4.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9e1ff4e96fbc29c823ef3fc2 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
4.4.3. (05/09/2016 - ...)
BIJLAGE 4.4.4. Lucht: controlemeetprogramma
Bijlage 4.4.4.
4.4.4. (... - ...)
BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest
Bijlage 4.4.5.
4.4.5. (... - ...)
BIJLAGE 4.4.6. Meet- en beheersprogramma voor fugitieve Vos-emissies
Bijlage 4.4.6.
4.4.6. (12/12/2026 - ...)
[BIJLAGE 4.4.7.1. Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1 (ing. BVR 18 januari 2013, art. 21)]
Bijlage 4.4.7.1.
4.4.7.1. (01/10/2019 - ...)
[BIJLAGE 4.4.7.2. In overweging te nemen elementen bij het opstellen van procedures voor overslag van stuivende stoffen als vermeld in artikel 4.4.7.2.6 (ing. BVR 18 januari 2013, art. 22)]
Bijlage 4.4.7.2.
4.4.7.2. (19/04/2013 - ...)
BIJLAGE 4.5.1. Meetmethode en meetomstandigheden voor het omgevingsgeluid
Bijlage 4.5.1.
4.5.1. (04/10/2014 - ...)
BIJLAGE 4.5.2. Volledig akoestisch onderzoek
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-00c3228a071f744d1f7de522 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Bijlage 4.5.2.
4.5.2. (23/02/2017 - ...)
BIJLAGE 4.5.3. Saneringsplan
Bijlage 4.5.3.
4.5.3. (23/02/2017 - ...)
BIJLAGE 4.5.4. Richtwaarden voor het specifieke geluid in open lucht van als hinderlijk ingedeelde inrichtingen
Bijlage 4.5.4.
4.5.4. (04/10/2014 - ...)
BIJLAGE 4.5.5. Richtwaarden voor fluctuerend, incidenteel, impulsachtig en intermitterend geluid in open lucht van als hinderlijk ingedeelde inrichtingen
Bijlage 4.5.5.
4.5.5. (... - ...)
BIJLAGE 4.5.6. Beslissingsschema's
Bijlage 4.5.6.
4.5.6. (04/10/2014 - ...)
[BIJLAGE 4.5.7.1. Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 173, I: 5 september 2016)]
Bijlage 4.5.7.1.
(05/09/2016 - ...)
[BIJLAGE 4.5.7.2. Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 174, I: 5 september 2016)]
Bijlage 4.5.7.2.
(05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-97435bf480afdf89f06e5804 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§1. De meetmethode omvat de monsterneming, de analyse en de berekening van het resultaat.
```

### flemish-vlarem-ii-1995 p-054c2c42b0d559d89f1089df (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§2. De bemonstering en analyse van de verontreinigende stoffen in kwestie en de metingen van procesparameters, alsook de referentiemeetmethoden om de geautomatiseerde systemen te ijken, worden uitgevoerd volgens de meetmethoden, vermeld in bijlage 4.4.2. Als er geen meetmethoden zijn opgenomen in deze bijlagen, worden de volgende methoden toegepast:
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, §1, 36°, van het VLAREL, en de afdeling Milieu, bevoegd voor de omgevingsvergunning, geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, kan de methoden, vermeld in het eerste lid, 3° en 4°, nader bepalen.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden toegestaan dat de meetmethoden, vermeld in het eerste lid, vervangen worden door andere controles die de emissiewaarden met een gelijkwaardige nauwkeurigheid kunnen bepalen, met goedkeuring door een erkend MER-deskundige in de discipline lucht als vermeld in artikel 6, 1°, d), van het VLAREL. Als de voormelde andere controles komen in aanmerking:
1° de continue vaststelling van de doeltreffendheid van de installaties tot emissievermindering;
2° de continue vaststelling van de samenstelling van de brandstoffen of van de verwerkte stoffen of van de procesomstandigheden;
3° enige andere gelijkwaardige controle;
4° het opmaken van massabalansen.
Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend.
```

### flemish-vlarem-ii-1995 p-fefde44a994123bf9ab28f43 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§ 2bis. Emissiemetingen van batchprocessen worden uitgevoerd en gerapporteerd conform een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-1f98becfea94d2a5dd5b7a33 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§3. De bepalingsdrempel, de gevoeligheid, de precisie en de betrouwbaarheid van de methode zijn aangepast aan de emissiegrenswaarde die voor de te meten stof voorgeschreven is. Het meetbereik bestrijkt ten minste het gebied dat gelegen is tussen 0,1 maal de emissiegrenswaarde en drie maal de emissiegrenswaarde.
In afwijking van het eerste lid is in geval van geautomatiseerde meetsystemen de vereiste van een meetbereik tot drie maal de emissiegrenswaarde ondergeschikt aan de vereiste voor aangepaste gevoeligheid, precisie en betrouwbaarheid, voor zover piekconcentraties steeds gemeten kunnen worden.
```

### flemish-vlarem-ii-1995 p-381c7dbe6281b0b164472406 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf.
Als de metingen uitgevoerd worden door de exploitant, worden de apparatuur en de meetmethode goedgekeurd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende meting. De goedkeuring wordt uitgevoerd conform een code van goede praktijk. Die goedkeuring is geldig voor maximaal drie jaar.
In afwijking van de methode, vermeld in paragraaf 2, eerste lid, kan een inrichtingsspecifieke methode gebruikt worden nadat de goedkeuring, vermeld in het tweede lid, is verkregen van het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, § 1, 36°, van het VLAREL.
De continue metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op initiatief en op kosten van de exploitant door middel van geautomatiseerde meetsystemen die zijn goedgekeurd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende continue meting.
De geautomatiseerde meetsystemen worden ten minste jaarlijks met behulp van parallelmetingen met de referentiemeetmethoden gecontroleerd en worden ten minste om de drie jaar gekeurd of gekalibreerd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende continue meting. De kwaliteitsborging van de geautomatiseerde meetsystemen wordt tot 30 juni 2017 uitgevoerd conform een code van goede praktijk. Vanaf 1 juli 2017 wordt de kwaliteitsborging uitgevoerd volgens de CEN-normen en de bijkomende bepalingen uit de code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-feebab69179e9f13fd57a3ba (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§5. Bij de beoordeling van de eerbiediging van de emissiegrenswaarden mag de som van alle systematische en toevallige fouten van de monsterneming en de analyse samen niet meer bedragen dan 30% van het resultaat van de meting, met uitzondering van de meting van asbestemissies. De meting van asbestemissies moet voldoen aan de bepalingen, vermeld in bijlage 4.4.5.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-bb774e36514c37f40fcb221f (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Tekst
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-c8f37c4ff8928518442c92f3 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Artikel 1. Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
BIJLAGE.
Art. N.
(Beeld niet opgenomen om technische redenen, zie B.St. van 03-06-2025, p. 51923)
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-f6588a4e5aded8638b697c12 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Handtekening
Brussel, 19 mei 2025.
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-55e06e3adb101c18dde711cb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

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
Dossiernummer : 2025051904
Naar boven
Naar boven
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-adf02303995314f3cfe5c9de (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Titel
2025004194
19 MEI 2025. - Ministerieel besluit tot vaststelling van de gebieden, vermeld in artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft
Bron: Vlaamse Overheid
Publicatie: 3 juni 2025
Nummer: 2025004194
bladzijde: 51921
Dossiernummer: 2025-05-19/04
Inwerkingtreding : 13 juni 2025
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-bff798f73c8b1e262f9909a4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Inhoudstafel
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f5f2a076f03a6212de1d3216 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§4. Voor bestaande lozingen van bemalingswater gelden nieuwe of geactualiseerde toetsingswaarden als vermeld in paragraaf 3, 4°, binnen een termijn van achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In deze paragraaf wordt verstaan onder bestaande lozingen van bemalingswater: de lozingen van bemalingswater die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit is ingediend voor de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In afwachting gelden de toetsingswaarden, vermeld in paragraaf 3, 4°, als richtwaarde.
```

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-677b74fb8a6b48494d761b43 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 6. (vanaf 2025-04-08)
Aan artikel 4.2.6.1, §1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 16 mei 2014, wordt een tweede lid toegevoegd, dat luidt als volgt:
“Bij het nemen van monsters van het geloosde bemalingswater in het kader van de technische controle op de lozing van afvalwater, vermeld in artikel 37 tot en met 56 van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt een staal genomen op een wijze als vermeld in het compendium voor de monsterneming, meting en analyse van water, voor monstername van bemalingswater.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-87a3fb60fe89dd5c6e405aab (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 7. (vanaf 2025-04-08)
Aan hoofdstuk 4.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, wordt een afdeling 4.2.9 toegevoegd, die luidt als volgt:
“Afdeling 4.2.9. Lozing van bemalingswater
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-03d03ed9b84c24281111724f (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Art. 4.2.9.1. §1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-9e6f5f0d0737485fcb5bdd6c (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
2° | van meer dan 2 m3/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
2. | […]
3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 5 m3/h:
a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
1° | […]
2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
```

### flemish-vlarem-ii-1995 p-ab5c9999bcfb83604d2c17bd (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
1° | tot en met 2 m3/h | 3
2° | van meer dan 2 m3/h tot 100 m3/h | 2 | M
3° | van meer dan 100 m3/h | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T
Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 10 kW | 3
2° | meer dan 10 kW tot en met 200 kW | 2 | T | | | B
3° | meer dan 200 kW | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
```

### flemish-vlarem-ii-1995 p-475c7bf15ca2c448428309a1 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | meer dan 200 kW | 2 | T,G | B | | A
b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | | meer dan 200 kW | 2 | T,G | B | | A
c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T | | | A
3° | | meer dan 200 kW | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
a) meer dan 150 kg organisch oplosmiddel per uur | 1 | G,M,T,X | A | M1 | B,S
b) meer dan 200 ton per jaar | 1 | G,M,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-822db08c92b0ec348d5a46bc (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 67. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0b1044a25c32b00e726f689d (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d4396a3fdaa7e9fac50b3c3c (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 68. (vanaf 2024-10-06)
Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-452e2956a4f4902542e4c299 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 54. (vanaf 2024-10-06)
In artikel 6.9.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin wordt het woord “indirecte” opgeheven;
2° in punt 3°, inleidende zin, wordt het woord “besterfput” vervangen door het woord “infiltratievoorziening”;
3° punt 3°, b), wordt opgeheven;
4° punt 3°, c), wordt opgeheven;
5° in punt 3° wordt punt d) vervangen door wat volgt:
“d) de kwaliteit van het geloosde afvalwater moet bemonsterbaar zijn;”;
6° punt 4° wordt vervangen door wat volgt:
“4° lozing in grondwater van huishoudelijk afvalwater is verboden als de openbare weg van openbare riolering is voorzien.”;
7° punt 5° wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5967124b1d41b550b774c5f4 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 55. (vanaf )
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 mei 2023, worden de volgende wijzigingen aangebracht:
1° in indelingsrubriek 3 worden de volgende wijzigingen aangebracht:
a) in het opschrift van de rubrieksomschrijving worden de woorden "Afvalwater en koelwater" vervangen door de zinsnede "Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54";
b) aan punt 2 worden een punt h), een punt i) en een punt j) toegevoegd, die luiden als volgt:
"h) de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
i) het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
j) het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.";
2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:
"Rubriek 3.8.
rubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO
3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, met een maximaal debiet van 1000 m3 per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m3 per dag a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 3 2 | M,T
| 2° | met een geloosd debiet van meer dan 2500 m3 per dag | 1 | M,T
3° indelingsrubriek 52 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
4° indelingsrubriek 52.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

