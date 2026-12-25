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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000022

- inputSha256: `ff9edc45f1a311ca29b899c7444405750c089248f7221618251dcb082ed6a386`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab"}`
- passages: flemish-vlarem-ii-1995/p-e0bc58555fbbb6bf7b895d74 (cited), flemish-vlarem-ii-1995/p-506b6afcc26ecaaf844190b4 (cited), flemish-vlarem-ii-1995/p-ba187e78cb3c19daf6769d57 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-34e0627868d6a6683164dae7 (context), flemish-vlarem-ii-1995/p-e30b3fb40a2148988e8f2289 (context), flemish-vlarem-ii-1995/p-9c4ae9cc0c7da38292741a63 (cited), flemish-vlarem-ii-1995/p-49daffc1c7d3019685fb0d13 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000022","kind":"prohibition","title":"VLAREM II art. 5.16.4.3.1 § 9 (filling centres for movable LPG containers): movable containers may not be stored permanently in the filling post","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506b6afcc26ecaaf844190b4","quote":"§ 9. Het permanent opslaan van verplaatsbare recipinten in de vulpost is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0bc58555fbbb6bf7b895d74","quote":"§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c4ae9cc0c7da38292741a63","quote":"Slechts de voedingsrecipi­nten, die voor de vul- of overtap­pings­ope­ra­ties noodza­kelijk zijn, mogen er ver­blij­ven."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 9 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not store movable containers permanently in the filling post.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). Permanent storage of movable containers is therefore also prohibited there.","evidenceIds":["e8","e9"]},{"text":"Related rules: the filling post may be used only for operations that the installation cannot do without (§ 8), and only the supply containers needed for filling or transfer may stay on the filling floor (art. 5.16.4.3.4 § 2).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e12"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e13"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article does not say from what duration storage is 'permanent'.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): subsection scope, filling-post definition, extension of §§ 4 and 5 and related rules added; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of rubric 16.4 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. The archived text gives arts. 5.16.4.3.1, 5.16.4.3.4 and 5.16.4.1.1 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000037

- inputSha256: `ea65096da95db778ff2122d0c0d57d5091fb95f6647ebc044119e3e44cc02a02`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-79530d03b7ff8ccb44d7ba39 (context), flemish-vlarem-ii-1995/p-7625a488441068746ec78ef7 (cited), flemish-vlarem-ii-1995/p-e3bf7d27807d6b9dc89d5a72 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (context), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (cited), flemish-vlarem-ii-1995/p-50d7528f52e22247907f8b98 (cited), flemish-vlarem-ii-1995/p-c4eaf6b6066627e45dce59af (cited), flemish-vlarem-ii-1995/p-1a230b6baf39a8bf52f11f2f (context), flemish-vlarem-ii-1995/p-dc5d590d51df7359296d453f (context), flemish-vlarem-ii-1995/p-8e7db7d80a931fd073fa265d (cited), flemish-vlarem-ii-1995/p-ac92a8d75fa3218e8607cae5 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-eea46bf04b44354e0f864731 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000037","kind":"obligation","title":"VLAREM II art. 6.3.0.1 (part 6, non-classified installations): the necessary measures are taken to prevent light nuisance, without prejudice to other regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7625a488441068746ec78ef7","quote":"Onverminderd an­dere reglementaire be­pa­lingen moet men de no­dige maatregelen treffen om lichthinder te voor­komen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dfc476515043af462dff1c4d","quote":"Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50d7528f52e22247907f8b98","quote":"Klemtoonverlich­ting mag uitsluitend ge­richt zijn op de in­richting of onder­delen ervan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4eaf6b6066627e45dce59af","quote":"Lichtreclame mag de normale intensi­teit van de open­bare ver­lichting niet over­treffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8e7db7d80a931fd073fa265d","quote":"Onverminderd andere reglementaire bepalingen treft de exploitant de nodige maatregelen om lichthinder te voorkomen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-eea46bf04b44354e0f864731","quote":"6.3.0.1. (... - ...)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"}],"actor":{"text":"Anyone responsible for a non-classified installation or activity to which part 6 applies. The text is impersonal ('moet men') and is a general duty to prevent, not a duty of someone who already causes nuisance.","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to prevent light nuisance.","evidenceIds":["e1"]},"conditions":[{"text":"The article is in part 6 of VLAREM II, environmental conditions for non-classified installations. Those conditions apply generally unless otherwise provided (art. 6.1.0.1, version from 23 February 2017).","evidenceIds":["e2","e3"]},{"text":"The duty applies without prejudice to other regulations.","evidenceIds":["e1"]},{"text":"Specific rules follow in arts. 6.3.0.2 to 6.3.0.4: outdoor lighting is limited to what operation and safety need, accent lighting is aimed only at the installation or parts of it, and illuminated advertising does not exceed the normal intensity of public lighting.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"For classified installations the parallel duty is on the operator under art. 4.6.0.1.","evidenceIds":["e7","e8"]}],"timing":[{"text":"The archived Codex lists art. 6.3.0.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e9"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 6.3.0.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 6.3.0.5 (p-88ac6cdbf5634a15a1417559, version from 1 October 2019) disapplies arts. 6.3.0.2 to 6.3.0.4, but not art. 6.3.0.1, for certain authorised open-air music activities.","The article sets no limit value. Municipal rules on lighting were not checked.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): limited to part 6 (non-classified installations), actor corrected, parallel duty of art. 4.6.0.1 and arts. 6.3.0.2 to 6.3.0.4 added, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e10","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.1.0.1, which makes part 6 generally applicable, the latest version start among the quoted passages. The archived text gives art. 6.3.0.1 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000054

- inputSha256: `22f0d7d200873a6f849cbd33b3e36c38ecc3a59de4d35a43a90cb48d78701a2f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b9f872d5fc3f326d0f6d7f47 (context), flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (cited), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (context), flemish-vlarem-ii-1995/p-167dd16973c32b1952423b53 (context), flemish-vlarem-ii-1995/p-6f775a7b1c80c98cd68b276e (cited), flemish-vlarem-ii-1995/p-f310dbebf20a37d195126ee6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-bacf1b3ee876bbfb24dbcb4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e951a97be96ae4f7da723a6b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7d147075d0d8bac4c0546e7a (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-b963a884e940e8a68df37c88 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e124f6fbafc4cc1bfc6c1c48 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e1d0984ef03388aff71f3eed (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f20c8035eb958842753517a1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-c85ce9b974f873c84cb0892e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000054","kind":"obligation","title":"VLAREM II art. 5.29.0.2 (classified metal installations, chapter 5.29): when dust-forming substances that could cause dust explosions are handled, the necessary provisions are taken to prevent explosions or limit their effects to the site boundary and to stop them spreading","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c05e259734733020e3ca5643","quote":"Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f775a7b1c80c98cd68b276e","versionStart":"2013-09-20","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e951a97be96ae4f7da723a6b","versionStart":"2026-11-03","quote":"productie en omzetting van metalen"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-e124f6fbafc4cc1bfc6c1c48","versionId":"1553168","versionStart":"2026-11-03","quote":"Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-c85ce9b974f873c84cb0892e","quote":"5.29.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified metal installation (subrubric 20.2 or rubric 29). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary provisions to prevent dust explosions or to limit any effects to the site boundary, and to prevent them from spreading to other parts of the installation.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.29 (metals) applies to installations of subrubric 20.2 and rubric 29 of the classification list (art. 5.29.0.1 § 1, version from 20 September 2013). Subrubric 20.2 is the production and conversion of metals.","evidenceIds":["e2","e3"]},{"text":"Dust-forming substances are handled whose nature, grain size or specific properties could give rise to dust explosions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Mechanical, thermal or physical working of metal, and blasting with sand or other products, tied to actual building or demolition works is not classified in rubric 29 (annex 1, version from 3 November 2026).","evidenceIds":["e4"]}],"timing":[{"text":"The archived Codex lists art. 5.29.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.29.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article does not name the provisions to take. Rules on explosive atmospheres at work are separate and were not read. Other dust, such as wood dust in a joinery, is outside this chapter.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): limited to chapter 5.29 (metals), wording corrected from a result to necessary provisions, exclusion for building and demolition works added, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4"],"note":"Start of the archived Codex Vlaanderen version of rubrics 20.2 and 29 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. The archived text gives art. 5.29.0.2 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. Art. 5.29.0.1 stands in its version from 20 September 2013. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000061

- inputSha256: `ed7dfed9c34b9b54608c1670afdf7cf410235ea9fda6750c61e01e8378d0e155`
- dependencyDigests: `{"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13": "2d18630c545416fbf02d498cd29e3d0334f8163abf21bc68ecc6971dd6f9a07e"}`
- passages: flemish-vlarem-ii-1995/p-4d7bf5a75e041d09dcd648fc (context), flemish-vlarem-ii-1995/p-df29bf29e25eeb6d12211992 (cited), flemish-vlarem-ii-1995/p-94bed4ec810fb528563e5e73 (context), flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-b89ed2b8852b740d313b6ad0 (context), flemish-vlarem-ii-1995/p-8617d1a3faa56c4edddc22ce (cited), flemish-vlarem-ii-1995/p-65a4c9045315bd76ca7f1ca9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e9ce584ab38ebd8b05c81a6c (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6e2ce7b76bd8a461dacf1ea1 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-250105fbd372b82b61d3b7f1 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dc7b579358dae258c084c1e4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4d38640b17427e9fd6422636 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2e998f5edcc1c6773802f5e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000061","kind":"reference","title":"VLAREM II art. 4.7.0.2 (control of asbestos): four factors to take into account when the best available techniques requirement for the use of asbestos (art. 4.7.0.1 § 1) is applied to existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df29bf29e25eeb6d12211992","quote":"Voor bestaande installaties dient bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken zoals gesteld in artikel 4.7.0.1. § 1, rekening gehouden met:\n1° de technische kenmerken van de inrichting;\n2° de gebruiksgraad en de residuele levensduur van de inrichting;\n3° de aard en het volume van de verontreinigende emissies van de inrichting;\n4° de wenselijkheid geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdende met de economische situatie van de tot de betrokken categorie behorende ondernemingen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8617d1a3faa56c4edddc22ce","quote":"HOOFDSTUK 4.7. BEHEERSING VAN ASBEST"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6e2ce7b76bd8a461dacf1ea1","versionStart":"2026-12-12","quote":"- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:\na) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of\nb) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4d38640b17427e9fd6422636","quote":"4.7.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"}],"actor":{"text":"Whoever applies the best available techniques requirement of art. 4.7.0.1 § 1 to an existing installation. The text is passive and names no addressee; that this is the authority or the operator is an inference.","evidenceIds":["e1"]},"action":{"text":"Take into account: 1° the technical characteristics of the installation; 2° its degree of use and remaining life; 3° the nature and volume of its polluting emissions; 4° the wish to avoid excessive costs for it, in particular given the economic situation of undertakings in the category concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The factors concern only the requirement of art. 4.7.0.1 § 1 to use the best available techniques in the use of asbestos, in chapter 4.7 on the control of asbestos (version of art. 4.7.0.1 from 1 March 2009). They are not general factors for best available techniques.","evidenceIds":["e1","e2","e3"]},{"text":"'Use of asbestos' means activities that handle more than 100 kg of raw asbestos a year and concern the production of raw asbestos from ore or the manufacture and industrial finishing of products that contain raw asbestos (art. 1.1.2).","evidenceIds":["e4"]},{"text":"The installation is an existing one ('bestaande installaties'). Chapter 4.7 is in part 4, conditions for classified installations.","evidenceIds":["e1","e5"]}],"timing":[{"text":"The archived Codex lists art. 4.7.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Use of asbestos: more than 100 kg of raw asbestos a year (strict).","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.7.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Demolition and removal of asbestos-containing materials count as 'work with asbestos-containing products' in art. 1.1.2, not as 'use of asbestos', so the best available techniques sentence that these factors serve does not reach them by its wording.","Art. 4.7.0.2 speaks of 'bestaande installaties'; art. 1.1.2 defines 'bestaande ingedeelde inrichting' (p-9cc7bd580decffd86f33ddef in the copy of 13 December 2026). That both terms mean the same is probable but not stated.","Asbestos bans under other federal and European rules were not read; whether any such use is still lawful is outside this record.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): limited to the asbestos requirement and existing classified installations, definition of 'use of asbestos' added, actor marked as inferred, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e2"],"note":"Art. 4.7.0.1 § 1, whose best available techniques requirement these factors qualify, is the subject of the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e7","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 1.1.2 (definition of use of asbestos), the latest version start among the quoted passages. The archived text gives art. 4.7.0.2 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. Art. 4.7.0.1 stands in its version from 1 March 2009. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000065

- inputSha256: `733e0afce3334d0625997f97e14cb2d31b900baafb076d882a7961755fa62de2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (context), flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (cited), flemish-vlarem-ii-1995/p-65b8aee2c5415ac26efb8617 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-66200e048a640e2254cbcc43 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-77c33c10ba9f06c961dc6a53 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ee58551e5493dd62c3d3d24c (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-e5ca982197ccde158177b23f (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-bcfa12789ac011cacc3e6278 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-f0f5c46d276e9cb212e0978c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000065","kind":"exception","title":"VLAREM II art. 5.4.1.1: chapter 5.4 (coatings, dyes and pigments; rubrics 4 and 21) does not apply to drying equipment that is an integral part of the spray booth, serves only to activate drying and keeps the object at or below 100 °C","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b41eed069b5a47e27bb2daf","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-77c33c10ba9f06c961dc6a53","quote":"5.4.1.1. (... - ...)"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-bcfa12789ac011cacc3e6278","versionId":"1553168","versionStart":"2026-11-03","quote":"21. | Kleurstoffen en pigmenten"}],"actor":{"text":"Operator of an installation of rubric 4 or 21 with a spray booth. The article names no addressee; the operator is inferred.","evidenceIds":["e1"]},"action":{"text":"The provisions of chapter 5.4 of VLAREM II do not apply to the drying equipment that meets all three conditions. The exception covers only that drying equipment.","evidenceIds":["e1"]},"conditions":[{"text":"The drying equipment is an integral part of the spray booth.","evidenceIds":["e1"]},{"text":"Its only purpose is to activate the drying process.","evidenceIds":["e1"]},{"text":"The object temperature does not exceed 100 °C.","evidenceIds":["e1"]},{"text":"The three conditions are cumulative. Without the exception, chapter 5.4 applies to installations of rubrics 4 and 21 of the classification list, as specified in its sections.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.4.1.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Object temperature: at most 100 °C (inclusive maximum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.4.1.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The spray booth itself is not named in the exception, so it stays under chapter 5.4 if it is part of an installation of rubric 4 or 21. Other parts of VLAREM II are not switched off for the drying equipment.","'Object temperature' is not defined in the article; it is read as the temperature of the object being dried.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): chapter, excluded equipment, three cumulative conditions and the 100 °C limit stated; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4"],"note":"Start of the archived Codex Vlaanderen version of rubrics 4 and 21 of the classification list (annex 1 of VLAREM II), to which art. 5.4.1.1 refers. The archived text gives art. 5.4.1.1 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000071

- inputSha256: `db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (cited), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000071","kind":"definition","title":"VLAREM II art. 5.16.4.3.1 §§ 1 and 2 (filling centres for movable LPG containers): the filling post is the space less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part behind a solid wall 2.50 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2901c5de158e68d05139612","quote":"§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"For the conditions that follow in the subsection, treat as the filling post (vulpost) the space of all points less than 3 m from the end of the pipes or of the filling hoses, in all their possible positions.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). These places are not themselves part of the filling post as defined in § 1.","evidenceIds":["e6","e7"]},{"text":"A filling installation under a canopy, with or without a wall on a single side, counts as a filling post in the open air (§ 3).","evidenceIds":["e8"]}],"exceptions":[{"text":"The part of that space that is separated by a solid wall 2.50 m high from the rest of the space, which contains the filling installations, is not part of the filling post (§ 2).","evidenceIds":["e9"]},{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Less than 3 m from the end of the pipes or filling hoses (strict: a point at exactly 3 m is outside).","evidenceIds":["e1"]},{"text":"Separating wall 2.50 m high; the text does not say 'at least'.","evidenceIds":["e9"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Subsection 5.16.4.4 (LPG stations for motor vehicles) sets its own zones and was not used here.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): the 3 m distance, the § 2 exception, the subsection scope and §§ 3 to 5 added; 'filling station' corrected to 'filling post'; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of rubric 16.4 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. The archived text gives arts. 5.16.4.3.1 and 5.16.4.1.1 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000072

- inputSha256: `d38ea845256eba5e9bf3dc2d634918f209a28a325db523a3c19e9cbf48aea313`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab"}`
- passages: flemish-vlarem-ii-1995/p-f0fa412639a6518aa9b7725f (context), flemish-vlarem-ii-1995/p-341271ee897eb3b3c7221689 (cited), flemish-vlarem-ii-1995/p-b284926b546801ce1f27dda8 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-1ed03c5cc9766e97797175b3 (cited), flemish-vlarem-ii-1995/p-141d075708fe6a7a8c356640 (context), flemish-vlarem-ii-1995/p-b62049e0be772a31f9ba7d97 (context), flemish-vlarem-ii-1995/p-d29f503520e3f72ef8464995 (cited), flemish-vlarem-ii-1995/p-b0690e7a52b18834fcf84a8f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000072","kind":"obligation","title":"VLAREM II art. 5.16.4.3.2 § 3 (filling centres for movable LPG containers): the filling post lies at least 3 m from every place that is not subject to the ban on open fire","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-341271ee897eb3b3c7221689","quote":"§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ed03c5cc9766e97797175b3","quote":"§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte. In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d29f503520e3f72ef8464995","quote":"§ 6. Het is verboden te roken of onbeschermd vuur te maken op minder dan 5 m afstand van de vulin­stalla­tie."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.2. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 3 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Place the filling post at least 3 m from all places that are not subject to the ban on open fire, in addition to the distances of § 2.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). The distance is therefore also kept from those places.","evidenceIds":["e8","e9"]},{"text":"The article does not define the places under the ban on open fire. Art. 5.16.4.3.3 § 1 prohibits making fire within the enclosure, and art. 5.16.4.3.7 § 6 prohibits smoking and unprotected fire less than 5 m from the filling installation.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e12"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e13"]}],"quantities":[{"text":"At least 3 m (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","'Daarenboven' (moreover) makes this distance additional to art. 5.16.4.3.2 § 2: lk-7016b71a-2f4a-42a2-af92-000000000023.","That arts. 5.16.4.3.3 § 1 and 5.16.4.3.7 § 6 delimit the 'open vuurverbod' of this paragraph is an inference; § 3 does not refer to them.","Open point for existing installations: art. 3.2.1.1 (p-c838b76466f43dc529bb350a) disapplies siting rules ('inplantingsregels') where they would prevent the acquired right to operate. The archived text does not settle whether this distance is such a siting rule.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): the 3 m distance, the additional character, the open-fire rules, the subsection scope and the filling-post definition added; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of rubric 16.4 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. The archived text gives art. 5.16.4.3.2 and the related articles of section 5.16.4 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-726e6388-8379-40af-9c5b-812693ab9020

- inputSha256: `b82908b5388fed9cdd3989450bca6ec258e4468cfde4addfe079d89e042328af`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context), flemish-vlarem-ii-1995/p-b67e08f980da06907f2109f7 (context), flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (cited), flemish-vlarem-ii-1995/p-2503894e3898e48b4f663c7d (cited), flemish-vlarem-ii-1995/p-9c3e08af0a2cc7b4008aedf3 (context), flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (cited), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-726e6388-8379-40af-9c5b-812693ab9020","kind":"obligation","title":"VLAREM II, annex 5.28, chapter I, § 2: walls of manure cellars and stores for other liquid fertilisers, and their joint with the base slab","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2503894e3898e48b4f663c7d","versionStart":"2019-10-01","quote":"Een duurzame verbinding tussen de grondplaat en de opstaande muren wordt verwezenlijkt door een aangepaste wapening."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2503894e3898e48b4f663c7d","versionStart":"2019-10-01","quote":"De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte)."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte)."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte)."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."}],"actor":{"text":"The operator of a slurry store in an installation of subrubric 28.2, or of a store for other liquid fertilisers under art. 5.28.4.3.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Has the walls and their joint with the base slab built according to § 2 of chapter I of annex 5.28.","evidenceIds":["e3","e5","e6"]},"conditions":[{"text":"The thickness and construction of the walls withstand the pressure of the surrounding soil and of the fertiliser without cracks that would allow infiltration.","evidenceIds":["e6"]},{"text":"The slab and walls are durably connected by adapted reinforcement.","evidenceIds":["e7"]},{"text":"The joint is sealed with plaster on a stainless reinforcing mesh fixed to both parts or by an equivalent method.","evidenceIds":["e8"]}],"exceptions":[{"text":"Other materials and designs are possible if an expert study shows that they are sound.","evidenceIds":["e9"]},{"text":"Section 5.28.2 does not apply to manure stores attached to an installation of subrubrics 9.3 to 9.8.","evidenceIds":["e10"]}],"timing":[{"text":"The quoted version of the annex is dated from 1 October 2019.","evidenceIds":["e6"]}],"quantities":[{"text":"Masonry of concrete blocks, of brick, or of solid or hollow sand-lime blocks: at least 19 cm for more than 80 cm depth and at least 29 cm for more than 120 cm depth.","evidenceIds":["e11","e12","e13"]},{"text":"Sand-lime masonry with glue mortar: at least 14 cm for more than 80 cm depth and at least 19 cm for more than 120 cm depth.","evidenceIds":["e14"]},{"text":"Reinforced concrete: at least 10 cm.","evidenceIds":["e15"]}],"limitations":["The annex binds through art. 5.28.2.3, § 2, a), and art. 5.28.4.3, § 2, 1°. It places no separate duty on the builder.","Art. 5.28.2.3, § 9, on stores that already existed, was not restated. Check it before applying the annex to an existing store.","Art. 5.9.2.3, § 2, for stores attached to installations of subrubrics 9.3 to 9.8 still refers to the repealed annex 5.9. Whether annex 5.28 binds for those stores is UNKNOWN.","The sentence on other materials and designs stands at the end of § 4. Reading it as covering the whole of chapter I is an interpretation.","The requirements for blocks, mortar, concrete quality and the filling of hollow concrete blocks are in the same paragraph but are not restated.","Within protection zones § 2 allows only manure cellars with a floor and walls of reinforced concrete; that rule is not covered by this record.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-af021c3a-98ca-4855-9ed0-f06dc7252d23; this record states only the walls and their joint with the base slab (§ 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-af021c3a-98ca-4855-9ed0-f06dc7252d23","evidenceIds":["e3"],"note":"Atomic successor: the walls and their joint with the base slab (§ 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e16"],"note":"VLAREM II art. 5.28.4.3, § 2, which makes the annex binding for stores of other liquid fertilisers, applies to installations permitted before 1 October 2019 from 1 October 2022. Annex 5.28 and arts. 5.28.2.3 and 5.28.4.3 stand in their versions from 1 October 2019, so for slurry stores of subrubric 28.2 and for newer installations the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-74d7f256-994a-4011-b537-81cbfa0bafdb

- inputSha256: `c47bc6cd928ea9ed4e3a2fef1c5c91c08ad0b7bfc1af74700a892d80f27d0151`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (context), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (cited), flemish-vlarem-ii-1995/p-7d21b8fc42adfd3671fcf844 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74d7f256-994a-4011-b537-81cbfa0bafdb","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 6 (waste storage and treatment installations, rubric 2, version from 1 June 2020): the quantities of supplied, treated, stored and removed waste must be capable of being totalled, and on the supervisor's request the totals by heading number of the waste catalogue must be communicable within the shortest time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ffb3f522f0759e42209a97","versionStart":"2020-06-01","quote":"§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2); the paragraph is passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Is able to total the quantities of supplied, treated, stored and removed waste and, on the supervisor's request, to communicate the totals by heading number of the waste catalogue within the shortest time.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"On the supervisor's request, 'binnen de kortste tijd' (within the shortest time); the text sets no fixed period.","evidenceIds":["e1"]}],"limitations":["Art. 5.2.1.1, § 3 disapplies the conditions on acceptance of waste, the work plan and the installation and infrastructure for storage of waste, pending its regular removal, at the installation where it is produced; whether the totals of § 6 count among those conditions is not stated, so that exception is not claimed for this rule. A crusher or screen working on one construction and demolition site or road work is outside this section only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by § 6, and its classification under another heading of rubric 2 was not determined here. lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c also quotes rubric 2.2.2, h).","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...) and art. 5.2.1.2 as (01/06/2020 - ...) in its table of contents, with no later version, and contains the quoted text of those two articles unchanged. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The permit limits and basis of acceptance (§ 5, first to third paragraphs) are stated in lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c and the load inspection and written acceptance in lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split.","LR5 improvement 2026-12-24: following a final review (claude-w25-rev-b, MAJOR; claude-w25-rev-a, MINOR) of package lp-ba25ee1f1f1e3bdecc460be6, the unconditional statement that a crusher brought to one site is outside this section is replaced by the conditions of rubric 2.2.2, h), now quoted from the classification list with rubrics 2.3.2, f) and 2.3.3, b); following both final reviews, the currency note is narrowed to the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.2, § 6 (totals by waste-catalogue heading)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of rubric 2 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. Art. 5.2.1.2 itself stands in its version from 1 June 2020. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa

- inputSha256: `14767492fad6e7136666d428cd3ae64b1376d4c74e299af57152c8fb43211213`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (context), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (cited), flemish-vlarem-ii-1995/p-d6ab3ac438921bd6c2a9942f (context), flemish-vlarem-ii-1995/p-e945e4d3081aa222e4ec1c06 (cited), flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (context), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (cited), flemish-vlarem-ii-1995/p-66a7852019cb9842bb5a814a (context), flemish-vlarem-ii-1995/p-dd4d491f365dbc468e47c5f7 (cited), flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.13 § 2 and 5.17.4.2.13 § 2 (underground tanks for flammable liquids and for dangerous liquids, versions from 1 January 2025): after a professional repair a tank may be put back into use only after it has passed the tightness test of art. 5.6.1.2.8 or 5.17.4.2.8 and a certificate has been issued by an environmental expert in the discipline tanks for gases or dangerous substances or by a competent expert or, for storage intended for heating buildings (flammable liquids under art. 5.6.1.2.13; dangerous liquids of group 2 under art. 5.17.4.2.13), by a recognised fuel-oil technician; the certificate must show unambiguously that the tank and the installation meet the decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-841cbaf349996066f6f0d3a1","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.13. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b44353b65dbb1b6a364c55e3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.13. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4d491f365dbc468e47c5f7","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4d491f365dbc468e47c5f7","versionStart":"2025-01-01","quote":"Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4); the environmental expert, competent expert or recognised fuel-oil technician who issues the certificate.","evidenceIds":["e2","e5"]},"action":{"text":"Does not put a professionally repaired tank back into use before a successful tightness test and the issue of the certificate.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The tightness test is the one referred to in art. 5.6.1.2.8 (chapter 5.6) or art. 5.17.4.2.8 (section 5.17.4).","evidenceIds":["e2","e5"]},{"text":"The certificate is issued by an environmental expert in the discipline tanks for gases or dangerous substances or a competent expert; a recognised fuel-oil technician may issue it only for storage of flammable liquids intended for heating buildings (art. 5.6.1.2.13) or of group 2 dangerous liquids intended for heating buildings (art. 5.17.4.2.13).","evidenceIds":["e2","e5"]},{"text":"The certificate must show unambiguously that the tank and the installation meet the requirements of the decree.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Before the repaired tank is used again; article versions from 1 January 2025.","evidenceIds":["e2","e5","e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.13 and 5.17.4.2.13 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Paragraph 1 of both articles (on finding leaks the operator prevents explosion risk and limits further soil and groundwater pollution, p-d6ab3ac438921bd6c2a9942f, p-66a7852019cb9842bb5a814a) was read as context and is not claimed. The tightness tests of arts. 5.6.1.2.8 and 5.17.4.2.8 are not described here.","For Flie: a job repairing a tank could carry the expected test and certificate as an office checklist item; Flie must not mark a tank as fit for use.","LR5 improvement 2026-12-23: split from the compound record lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined two rules with different triggers (re-use after repair, permanent decommissioning); this record states re-use after repair (§ 2). The parallel wording of chapter 5.6 and section 5.17.4 is kept together, with the regime differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32), the currency limitation now relies on the archived Codex consolidation of 13 December 2026, which lists arts. 5.6.1.2.13 and 5.17.4.2.13 in the version from 1 January 2025 with no end date.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10","evidenceIds":["e2"],"note":"Atomic successor: § 2 of both articles (re-use after professional repair)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.6.1.2.13 and art. 5.17.4.2.13. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1

- inputSha256: `ac208157011049e584979d849270dd712207fea14a6f500eeed3357db8d3e0f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (cited), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1","kind":"obligation","title":"VLAREM II art. 6.5.1.5, second paragraph, second sentence (private heating-oil storage installations of chapter 6.5, version from 1 January 2025): before delivery, at the fuel supplier's request, the installation certificate or the certificate of the last periodic check is shown","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"ART. 6.5.1.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Not named: the sentence is worded in the passive ('wordt ... voorgelegd'). The fuel supplier only makes the request and is not the addressee; that the certificate is shown by the person responsible for using or maintaining the tank is this record's reading, not stated in the text.","evidenceIds":["e2"]},"action":{"text":"Shows the installation certificate or the certificate of the last periodic check before delivery when the fuel supplier asks for it.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg; the storage installation is the whole of fixed tank(s), overfill system, pipes, any bund and leak-detection system and all accessories up to the combustion installation, serving to heat a building used mainly as a dwelling (art. 6.5.1.1, first paragraph).","evidenceIds":["e3"]},{"text":"The duty arises only on the fuel supplier's request; the text does not make it a condition of the other filling rules of art. 6.5.1.5.","evidenceIds":["e2"]}],"timing":[{"text":"Before delivery.","evidenceIds":["e2"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 6.5.1.1, 6.5.1.5, 6.5.5.2 and 6.5.7.1 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists them as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Art. 6.5.7.1 (version from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks, and the chapter's provisions on 'verbods- en/of afstandsregels' and on construction and installation methods do not apply to them, without prejudice to the other provisions of the chapter. The text does not list which provisions those are. This record does not treat the certificate rule as one of them; that reading is not settled by the text.","The certificate of the periodic control is issued under art. 6.5.5.2, § 1; where the installation certificate is regulated was not traced here.","LR5 improvement 2026-12-23: split from the compound record lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344, which a blind Opus initial review (claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined separate duties of art. 6.5.1.5 with different triggers and the supplier as a co-actor, with the chapter scope only in the limitations; this record states the duty to show the certificate at the supplier's request. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344","evidenceIds":["e1"],"note":"Atomic successor: art. 6.5.1.5, second paragraph, second sentence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.5.1.5 and art. 6.5.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f2f0cab-1e65-4283-b610-ae50d6195315

- inputSha256: `81376d145f9ab5f86cc42d228586312085bc225575eb4f6dadcda8bb29a6d4fb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f2f0cab-1e65-4283-b610-ae50d6195315","kind":"obligation","title":"VLAREM II art. 6.8.1.2, third subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): for fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments, the operations before a refrigeration installation or heat pump is put into service are carried out in accordance with EN 378 or an equivalent code of good practice; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e6"}],"actor":{"text":"Persons carrying out the operations before a non-classified fixed refrigeration installation or heat pump with fluorinated greenhouse gases or ozone-depleting substances is put into service. The subparagraph is worded in the passive voice and does not say whether the duty rests on the installer, the operator or the owner.","evidenceIds":["e1","e2"]},"action":{"text":"Carry out the operations preceding the putting into service of a refrigeration installation or heat pump in accordance with standard EN 378 or an equivalent code of good practice.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e3","e4","e5"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Before the putting into service of the installation. Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e2","e1","e5","e6"]}],"quantities":[{"text":"Exclusion threshold: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record.","EN 378 is a technical standard that is not archived; which edition is meant, which operations before commissioning it covers and what counts as an equivalent code of good practice are not stated and stay unknown.","The other rules of art. 6.8.1.2 are stated separately: the CFC and halon prohibition in lk-ab06291e-62fb-4c21-a646-8309e070764b and the application of conditions of art. 5.16.3.3 in lk-d21f2907-e579-4274-b4ee-6bf044251d45 (among them the maintenance to EN 378 of § 3, stated in lk-321b50e7-4590-42b1-a1cf-13bb53df0368). Who may install such an installation (recognised refrigeration technician and company under art. 6.8.1.1) is stated in lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): stated the pre-commissioning duty of the third subparagraph as its own obligation, with the same section scope and 500 W chapter exclusion.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the pre-commissioning duty under EN 378 or an equivalent code of art. 6.8.1.2, third subparagraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e1","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 6.8.1.2. The Codex marker in the section heading gives the same date for the addition of heat pumps (decree of 24 June 2022, Art. 39). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82218606-e5ee-41c9-b3c4-20c4777db0cd

- inputSha256: `711f7bb69b0d03a95aab2573e92819d5058391b739e94a93fc5708a9f9a7eb1e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82218606-e5ee-41c9-b3c4-20c4777db0cd","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.2 (construction control of a repair or modification of a tank, version from 1 January 2025): every repair or modification of a tank is submitted to the expert, who decides whether it calls for a new construction control and communicates the findings in writing to the builder or the operator; important modifications include replacing part of a tank because of corrosion, adding manholes, adding connections, adding a gas scrubber and changing essential construction parts; the construction control is carried out as set out in points 2.1 and 2.2, and the tank gets an additional identification plate under point 4.3 referring to that control","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.\nDe controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Not named: the paragraph is passive ('wordt voorgelegd') and does not say who submits the repair or modification; the expert decides and communicates the findings to the builder or the operator.","evidenceIds":["e2"]},"action":{"text":"Submits every repair or modification of the tank to the expert, who decides whether it calls for a new construction control and communicates the findings in writing to the builder or the operator; where a construction control follows, it is carried out under points 2.1 and 2.2 and the tank gets an additional identification plate referring to it.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Important modifications include replacing part of a tank because of corrosion, adding manholes, adding connections, adding a gas scrubber and changing essential construction parts.","evidenceIds":["e3"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Annex version from 1 January 2025; the repair or modification is submitted to the expert, who then decides; the text sets no period.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and flemish-vlarem-ii-1995-codex-2026-12-13) show annex 5.17.2 under the same heading 'BIJLAGE 5.17.2. (vanaf 2025-01-01)' with identical text, and their table of contents lists it as '5.17.2. (01/01/2025 - ...)'. Art. 68 of the archived Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, Codex text) replaces annex 5.17.2 by annex 1 to that decree, and its art. 72 makes the decree enter into force on 1 January 2025. The Belgian Official Gazette texts were not read, and an amendment after 13 December 2026 was not checked.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Relevant to contractors who repair, cut into or modify tanks: the annex makes the expert's prior assessment the gate. Submission to the expert is required for every repair or modification; a new construction control follows only where the expert decides it is needed.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The actor now says that the paragraph does not name who submits.","LR5 improvement 2026-12-24: the currency limitation on annex 5.17.2 now states what the archived Codex copies of 10 and 13 December 2026 and the replacing decree of 6 September 2024 (art. 68 and 72) show, instead of saying that force was not verified (finding f1 of the final review claude-w25-rev-b, package lp-c84c9135b785a91176efd59a).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 5.17.2, point 2.3.2 (repair or modification of a tank)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 5.17.2, shown in its own heading (the archive labels the passage Art. 6.5.7.2). Point 6 limits this version to tanks built from that date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-83637f00-8b4d-4643-96f6-e080808f3ffc

- inputSha256: `b5cd8d78ccd4db46856624e35514e1a6e41cb4a0ac5785a445f995994d9a9cbc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-1995/p-00f16439f7fb449d4b3385dc (context), flemish-vlarem-ii-1995/p-1e168ef950382a312c910573 (cited), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83637f00-8b4d-4643-96f6-e080808f3ffc","kind":"deadline","title":"VLAREM II art. 5.6.1.3.18 §§ 1, 4 and 7 (above-ground storage of flammable liquids, section 5.6.1, version from 23 February 2017): for above-ground tanks of flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date, the distance and prohibition rules, the separation distances and the section's rules on the construction and installation of the tanks, associated pipes, bund, filling place and filling point do not apply; the other provisions of the section had to be met, and the first general examination carried out as far as technically possible, by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside, the tanks staying in use meanwhile and the periodic examinations running from that first examination; by derogation, tanks not part of a tank park had to meet arts. 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 and 5.6.1.3.8 by 1 June 2020 unless the permit says otherwise; § 7 extends the same transitional rules, for the stricter conditions, to tanks whose storage was permitted under the former rubric 17.2 or 17.3 and is classified in rubric 6.4 from 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e168ef950382a312c910573","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was voor 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4 en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e168ef950382a312c910573","versionStart":"2017-02-23","quote":"In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015."}],"actor":{"text":"Operator of above-ground tanks of flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date (§ 1), or whose storage was permitted under the former rubric 17.2 or 17.3 and moved to rubric 6.4 (§ 7).","evidenceIds":["e1","e6"]},"action":{"text":"The listed distance, prohibition, separation and construction and installation rules do not apply to these tanks; they meet the other provisions of section 5.6.1 and undergo a first general examination, as far as technically possible, by the dates below, and then the periodic examinations of arts. 5.6.1.3.14 and 5.6.1.3.15.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"§ 7: for above-ground tanks whose storage of flammable liquids was permitted on 1 June 2015 (or applied for or notified as a minor change before that date) under rubric 17.2 or 17.3 as it applied before 1 June 2015, that is classified in rubric 6.4 from that date and is subject to stricter conditions from then, the same transitional rules as for the § 1 tanks apply to those stricter conditions, without prejudice to the special conditions of the permit.","evidenceIds":["e6"]}],"exceptions":[{"text":"§ 4: by derogation from § 1, the § 1 tanks that are not part of a tank park meet arts. 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 and 5.6.1.3.8 by 1 June 2020, unless the permit says otherwise.","evidenceIds":["e5"]},{"text":"§ 7, second sentence: the § 7 tanks that are not part of a tank park must keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as they applied before 1 June 2015.","evidenceIds":["e7"]}],"timing":[{"text":"Other provisions of the section and first general examination: by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside; the tanks may stay in use until that examination, and the periodic examinations run from its date.","evidenceIds":["e2","e3","e4"]},{"text":"Listed articles for tanks outside a tank park: by 1 June 2020.","evidenceIds":["e5"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), which shows the article in the version '23/02/2017 - ...' with no end date; the identity-linked Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10, flemish-vlarem-ii-1995-codex-2026-12-13) show the same wording. Later amendments and the authentic Belgian Official Gazette text were not verified.","All deadlines in this proposition lie in the past; it matters for recording which older tank is under the transitional regime, not for a future due date. The referenced art. 5.6.1.3.1 has a version from 1 January 2025 in the copy that was not read for this proposition; the periodic examinations of arts. 5.6.1.3.14 and 5.6.1.3.15 (which distinguish tanks by size and liquid) are not stated here.","§§ 2 and 3 (a replacement tank meets all rules of the section except the distance and prohibition rules and separation distances; the tanks count as existing tanks when the permit is renewed) and the tank-park observation-well duties of §§ 5-6 were read and are not claimed here. 'Tankenpark' is defined in art. 1.1.2 (read at an earlier review in the version from 3 November 2026; not quoted) as one or more above-ground tanks within one bund with a total capacity above 250 m3.","The parallel transitional article for rubric 17.2 and 17.3 tanks of chapter 5.17 (art. 5.17.4.3.20) is stated in lk-a5850cbb-ad45-44a6-af90-f556432e671d.","LR5 improvement 2026-12-24: split from lk-c298397c-af4b-403b-893c-45e3b019ec27, which joined art. 5.6.1.3.18 with the separately amendable art. 5.17.4.3.20 of chapter 5.17; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The quotations are those of the original record.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c298397c-af4b-403b-893c-45e3b019ec27","evidenceIds":["e1","e5","e6"],"note":"Atomic successor: art. 5.6.1.3.18 §§ 1, 4 and 7 (rubric 6.4, section 5.6.1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.6.1.3.18. The deadlines in the article (1 June 2016, 1 June 2018 and 1 June 2020) have passed; the exemptions have no end date in the text. The same transitional rule may have applied in an earlier wording from 1 June 2015. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-877bd244-2801-473f-9ea2-90a3044c44db

- inputSha256: `aa09457aece8c5713d6717913587c17c9f3b8aa09e0bdac0175e2a08e30acce0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-31eb648680af7e78a60457e3 (context), flemish-vlarem-ii-1995/p-fd355f6b8c5aa3b9e6eca6b0 (cited), flemish-vlarem-ii-1995/p-dfa05101451144b877e58355 (context), flemish-vlarem-ii-1995/p-aae6ff484820d53a326d2261 (cited), flemish-vlarem-ii-1995/p-47a5a6205711e214ab9e730b (cited), flemish-vlarem-ii-1995/p-13fec7f716bb24aa71f305ab (context), flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context), flemish-vlarem-ii-1995/p-d088c7e86d113785730a343c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-877bd244-2801-473f-9ea2-90a3044c44db","kind":"definition","title":"VLAREM II annex 4.4.7.1 (version from 1 October 2019), used by art. 4.4.7.2.1: dust-sensitivity categories for sand and other bulk materials","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd355f6b8c5aa3b9e6eca6b0","versionStart":"2019-10-01","quote":"Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"5. ingedeeld op basis van meting met Lundgrenmethode"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aae6ff484820d53a326d2261","versionStart":"2019-10-01","quote":"Zand | fijn zand | SC2\n| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2"}],"actor":{"text":"Operators handling or storing dust-sensitive bulk materials subject to article 4.4.7.2.1.","evidenceIds":["e1"]},"action":{"text":"Annex 4.4.7.1 assigns each listed product a dust-sensitivity category (SC1, SC2, SC3) used by article 4.4.7.2.1; for example fine sand and coarse sand (including concrete, masonry and filter sand for the concrete-mortar and concrete-products industry) are SC2, play sand (coarse sand, 2.5% moisture) and silver sand at 2.0% moisture are SC2 and silver sand at 3.8% moisture is SC3.","evidenceIds":["e1","e11","e2","e3","e4"]},"conditions":[{"text":"Art. 4.4.7.2.1 classes dusty substances through annex 4.4.7.1 into SC1 (dust-sensitive, not wettable), SC2 (dust-sensitive, wettable) and SC3 (hardly dust-sensitive).","evidenceIds":["e6","e7"]},{"text":"The category of some products depends on the stated moisture content.","evidenceIds":["e3","e4"]},{"text":"Rows marked with footnote 5 were classified on the basis of a measurement with the Lundgren method.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Art. 4.4.7.2.1 (stated as its own rule in lk-ed48f3df-2489-4fbc-9cb6-2043bab37615): from 1 January 2014 the operator itself determines the category, by comparison with the annex or a specific test, in two cases only: (1°) a listed substance whose physico-chemical properties during its whole stay on the site are constantly ('voortdurend') such that it belongs in another category, the operator keeping the category and its reasons available to the supervising authority; (2°) a substance not listed, for which the operator records the category and its reasons and keeps them available to the supervisor. On the wording, a merely temporary difference in properties is not enough to depart from the annex category of a listed substance.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Silver sand: SC2 at 2.0% moisture, SC3 at 3.8% moisture.","evidenceIds":["e3","e4"]}],"limitations":["Only the heading and the final table rows (sand types to sulphur, and the footnotes) are in this package; the rows for cement, gravel, clay, rubble (puin), masonry rubble and recycled granulates are in neighbouring passages outside this batch and may be covered by another batch.","Art. 4.4.7.2.1 (version from 1 October 2019) is now read for what the categories mean; the measures attached to each category (arts. 4.4.7.2.2 and following) and which installations section 4.4.7 covers were not read, so the category alone does not establish which measures apply on a building site. The register entry is the environmental permit conditions (REG-21d350fa).","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.4.7.2.1 and annex 4.4.7.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","The operator's duties under art. 4.4.7.2.1 (recording the category before goods are received and taking measures when received goods turn out to belong to another category) are not repeated here; see lk-ed48f3df-2489-4fbc-9cb6-2043bab37615.","LR5 improvement 2026-12-23: the operator's own classification is narrowed to the two cases of art. 4.4.7.2.1, 1° and 2°, now quoted (e9, e10), with the 'voortdurend' condition for listed substances and a cross-reference to lk-ed48f3df; fine and coarse sand rows added (e11), after an initial review by GPT (chatgpt-p1020-20261214-2105) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2","e6","e11"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 4.4.7.2.1 and annex 4.4.7.1. The annex heading itself carries no date in this passage; the archive gives its table the version start of 1 October 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be

- inputSha256: `89ffc121ea0c1fe53af6acec8c619713d2b4b9917baeaac9187bb3c4c9969b10`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context), flemish-vlarem-ii-1995/p-a783767d004529cb8cfae335 (cited), flemish-vlarem-ii-1995/p-f774c254dc9bd083620d9643 (cited), flemish-vlarem-ii-1995/p-ebf0de7125a59d718274109e (context), flemish-vlarem-ii-1995/p-c1b8263da9b39dd08ffdd0bd (cited), flemish-vlarem-ii-1995/p-f37022dfce21877f1d50eaf6 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be","kind":"deadline","title":"VLAREM II art. 6.5.5.2, § 3 (private heating-oil storage, chapter 6.5, version from 1 January 2025): an orange plate, given after the periodic control under § 1, means that the storage installation does not meet chapter 6.5 but that the defects found cannot cause pollution outside the tank; it can be given once for the defects found and is followed by a green or red plate; the installation may be filled or topped up during a transition period of at most six months from the first day of the month after the month on the plate, during which the operator takes all necessary measures under the report of the recognised technician or environmental expert to restore it, and it is controlled again before the period ends; by derogation, the technician or expert may exceptionally extend the period for measures that cannot be carried out within six months, recording measures and terms in writing, continues to follow up their implementation and decides whether more frequent interim controls are needed; if the period ends with the initial defects unrepaired, tank and installation get a red sticker or plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a783767d004529cb8cfae335","versionStart":"2025-01-01","quote":"ART. 6.5.5.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f774c254dc9bd083620d9643","versionStart":"2025-01-01","quote":"§1. Na de controle, vermeld in artikel 6.5.5.1, reikt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest uit waaruit ondubbelzinnig blijkt of de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f774c254dc9bd083620d9643","versionStart":"2025-01-01","quote":"Naargelang het resultaat van de controle wordt de houder gemerkt met een duidelijk leesbare en onuitwisbare groene, oranje of rode merkplaat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"§3. Een oranje merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, maar dat de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"Er kan één keer een oranje merkplaat worden verleend voor de vastgestelde gebreken. Het voormelde betekent dat de oranje merkplaat, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit hoofdstuk, gevolgd wordt door een groene of rode merkplaat."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"De opslaginstallatie kan worden gevuld of bijgevuld tijdens een overgangsperiode van maximaal zes maanden, die ingaat op de eerste dag van de maand die volgt op de maand die is vermeld op de oranje merkplaat. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen om de opslaginstallatie weer in goede staat te brengen. Vóór de overgangsperiode is verstreken, wordt de opslaginstallatie opnieuw aan een controle onderworpen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"In afwijking van het derde lid kan de overgangsperiode van zes maanden door de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen uitzonderlijk verlengd worden voor maatregelen die niet binnen die zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dat geval schriftelijk vastgelegd. De erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles van de betrokken houder en de installatie nodig zijn. Als de overgangsperiode is afgelopen en de initieel vastgestelde gebreken niet zijn verholpen, krijgen de houder en de installatie een rode klever of plaat."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"The operator of a private heating-oil storage installation that received an orange plate; the recognised technician or environmental expert in the discipline tanks for gases or dangerous substances who controls it.","evidenceIds":["e6","e7","e8"]},"action":{"text":"During the transition period, takes all necessary measures under the technician's or expert's report to restore the installation, which may still be filled or topped up, and has it controlled again before the period ends.","evidenceIds":["e4","e6"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, the installation serving to heat a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e8"]},{"text":"Precondition (art. 6.5.5.2, § 1): after the periodic control of art. 6.5.5.1 the technician or expert issues a certificate showing unambiguously whether the installation meets chapter 6.5, and the tank is marked with a clearly legible, indelible green, orange or red plate according to the result.","evidenceIds":["e2","e3"]},{"text":"Orange means the installation does not meet chapter 6.5 but the defects cannot cause pollution outside the tank; it can be given once for the defects found and is followed by green or red depending on whether those defects then meet the chapter.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The technician or expert may exceptionally extend the six-month period for measures that cannot be carried out within it; measures and terms are then recorded in writing, the technician or expert continues to follow up their implementation and decides whether more frequent interim controls of the tank and installation are needed. If the period ends and the initial defects are not remedied, tank and installation get a red sticker or plate.","evidenceIds":["e7"]}],"timing":[{"text":"Filling allowed for at most six months from the first day of the month following the month on the orange plate; new control before the period ends.","evidenceIds":["e6"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Six months.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the quoted articles are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.5.1, 6.5.5.2 and 6.5.7.2 as (01/01/2025 - ...) in its table of contents, with no later version, and contains the quoted text of those articles unchanged; the archived Codex text of the amending decree of 6 September 2024 (numac 2024009829, Belgisch Staatsblad 30 October 2024) replaces arts. 6.5.5.1, 6.5.5.2 and 6.5.7.2 with the quoted wording and, under its art. 72, enters into force on 1 January 2025. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 6.5 is in part 6 (rules for installations that are not classified); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Art. 6.5.5.2, §§ 2 and 4-6 (passages p-ebf0de7125a59d718274109e, p-f37022dfce21877f1d50eaf6, p-bd4ee306f6371a70a33b263d, p-16b379fdfbeda21d91791e40) were read for context in the original record and are not claimed. The certificate and plate rule of § 1 is quoted only as the precondition of this regime; no record states it as its own rule. The five-yearly periodic control is stated in lk-9416b8b4-ea67-4093-b390-e3681d0cf08c.","For Flie: the plate colour and the end of the transition period could be stored as the company's own notes for a client's tank; Flie must not decide the colour or claim that a tank may be filled.","LR5 improvement 2026-12-24: split from lk-cba02c0f-c6b1-4717-b899-b922b9785039, which joined the five-yearly periodic control of art. 6.5.5.1, § 1 with the orange-plate regime of art. 6.5.5.2, § 3 (different triggers and consequences); a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split, and both blind Opus reviews and a GPT-6.2 review found the art. 6.5.7.2 transitional rule missing. Following a GPT-6.2 review, the technician's or expert's follow-up of the measures and the decision on more frequent interim controls are now stated in the exception.","LR5 improvement 2026-12-24: following both final reviews of package lp-ba25ee1f1f1e3bdecc460be6 (claude-w25-rev-a, claude-w25-rev-b), the currency note is narrowed to the 13 December 2026 consolidation and the amending decree of 6 September 2024.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cba02c0f-c6b1-4717-b899-b922b9785039","evidenceIds":["e4","e6"],"note":"Atomic successor: art. 6.5.5.2, § 3 (orange-plate regime)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e4","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 6.5.5.2 and 6.5.1.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e0bc58555fbbb6bf7b895d74 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten.
```

### flemish-vlarem-ii-1995 p-506b6afcc26ecaaf844190b4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 9. Het permanent opslaan van verplaatsbare recipinten in de vulpost is verboden.
```

### flemish-vlarem-ii-1995 p-ba187e78cb3c19daf6769d57 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
ART. 5.16.4.3.2. (vanaf )
Afstandsregels
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
5.16.4.3.1.
5.16.4.3.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
5.16.4.4.12.
5.16.4.4.12. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995 p-34e0627868d6a6683164dae7 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht.
In geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is.
```

### flemish-vlarem-ii-1995 p-e30b3fb40a2148988e8f2289 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 1. De bodem van de vulpost bestaat uit een on­brand­baar en voor de vul­stof inert materi­aal en is zo aange­legd dat de stabili­teit van de recipiënten er verzekerd is.
```

### flemish-vlarem-ii-1995 p-9c4ae9cc0c7da38292741a63 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 2. De vullingsvloer mag enkel de toestellen die voor de vul- en/of overtap­pings­opera­ties en aanver­wante operaties strikt noodza­kelijk zijn bevatten. Slechts de voedingsrecipi­nten, die voor de vul- of overtap­pings­ope­ra­ties noodza­kelijk zijn, mogen er ver­blij­ven. Wan­neer het een installatie betreft voor de vulling van reci­piënten met een waterin­houdsver­mo­gen klei­ner dan, of gelijk aan 1 liter mag het totaal volume van deze reci­piënten in geen geval 500 l over­schrij­den.
```

### flemish-vlarem-ii-1995 p-49daffc1c7d3019685fb0d13 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 3. De vullingsvloer dient geheel horizontaal te zijn en mag geen verbin­dingen met een lager gelegen lokaal hebben. De openingen van de mangaten en van de riolerings­putten zijn voor­zien van goed pas­sen­de volle deksels. Iedere rioolopening en iedere verbin­ding van de rio­lering van het vulcen­trum met de riolering erbui­ten zijn voorzien van doeltreffende luchtaf­snij­ders.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-79530d03b7ff8ccb44d7ba39 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
§ 3. Niet-verontreinigd bema­lingswater dient bij voor­keur opnieuw in de bodem gebracht te worden. Wan­neer het in de bodem brengen redelijkerwijze niet mo­gelijk is, moet dit niet-ver­ontreinigd bema­lingswa­ter ge­loosd worden in een oppervlak­tewater of een kunst­matige af­voerweg voor hemelwater. Het lozen in de openbare riolering is slechts toegestaan wanneer het technisch onmogelijk is zich op een an­dere ma­nier van dit water te ontdoen.
```

### flemish-vlarem-ii-1995 p-7625a488441068746ec78ef7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.1. (vanaf )
Onverminderd an­dere reglementaire be­pa­lingen moet men de no­dige maatregelen treffen om lichthinder te voor­komen.
```

### flemish-vlarem-ii-1995 p-e3bf7d27807d6b9dc89d5a72 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 7.1.1.1. (vanaf )
(niet opgenomen)
(Wijzigt het besluit van de Vlaamse regering van 6 febru­ari 1991 houdende vaststelling van het Vlaams reglement be­treffen­de de milieuvergun­ning)
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-1995 p-50d7528f52e22247907f8b98 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.3. (vanaf )
Klemtoonverlich­ting mag uitsluitend ge­richt zijn op de in­richting of onder­delen ervan.
```

### flemish-vlarem-ii-1995 p-c4eaf6b6066627e45dce59af (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.4. (vanaf )
Lichtreclame mag de normale intensi­teit van de open­bare ver­lichting niet over­treffen.
```

### flemish-vlarem-ii-1995 p-1a230b6baf39a8bf52f11f2f (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 7.1.1.2. (vanaf )
(niet opgenomen)
(Wijzigt hetzelfde besluit)
```

### flemish-vlarem-ii-1995 p-dc5d590d51df7359296d453f (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 4.5.2.2. (vanaf )
Ter beoordeling van het geluid van inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken gelden de in bijlage 2.2.2 bij dit besluit aangegeven waarden in dB(A) als richtwaarden waaraan het specifieke geluid binnenshuis van een inrichting wordt getoetst. (ing. B.V.R. 19 januari 1999, art. 53, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-8e7db7d80a931fd073fa265d (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 4.6.0.1. (vanaf )
Onverminderd andere reglementaire bepalingen treft de exploitant de nodige maatregelen om lichthinder te voorkomen.
```

### flemish-vlarem-ii-1995 p-ac92a8d75fa3218e8607cae5 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 4.6.0.2. (vanaf )
Het gebruik en de intensiteit van lichtbronnen in open lucht zijn beperkt tot de noodwendig-heden inzake uitbating en veiligheid. De verlichting is dermate geconcipieerd dat niet-functionele lichtoverdracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01afb5af31d38be8da93c559 (context by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-eea46bf04b44354e0f864731 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d947a77fef4f29dffe75fa28 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
6.3.0.4. (... - ...)
6.3.0.5.
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
```

### flemish-vlarem-ii-1995 p-b9f872d5fc3f326d0f6d7f47 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
§ 2. De drenkvloeistoffen worden klaargemaakt en gebruikt in ge­schikte kuipen, ontworpen en gebouwd volgens een code van goede praktijk, reke­ning hou­dend met de eigenschap­pen van deze vloeistoffen.
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bacf1b3ee876bbfb24dbcb4f (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3
c) | meer dan 200 m3 in een lokaal | 2 | T
d) | meer dan 800 m3 in openlucht | 2 | T
19.7. | [...]
19.8. | ...
19.9. | De industriële fabricage van een of meer van de volgende platen en panelen van hout: oriented strand board (OSB), spaanplaat, vezelplaat met een productiecapaciteit van meer dan 600 m³ per dag (Er kan overlapping zijn met een of meer subrubrieken van rubriek 19.) | 1 | M,X,E | A | M1
20. | Industriële inrichtingen die behoren tot bijzondere categorieën
20.1. | energie-industrie (zie ook rubriek 6)
20.1.1. | de productie van cokes | 1 | E,G,M,X,Yk | A | M1 | B,S
20.1.2. | Het raffineren van olie
a) het raffineren van aardolie | 1 | E,M,X | A | M1 | B,S
b) het raffineren van olie waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1
20.1.3. | het vergassen, vloeibaar maken of de pyrolyse van:
a) | steenkool | 1 | E,M,X | A | M1 | B,S
b) | andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer | 1 | E,M,X | A | M1 | B,S
20.1.4. | Inrichtingen voor het produceren van vaste brandstoffen:
20.1.4.1. | industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° | 1000 ton tot en met 10.000 ton | 2 | | | | A
2° | meer dan 10.000 ton | 1 | | B | M2 | B
20.1.4.2. | steenkoolwalserijen met een capaciteit van 1 ton per uur of meer | 1 | | A | M2 | B
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e951a97be96ae4f7da723a6b (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
20.1.4.3. | inrichtingen voor de fabricage van steenkoolproducten en vaste rookvrije brandstof | 1 | | A | M2 | B
20.1.5. | inrichtingen voor de productie van hydro-elektrische energie met een elektrisch vermogen van:
1° | 300 kW tot en met 500 kW | 3
2° | meer dan 500 kW tot en met 5000 kW | 2
3° | meer dan 5000 kW | 1 | E | B | M2
20.1.6. | Inrichtingen voor het opwekken van elektriciteit door middel van windenergie
1° | met een elektrisch vermogen van:
a) 300 kW tot en met 500 kW | 3
b) meer dan 500 kW tot en met 1.500 kW | 2
c) meer dan 1500 kW | 1 | E | B | M2
20.2. | productie en omzetting van metalen
20.2.1. | het roosten, pelletiseren of sinteren van ertsen, met inbegrip van zwavelhoudend erts | 1 | G,M,X,Yk | A | M1 | B, S
20.2.2. | de productie van ijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten met een capaciteit van
1° | 500 kg tot 2,5 ton per uur | 1 | G,M | A | M2 | O
2° | meer dan 2,5 ton per uur | 1 | G,M,X,Yk | A | M1 | A,S
20.2.3. | het smelten van ferrometalen met een productiecapaciteit per dag van:
1° | 1 ton tot en met 5 ton | 2 | | | | O
2° | meer dan 5 ton tot en met 20 ton | 1 | M | A | M2 | O
3° | meer dan 20 ton | 1 | M,X | A | M1 | A,S
20.2.4. | het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7d147075d0d8bac4c0546e7a (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
a) | voor lood en cadmium:
1° | 20 kg tot en met 1 ton | 2 | G,M | | | A
2° | meer dan 1 ton tot en met 4 ton | 1 | G,M | A | M2 | B
3° | meer dan 4 ton | 1 | G,M,X | A | M1 | B,S
b) | voor andere metalen:
1° | 20 kg tot en met 0,5 ton | 2 | G,M
2° | meer dan 0,5 ton tot en met 20 ton | 1 | G,M | A | M2 | A
3° | meer dan 20 ton | 1 | G,M,X | A | M1 | A,S
20.2.5. | de productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés | 1 | G,M,X | A | M1 | B,S
20.2.6. | [...]
20.2.7. | [...].
20.2.8. | productie van aluminium
1° | productie van primair aluminium of aluminiumoxide | 1 | Yk,Yp | A | M1 | B
2° | productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1 | B
20.2.9. | productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. | 1 | Yk | A | M1 | B
20.2.10. | productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1 | B
20.3. | industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. | inrichtingen voor de productie van cement en kalk
1° | inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
a) | 1) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-b963a884e940e8a68df37c88 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
28.1. | c) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:
28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | d) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2
28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3
28.1. | f) | 2° | | | meer dan 100 ton | | | | | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
28.2. | a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
28.2. | a) | 1° | | | van 2 m3 tot en met 10 m3 | | | | | 3
28.2. | a) | 2° | | | van meer dan 10 m3 tot en met 100 m3 | | | | | 2 | T | N
28.2. | a) | 3° | | | van meer dan 100 m3 tot en met 500 m3 | | | | | 2 | | N
28.2. | | 4° | | | van meer dan 500 m3 | | | | | 1 | | N
28.2. | b) | in een woongebied met een landelijk karakter:
28.2. | b) | 1° | | | van 5 m3 tot en met 100 m3 | | | | | 3
28.2. | b) | 2° | | | van meer dan 100 m3 tot en met 1000 m3 | | | | | 2 | T | N
28.2. | b) | 3° | | | van meer dan 1000 m3 | | | | | 1 | | N
28.2. | c) | in een agrarisch gebied:
28.2. | c) | 1° | | | van 10 m3 tot en met 5000 m3 | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e124f6fbafc4cc1bfc6c1c48 (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
28.2. | c) | 2° | | | van meer dan 5000 m3 | | | | | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
28.3. | a) | 2 ton tot en met 1000 ton mest | | | | | | | | 2
28.3. | b) | 1000 ton tot en met 25.000 ton mest | | | | | | | | 1 | | | | B
28.3. | c) | meer dan 25.000 ton mest | | | | | | | | 1 | | B | M2 | B
28.4 | Opslagplaats van andere meststoffen
28.4 | a) | in een gebied ander dan vermeld in b) en c):
28.4 | | 1° van 2 m3 tot en met 10 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 10 m3 tot en met 100 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 100 m3 | | | | | | | | 1 | | N
28.4 | b) | In een woongebied met een landelijk karakter
28.4 | | 1° van 5 m3 tot en met 100 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 100 m3 tot en met 1.000 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 1.000 m3 | | | | | | | | 1 | | N
28.4 | c) | In een agrarisch gebied of een industriegebied
28.4 | | 1° van 10 m3 tot en met 5.000 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 5.000 m3 | | | | | | | | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | | | | | | | | | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e1d0984ef03388aff71f3eed (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
29.1.1. | niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
29.1.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
29.1.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
29.1.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | A
29.1.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | A
29.1.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | B | M2 | B
29.1.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | B | M2 | B
29.1.2. | inrichtingen voor de opslag of overslag van ertsen, met uitzondering van de inrichtingen, vermeld in rubriek 48, met een oppervlakte van:
29.1.2. | 1° | 1 tot en met 10 ha | | | | | | | | 2 | T | | | A
29.1.2. | 2° | meer dan 10 ha | | | | | | | | 1 | | B | M2 | A
29.2. | de verwerking van ferrometalen: (de productie van ijzer en staal: zie rubriek 20.2.2)
29.2.1. | Walserijen
29.2.1. | 1° | warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur | | | | | | | | 1 | E,M,X | A | M1 | B,S
29.2.1. | 2° | koudwalsen met een capaciteit van meer dan 10 ton ruwstaal per uur | | | | | | | | 1 | M,X | A | M1 | B,S
29.2.1. | 3° | overige walserijen | | | | | | | | 1 | M | A | M2 | B
29.2.2. | Staaldraadtrekkerijen | | | | | | | | | 1 | M | A | M2 | B
29.3. | non-ferrometalen: (inrichtingen voor de productie van non-ferrometalen: zie rubriek 20.2.4)
29.3.1. | walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
29.3.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
29.3.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f20c8035eb958842753517a1 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
5.28.3.2.2.
5.28.3.2.2. (23/02/2017 - ...)
5.28.3.2.3.
5.28.3.2.3. (04/10/2014 - ...)
5.28.3.2.4.
5.28.3.2.4. (04/10/2014 - ...)
[Onderafdeling 5.28.3.3. Het Werkplan (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.3.1.
5.28.3.3.1. (23/02/2017 - ...)
[Onderafdeling 5.28.3.4. Uitbating (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.4.1.
5.28.3.4.1. (23/02/2017 - ...)
5.28.3.4.2.
5.28.3.4.2. (23/02/2017 - ...)
[Onderafdeling 5.28.3.5. Emissiegrenswaarden (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.5.1.
5.28.3.5.1. (04/10/2014 - ...)
5.28.3.5.2.
5.28.3.5.2. (04/10/2014 - ...)
5.28.3.5.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c85ce9b974f873c84cb0892e (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
5.28.3.5.3. (01/05/1999 - ...)
[Afdeling 5.28.4. Andere meststoffen (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
[Toepassingsgebied (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
5.28.4.1.
5.28.4.1. (26/11/2022 - ...)
[Verbods- en afstandsregels (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
5.28.4.2.
5.28.4.2. (01/10/2019 - ...)
[Uitvoering van opslagplaatsen (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
5.28.4.3.
5.28.4.3. (01/10/2019 - ...)
HOOFDSTUK 5.29. METALEN
5.29.0.1.
5.29.0.1. (20/09/2013 - ...)
5.29.0.2.
5.29.0.2. (... - ...)
5.29.0.3.
5.29.0.3. (19/04/2013 - ...)
5.29.0.4.
5.29.0.4. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-05dcdc37b8350926846e49dd (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
5.29.0.5.
5.29.0.5. (19/04/2013 - ...)
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
```

### flemish-vlarem-ii-1995 p-4d7bf5a75e041d09dcd648fc (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.6.0.4. (vanaf )
Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
```

### flemish-vlarem-ii-1995 p-df29bf29e25eeb6d12211992 (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.7.0.2. (vanaf )
Voor bestaande installaties dient bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken zoals gesteld in artikel 4.7.0.1. § 1, rekening gehouden met:
1° de technische kenmerken van de inrichting;
2° de gebruiksgraad en de residuele levensduur van de inrichting;
3° de aard en het volume van de verontreinigende emissies van de inrichting;
4° de wenselijkheid geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdende met de economische situatie van de tot de betrokken categorie behorende ondernemingen.
```

### flemish-vlarem-ii-1995 p-94bed4ec810fb528563e5e73 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.8.0.1. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-b89ed2b8852b740d313b6ad0 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
[ Laden en lossen van goederen bij inrichtingen met een overdekte laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.3.
4.5.7.1.3. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een inpandige laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.4.
4.5.7.1.4. (05/09/2016 - ...)
[Manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.5.
4.5.7.1.5. (05/09/2016 - ...)
HOOFDSTUK 4.6. BEHEERSING VAN HINDER DOOR LICHT
4.6.0.1.
4.6.0.1. (... - ...)
4.6.0.2.
4.6.0.2. (... - ...)
4.6.0.3.
4.6.0.3. (... - ...)
4.6.0.4.
4.6.0.4. (... - ...)
4.6.0.5.
4.6.0.5. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8617d1a3faa56c4edddc22ce (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
HOOFDSTUK 4.7. BEHEERSING VAN ASBEST
4.7.0.1.
4.7.0.1. (01/03/2009 - ...)
4.7.0.2.
4.7.0.2. (... - ...)
4.7.0.3.
4.7.0.3. (01/10/2019 - ...)
[HOOFDSTUK 4.8. ...]
4.8.0.1.
4.8.0.1. (... - ...)
4.8.0.2.
4.8.0.2. (... - ...)
4.8.0.3.
4.8.0.3. (... - ...)
4.8.0.4.
4.8.0.4. (... - ...)
[HOOFDSTUK 4.9 ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
[Afdeling 4.9.1. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.1.1.
4.9.1.1. (23/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-65a4c9045315bd76ca7f1ca9 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.9.1.2.
4.9.1.2. (23/12/2022 - ...)
4.9.1.3.
4.9.1.3. (23/12/2022 - ...)
[Afdeling 4.9.2. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.2.1.
4.9.2.1. (23/12/2022 - ...)
4.9.2.2.
4.9.2.2. (23/12/2022 - ...)
[Afdeling 4.9.3. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.3.1.
4.9.3.1. (23/12/2022 - ...)
4.9.3.2.
4.9.3.2. (23/12/2022 - ...)
4.9.3.3.
4.9.3.3. (23/12/2022 - ...)
4.9.3.4.
4.9.3.4. (23/12/2022 - ...)
[HOOFDSTUK 4.10 EMISSIES VAN BROEIKASGASSEN]
Afdeling 4.10.1. [BKG-emissies (verv. BVR 7 juni 2013, art. 81, I: 20 september 2013)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e9ce584ab38ebd8b05c81a6c (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6e2ce7b76bd8a461dacf1ea1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-250105fbd372b82b61d3b7f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dc7b579358dae258c084c1e4 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.5.7.1.2.
4.5.7.1.2. (05/09/2016 - ...)
[ Laden en lossen van goederen bij inrichtingen met een overdekte laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.3.
4.5.7.1.3. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een inpandige laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.4.
4.5.7.1.4. (05/09/2016 - ...)
[Manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.5.
4.5.7.1.5. (05/09/2016 - ...)
HOOFDSTUK 4.6. BEHEERSING VAN HINDER DOOR LICHT
4.6.0.1.
4.6.0.1. (... - ...)
4.6.0.2.
4.6.0.2. (... - ...)
4.6.0.3.
4.6.0.3. (... - ...)
4.6.0.4.
4.6.0.4. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4d38640b17427e9fd6422636 (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.6.0.5.
4.6.0.5. (01/10/2019 - ...)
HOOFDSTUK 4.7. BEHEERSING VAN ASBEST
4.7.0.1.
4.7.0.1. (01/03/2009 - ...)
4.7.0.2.
4.7.0.2. (... - ...)
4.7.0.3.
4.7.0.3. (01/10/2019 - ...)
[HOOFDSTUK 4.8. ...]
4.8.0.1.
4.8.0.1. (... - ...)
4.8.0.2.
4.8.0.2. (... - ...)
4.8.0.3.
4.8.0.3. (... - ...)
4.8.0.4.
4.8.0.4. (... - ...)
[HOOFDSTUK 4.9 ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
[Afdeling 4.9.1. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2e998f5edcc1c6773802f5e1 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.9.1.1.
4.9.1.1. (23/12/2022 - ...)
4.9.1.2.
4.9.1.2. (23/12/2022 - ...)
4.9.1.3.
4.9.1.3. (23/12/2022 - ...)
[Afdeling 4.9.2. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.2.1.
4.9.2.1. (23/12/2022 - ...)
4.9.2.2.
4.9.2.2. (23/12/2022 - ...)
[Afdeling 4.9.3. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.3.1.
4.9.3.1. (23/12/2022 - ...)
4.9.3.2.
4.9.3.2. (23/12/2022 - ...)
4.9.3.3.
4.9.3.3. (23/12/2022 - ...)
4.9.3.4.
4.9.3.4. (23/12/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (cited by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-65b8aee2c5415ac26efb8617 (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
ART. 5.4.2.4. (vanaf )
Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het berei­den van loodwit onder­wor­pen aan de volgende voorwaar­den:
1° het smelten van het lood moet gebeuren in een afzonderlijk uit­slui­tend daartoe bestemd lokaal; de smeltverrichtin­gen mogen uitslui­tend gebeuren onder een mechani­sche rookvang die de dampen en nevels naar een filterinstal­latie afvoert; tij­dens het aftappen van het gesmolten lood moet de opening in deze rook­vang beperkt zijn tot het voor de uitvoe­ring van de ver­rich­tin­gen strikt nood­zake­lijke; deze opening moet verder maximaal volledig gesloten worden gehouden;
2° de nodige maatregelen dienen getroffen om te ver­mijden dat het wegnemen van de roosters, de plaatjes of de mest het minste stof zou veroorzaken; indien nodig zullen deze roos­ters, plaatjes of elk mestbed hiertoe op voldoen­de wijze bevochtigd wor­den;
3° het manueel afkloppen, afbijten en zeven is ver­bo­den; vanaf het afbijten van de roosters tot na het einde van het verbrij­zelen met water, moet het lood­wit volledig machinaal worden gemanipu­leerd;
4° de loodwitbroodjes moeten machinaal verbrijzeld worden en de verbrijzel-, maal- en builtoestellen dienen derwijze opge­steld dat het loodwit automatisch van het een in het ander toestel komt; deze toestellen dienen eveneens in een afzonder­lijk uitsluitend daar­toe be­stemd lokaal opgesteld; de niet in het water gedompel­de machina­le bijt- of verbrijzeltoestellen alsmede de maal- en buil­toestellen moeten voorzien zijn van goed dicht­ge­sloten metalen bekledingen welke verbonden zijn met een voldoende krachtige stofafzuigingsin­stalla­tie, derwij­ze geplaatst dat de emissies van loodhou­dend stof naar een filter­installa­tie worden afgevoerd; voor­melde toe­stel­len mogen slechts geopend worden na volledige neerslag van het poeder­ach­tige stof;
5° het verpakken van droog loodwit mag uitsluitend machinaal gebeuren en moet derwijze geschieden dat hoege­naamd geen stof kan ontsnappen;
6° het loodwitpoeder mag enkel machinaal in de laad­trechter van de pletma­chine met olie gebracht wor­den, derwijze dat er hoegenaamd geen stof kan ont­staan; deze trechter dient voor­zien van een bekle­ding verbon­den met een stofafzuigingsinstal­la­tie aangeslo­ten op een filter­installatie;
7° het mengen van het droog lood met de olie alsook de eerste ver­brij­zelverrichtin­gen moeten in een vol­komen dicht gesloten toestel ge­schieden; vanuit dit toestel moet de loodwitdeeg automa­tisch naar de ver­schillende pletrollen worden gevoerd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66200e048a640e2254cbcc43 (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-77c33c10ba9f06c961dc6a53 (cited by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
5.3.1.4.
5.3.1.4. (01/06/2012 - ...)
Afdeling 5.3.2. Bedrijfsafvalwaters
5.3.2.1.
5.3.2.2.
5.3.2.2. (... - ...)
5.3.2.3.
5.3.2.3. (01/06/2012 - ...)
5.3.2.4.
5.3.2.4. (26/11/2022 - ...)
HOOFDSTUK 5.4. BEDEKKINGSMIDDELEN (VERVEN, VERNISSEN, INKTEN, EMAILS, METAALPOEDERS EN ANALOGE PRODUKTEN, AFBIJT- EN BEITSMIDDELEN), KLEURSTOFFEN EN PIGMENTEN
Afdeling 5.4.1. Algemene bepalingen
5.4.1.1.
5.4.1.1. (... - ...)
5.4.1.2.
5.4.1.2. (05/09/2016 - ...)
5.4.1.3.
5.4.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ee58551e5493dd62c3d3d24c (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
5.4.1.4.
5.4.1.4. (20/09/2013 - ...)
5.4.1.5.
5.4.1.5. (23/02/2017 - ...)
5.4.1.6.
5.4.1.6. (01/06/2015 - ...)
5.4.1.7.
5.4.1.7. (01/06/2015 - ...)
Afdeling 5.4.2. Produktie van lak, verf, drukinkten, kleur¬stof¬fen en/of pigmenten
5.4.2.1.
5.4.2.1. (... - ...)
5.4.2.2.
5.4.2.2. (01/06/2015 - ...)
5.4.2.3.
5.4.2.3. (05/09/2016 - ...)
5.4.2.3bis.
5.4.2.3bis. (23/02/2017 - ...)
5.4.2.4.
5.4.2.4. (... - ...)
5.4.2.5.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-e5ca982197ccde158177b23f (cited by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
4.1. | 1° | 5 kW tot en met 10 kW | | | | | | 3
4.1. | 2° | meer dan 10 kW tot en met 200 kW | | | | | | 2 | T | | | B
4.1. | 3° | meer dan 200 kW | | | | | | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | | | | | | | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
4.3. | a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
4.3. | a) | 1° | | | i) | | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
4.3. | a) | 1° | | | ii) | | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
4.3. | a) | 2° | | | i) | | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
4.3. | a) | 2° | | | ii) | | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
4.3. | a) | 3° | | | meer dan 200 kW | | | 2 | T,G | B | | A
4.3. | b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
4.3. | b) | 1° | | | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | b) | 1° | | | ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | b) | 2° | | | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T,G | | | A
4.3. | b) | 2° | | | ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T,G | | | A
4.3. | b) | 3° | | | | meer dan 200 kW | | 2 | T,G | B | | A
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-bcfa12789ac011cacc3e6278 (cited by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
21. | Kleurstoffen en pigmenten
21.1. | inrichtingen voor het vervaardigen van natuurlijke kleurstoffen en pigmenten, met een geïnstalleerde totale drijfkracht van:
21.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
21.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
21.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | A
21.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | A
21.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | M | B | M2 | B
21.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | M | B | M2 | B
21.2. | inrichtingen voor het vervaardigen van kunstmatige kleurstoffen en pigmenten, met een geïnstalleerde totale drijfkracht van:
21.2. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
21.2. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
21.2. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | A
21.2. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | A
21.2. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | M | A | M2 | B
21.2. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | M | A | M2 | B
21.3. | opslagplaatsen voor kleurstoffen en pigmenten met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, met een capaciteit van meer dan 10 ton | | | | | | | | | 2 | T
22. | Cosmetische stoffen (parfums, crèmes, poeders en analoge producten)
22.1. | inrichtingen voor het bereiden of conditioneren van cosmetische stoffen met een geïnstalleerde totale drijfkracht van:
22.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
22.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-f0f5c46d276e9cb212e0978c (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
22.1. | 2° | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | O
22.1. | 2° | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | O
22.2. | opslagplaatsen voor cosmetische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | | | 2 | T
23. | Kunststoffen (macromoleculaire synthetische stoffen)
23.1. | inrichtingen voor het vervaardigen van kunststoffen en van kunstmatige vezels:
23.1. | 1° | inrichtingen voor het vervaardigen van kunststoffen en van kunstmatige vezels met een geïnstalleerde totale drijfkracht van:
23.1. | | a) | | | | | 5 kW tot en met 10 kW | | | 3
23.1. | | b) | | | | | meer dan 10 kW tot en met 200 kW | | | 2 | | | | A
23.1. | | c) | | | | | meer dan 200 kW | | | 1 | M | A | M2 | B
23.1. | 2° | inrichtingen voor het vervaardigen van kunstmatige minerale vezels met een productiecapaciteit van 100.000 ton per jaar of meer Er is overlapping mogelijk met 1°. | | | | | | | | 1 | M | A | P | B
23.2. | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de inrichtingen, vermeld in rubriek 41, met een geïnstalleerde totale drijfkracht van: opmerkingen:
23.2. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3
23.2. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3
23.2. | 2° | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | T | | | O
23.2. | 2° | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | T | | | O
23.3. | opslag van kunststoffen en van voorwerpen uit kunststoffen, met uitzondering van de opslag, vermeld in rubriek 41 en 48, met een capaciteit van: opmerking:
23.3. | 1° | als de inrichting volledig is gelegen in een industriegebied
23.3. | 1° | a) | | | meer dan 10 ton tot en met 200 ton in een lokaal | | | | | 3
23.3. | 1° | b) | | | meer dan 100 ton tot en met 800 ton in openlucht | | | | | 3
23.3. | 1° | c) | | | meer dan 200 ton in een lokaal | | | | | 2 | T
```

### flemish-vlarem-ii-1995 p-f0fa412639a6518aa9b7725f (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt.
```

### flemish-vlarem-ii-1995 p-341271ee897eb3b3c7221689 (cited by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod.
```

### flemish-vlarem-ii-1995 p-b284926b546801ce1f27dda8 (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.3.3. (vanaf )
Omheining
```

### flemish-vlarem-ii-1995 p-1ed03c5cc9766e97797175b3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte. In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen.
```

### flemish-vlarem-ii-1995 p-141d075708fe6a7a8c356640 (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 2. Aan al de toegangen tot de in § 1 bedoelde zone zijn op zichtbare wijze berichten aangeplakt betreffende het verbod te roken of vuur te maken en het verbod er binnen te treden zonder dienstredenen. Voormelde toegangen zijn voorzien van deuren die buiten de exploitatie-uren op slot zijn.
```

### flemish-vlarem-ii-1995 p-b62049e0be772a31f9ba7d97 (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 5. Een aangepast blustoestel met poeder of kool­zuuranhydride dient ge­plaatst in de omgeving van de vulinstallatie.
```

### flemish-vlarem-ii-1995 p-d29f503520e3f72ef8464995 (cited by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 6. Het is verboden te roken of onbeschermd vuur te maken op minder dan 5 m afstand van de vulin­stalla­tie. Dit verbod dient op in 't oog springen­de wijze en goed leesbaar of met reglementaire picto­grammen aange­bracht aan de buitenwand van elke toegangsdeur tot de in artikel 5.16.4.3.3. bedoelde omheinde zone.
```

### flemish-vlarem-ii-1995 p-b0690e7a52b18834fcf84a8f (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 7. De recipiënten waarvan de keuringsdatum ver­streken is mogen niet worden gevuld.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-b67e08f980da06907f2109f7 (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§1. Grondplaat
De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm.
Zij moet worden ontworpen en uitgevoerd volgens NBN N 15-001, NBN B 15-103 en NBN B 15-104. Voor de berekening mag eveneens gebruik gemaakt worden van ENV 1992 (Eurocode 2). De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat.
Met betrekking tot de duurzaamheid moet zij o.a. voldoen aan AL de volgende voorwaarden :
een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;
het beton moet beantwoorden aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5b (matig agressieve omgeving);
maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;
het beton behoort minstens tot sterkteklasse C 25/30;
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
```

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (cited by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§2. Opstaande muur
De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten.
De opstaande muren bestaan uit hetzij:
metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);
De betonblokken moeten beantwoorden aan de norm NBN B 21-001, zijn vol, en behoren tot klasse f20 of hoger. Zij zijn geschikt voor buiten- en grondmetselwerk.
Met betrekking tot de hygrometrische krimp en opzwelling behoren zij tot de klasse ε 0,4. Zij dragen het BENOR-merk.
De metselmortel beantwoordt aan NBN B 14-001 en is van categorie M2. Zij is op basis van cement met een hoge sulfaatbestendigheid.
Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk op basis van holle betonnen stapelblokken, die achteraf met wapening en beton gevuld worden. Deze stenen worden aanzien als een verloren bekisting. Voor de eisen met betrekking tot het beton, zie «opstaande muur uit gewapend beton».
metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De bakstenen moeten beantwoorden aan de norm NBN B 23-003 en behoren tot klasse f20 of hoger. Zij zijn van de soort «zeer vorstbestand» en geschikt voor buiten- en grondmetselwerk. De metselmortel beantwoordt aan NBN B 14-001, is van categorie M2 en op basis van cement met een hoge sulfaatbestendigheid. Omwille van de vereiste mestdichtheid moet de mortel tussen de stenen onderling en tussen de stenen en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De metselmortel beantwoordt aan de norm NBN B 14-001, is van categorie M3 of van categorie M2 en M1 op voorwaarde dat een cement met een hoge sulfaatbestendigheid wordt gebruikt. Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003 en dragen het BENOR-merk. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De lijmmortel bevat cement als bindmiddel, alsook specifieke vul- en toeslagstoffen. De druksterkte bedraagt minimum 12,5 N/mm2; de hechtsterkte bedraagt minimum 0,4 N/mm2.
gewapend beton:
ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm.
het beton beantwoordt aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5 b, wanneer de bewaarplaats niet afgesloten is, en 5 c, wanneer ze wel afgesloten is:
5 b (matig agressieve omgeving): W/C < 0,5; min. 300 kg cement/m3
5 c (sterk agressieve omgeving): W/C < 0,45: min. 300 kg cement/m3
het beton met betrekking tot blootstellingsklasse 5 b behoort minstens tot sterkteklasse C 25/30; dit met betrekking tot blootstellingsklasse 5 c minstens tot sterkteklasse C 30/37.
cement met een hoge sulfaatbestendigheid dient aangewend te worden.
in afgesloten bewaarplaatsen dient het beton bedekt te worden met een zuurbestendige coating. Men kan ook opteren voor een verdikking van de betondekking met 1 cm.
```

### flemish-vlarem-ii-1995 p-2503894e3898e48b4f663c7d (cited by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
het beton moet drager zijn van het merk van overeenkomstigheid BENOR.
De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt.
Binnen de beschermingszones mogen alleen mestkelders met bodem en opstaande muren uit gewapend beton overeenkomstig de hoger vermelde normen en voorschriften worden opgericht.
Een duurzame verbinding tussen de grondplaat en de opstaande muren wordt verwezenlijkt door een aangepaste wapening.
```

### flemish-vlarem-ii-1995 p-9c3e08af0a2cc7b4008aedf3 (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§3. Afwerking
In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag. De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig.
In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag
In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid.
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (cited by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (context by lk-726e6388-8379-40af-9c5b-812693ab9020)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-94066e064927facce81dce4f (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld.
In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld.
De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen.
De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk. In geval van stortplaatsen stelt de exploitant, onverminderd het bepaalde in Verordening (EEG) nr. 259/93, de toezichthoudende overheid onverwijld in kennis van een weigering afvalstoffen op zijn stortplaats te aanvaarden.
```

### flemish-vlarem-ii-1995 p-37ffb3f522f0759e42209a97 (cited by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld.
```

### flemish-vlarem-ii-1995 p-7d21b8fc42adfd3671fcf844 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
ART. 2.2.4.2.1. (vanaf 2022-04-11)
Met het oog op de uitvoering van de doelstelling, bedoeld in artikel 2.2.4.1.1, zorgt het bestuur voor:
1° het opstellen van lijsten met de agglomeraties, belangrijke wegen, belangrijke spoorwegen en belangrijke luchthavens;
2° het opstellen of laten opstellen van geluidsbelastingskaarten en strategische geluidsbelastingskaarten;
3° het opstellen van de geluidsactieplannen;
4° het in overweging nemen van en desgevallend voorstellen van beperkingsmaatregelen aan de Vlaamse Regering of andere autoriteiten en instanties, vermeld in bijlage 2.2.4.7 in geval van overschrijding van de toepasselijke drempelwaarden voor omgevingslawaai;
5° de samenwerking met de andere gewesten en de buurlanden voor de zones die grenzen aan hun grondgebied;
6° de raadpleging van het publiek over de voorgestelde geluidsactieplannen.
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6ab3ac438921bd6c2a9942f (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-e945e4d3081aa222e4ec1c06 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-3d65297ed886fe814c21c2b9 (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-66a7852019cb9842bb5a814a (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-dd4d491f365dbc468e47c5f7 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1, lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (cited by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1, lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1, lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-50e04f7371e59ac42b4124d5 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
5bis.19.8.4.12.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.13. Stookinstallaties
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-086da9c2894b8eb6b5934cb3 (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-da0bde13ea778195a906182b (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
a) het type van de in- of uitwendige bescherming tegen corrosie die aangebracht zal worden, samen met de technische richtlijnen hieromtrent;
b) de oppervlaktetoestand van de houder voor de bekleding aangebracht is;
c) de compatibiliteit van de uitwendige bescherming met de kathodische bescherming (als dat van toepassing is);
d) de methode waarop de kwaliteit van aanhechting en de dikte van de bekleding wordt onderzocht;
14° de mogelijke wijzen van verankering van de houder boven of onder de grond (als dat van toepassing is);
15° de naam van de derde partijen die bepaalde productiestappen (inclusief kwaliteitscontroles als dat van toepassing is) uitvoeren. Een geschreven instructie/procedure, opgesteld door de derde partij, wordt bijgevoegd;
16° een overzicht en beschrijving van alle testen en de resultaten van de controles, uitgevoerd volgens de normvereisten;
17° een voorbeeld van de kenplaat volgens punt 4.3;
18° een kopie van het model van de handleiding in het Nederlands, die ten minste de volgende informatie bevat:
a) het verslag van de keuring door de deskundige;
b) de transport-, plaatsings-, montage- en onderhoudsvoorschriften;
c) een peiltabel;
d) het constructieplan.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. Deze evaluatie kan supplementaire eisen bevatten.
2.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van constructie over tot de controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles van de houder:
1° de visuele controle;
2° de controle van de onderzoeken en proeven en de eigen metingen volgens de constructiecode (als dat van toepassing is);
3° de controle van de materiaalcertificaten;
```

### flemish-vlarem-ii-1995 p-b963a2e0f165614e34f7f6c2 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
4° de controle van de lasmaterialen en lasserskwalificaties;
5° de diktemetingen;
6° de maatcontrole (met onder meer ovaliteit, peaking, bending, aansluitingen);
7° de dichtheidscontrole (of eventueel weerstandsproef);
8° voor houders met een bekleding: de oppervlaktetoestand van de houder vóór de bekleding is aangebracht;
9° voor houders met een bekleding: de toestand van de bekleding (hechting, gladheid, visueel aspect, diëlektrische metingen, controle van de instructie op conformiteit met de technische documentatie van de constructeur);
10° de kenplaat volgens punt 4.3.
De deskundige stelt een gedetailleerd verslag op dat alle informatie bevat over de controles, de resultaten van de door de deskundige uitgevoerde metingen en controles, de locatie en de datum van de uitgevoerde controles, de eigen controles van de constructeur en het geldigheidsgebied van de houder. Die metingen en controles zijn traceerbaar. Het verslag wordt ondertekend door de deskundige. Het verslag van de deskundige geldt als verklaring van conformiteit van de houder.
2.3. Bijkomende bepalingen
2.3.1. De controle op de bouw na wijziging van bestemming van een gebouwde houder
Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde
houder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen.
Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur.
2.3.2. Controle op de bouw van een herstelling of wijziging aan de constructie van een houder
Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant.
Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw.
```

### flemish-vlarem-ii-1995 p-724aea24b1ab0d0541fd04fe (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
2.3.3. De controle op de bouw van op de werf gebouwde of geassembleerde houder
De controle op de bouw behelst een volledig bouwtoezicht tijdens de constructie volgens de bepalingen van de gevolgde constructiecode. Daarnaast wordt het uitvoeringsdossier samengesteld en de controle op de bouw uitgevoerd zoals aangegeven onder punt 2.1 en 2.2. Een finaal dichtheidsonderzoek op de werf volgens de gebruikte constructiecode, na voltooiing van de constructie, maakt deel uit van de controle op de bouw. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
2.3.4. Houders die ingevoerd zijn in het Vlaamse Gewest
Indien de exploitant gebruik maakt van een ingevoerde houder, voldoet deze aan de bepalingen van deze bijlage.
Het uitvoeringsdossier wordt samengesteld en de controle op de bouw wordt uitgevoerd zoals aangegeven onder punt 2.1 en 2.2.
De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
Alle documenten die bestemd zijn voor de exploitant (de handleiding en de kenplaat volgens punt 4.3), worden in het Nederlands opgesteld. De andere elementen in het uitvoeringsdossier worden aangeleverd in het Nederlands, Frans, Engels of Duits.
Alle verslagen van controles van afzonderlijk gebouwde houders worden opgesteld in het Nederlands. Het is toegestaan vertalingen daarvan te maken. Vertalingen zijn altijd ondergeschikt aan de Nederlandstalige brontekst.
3. Controle van in serie gebouwde houders
De controle van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
3.1. De initiële controle van een prototypehouder
3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van de prototypehouder Per model bevat het uitvoeringsdossier ten minste het volgende:
1° de naam en het adres van de constructielocatie;
2° het geldigheidsgebied van het model van de houder waarvoor de aanvraag ingediend wordt:
a) de gekozen constructiecode;
b) het type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, het type bodem en dak, het type ondersteuning, boven- of ondergronds);
c) de toegelaten totale afmetingen;
d) het minimale / maximale nominale waterinhoudsvermogen;
e) het materiaal;
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-00f16439f7fb449d4b3385dc (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§6. In tankenparken met bestaande houders, vermeld in paragraaf 1, die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
```

### flemish-vlarem-ii-1995 p-1e168ef950382a312c910573 (cited by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§7. Voor bovengrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was voor 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4 en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-20f73b464d0338049121fa9c (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
ART. 5.6.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-13fec7f716bb24aa71f305ab (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Dit deel beslaat alle gevaarlijke stoffen die onder de gevarencategorieën, vermeld in kolom 1, vallen:
kolom 1 | kolom 2 | kolom 3
gevarencategorieën overeenkomstig Verordening (EG) nr. 1272/2008 | drempelwaarden (in ton) van toepassing voor :
VLAREM-rubriek 17.2.1 | VLAREM-rubriek 17.2.2
rubriek „H” - GEZONDHEIDSGEVAREN
H1 ACUUT TOXISCH categorie 1, alle blootstellingsroutes | 5 | 20
H2 ACUUT TOXISCH - | categorie 2, alle blootstellingsroutes - | categorie 3, inademingsblootstellingsroute (zie noot 7) | 50 | 200
H3 SPECIFIEKE DOELORGAANTOXICITEIT (SPECIFIC TARGET ORGAN TOXICITY, STOT) — EENMALIGE BLOOTSTELLING STOT SE Categorie 1 | 50 | 200
Rubriek „P” — FYSISCHE GEVAREN
P1a ONTPLOFBARE STOFFEN (zie aantekening 8) - | instabiele ontplofbare stoffen, of - | ontplofbare stoffen van subklasse 1.1, 1.2, 1.3, 1.5 of 1.6, of - | stoffen of mengsels met explosieve eigenschappen volgens methode A.14 van Verordening (EG) nr. 440/2008 (zie aantekening 9) die niet behoren tot de gevarenklassen organische peroxiden of zelfontledende stoffen en mengsels | 10 | 50
P1b ONTPLOFBARE STOFFEN (zie aantekening 8) ontplofbare stoffen van subklasse 1.4 (zie aantekening 10) | 50 | 200
P2 ONTVLAMBARE GASSEN ontvlambare gassen van categorie 1 of 2 | 10 | 50
P3a ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die ontvlambare gassen van categorie 1 of 2 of ontvlambare vloeistoffen van categorie 1 bevatten | 150 (netto) | 500 (netto)
P3b ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die geen ontvlambare gassen van categorie 1 of 2, noch ontvlambare vloeistoffen van categorie 1 bevatten (zie aantekening 11.2) | 5000 (netto) | 50.000 (netto)
P4 OXIDERENDE GASSEN oxiderende gassen van categorie 1 | 50 | 200
P5a ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 1 of - | ontvlambare vloeistoffen van categorie 2 of 3 die bij een temperatuur hoger dan hun kookpunt worden gehouden, of — overige vloeistoffen met een vlampunt ≤ 60 °C, die bij een temperatuur hoger dan hun kookpunt worden gehouden (zie aantekening 12) | 10 | 50
P5b ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 2 of 3, waarbij bijzondere procescondities, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen doen ontstaan, of - | overige vloeistoffen met een vlampunt ≤ 60 °C, waarbij bijzondere verwerkingsomstandigheden, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen geven (zie aantekening 12) | 50 | 200
P5c ONTVLAMBARE VLOEISTOFFEN ontvlambare vloeistoffen van categorie 2 of 3 die niet onder P5a en P5b vallen | 5000 | 50.000
P6a ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type A of B of organische peroxiden van type A of B | 10 | 50
P6b ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type C, D, E of F of organische peroxiden van type C, D, E of F | 50 | 200
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d088c7e86d113785730a343c (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Sillimaniet | | SC3
Sintels, slakken | | SC2
Sintermagnesiet | | SC1
Soda | | SC1
Suiker | | SC3
Talk | gemalen | SC1
| gebroken | SC1
Tapioca (zie Derivaten)
Titaan | ilmeniet | SC3
| rutiel | SC1
| rutielzand | SC1
| rutielslakken | SC3
Toonaarde (zie Aluinaarde)
Ureum | | SC1
Vanadiumslakken | | SC2
Veltspaat | | SC3
Vermiculiet | brokken | SC1
| gemalen | SC1
Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)
Vloeispaat | | SC3
```

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§2. De periodieke controle, vermeld in paragraaf 1, omvat:
1° een controle van de opslaginstallatie met inbegrip van een controle van de wanden van de houder als dat niet het uitgraven van de houder of het verwijderen van het aanvullingsmateriaal vereist;
2° een controle op verontreiniging in de directe omgeving van de opslaginstallatie;
3° een controle van het systeem tegen overvulling;
4° een controle op de aanwezigheid van water en slib in de houder;
5° een controle van de doeltreffendheid van het eventueel aanwezige lekdetectiesysteem;
6° een controle van het attest van de vorige controle;
7° als dat mogelijk is, een meting van het potentiaalverschil tussen de rechtstreeks in de grond ingegraven metalen houder en de omhullende bodem of aanvulling;
8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders of het classificeren van houders naargelang de kwaliteitstoestand. De voormelde dichtheidsbeproeving wordt uitgevoerd conform een code van goede praktijk die de afdeling Milieu, bevoegd voor de omgevingsvergunning, heeft aanvaard.
```

### flemish-vlarem-ii-1995 p-a783767d004529cb8cfae335 (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
ART. 6.5.5.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f774c254dc9bd083620d9643 (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§1. Na de controle, vermeld in artikel 6.5.5.1, reikt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest uit waaruit ondubbelzinnig blijkt of de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk.
Het attest, vermeld in het eerste lid, vermeldt al de volgende gegevens:
1° de naam, het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die de controle heeft uitgevoerd;
2° de datum van de controle en de uiterste datum van de eerstvolgende controle.
De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Naargelang het resultaat van de controle wordt de houder gemerkt met een duidelijk leesbare en onuitwisbare groene, oranje of rode merkplaat. Op de voormelde merkplaat wordt onuitwisbaar het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, de datum van de controle en de uiterste datum van de eerstvolgende controle aangebracht.
```

### flemish-vlarem-ii-1995 p-ebf0de7125a59d718274109e (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§2. Een groene merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk, en kan worden gevuld, bijgevuld en verder gebruikt.
```

### flemish-vlarem-ii-1995 p-c1b8263da9b39dd08ffdd0bd (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§3. Een oranje merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, maar dat de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder.
Er kan één keer een oranje merkplaat worden verleend voor de vastgestelde gebreken. Het voormelde betekent dat de oranje merkplaat, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit hoofdstuk, gevolgd wordt door een groene of rode merkplaat.
De opslaginstallatie kan worden gevuld of bijgevuld tijdens een overgangsperiode van maximaal zes maanden, die ingaat op de eerste dag van de maand die volgt op de maand die is vermeld op de oranje merkplaat. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen om de opslaginstallatie weer in goede staat te brengen. Vóór de overgangsperiode is verstreken, wordt de opslaginstallatie opnieuw aan een controle onderworpen.
In afwijking van het derde lid kan de overgangsperiode van zes maanden door de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen uitzonderlijk verlengd worden voor maatregelen die niet binnen die zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dat geval schriftelijk vastgelegd. De erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles van de betrokken houder en de installatie nodig zijn. Als de overgangsperiode is afgelopen en de initieel vastgestelde gebreken niet zijn verholpen, krijgen de houder en de installatie een rode klever of plaat.
```

### flemish-vlarem-ii-1995 p-f37022dfce21877f1d50eaf6 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§4. Een rode merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, of dat volgend op een periode van maximaal zes maanden met oranje merkplaat nog altijd dezelfde gebreken aan de houder en de installatie worden vastgesteld. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, om de opslaginstallatie weer in goede staat te brengen. Daarna wordt de opslaginstallatie opnieuw aan een controle onderworpen. Binnen veertien dagen nadat een rode merkplaat is aangebracht, brengt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de toezichthouder daarvan op de hoogte en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, wordt ook de betrokken drinkwatermaatschappij op de hoogte gebracht.
```

