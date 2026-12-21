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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 89c64c536f782a9b70684036e4fdd3ffa1cc0909"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 89c64c536f782a9b70684036e4fdd3ffa1cc0909"
 }
]
```

## lk-75da83f0-3cbf-4675-bd06-023bd07e1f87

- inputSha256: `3d6bab81d79373cb7e4bfe83a339da0791cfc79fe2c791ecd75f6e289ba13fb1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-19bbe353cad48f89cf244c05 (context), flemish-vlarebo-2007/p-f1a67f4fc60d69e5aa39048f (cited), flemish-vlarebo-2007/p-e63850c47b43d5e85b149356 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75da83f0-3cbf-4675-bd06-023bd07e1f87","kind":"reference","title":"VLAREBO: OVAM verification of organisation tasks","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f1a67f4fc60d69e5aa39048f","versionId":"1106188","versionStart":"2008-06-01","quote":"§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Verify performance of entrusted tasks and information required under the Bodemdecreet or VLAREBO.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa

- inputSha256: `1be69369103abb1e4ec02e6c0910fcad412577d04627c0f778ab1a0c92885527`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-398fdce5bacd1ea7fa1c0560 (context), flemish-vlarebo-2007/p-2249a762209b3a705ad642a6 (cited), flemish-vlarebo-2007/p-c49f36e814072935a3a1a723 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa","kind":"reference","title":"VLAREBO: historical expert recognition transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"1° voor een bodemsaneringsdeskundige van type 1 :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°."}],"actor":{"text":"Soil remediation experts recognised under the 5 March 1996 decree","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Meet the specified recognition conditions within one year of VLAREBO commencement; article 45 first paragraph applies only to experts recognised under this decree.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Unreviewed research from archived Codex version 1106283. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Historical transition, not a current blanket expert certification requirement."]}
```

## lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c

- inputSha256: `2a238cca83b64ba37c48d5b5d8b74b90835b345e4e40ffea7662b76675eded66`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","kind":"obligation","title":"VLAREBO art. 190, § 2, first paragraph: for works requiring a technical report, the transport of soil materials to an intermediate storage site, a soil-cleaning centre or a dredging-spoil storage and treatment facility is reported to the recognised soil management organisation, with the seven listed data items","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"1° de identiteit van de uitvoerder van de werken;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"2° de identiteit van de vervoerder;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"3° de verwijzing naar de conformverklaring, als die aanwezig is;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"4° de datum van transport van de bodemmaterialen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"5° de plaats van oorsprong van de bodemmaterialen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"6° de plaats van bestemming van de bodemmaterialen;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."}],"actor":{"text":"Not designated: art. 190, § 2, first paragraph is in the passive form ('wordt ... gemeld') and does not name who reports the transport. The executor of the works and the carrier appear only as data items of the report. Who must report stays unknown.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Report the transport of the soil materials to an intermediate storage site, a soil-cleaning centre or a facility for the storage and treatment of dredging and clearing spoil to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"Applies, within the earth-moving chapter (art. 159), to works for which a technical report must be drawn up (art. 173), and only to transport to one of the three facility types named. Art. 173/1, § 1, first paragraph applies the same procedure to works whose technical report is drawn up only after the works, in one of those facilities.","evidenceIds":["e1","e10","e11","e12"]},{"text":"The report contains all of: 1° the identity of the executor of the works; 2° the identity of the carrier; 3° the reference to the declaration of conformity, if there is one; 4° the date of transport; 5° the place of origin; 6° the place of destination; 7° the total quantity of soil materials covered by the report.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREBO (flemish-vlarebo-2007): art. 190 in its version 1356563 from 1 April 2019, arts. 159, 173 and 173/1 from 1 April 2019; no later or future version of these articles is archived (the future versions from 6 December 2026 concern arts. 62, 135, 137, 140, 155, 157/1, 157/2, 211 and 212 only). No transitional article on art. 190, § 2 was found in the archived consolidation. OVAM and soil management organisation procedures, forms and web pages are guidance and were not used.","Scope: the earth-moving chapter regulates the traceability and use of soil materials as soil, for structural soil use and in a dimensionally stable product (art. 159). Whether a technical report is required follows from art. 173 (record lk-3b97731e-7026-40a6-a1c5-6492fec690fe): not, in summary, for less than 250 m3 from non-suspect land, for less than 250 m3 from suspect land used within the cadastral work zone under the code of good practice, for reuse within the zone for on-site use under the code of good practice, or for soil materials from a remediation project used under its conformity certificate; but a report is again required where a composite batch of small batches of different origin exceeds or exceeded 250 m3.","Art. 173/1, § 1, first paragraph applies the procedure of art. 190, § 2, first paragraph to works whose technical report is drawn up only after the works, in one of the three facility types. Art. 173/1, § 2 exempts transport with vehicles or vehicle combinations with a maximum authorised mass under 3.5 tonnes from reporting, by derogation from art. 173/1, § 1 (record lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a); whether that exemption also covers transport reported directly under art. 190, § 2 is not settled by the archived text and stays unknown.","Art. 190, § 2 sets no deadline for the report. The receiving facility's separate duty to report receipt (art. 190, § 2, second paragraph) is in record lk-dbc794ce-892f-4161-85cc-04ae8c833f57. Transport to other destinations is governed by art. 190, § 1 and § 3, not by this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16: split from the compound record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, which two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, ATOMICITY, MAJOR) found joined the transport report of art. 190, § 2, first paragraph with the receiving facility's own receipt report (second paragraph) as a 'condition'. This successor states the transport report only. Following the reviewers' ACTOR findings (MINOR), the reporting party is no longer stated as 'works and transport participants': the text does not name it. The art. 173 scope (SCOPE, MINOR) and the art. 159 chapter scope were added. Quotations e1 to e8 come from the original."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d","evidenceIds":["e1"],"note":"Atomic successor of lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d: the transport report of art. 190, § 2, first paragraph."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e11"],"note":"Art. 190, § 2 applies to 'werken waarvoor een technisch verslag moet worden opgemaakt'; art. 173 determines when a technical report is required."}]}
```

## lk-7e985126-a3ba-44d8-96c9-60c5bf945218

- inputSha256: `a7c8bb3ce50af16210fdb417c3d5944015fce2f3a12407338c7a7c8bc918570a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-96e1d4c02782262e0270e4fe (context), flemish-vlarebo-2007/p-c4859bcdb8f21300d8d9494a (cited), flemish-vlarebo-2007/p-7785481123e2fc18448b01c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e985126-a3ba-44d8-96c9-60c5bf945218","kind":"obligation","title":"VLAREBO: recognised remediation organisation insurance","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"Een erkende bodemsaneringsorganisatie is gehouden tot :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"1° het blijven voldoen aan de voorwaarden van de erkenning, vermeld in artikel 126;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"2° het verstrekken van alle relevante informatie op afdoende en tijdige wijze;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"3° het sluiten van een verzekeringscontract tot dekking van de schade die voortvloeit uit de uitoefening van de taken, vermeld in artikel 96 en 97 van het Bodemdecreet, binnen een termijn van dertig dagen na de bekendmaking in het Belgisch Staatsblad van de beslissing over de erkenning als bodemsaneringsorganisatie;"}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Conclude insurance covering damage arising from tasks under articles 96 and 97 of the Bodemdecreet.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Within 30 days after publication of the recognition decision in the Belgian Official Gazette.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1335851. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-889cc951-4068-4c77-9e38-0c8090998d9d

- inputSha256: `bd33e03d3eeceb96340c6d77748ce83c4ce5df763bfeced002ad67eac9ecd5b6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2427ff72d41cb373a2815a98 (context), flemish-vlarebo-2007/p-49187057208961b4566085e9 (cited), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-889cc951-4068-4c77-9e38-0c8090998d9d","kind":"reference","title":"VLAREBO Annex I: historical rubric 20.3.8. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation described by historical rubric 20.3.8. (Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-8a600daa-36c3-4f97-9be4-e180f6b4565d

- inputSha256: `3d35efa3772ae134a27736399c18fa041a451a16c013ab83dda470e8948610b6`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f", "lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c": "2a238cca83b64ba37c48d5b5d8b74b90835b345e4e40ffea7662b76675eded66"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","kind":"obligation","title":"VLAREBO art. 173/1, § 1, first paragraph: transport report under art. 190, § 2 where the technical report is drawn up after the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Not named: art. 173/1, § 1, first paragraph and art. 190, § 2 use the passive voice ('wordt ... gemeld') and do not say who reports; the report must identify the works contractor and the carrier (art. 190, § 2).","evidenceIds":["e1","e2"]},"action":{"text":"Report the transport of the soil materials to the recognised soil management organisation following the procedure of art. 190, § 2, first paragraph.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works require a technical report under art. 173 (none of its exemptions applies), but the technical report is drawn up only after the works, in an intermediate storage site, a soil-cleaning centre or an installation for the storage and treatment of dredging and clearance sediment.","evidenceIds":["e1","e7"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e6"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e3"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the art. 173/1, § 1, first-paragraph route (art. 190, § 2), with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against the archived text; the original keeps its text and history.","The data the report must contain (art. 190, § 2, first paragraph) are in lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c and the receiving facility's own receipt report (art. 190, § 2, second paragraph) is in lk-dbc794ce-892f-4161-85cc-04ae8c833f57; neither is restated here. Both succeed the retired record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d (split).","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: the DEPENDS_ON link and the text pointed at lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, a retired SPLIT record (orchestrator graph finding DEPENDENCY_ON_INACTIVE); retargeted to lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, which states the art. 190, § 2, first-paragraph procedure that art. 173/1, § 1 names. Art. 173/1 and art. 190 were re-checked against the archived text; no other change.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, first paragraph (transport report under art. 190, § 2 where the technical report is drawn up after the works)."},{"type":"DEPENDS_ON","target":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","evidenceIds":["e1","e2"],"note":"Art. 173/1, § 1 refers to the reporting procedure of art. 190, § 2, first paragraph (transport report and its seven data items), stated in that record."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}]}
```

## lk-9171b990-599f-4633-b210-92e067e9ce47

- inputSha256: `cd774b949cce3d445d25dc52f4bc72e2e0ec5c0f833810e3f1881eb6f757cf9e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3d3e56c52256521450770ea3 (context), flemish-vlarebo-2007/p-211a0a16ab69d9fd54fad1d6 (cited), flemish-vlarebo-2007/p-adb0e26abd8d88e0c81e6d97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9171b990-599f-4633-b210-92e067e9ce47","kind":"exception","title":"VLAREBO: simplified soil management report procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-211a0a16ab69d9fd54fad1d6","versionId":"1356629","versionStart":"2019-04-01","quote":"In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden."}],"actor":{"text":"Person using qualifying soil materials","evidenceIds":["e1"]},"action":{"text":"May use the procedures in articles 198 and 199 rather than articles 192 and 196 for issue of the soil management report.","evidenceIds":["e1"]},"conditions":[{"text":"Material satisfies article 161 §1 and article 162, or articles 168 and 169.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than 250 m³.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356629. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-a64b99d2-c1d2-476f-8a81-41e212bc62be

- inputSha256: `858c9ab4f2ccf8fa3d8a241de6d4659188f76c3b68652ab669bcbe6c59f71f81`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-61f94e0923bdfb8e9952685b (context), flemish-vlarebo-2007/p-10950bc071fc0f987e5915e6 (cited), flemish-vlarebo-2007/p-64514ea019097174a0773b8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a64b99d2-c1d2-476f-8a81-41e212bc62be","kind":"obligation","title":"VLAREBO: recognition application dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"§ 1. De aanvraag tot erkenning wordt ingediend bij de minister. Om ontvankelijk te zijn, moet de aanvraag minstens de volgende gegevens bevatten :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"1° een kopie van de statuten zoals bekendgemaakt in het Belgisch Staatsblad ;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"2° een financieel plan waarin onder meer de volgende gegevens zijn opgenomen :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"a) de wijze waarop de financieringsmiddelen geïnd worden;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"b) de wijze waarop de opbrengsten worden toegewezen ten voordele van de werking van de bodemsaneringsorganisatie;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"c) een schatting van de uitgaven, inclusief de werkingskosten;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"d) de financieringswijze van eventuele tekorten;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"3° de wijze waarop aan het algemeen bodempreventieplan invulling wordt gegeven;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"4° een model van overeenkomst als vermeld in artikel 97, § 1, van het Bodemdecreet, met de gegevens, vermeld in artikel 132, § 2;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"5° een ondernemingsplan;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"6° de vermelding van de activiteit waarvoor de bodemsaneringsorganisatie werd opgericht;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"7° het bewijs van de representativiteit van de organisaties, vermeld in artikel 95, § 2, van het Bodemdecreet;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"8° een bewijs van goed zedelijk gedrag van de bestuurders en oprichters van de bodemsaneringsorganisatie en van de personen die de bodemsaneringsorganisatie kunnen verbinden."}],"actor":{"text":"Applicant for recognition as remediation organisation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"action":{"text":"Submit recognition application to minister with the minimum specified information, including published statutes, financing plan, prevention plan approach and model agreement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"limitations":["Unreviewed research from archived Codex version 1335849. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Read the full article for all mandatory dossier elements; list in claim is not exhaustive."]}
```

## lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2

- inputSha256: `60726f7f3cd712a8e75b21fd0fd6f473064e5e59ab6d00f27268a2158a2e3f99`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-dff8d4fa6c5770679e23e75c (context), flemish-vlarebo-2007/p-1d504e2d0df8cef99c9e1869 (cited), flemish-vlarebo-2007/p-be535c0623892a52ab3706cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2","kind":"obligation","title":"VLAREBO: model remediation agreement minimum information","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"§ 2. Het model van overeenkomst, vermeld in artikel 127, § 1, 4°, moet minstens de volgende gegevens vermelden :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"1° de naam van de partijen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"2° de uitdrukkelijke vermelding ter uitvoering van welke decretale bepaling de overeenkomst wordt gesloten;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"3° de verplichtingen van de bodemsaneringsorganisatie, en minstens :"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"a) de omschrijving van de bodemverontreiniging waarvoor de verplichting of het engagement tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan de erkende bodemsaneringsorganisatie wordt overgedragen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"b) de voorwaarden van kennisgeving van de contractant door de bodemsaneringsorganisatie over de uitvoering van de overeenkomst;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"c) de wijze van informatieverlening aan de contractant;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"d) de wijze van betaling door de contractant;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"e) de wijze van zekerheidstelling door de contractant;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"f) het jaarlijks inlichten van de contractant over de verwachte uitvoeringsdatum van de onderzoeken en de bodemsanering;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"g) het feit dat de contractant ingelicht zal worden over de eventuele schorsing of intrekking van de erkenning van de bodemsaneringsorganisatie en de wijze waarop dat in voorkomend geval zal gebeuren;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"4° de looptijd van de overeenkomst;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"5° ...;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"6° de verplichtingen van de contractant :"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"a) de tijdige en correcte betaling van de overeengekomen bedragen volgens de te bepalen voorwaarden;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"b) de uitdrukkelijke aanvaarding van het saneringsprogramma en de saneringswijze, vermeld in het conform verklaarde bodemsaneringsproject;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"c) de meldingsplicht over het bestaan van de overeenkomst door de contractant aan derden-belanghebbenden;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"d) de tijdige schriftelijke mededeling aan de bodemsaneringsorganisatie van alle informatie die van belang kan zijn voor of bij de uitvoering van de overeenkomst;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"7° de sancties bij niet-naleving van de verbintenissen door de partijen, onder andere de terugkeer van de saneringsplicht in geval van tekortkomingen van de contractant;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"8° ..."}],"actor":{"text":"Recognised soil remediation organisation preparing agreement model","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"Include parties, legal provision implemented and specified obligations including contamination scope and contracting party notification terms.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"limitations":["Unreviewed research from archived Codex version 1335852. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Article 132 §2 contains further required model information; no complete contract template is implied."]}
```

## lk-baccbdbd-5446-492c-923a-828d4096c1ec

- inputSha256: `b84cfcb4e1e86549c04b64ce36f82e26e2bccf70a17e28845e7c3be0b0bc3193`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4613ac0cc13557defaa4b94f (context), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (cited), flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-baccbdbd-5446-492c-923a-828d4096c1ec","kind":"threshold","title":"VLAREBO: deep excavation technical report mineral potential","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt."}],"actor":{"text":"Person preparing technical report","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include assessment of the potential of excavated soil as an alternative to primary surface mineral.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Earthworks involving excavation of more than 2500 m³ deeper than 2 m below ground level.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"More than 2500 m³ deeper than 2 m-mv.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Codex version 1526757. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-19bbe353cad48f89cf244c05 (context by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (cited by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (context by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

### flemish-vlarebo-2007 p-398fdce5bacd1ea7fa1c0560 (context by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
Het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering, gewijzigd bij de besluiten van de Vlaamse Regering van 19 december 1998, 9 februari 1999, 12 oktober 2001, 7 december 2001, 14 juni 2002, 28 november 2003, 5 december 2003, 9 januari 2004, 23 april 2004, 22 september 2006, 15 december 2006 en 7 september 2007, wordt opgeheven.
```

### flemish-vlarebo-2007 p-2249a762209b3a705ad642a6 (cited by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend.
Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :
1° voor een bodemsaneringsdeskundige van type 1 :
a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;
b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;
2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°.
```

### flemish-vlarebo-2007 p-c49f36e814072935a3a1a723 (context by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
De formaliteit, vermeld in artikel 19, § 3, van het Bodemdecreet, hoeft niet te worden vervuld voor de gronden die krachtens artikel 30, § 2, van het decreet van 22 februari 1995 betreffende de bodemsanering door de Vlaamse Regering of bij delegatie door de minister werden aangewezen als gronden met historische bodemverontreiniging waar bodemsanering moet plaatsvinden en waarop bij de inwerkingtreding van het Bodemdecreet bodemsanering of nazorg in uitvoering was voor die historische bodemverontreiniging.
```

### flemish-vlarebo-2007 p-c291e6e0fa839e4a512a9b43 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 1. Voordat de bodemmaterialen worden verplaatst, vraagt de uitvoerder van de werken een grondverzettoelating aan bij de erkende bodembeheerorganisatie, waaraan de startdatum van de werken is gemeld.
De erkende bodembeheerorganisatie beoordeelt het beoogde gebruik van de bodemmaterialen volgens het kwaliteitsborgingssysteem van de erkende bodembeheerorganisaties.
Als de bodematerialen voldoen voor het beoogde gebruik, staat de erkende bodembeheerorganisatie toe dat de bodemmaterialen verplaatst worden naar de plaats van gebruik en reikt ze binnen vijf werkdagen na de ontvangst van de aanvraag een grondverzettoelating uit. In geval van beroep tegen de conformverklaring van het technisch verslag conform artikel 188, tweede lid, wordt de termijn opgeschort.
```

### flemish-vlarebo-2007 p-fcd344d321691957008896b5 (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de verwijzing naar de conformverklaring, als die aanwezig is;
4° de datum van transport van de bodemmaterialen;
5° de plaats van oorsprong van de bodemmaterialen;
6° de plaats van bestemming van de bodemmaterialen;
7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-e5e98eef7c06a9d9ab5010b8 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor het transport van bodemmaterialen naar andere bestemmingen dan de bestemmingen, vermeld in paragraaf 1 en 2, meldt de uitvoerder van de werken het volume en de kwaliteit van dat transport aan een erkende bodembeheerorganisatie, om een gesloten volumebalans van de bodemmaterialen te kunnen opmaken.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-96e1d4c02782262e0270e4fe (context by lk-7e985126-a3ba-44d8-96c9-60c5bf945218)

```text
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over de erkenning aan de Vlaamse Regering. De Vlaamse Regering neemt een beslissing over de erkenning binnen een termijn van negentig dagen na de verzending van het ontvangstbewijs van de aanvraag waarbij die ook ontvankelijk werd verklaard.
Binnen een termijn van tien dagen na het nemen van de beslissing, wordt de beslissing van de Vlaamse Regering over de erkenning bij aangetekende brief tegen ontvangstbewijs aan de aanvrager betekend. De beslissing wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
De beslissing over de erkenning als bodemsaneringsorganisatie blijft van rechtswege geschorst tot aan de voorlegging van de verzekeringsovereenkomst, vermeld in artikel 129, 3°.
Een bodemsaneringsorganisatie wordt erkend voor een periode van maximaal dertig jaar.
```

### flemish-vlarebo-2007 p-c4859bcdb8f21300d8d9494a (cited by lk-7e985126-a3ba-44d8-96c9-60c5bf945218)

```text
Een erkende bodemsaneringsorganisatie is gehouden tot :
1° het blijven voldoen aan de voorwaarden van de erkenning, vermeld in artikel 126;
2° het verstrekken van alle relevante informatie op afdoende en tijdige wijze;
3° het sluiten van een verzekeringscontract tot dekking van de schade die voortvloeit uit de uitoefening van de taken, vermeld in artikel 96 en 97 van het Bodemdecreet, binnen een termijn van dertig dagen na de bekendmaking in het Belgisch Staatsblad van de beslissing over de erkenning als bodemsaneringsorganisatie;
4° het beschikken over een algemeen bodempreventieplan en het jaarlijks voor 31 december aan de OVAM voorleggen van een omstandig verslag over de implementatie van het algemeen bodempreventieplan in het afgelopen jaar en de geplande uitvoering ervan in het komende jaar;
5° jaarlijks voor 31 december en voor het eerst het jaar na de erkenning het opmaken en ter goedkeuring voorleggen aan de OVAM van een saneringsprogramma als vermeld in artikel 97, § 2, van het Bodemdecreet. Het jaarlijks saneringsprogramma moet minstens de volgende documenten bevatten :
a) een lijst van alle taken waartoe de bodemsaneringsorganisatie zich verbonden heeft overeenkomstig artikel 97, § 1, van het Bodemdecreet;
b) een evaluatie van de prioriteit van de tijdens het werkingsjaar uit te voeren taken, gesteund op het risico van de vastgestelde verontreiniging voor mens en milieu, socio-economische overwegingen, en de financiële draagkracht van de bodemsaneringsorganisatie;
c) een raming van de globale kostprijs van de tijdens het werkingsjaar uit te voeren taken;
d) een omstandig verslag betreffende de tenuitvoerlegging van het vorige saneringsprogramma, met inbegrip van een toelichting van de eventuele afwijkingen van dat programma;
e) een gedetailleerd overzicht van de uitgevoerde werken die voor subsidiëring in aanmerking kwamen;
6° jaarlijks voor 15 maart en voor het eerst in het jaar dat volgt na de bekendmaking in het Belgisch Staatsblad van de beslissing over de erkenning als bodemsaneringsorganisatie, het indienen bij de OVAM van de volgende documenten :
a) een financieel jaarverslag, geattesteerd door een bedrijfsrevisor;
b) een verklaring door een bedrijfsrevisor dat de boekhouding volgens de juiste principes is gehouden;
c) een verslag van een bedrijfsrevisor over de balansen en resultatenrekeningen van het voorbije jaar;
d) de begroting voor het volgende jaar;
7° het jaarlijks indienen bij de OVAM van alle nuttige gegevens en prognoses over de uitvoering en de financiering van de bodemsaneringen in het voorbije en het lopende werkingsjaar. De informatie moet gebundeld worden als bijlage bij het jaarlijkse saneringsprogramma. Eventuele afwijkingen tussen de uitgevoerde taken en wat vooropgesteld was in het saneringsprogramma van het voorgaande jaar, moeten verantwoord worden. Onder nuttige gegevens worden onder andere begrepen :
a) het aantal uitgevoerde bodemonderzoeken, opgestelde bodemsaneringsprojecten, gestarte bodemsaneringswerken en afgesloten bodemsaneringen, voorzorgsmaatregelen en nazorg;
b) een statistisch verslag over de resultaten van de bodemonderzoeken;
c) een statistisch verslag over de kostprijs van de bodemonderzoeken, de bodemsaneringsprojecten en de bodemsaneringswerken, waarbij een onderscheid wordt gemaakt tussen het vaste deel van de aarde en het grondwater;
```

### flemish-vlarebo-2007 p-7785481123e2fc18448b01c2 (context by lk-7e985126-a3ba-44d8-96c9-60c5bf945218)

```text
d) een statistisch verslag over de gebruikte bodemsaneringstechnieken en de frequentie waarmee ze gebruikt worden;
e) een statistisch verslag over de grondbalans per terrein waarop bodemsaneringswerken plaatsvinden of hebben plaatsgevonden met een overzicht van de hoeveelheid uitgegraven bodem, alsook de plaats en wijze van verwerking;
8° het meedelen aan de minister van elke wijziging van de statuten, samenstelling van de algemene vergadering of raad van bestuur binnen een termijn van vijf werkdagen;
9° het bijhouden van een klachtenregister dat ter inzage ligt van de OVAM;
10° het bijhouden van alle relevante documenten en gegevens over de uitvoering van de taken, vermeld in artikelen 96 en 97 van het Bodemdecreet, op digitale drager volgens een formaat dat bepaald wordt door de OVAM.
```

### flemish-vlarebo-2007 p-2427ff72d41cb373a2815a98 (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
2°
installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer.
A
20.3.5.
Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a)
een totaal geïnstalleerde drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
3°
a)
meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
```

### flemish-vlarebo-2007 p-49187057208961b4566085e9 (cited by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
A
b)
een productiecapaciteit in gewicht van meer dan 75 ton per dag
A
c)
een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3
A
20.3.8.
Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt
A
20.4.
Chemische industrie (zie ook rubriek 7)
20.4.1.
Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1°
met een productiecapaciteit van minder dan 10 ton per jaar
A,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
```

### flemish-vlarebo-2007 p-8d5f231af0e1173990f091ea (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
20.4.2.
Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.4.3.
Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.5.
Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1°
1.000 ton tot en met 25.000 ton per jaar
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-3d3e56c52256521450770ea3 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De ontvanger bevestigt de geleverde hoeveelheden met een ontvangstverklaring. De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie. De ontvangstverklaring bevestigt dat de bodemmaterialen conform de grondverzettoelating zijn geleverd en gebruikt zullen worden conform de grondverzettoelating.
Op basis van de ontvangstverklaring maakt de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie het bodembeheerrapport op en bezorgt een kopie ervan aan de eindgebruiker.
```

### flemish-vlarebo-2007 p-211a0a16ab69d9fd54fad1d6 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden.
```

### flemish-vlarebo-2007 p-adb0e26abd8d88e0c81e6d97 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt. De ontvangstverklaring bevestigt dat de bodemmaterialen op de plaats van bestemming zijn geleverd en gebruikt zullen worden overeenkomstig de grondverzettoelating.
De ontvangstverklaring vormt onderdeel van de procedure die de bodembeheerorganisatie toelaat het beoogde gebruik te controleren.
```

### flemish-vlarebo-2007 p-61f94e0923bdfb8e9952685b (context by lk-a64b99d2-c1d2-476f-8a81-41e212bc62be)

```text
Voor de volgende activiteiten kan een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, worden opgericht:
1° de chemische reiniging van textiel, alsook alle industriële of commerciële activiteiten waarbij VOS worden gebruikt in een installatie voor het schoonmaken van kleren, meubelstoffen en soortgelijke consumptiegoederen, met uitzondering van het handmatig verwijderen van vlekken in de textiel- en de kledingindustrie;
2° constructie-, herstel- en onderhoudswerkzaamheden die garage-, koetswerk- en aanverwante bedrijven uitvoeren aan motorvoertuigen in de ruimste zin zoals auto's, moto's, vrachtwagens, bestelwagens, landbouwmachines, bussen en aanhangwagens.
```

### flemish-vlarebo-2007 p-10950bc071fc0f987e5915e6 (cited by lk-a64b99d2-c1d2-476f-8a81-41e212bc62be)

```text
§ 1. De aanvraag tot erkenning wordt ingediend bij de minister. Om ontvankelijk te zijn, moet de aanvraag minstens de volgende gegevens bevatten :
1° een kopie van de statuten zoals bekendgemaakt in het Belgisch Staatsblad ;
2° een financieel plan waarin onder meer de volgende gegevens zijn opgenomen :
a) de wijze waarop de financieringsmiddelen geïnd worden;
b) de wijze waarop de opbrengsten worden toegewezen ten voordele van de werking van de bodemsaneringsorganisatie;
c) een schatting van de uitgaven, inclusief de werkingskosten;
d) de financieringswijze van eventuele tekorten;
3° de wijze waarop aan het algemeen bodempreventieplan invulling wordt gegeven;
4° een model van overeenkomst als vermeld in artikel 97, § 1, van het Bodemdecreet, met de gegevens, vermeld in artikel 132, § 2;
5° een ondernemingsplan;
6° de vermelding van de activiteit waarvoor de bodemsaneringsorganisatie werd opgericht;
7° het bewijs van de representativiteit van de organisaties, vermeld in artikel 95, § 2, van het Bodemdecreet;
8° een bewijs van goed zedelijk gedrag van de bestuurders en oprichters van de bodemsaneringsorganisatie en van de personen die de bodemsaneringsorganisatie kunnen verbinden.
```

### flemish-vlarebo-2007 p-64514ea019097174a0773b8e (context by lk-a64b99d2-c1d2-476f-8a81-41e212bc62be)

```text
§ 2. Op advies van de OVAM stuurt de minister binnen een termijn van dertig dagen na ontvangst van de erkenningsaanvraag een ontvangstbewijs naar de aanvrager waarbij de minister zich ook uitspreekt over de ontvankelijkheid van de aanvraag. De minister verklaart de aanvraag ontvankelijk of verzoekt om de nodige wijzigingen of aanvullingen. Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag naar de minister gestuurd. De minister verzendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag het ontvangstbewijs naar de aanvrager, waarbij de minister zich op advies van de OVAM ook uitspreekt over de ontvankelijkheid van de aangepaste aanvraag.
```

### flemish-vlarebo-2007 p-dff8d4fa6c5770679e23e75c (context by lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2)

```text
§ 1. ...
```

### flemish-vlarebo-2007 p-1d504e2d0df8cef99c9e1869 (cited by lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2)

```text
§ 2. Het model van overeenkomst, vermeld in artikel 127, § 1, 4°, moet minstens de volgende gegevens vermelden :
1° de naam van de partijen;
2° de uitdrukkelijke vermelding ter uitvoering van welke decretale bepaling de overeenkomst wordt gesloten;
3° de verplichtingen van de bodemsaneringsorganisatie, en minstens :
a) de omschrijving van de bodemverontreiniging waarvoor de verplichting of het engagement tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan de erkende bodemsaneringsorganisatie wordt overgedragen;
b) de voorwaarden van kennisgeving van de contractant door de bodemsaneringsorganisatie over de uitvoering van de overeenkomst;
c) de wijze van informatieverlening aan de contractant;
d) de wijze van betaling door de contractant;
e) de wijze van zekerheidstelling door de contractant;
f) het jaarlijks inlichten van de contractant over de verwachte uitvoeringsdatum van de onderzoeken en de bodemsanering;
g) het feit dat de contractant ingelicht zal worden over de eventuele schorsing of intrekking van de erkenning van de bodemsaneringsorganisatie en de wijze waarop dat in voorkomend geval zal gebeuren;
4° de looptijd van de overeenkomst;
5° ...;
6° de verplichtingen van de contractant :
a) de tijdige en correcte betaling van de overeengekomen bedragen volgens de te bepalen voorwaarden;
b) de uitdrukkelijke aanvaarding van het saneringsprogramma en de saneringswijze, vermeld in het conform verklaarde bodemsaneringsproject;
c) de meldingsplicht over het bestaan van de overeenkomst door de contractant aan derden-belanghebbenden;
d) de tijdige schriftelijke mededeling aan de bodemsaneringsorganisatie van alle informatie die van belang kan zijn voor of bij de uitvoering van de overeenkomst;
7° de sancties bij niet-naleving van de verbintenissen door de partijen, onder andere de terugkeer van de saneringsplicht in geval van tekortkomingen van de contractant;
8° ...
```

### flemish-vlarebo-2007 p-be535c0623892a52ab3706cb (context by lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2)

```text
§ 3. De contractant, vermeld in § 2, 6°, is degene die een overeenkomst met de erkende bodemsaneringsorganisatie sluit als vermeld in artikel 127, § 1, 4°.
```

### flemish-vlarebo-2007 p-4613ac0cc13557defaa4b94f (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister.
Het technisch verslag bevat al de volgende gegevens :
1° de identificatie van de grond waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
2° de identiteit van de eigenaar van de grond of de beheerder van de waterloop waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
3° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de grondbrij vrijkwam;
4° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de bodemmaterialen in afwachting van het gebruik ervan opgeslagen zijn;
5° het historische onderzoek van de grond;
6° een motivering van de verdachte parameters in de bodemmaterialen;
7° de identiteit van de initiatiefnemer van de werken;
8° een duidelijke omschrijving van de werken;
9° de karakterisering van de andere materialen dan de bodemmaterialen die tijdens de uitvoering van de werken vrijkomen;
10° het zoneringsplan en de opmetingstabel, als dat van toepassing is;
11° het verslag van de bemonstering en het verslag van de analyse van representatieve mengmonsters met vermelding van de naam van het laboratorium;
12° de verklaring van de bodemsaneringsdeskundige dat de bodemmaterialen bemonsterd en geanalyseerd zijn overeenkomstig de bepalingen van dit besluit;
13° de volgende gegevens, als de bodemmaterialen binnen de kadastrale werkzone gebruikt worden :
a) de afbakening van de kadastrale werkzone;
b) de voorwaarden waaronder de bodemmaterialen binnen de kadastrale werkzone gebruikt mogen worden, als dat van toepassing is;
c) de voorwaarden voor de tussentijdse opslag van de bodemmaterialen, als dat van toepassing is;
14° het gehalte aan stenen, steenachtig materiaal en andere bodemvreemde materialen in de bodemmaterialen;
15° de interpretatie en de besluiten op basis van de bemonstering en de analyseresultaten. Om bij de uitvoering van de werken een gesloten volumebalans voor de vrijgekomen bodemmaterialen en andere materialen te kunnen opmaken, wordt het volume van de deelpartijen die niet in aanmerking komen voor gebruik conform de bepalingen voor het gebruik en de traceerbaarheid van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van dit besluit, mee opgenomen in de besluitvorming van het technisch verslag;
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

