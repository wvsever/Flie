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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a

- inputSha256: `b8abb9c6581272b03cd9a0ca1d48291c47dbf263f7ac25e58e2913d5514adc3f`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "d5cb6285cc0717fbcad35f6cebfdbcba8ce14ac004e5164fea1cf093f4c22c70", "lk-8a600daa-36c3-4f97-9be4-e180f6b4565d": "acc397d6a34efe554d88eda84192c27c4c8632ee3c8189b1dd88c46254080073"}`
- passages: flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (cited), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a","kind":"exception","title":"VLAREBO art. 173/1, § 2: no transport notification under § 1 for vehicles below 3.5 tonnes maximum authorised mass","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b8f6596f4517a004d3865321","versionId":"1356547","versionStart":"2019-04-01","quote":"Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."}],"actor":{"text":"Works contractor (uitvoerder van de werken) whose soil-material transport would otherwise have to be notified under art. 173/1, § 1 (art. 173/1 is impersonal; art. 200 names the works contractor as the notifier for the § 1, second paragraph route).","evidenceIds":["e1","e4"]},"action":{"text":"By derogation from art. 173/1, § 1, transport with vehicles or vehicle combinations with a maximum authorised mass of less than 3.5 tonnes need not be notified to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"The derogated duty is the § 1 transport notification in its two situations: works for which a technical report is required but drawn up only after the works at an intermediate storage site, soil-cleaning centre or installation for dredged and cleared material (procedure of art. 190, § 2, first paragraph), and works for which no technical report is required (procedure of art. 200).","evidenceIds":["e1","e2","e3"]},{"text":"The threshold is the maximum authorised mass of the vehicle or vehicle combination (strictly less than 3.5 tonnes), not the actual load.","evidenceIds":["e1"]},{"text":"Scope of the derogation: Section 2 lifts only the § 1 transport notification. It does not lift the registration of the works contractor and the carrier with a recognised soil management organisation (art. 174/1), the technical-report regime or the building owner's declaration that no technical report is needed (art. 173/1, § 1, second paragraph). Whether it also covers the report of the quantity of soil materials delivered after the works (art. 200, second paragraph, version from 23 January 2025) is not settled by the archived text and stays unknown.","evidenceIds":["e1","e6","e7","e5"]}],"quantities":[{"text":"Maximum authorised mass less than 3.5 tonnes.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidated text (open data, not the authentic Belgian Official Gazette publication); art. 173/1 is archived only in version 1356545 from 1 April 2019 with no end date, art. 200 in version 1520657 from 23 January 2025. Later amendments not in the archive stay unknown. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-23: named the works contractor as actor, stated the two § 1 situations and the maximum-authorised-mass test, delimited the derogation against art. 174/1 registration, the building owner's declaration and the open art. 200 quantity report, and added EXCEPTION_TO links to the two § 1 records."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","evidenceIds":["e1","e2"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, first paragraph transport notification under art. 190, § 2 for vehicles below 3.5 tonnes."},{"type":"EXCEPTION_TO","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e1","e3","e4"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, second paragraph transport notification under art. 200 for vehicles below 3.5 tonnes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 173/1, which holds the derogation and the notification duty. Art. 200, quoted for the notifier and the quantity report, is archived in the version of 23 January 2025; for the quoted words, the version of 1 April 2019 differed only in the reference: it named art. 173/1, § 2, instead of § 1, second paragraph (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b41fe9f-3be7-4015-b504-0459a592ad75

- inputSha256: `a85778a48ef3f90309446307f37b3f5422af6b85fa1ba76ce6b53d9325a0943b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b41fe9f-3be7-4015-b504-0459a592ad75","kind":"exception","title":"VLAREBO Annex IV: actual agricultural use classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn."}],"actor":{"text":"Person assessing land classified destination type III, IV or V under articles 2, 3 or 4","evidenceIds":["e1"]},"action":{"text":"Assess land actually used for agriculture as if classified destination type II.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO Annex IV. The quoted text probably applied earlier: the same words stood in the Codex on 1 June 2008 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3c8e4c3-1536-46e1-974e-659fd9499265

- inputSha256: `6dd1e71ae7342d7a7c0d99b44f97a5895c8ea8a18d7eaf3c6d3746a7a37baf79`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f3d05c51717b1f9bfe77818 (context), flemish-vlarel-2010/p-50b825ed4a911447f9135521 (cited), flemish-vlarel-2010/p-6f92b5cdf415e47aba6a0218 (cited), flemish-vlarel-2010/p-b024633a541c1fd9497f19c4 (cited), flemish-vlarel-2010/p-9da35cc98254fd7af4cc4ef6 (context), flemish-vlarel-2010/p-f7303587a0275ae8a3cf6602 (context), flemish-vlarel-2010/p-740f522dd82d6aab540b7dca (cited), flemish-vlarel-2010/p-954b418dc41d212db7f2c850 (context), flemish-vlarel-2010/p-4033bf8fb1cf3f812aa1f3e3 (context), flemish-vlarel-2010/p-8addb2e4b3ce6dbcfaf589e7 (cited), flemish-vlarel-2010/p-73fffb037c9368ea9134a624 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3c8e4c3-1536-46e1-974e-659fd9499265","kind":"definition","title":"VLAREL art. 103, §§ 5-7 (version from 30 September 2017; transitional rule tied to VLAREL's entry into force on 1 January 2011): an environmental expert recognised on that date in the discipline surface and groundwater, or a water-analysis laboratory recognised under the decree of 29 June 1994, is recognised as a laboratory in the discipline water (subdomains waste water, surface water, groundwater and drinking water); one recognised in the discipline air, as a laboratory in the discipline air; one recognised in the discipline soil, subdomain soil protection, as a laboratory in the discipline soil, subdomain soil protection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-50b825ed4a911447f9135521","versionStart":"2017-09-30","quote":"Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline oppervlakte- en grondwater of een laboratorium voor wateranalyse, dat op de datum van de inwerkingtreding van dit besluit erkend is volgens het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, is met toepassing van dit besluit erkend als een laboratorium in de discipline water, deeldomeinen afvalwater, oppervlaktewater, grondwater en drinkwater."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6f92b5cdf415e47aba6a0218","versionStart":"2017-09-30","quote":"Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline lucht is met toepassing van dit besluit erkend als een laboratorium in de discipline lucht."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-b024633a541c1fd9497f19c4","versionStart":"2017-09-30","quote":"Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline bodem, deeldomein bodembescherming, is met toepassing van dit besluit erkend als een laboratorium in de discipline bodem, deeldomein bodembescherming."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-740f522dd82d6aab540b7dca","versionStart":"2013-05-03","quote":"Dit besluit treedt in werking op 1 januari 2011."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-8addb2e4b3ce6dbcfaf589e7","versionStart":"2017-09-30","quote":"ART. 103. (vanaf 2017-09-30)"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-740f522dd82d6aab540b7dca","versionStart":"2013-05-03","quote":"ART. 105. (vanaf 2013-05-03)"}],"actor":{"text":"Environmental experts and water-analysis laboratories that held one of the listed recognitions on the date VLAREL entered into force (1 January 2011).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Are, by application of VLAREL, recognised as the corresponding VLAREL laboratory: water (all four subdomains), air, or soil in the subdomain soil protection.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Reference date: the entry into force of VLAREL, 1 January 2011 (art. 105).","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-c9826de5-f288-4254-b297-c9a715f62071 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the VLAREL art. 103, §§ 5-7 transitional mapping, a one-time rule tied to 1 January 2011 and a different instrument from VLAREM II art. 1.3.1.1 (lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2, lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-87343708-74d4-4070-8fd9-706591956b0e). § 7 maps to the subdomain soil protection, not soil remediation.","Force: the archived VLAREL (flemish-vlarel-2010) lists art. 103 in its version from 30 September 2017 with no end date; art. 105 (version from 3 May 2013) gives the entry into force. Whether a recognition deemed under these paragraphs is still valid today depends on later VLAREL rules on duration, renewal and withdrawal, which were not read; the record does not say any laboratory is recognised now.","Older permits or documents that still say 'milieudeskundige in de discipline lucht' or 'oppervlakte- en grondwater' can be read with this mapping, but a human should confirm the reading for a specific permit.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9826de5-f288-4254-b297-c9a715f62071","evidenceIds":["e1","e2","e3"],"note":"Atomic successor for the VLAREL art. 103, §§ 5-7 transitional mapping."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-09-30","evidenceIds":["e5","e6"],"note":"Start of the version of art. 103 printed in the archived Codex Vlaanderen text, not the start of the mapping itself. §§ 5 to 7 cover recognitions held on the day VLAREL entered into force, 1 January 2011 (art. 105). The wording of art. 103 before 30 September 2017 is not archived, so an earlier start of this wording is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94

- inputSha256: `0e553ec921df308e67116743d66d6c2f697e74b6d1fde417e298785bf14ac047`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94","kind":"financial","title":"Illness during annual holiday: employer owes normal pay for the coinciding days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112."},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employer of an employee who becomes unfit for work during annual holiday (art. 31/2, second paragraph, Employment Contracts Act).","evidenceIds":["e1"]},"action":{"text":"Pays the employee's normal wage for the days of incapacity that coincide with the holiday, in accordance with arts. 52, 70, 71 and 112 of the Employment Contracts Act (guaranteed wage rules).","evidenceIds":["e1"]},"conditions":[{"text":"Only for incapacity days coinciding with a holiday period referred to in the first paragraph, i.e. a period of annual holiday during which incapacity through illness or accident arises.","evidenceIds":["e1"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","Arts. 52, 70, 71 and 112 of the Employment Contracts Act (guaranteed wage periods by worker category) are not in this source; the amount, duration and any sickness-fund takeover were not verified. Flie computes no pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: removed \"and reported as required there\" from the condition: the second paragraph of art. 31/2 refers to the holiday period of the first paragraph and does not itself make the pay conditional on the formalities. Whether a late or missing certificate affects pay (general rule of art. 31) was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2"],"note":"Entry into force that Justel shows for the Act of 17 July 2023, which inserted art. 31/2 into the Act of 3 July 1978. The source is this amending act as published, so it cannot show later amendments."},"applicationUntil":{"status":"OPEN_ENDED","note":"The amending act sets no end date. It cannot show whether art. 31/2 was amended or repealed later; this was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e293d99-5592-4fee-b8ea-f24ea75483a6

- inputSha256: `9dc89193458d9c5e3d0d1828b0b240ebd7eed1b063fdfb719d43f58e7c4e0e10`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (cited), holiday-illness-act-2023-07-17/p-98fad5db12597ff6fceb89fd (context), holiday-illness-act-2023-07-17/p-a11a4cc80c07e2a1b8a973d7 (context), holiday-illness-act-2023-07-17/p-4fe06a836c213e4ab490f716 (cited), holiday-illness-act-2023-07-17/p-59fde3d83431dcf34e4eb767 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e293d99-5592-4fee-b8ea-f24ea75483a6","kind":"obligation","title":"Illness during annual holiday: worker reports a stay address and always hands in a medical certificate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt"},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"steeds een geneeskundig getuigschrift voor aan de werkgever"},{"id":"e3","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven."},{"id":"e4","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn."},{"id":"e5","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-d039277dbb8ac7ede8c0d711","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"},{"id":"e6","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-4fe06a836c213e4ab490f716","quote":"Art. 6. Deze wet treedt in werking op 1 januari 2024."},{"id":"e7","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employee under an employment contract (Employment Contracts Act, new art. 31/2) who becomes unfit for work through illness or accident during a period of annual holiday.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately of the address where they stay if not at home, and always hands the employer a medical certificate, by derogation from the usual certificate rules of art. 31, § 2, second paragraph, and § 2/1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The certificate states the incapacity, its probable duration and whether the worker may go elsewhere with a view to medical control.","evidenceIds":["e3"]}],"exceptions":[{"text":"Force majeure: the certificate is sent within a reasonable time instead.","evidenceIds":["e4"]}],"timing":[{"text":"Address notice 'onmiddellijk' (immediately). Art. 6 of the amending act sets entry into force on 1 January 2024.","evidenceIds":["e1","e6"]},{"text":"Art. 3 of the same act adds to the work-rules content (Act of 8 April 1965, art. 6, § 1, 10°, c)) the formalities the worker must follow in this case; the work rules therefore must mention them (whether and when a company had to update its rules is not verified).","evidenceIds":["e5"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","The general certificate rules of art. 31, § 2 and § 2/1 of the Employment Contracts Act (for example the exemption from a certificate for short absences) are not in this source and were not read.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"Entry into force that Justel shows for the Act of 17 July 2023, which inserted art. 31/2 into the Act of 3 July 1978 and changed the Work Rules Act. The source is this amending act as published, so it cannot show later amendments."},"applicationUntil":{"status":"OPEN_ENDED","note":"The amending act sets no end date. It cannot show whether art. 31/2 and art. 6, § 1, 10°, c), of the Work Rules Act were amended or repealed later; this was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86541588-24e4-4a89-8af1-bf61d911611e

- inputSha256: `bd0b6520f2d288f2f20d28d1da013ce31fd82e41c53e435db32b2c1bcae0fdb9`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86541588-24e4-4a89-8af1-bf61d911611e","kind":"deadline","title":"Illness during annual holiday: request to keep holiday days is due at the latest with the medical certificate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt"},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee"},{"id":"e3","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid"},{"id":"e4","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief."},{"id":"e5","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employee who fell ill during annual holiday and wants to keep holiday days from the end of the incapacity.","evidenceIds":["e2"]},"action":{"text":"Communicates this request to the employer.","evidenceIds":["e2"]},"conditions":[{"text":"The King may set a specific certificate model after advice of the National Labour Council; its use is optional.","evidenceIds":["e4"]}],"exceptions":[{"text":"The right to keep the holiday days that coincide with the incapacity, as set by the royal decree of 30 March 1967, applies regardless ('onverminderd').","evidenceIds":["e3"]}],"timing":[{"text":"At the latest when handing in the medical certificate (as provided by art. 31, § 2, third paragraph).","evidenceIds":["e1"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","The text does not say what happens to a request made after the certificate; that consequence is not inferred. The 1967 holiday decree rules on keeping coinciding days (art. 68 as replaced in 2023) are covered by separate propositions on holiday-royal-decree-2023-02-08.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Entry into force that Justel shows for the Act of 17 July 2023, which inserted art. 31/2 into the Act of 3 July 1978. The source is this amending act as published, so it cannot show later amendments."},"applicationUntil":{"status":"OPEN_ENDED","note":"The amending act sets no end date. It cannot show whether art. 31/2 was amended or repealed later; this was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db446cc7-9391-4144-9873-c8fdbe55272a

- inputSha256: `a7ef9bd0eb708b0b8d57d4c01b57293a08dc35ad4463aca7111c161646c6d710`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-5b67f18852dfb00ca8b013dd (cited), labour-act-1971/p-9b2d06475906bdde298fe879 (cited), labour-act-1971/p-c41018141022578d322ead46 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-a456173ae86363327de67984 (context), labour-act-1971/p-436105e921b38c5a30d79880 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db446cc7-9391-4144-9873-c8fdbe55272a","kind":"prohibition","title":"Labour Act art. 9: young workers may not do work beyond their strength, threatening their health or endangering their morality","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-9b2d06475906bdde298fe879","quote":"Jeugdige werknemers mogen geen arbeid verrichten die hun krachten te boven gaat, hun gezondheid bedreigt of hun zedelijkheid in gevaar brengt. De Koning kan bepalen welke arbeid in elk geval als zodanig moet worden aangemerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-5b67f18852dfb00ca8b013dd","quote":"De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c41018141022578d322ead46","quote":"De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"<W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Employer of a young worker: a minor aged 15 or over no longer subject to full-time compulsory schooling (art. 2).","evidenceIds":["e2"]},"action":{"text":"Must not have the young worker do work that exceeds their strength, threatens their health or endangers their morality; the King may list such work.","evidenceIds":["e1"]},"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","The royal decrees listing prohibited work for young workers (including welfare-at-work rules on young people at work) are not in this source; construction tasks permitted to students and apprentices must be checked there. The King may extend young-worker rules to workers aged 18 to 21 (art. 2).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: art. 8 (underground work in mines, quarries and pits) and art. 10 (King's power over dangerous or unhealthy work) were recorded as a condition, but neither is a prerequisite of the art. 9 ban, which applies to every young worker. Conditions emptied; art. 8 is kept as a scope limit under applicability and art. 10 as an unresolved dependency, with their quotes kept; schema 1.2.0; article number added to the title."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","actors":["Employer of a young worker (Labour Act art. 2)"],"evidenceIds":["e2","e3"],"limits":"Covers only the general ban of art. 9 for every young worker as defined in art. 2. Underground work in mines, quarries and pits is banned separately and without further condition by art. 8, which this record does not state as its own rule. The royal decrees listing prohibited work were not read."},"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Labour Act art. 10 and the royal decrees made under arts. 9 and 10 that list work prohibited for young workers or make it subject to protective measures","sourceId":"labour-act-1971","evidenceIds":["e1","e4"],"note":"Not a condition of the art. 9 ban. Which work counts in any case as prohibited (art. 9, second sentence) and which dangerous or unhealthy work is prohibited or conditioned (art. 10) depends on royal decrees that are not archived; no proposition records art. 10 yet."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-02-01","evidenceIds":["e7","e8"],"note":"Start of the wording of the definition of young worker in art. 2 that Justel shows. Justel shows no amendment of the ban in art. 9 itself, in an Act in force since 9 April 1971. An earlier definition may have applied before 1 February 1993. Arts. 8 and 10, quoted only for scope and as an open reference, are quoted in their wording from 20 May 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2f33f0a0-e7cb-49ff-8169-52aef548c277

- inputSha256: `89fe08eef5f855c37a9d0518e252bdeafd48a6689ffca1b1383894325a522f8b`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (context), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (cited), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (cited), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (cited), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), labour-act-2026-05-18/p-a47df46bb34311e45e98aa51 (context), labour-act-2026-05-18/p-bd70385da941a05e63650178 (cited), labour-act-2026-05-18/p-43240e3432cbc9d42acc975e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f33f0a0-e7cb-49ff-8169-52aef548c277","kind":"obligation","title":"Royal decree of 16 April 1998 art. 2: mandatory topics of the consultation on introducing night-work regimes","actor":{"text":"Employer holding the consultation of workers' representatives or of the staff required by art. 38 of the Labour Act of 16 March 1971 and art. 9 of the Act of 17 February 1997 on night work.","evidenceIds":["e7","e8"]},"action":{"text":"The consultation must cover: compliance with national CAO no. 46 of 23 March 1990 (accompanying measures for shift work and other work with night performances); the necessary safety measures; childcare options; equal pay for men and women; and the number of workers concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the consultation under art. 38 Labour Act / art. 9 night-work Act is required (introduction of a regime with night performances).","evidenceIds":["e7","e8","e11","e12","e13"]}],"timing":[{"text":"Context (art. 3, § 2, outside the package): the report of the consultations is sent by registered post to the chair of the joint committee within seven days after the consultations.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; archived Justel consolidated text (to 1 June 2026) of the royal decree of 16 April 1998, a generally binding royal decree. Art. 3 § 1 is shown as \"[1 ...]1\" (repealed or emptied by the Act of 18 May 2026, art. 17, in force 1 June 2026); art. 3 § 2 (e9, e10) is a context passage outside this package and its current wording after that Act was not separately verified.","The quotes stop before the section sign, which the extractor renders as U+FFFD (\"� 3\"); the referenced paragraphs are art. 38, § 3 Labour Act and art. 9, § 4 night-work Act per the full text.","When the consultation is legally required (the cases in art. 38 Labour Act and art. 9 of the night-work Act) was not verified here. The archived Act of 18 May 2026 (source labour-act-2026-05-18, art. 16) replaces art. 38, §§ 1 and 2, of the Labour Act and repeals the fourth paragraph of art. 38, § 3; the consultation paragraph must therefore be re-read in its post-2026 wording before relying on this list. Flie only records schedules; it does not run the consultation. No executable rule; empty collections do not imply absence.","Opus review: the archived consolidated Labour Act (to 1 June 2026, source labour-act-1971, art. 38, § 3, e11-e13) still requires the employer to consult the workers' representatives before the procedures of §§ 1 and 2 and lets the King set the minimum topics, which is the basis for this list; the exact cases in which a night regime triggers those procedures were not re-checked here."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"moet over de volgende onderwerpen gaan :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de nodige veiligheidsmaatregelen;"},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de mogelijkheden inzake kinderopvang;"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- het aantal betrokken werknemers."},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38,"},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;"},{"id":"e9","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"Het verslag van de raadplegingen, bedoeld in artikel 9,"},{"id":"e10","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comit"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Alvorens de procedures te beginnen bepaald in de"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan."},{"id":"e14","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e16","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-b13f3efea3312362de601f3b","quote":"Dit besluit heeft uitwerking op 9 april 1998."},{"id":"e17","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"In artikel 38 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e14","e16","e17"],"note":"Art. 4 of the royal decree gives it effect from 9 April 1998. Justel shows no later amendment of art. 2, which holds the list of topics. Art. 38 of the Labour Act was replaced by the Act of 17 February 1997. The Act of 18 May 2026 replaced its §§ 1 and 2 from 1 June 2026, but left the quoted words of § 3 unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4b22e9a-3809-4d73-8ef9-d658e546e175

- inputSha256: `56828817908638dacfd35de67ca5d113654fea68ba1196e071eb18911536194a`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4b22e9a-3809-4d73-8ef9-d658e546e175","kind":"obligation","title":"PC 124 conditions on user undertakings and recognised construction agencies","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"A construction undertaking wishing to use agency workers supplied by a construction temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Must fall under PC 124, show fulfilment of access-to-profession conditions where applicable, not be subject to a withholding obligation, and use only a recognised construction agency with a separate legal structure; the agency contract must state the agency's recognition number.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Access-to-profession conditions under the royal decree of 29 January 2007, where applicable.","evidenceIds":["e2"]},{"text":"The undertaking may not be subject to a withholding obligation under Art. 30bis, § 4, first paragraph, of the Act of 27 June 1969 and Art. 403, § 1, of the Income Tax Code 1992.","evidenceIds":["e3"]},{"text":"The agency must hold the required regional recognition at the time the contract is concluded, where such recognition is prescribed.","evidenceIds":["e4"]},{"text":"The agency must have a separate legal structure and be recognised by the competent authorities for agency activities in construction.","evidenceIds":["e6"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Art. 30bis and Art. 403 WIB 92 wording, and current regional agency recognition rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6

- inputSha256: `78e2886755bc4d5b8f40c3548cf11f4d12d44503bbf9521af244d52509290b9b`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (cited), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6","kind":"obligation","title":"PC 124 user duties on agency worker safety, protective equipment and accident reporting","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"The user undertaking to which a construction agency worker is assigned.","evidenceIds":["e2","e3"]},"action":{"text":"Must describe required qualifications, workstation characteristics and the risk-analysis result to the agency before assignment, supply and maintain work clothing and suitable PPE, and make the statutory notifications for an agency worker's occupational accident and include it in its statistics.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The royal decree of 19 February 1997 on safety and health of agency workers applies in full.","evidenceIds":["e1"]}],"timing":[{"text":"The description is given before the agency worker is made available.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The royal decree of 19 February 1997 (now integrated in the Codex over het welzijn op het werk) and current accident-reporting rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c57b1226-2002-431e-b058-16c0da28ef1b

- inputSha256: `dc42b094389bda7bf349af074d9c484f2d9edcdda709f8550cc9580db36c59fe`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c57b1226-2002-431e-b058-16c0da28ef1b","kind":"threshold","title":"PC 124 agency day-performance cap of 10 percent for undertakings with more than 10 workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 undertakings employing more than 10 workers at the time of requesting agency workers.","evidenceIds":["e1"]},"action":{"text":"Day performances by agency workers for a temporary increase in workload are capped.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to agency work for a temporary increase in workload.","evidenceIds":["e1"]}],"timing":[{"text":"Reference period: the preceding calendar year.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 10 workers at the time of the request.","evidenceIds":["e1"]},{"text":"Maximum 10% of the total workable man-days of the preceding calendar year.","evidenceIds":["e2"]},{"text":"Workable man-days = (number of workers x number of months registered in the undertaking) / 12 x 219; every started month counts as a full month.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","How 'number of workers' and 'months registered' are counted (per worker sum vs. headcount) is not further defined in the passage.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ead865ae-4144-42bb-9548-0e029e1a46fd

- inputSha256: `637b83f5adfe49e9ee4b6ba0d340952755e179a1ec88c51c188c6bb286b3f0f2`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ead865ae-4144-42bb-9548-0e029e1a46fd","kind":"obligation","title":"PC 124 agency worker: 16-hour safety certificate and C3.2A document","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"The user undertaking (PC 124) employing an agency worker.","evidenceIds":["e1"]},"action":{"text":"Must ensure the agency worker can show a certificate (safety passport) proving safety training of at least 16 hours; the agency worker must also hold a C 3.2 A unemployment document issued by fbz-fse Constructiv in the agency's name and completed with the worker's name and address.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The certificate is not required for agency workers who already hold a certificate issued or recognised by navb-cnac Constructiv at the end of their apprenticeship, who have at least 5 years' construction experience in the last 15 years, or who can prove earlier construction safety training.","evidenceIds":["e2"]}],"quantities":[{"text":"Safety training of at least 16 hours; experience exemption at least 5 years within the last 15 years.","evidenceIds":["e1","e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Constructiv safety-passport programme and whether the C 3.2 A paper document still exists in this form (vs. electronic temporary-unemployment formalities) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: quote e2 extended to the end of the sentence, because the third exemption in the claim (proof of earlier construction safety training) was not covered by the shorter quote. No change to the claim."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00bdb5bb-4c66-4473-995d-4ae635f6144b

- inputSha256: `3e38174f9c19a0b6b9488280041f1151be5df85ff7e6ac2f30a5c7b0e07d6807`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (context), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (cited), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","kind":"deadline","title":"RSZ royal decree 1969 art. 34: contributions are due on 31 March, 30 June, 30 September and 31 December; an employer with at least EUR 4,000 contributions in quarter K-2 pays monthly advances by the 5th (30/30/25%, Q4 30/35/15% of the same quarter a year before); without a basis EUR 450 a month from the third worker (not for PC 124 workers under Dimona art. 5); balance by the last day of the month after the quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 35 en 15 pct."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comit"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"[1 [5 4.000,00]5 euro]1"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>"}],"actor":{"text":"Employer liable for social security contributions.","evidenceIds":["e1"]},"action":{"text":"Pays monthly advances by the 5th of the month following each month of the quarter when its K-2 contributions were at least EUR 4,000, and pays the balance by the last day of the month after the quarter.","evidenceIds":["e2","e8"]},"conditions":[{"text":"Advance percentages: 30, 30 and 25% for quarters 1-3 and 30, 35 and 15% for quarter 4, of the contributions for the same quarter of the previous year; RSZ calculates and communicates the advances.","evidenceIds":["e3","e4","e9"]},{"text":"Without a calculation basis (no contributions in K-4 and/or K-2), EUR 450 per month from the third worker employed at the end of the second-to-last month.","evidenceIds":["e5"]}],"exceptions":[{"text":"The EUR 450 is not due by a PC 124 (construction) employer for workers whose data under art. 5 of the Dimona decree of 5 November 2002 must be reported (art. 34bis applies instead).","evidenceIds":["e6","e7"]},{"text":"The employer may reduce an advance to the percentage of the expected contributions of the current quarter when that is lower, without prejudice to the fixed indemnity of art. 54bis if the advance so paid proves insufficient.","evidenceIds":["e10","e12"]}],"timing":[{"text":"Contributions due on 31 March, 30 June, 30 September and 31 December; advances by the 5th of each following month; current wording of the threshold sentence since 1 January 2014; the amount '4.000,00 euro' in the Minister's adaptation clause and the sentence on RSZ calculation of the advances since 1 April 2016.","evidenceIds":["e1","e2","e11","e13","e14","e9"]}],"quantities":[{"text":"Threshold EUR 4,000 in K-2; advances 30/30/25% (Q1-Q3), 30/35/15% (Q4); EUR 450 per month.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-b92b94c3677ea3007097cfe9 is art. 34.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: financial obligation outside the product; context for the company's payroll calendar only.","LR5 improvement 2026-12-11: the art. 54bis proviso added to the reduction of the advance, and the timing now separates the threshold sentence (KB 2013-12-08, in force 1 January 2014) from the '4.000,00' amount in the adaptation clause and the RSZ-calculation sentence (KB 2016-02-22, in force 1 April 2016).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date. The later changes of 20 March 2020 and 1 January 2022 concern only recognised social secretariats and provincial or local administrations, which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-23f17391-9753-4f84-b299-dcb9abe06448

- inputSha256: `9a611bde6afff8cdfbcc06e9b2c885f714788c3e0b0a65a64af9be2982da80a7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b86184b8f8d5e1edc8249485 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (cited), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (context), wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (context), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (cited), wellbeing-at-work-code-2017/p-fff5aa897918b53ab0eca300 (context), wellbeing-at-work-code-2017/p-664fcdd9241fe12fd83e120d (context), wellbeing-at-work-code-2017/p-2e13fc2b194c1e38eafd1c97 (cited), wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (context), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (cited), fps-asbestos-faq/p-b14af07954ba181225daf47c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23f17391-9753-4f84-b299-dcb9abe06448","kind":"obligation","title":"Codex on well-being at work art. VI.3-53: depending on the state of the asbestos, the employer applies one of three removal techniques (simple handling, glove bag, hermetically sealed zone), after asking its occupational physician and its safety prevention adviser for advice on the choice, and informs its Committee and the employer where the work is done of the chosen technique; other methods only with the approval of the head of the TWW directorate under arts. VI.3-61, § 2 and VI.3-73; the FAQ (guidance) adds that a 'semi-hermetic zone' is not accepted as a technique, though isolation as an extra collective prevention measure is not forbidden","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"de couveusezak-methode;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"de hermetisch afgesloten zone."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard."},{"id":"e9","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden."},{"id":"e10","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>"}],"actor":{"text":"Employer that will carry out asbestos demolition or removal work.","evidenceIds":["e1","e4"]},"action":{"text":"Applies, depending on the state of the asbestos or asbestos-containing material, one of the techniques: simple handling, the glove-bag method or the hermetically sealed zone; asks its occupational physician and its safety prevention adviser for advice on the choice; informs its Committee and the employer where the work is done of the chosen technique, who in turn informs its own advisers and Committee (art. VI.3-53).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"FAQ (guidance): title 3 knows only these three techniques; a 'semi-hermetic zone' does not appear in it and is not accepted as a technique. Used as an additional collective prevention measure (isolation) it is not forbidden, but it may not justify unsafe work methods or refusing inspectors access to the workplace.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"Another method may be used for special constructions where setting up a hermetically sealed zone is technically not feasible, with the approval of the head of the TWW directorate (art. VI.3-61, § 2; lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18), and a derogation for a new method or procedure may be requested from that official under the conditions of art. VI.3-73 (lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392).","evidenceIds":["e6","e7"]}],"limitations":["Split in LR5 from lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0; Codex passages p-ac97b1ac5ba49c1cc99468f5 (art. VI.3-53), p-59ab263d900a790e2990faf5 (art. VI.3-61) and p-2e13fc2b194c1e38eafd1c97 (art. VI.3-73); FAQ passage p-ce2aa2877a995d2315826527.","Art. VI.3-53 sits in chapter X of title 3 (specific technical prevention measures for demolition and removal of asbestos). The cases for each technique are in art. VI.3-54 (simple handling, lk-f2229055-7513-4e82-b1b6-ce95891bd8fb), art. VI.3-55 (glove bag, lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29) and art. VI.3-61 (hermetically sealed zone, lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392); who may carry out removal is in art. VI.3-50.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","For Flie: a later asbestos work-plan document type can use the three official technique names; no direct feature.","LR5 improvement 2026-12-16: new record from the split of lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0 (initial reviews run-lr5-opus-w15-9e77-a f1 and f3, run-lr5-opus-w15-9e77-b f2 and f3): the three techniques now rest on Codex art. VI.3-53, with the derogations of arts. VI.3-61, § 2 and VI.3-73; the 'semi-hermetic zone' remark is FAQ guidance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0","evidenceIds":["e8","e9"],"note":"Atomic successor: the three removal techniques (Codex art. VI.3-53), with the FAQ's 'semi-hermetic zone' remark as guidance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-73, Art. VI.3-53, Art. VI.3-61. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2806ae47-9e9f-4b92-9496-76f35b0217ea

- inputSha256: `8f97daf59a23ea054cd9b95c19aead7707d57b1644a6ef097fb871d4e8d55e17`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (context), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (cited), wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2806ae47-9e9f-4b92-9496-76f35b0217ea","kind":"obligation","title":"For workers who habitually use display-screen equipment for a significant part of their normal working time, the employer must see to it that the occupational physician gives the worker concerned an adapted health assessment where the art. VIII.2-3, par. 2 survey or other instrument shows possible health problems (Codex arts. VIII.2-1 and VIII.2-5, 1°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werkgever ervoor waken dat de volgende maatregelen worden genomen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers who habitually and for a significant part of their normal working time use display-screen equipment.","evidenceIds":["e8","e9"]},"action":{"text":"See to it that the worker concerned undergoes an adapted health assessment by the occupational physician (preventieadviseur-arbeidsarts).","evidenceIds":["e9","e11"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]},{"text":"Only for workers who use display-screen equipment habitually and for a significant part of their normal working time.","evidenceIds":["e8"]},{"text":"The adapted health assessment is due where the survey or other instrument of art. VIII.2-3, par. 2 shows possible health problems; the ophthalmological trigger of art. VIII.2-5, 2° does not apply to this duty.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Art. VIII.2-3 was read as context: par. 1 requires a risk analysis of screen workstations at least every five years and appropriate measures; par. 2 lets that analysis be completed, where necessary, with a survey of the workers or another instrument under the occupational physician's responsibility, whose collective results go to the employer and the Committee. Those duties and the work-break measures of par. 3 are not recorded here.","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22, which a blind final review (run-lr5-opus-w3-finF5-b) found joined art. VIII.2-5, 1° and 2° with different triggers and consequences; this record states item 1° (adapted health assessment). The special corrective device of item 2° is in lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22","evidenceIds":["e9"],"note":"Atomic successor: art. VIII.2-5, 1° (adapted health assessment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.2-5, Art. VIII.2-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff

- inputSha256: `c9e8e8ee46531f64494c4b52e4c07acd505108f0e78e8e30daf7173e27776e89`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-f3e254fba98cf7a5d521d06f (context), wellbeing-at-work-code-2017/p-19c4a649fecb531e4f72e8ba (cited), wellbeing-at-work-code-2017/p-9f40e9dfdd82da0f12255ee2 (context), wellbeing-at-work-code-2017/p-06fad1d9b98f1f8943e2126a (context), wellbeing-at-work-code-2017/p-ed3a2f92096baed1c8e8220e (cited), wellbeing-at-work-code-2017/p-cdebd53359d222a75ba26592 (context), wellbeing-at-work-code-2017/p-b22f32fe7feb1573585ff89a (context), wellbeing-at-work-code-2017/p-358d534f264d2e6bf245f868 (cited), wellbeing-at-work-code-2017/p-95b2f096b9bad2d70f6c0a5b (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context), wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (cited), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff","kind":"financial","title":"An employer that uses the educational institution's external service for the health surveillance of its trainees owes a yearly contribution of EUR 61.13 multiplied by the number of trainees on its health-surveillance list, indexed under art. II.3-20 (Codex art. X.4-9)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"De werkgever die een beroep doet op de externe dienst van de onderwijsinstelling is voor de uitvoering van het gezondheidstoezicht jaarlijks een bijdrage verschuldigd van 61,13 euro vermenigvuldigd met het aantal stagiairs."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"stemt overeen met het aantal stagiairs ingeschreven op de lijsten van werknemers die aan het gezondheidstoezicht onderworpen zijn"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"overeenkomstig de bepalingen van artikel II.3-20."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De basisspilindex bedraagt 101,02."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-697c2f04c62733f0f55cd0c8","quote":"Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer within title X.4 (art. X.4-1, X.4-2) that, under the derogation of art. X.4-6 § 2, uses the occupational physician of the educational institution's external service for the health surveillance of its trainees.","evidenceIds":["e1","e5","e7"]},"action":{"text":"Pay a yearly contribution for the performance of the health surveillance of the trainees.","evidenceIds":["e1"]},"conditions":[{"text":"Scope of title X.4 (art. X.4-1, X.4-2): the title applies to employers, trainees and educational institutions; a trainee is any pupil or student who, within a learning programme organised by an educational institution, actually performs work for an employer in conditions similar to that employer's workers, to gain professional experience; 'educational institution' excludes the institutions organising the vocational training referred to in art. 2, § 1, second paragraph, 1°, b) of the Act of 4 August 1996 (that Act provision was not read).","evidenceIds":["e7","e8","e9"]},{"text":"Applies only where the employer uses the educational institution's external service (art. X.4-9) under art. X.4-6 § 2; otherwise each type of health surveillance is carried out by the employer's own internal or external service (art. X.4-6 § 1). Under art. X.4-6 § 2 a copy of the assessment form goes to the institution, which hands a copy to the employer and to the trainee.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"EUR 61.13 per trainee per year (base amount) multiplied by the number of trainees entered on the list of workers subject to health surveillance of art. I.4-5, § 1, 2°.","evidenceIds":["e1","e2"]},{"text":"Indexed under art. II.3-20: base pivot index 101.02; the amounts are adjusted to the pivot index each year on 1 January. The current indexed amount was not computed.","evidenceIds":["e3","e4","e10"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-19c4a649fecb531e4f72e8ba (X.4-9), p-358d534f264d2e6bf245f868 (X.4-6), p-06fad1d9b98f1f8943e2126a and p-ed3a2f92096baed1c8e8220e (II.3-20), p-697c2f04c62733f0f55cd0c8 (X.4-1), p-56cafdfa486867570ea6d84a (X.4-2).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text whose title note gives text updates to 3 June 2026 (archived copy). Amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. X.4-9 forms chapter III of title X.4 ('Specifieke tariefregeling'); the entry-into-force clause of art. X.4-12 concerns chapter IV (arts. X.4-10 to X.4-12), not this chapter. No transitional provision for the contribution was found in the archived text.","The sentence of art. II.3-20 on the pivot index refers to 'de bedragen in deze afdeling' (the minimum flat-rate contributions of book II); it applies to X.4-9 through the express reference in X.4-9, third paragraph. The pivot-index values after the base were not read.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-6765-imp): split from the compound record lk-ccae8034-e05a-44a7-a8c2-deedc0826118, which two blind Opus initial reviews (run-lr5-opus-w13-6765-a and -b) found bundled rules with different actors, triggers or force status; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ccae8034-e05a-44a7-a8c2-deedc0826118","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. X.4-6, Art. X.4-9, Art. II.3-20, Art. X.4-1, Art. X.4-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9712fb75-c4c4-4342-86ac-2ef2135376a4

- inputSha256: `b699cd48450d089e2307afe88f8cc14898b24108010eed759ded5488f834c11d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-bd4825aaf65539e0a5f36c5b (context), wellbeing-at-work-code-2017/p-41b2119d0d8d65b66f98d5fd (cited), wellbeing-at-work-code-2017/p-a6dccb877eb938803f29b85c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c033d484843fbeb0de0a350c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-9a723a8595af7de13e4cb034 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-9126bfae06f532f812220500 (context), wellbeing-at-work-code-2017/p-978a7f39c401646ab7c828c8 (context), wellbeing-at-work-code-2017/p-255f3e3cc540e047213b6c92 (cited), wellbeing-at-work-code-2017/p-1cd3cdbc6e3098192a3d1c97 (context), fps-asbestos-amendment-guidance/p-709125ebd270c58bde7f4280 (cited), fps-asbestos-amendment-guidance/p-9bc77f7408d24f10ad4a7288 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9712fb75-c4c4-4342-86ac-2ef2135376a4","kind":"deadline","title":"Codex on well-being at work art. VI.3-27: an employer whose workers are exposed to asbestos notifies the local TWW directorate and its occupational physician before the work starts, and again whenever a change may significantly increase exposure; for chapter X works (demolition and removal) the notice is made at least fifteen calendar days before the planned start, subject to art. 45 of the royal decree of 25 January 2001, with changes of date or duration reported and justified as soon as possible, and urgent works need a written agreement of the directorate; inventory, measurement, analysis and recycling activities need only a yearly notice with a detailed overview; the FPS form is used","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"volstaat een jaarlijkse melding."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-9a723a8595af7de13e4cb034","quote":"Artikel VI.3-27 van dezelfde codex wordt vervangen als volgt:"},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-9a723a8595af7de13e4cb034","quote":"deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28."},{"id":"e16","sourceId":"fps-asbestos-amendment-guidance","passageId":"p-709125ebd270c58bde7f4280","quote":"De meldingsprocedure voor werken wordt verder uitgewerkt, met gebruik van een online formulier."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Voor werken omschreven in hoofdstuk X"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e22","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"<KB 2025-12-19/29, art. 43, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The employer carrying out work that exposes workers to asbestos. For a recognised asbestos-removal company, making these notices is also a condition of its recognition (art. VI.4-4, 12°).","evidenceIds":["e9","e15"]},"action":{"text":"Notify the local TWW directorate and the occupational physician on the FPS form before the work starts, and again when changes may significantly increase exposure. The FPS guidance of 30 December 2025 describes it as an online form.","evidenceIds":["e1","e2","e8","e16"]},"conditions":[{"text":"Urgent works may, as an exception to the fifteen-day rule, use an urgent notice to the local TWW directorate, but need the directorate's written agreement to be carried out urgently.","evidenceIds":["e17","e6"]},{"text":"Inventory work, fibre measurements, material analyses and receiving or processing asbestos waste in recycling facilities need only a yearly notice with a detailed overview for the inspector.","evidenceIds":["e18","e7","e10"]}],"timing":[{"text":"Chapter X works: at the latest fifteen calendar days before the planned start, subject to art. 45 of the royal decree of 25 January 2001 (prior notice of construction sites).","evidenceIds":["e20","e3","e4"]},{"text":"Changes in start date or duration after the first notice because of unforeseen circumstances are reported and justified to the local TWW directorate as soon as possible.","evidenceIds":["e19","e5"]},{"text":"Wording in force from 22 December 2025: art. 17 of the royal decree of 19 December 2025 replaced art. VI.3-27 and its art. 64 sets the date; the Justel note under the article in the consolidated Codex says the same.","evidenceIds":["e13","e14","e12","e11"]}],"limitations":["Research package rq-67eb2654e74a93a6ed9f3f30d570ab28 (wellbeing-at-work-code-2017). Assigned passages p-41b2119d0d8d65b66f98d5fd.","Sources: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (wellbeing-at-work-code-2017, archived copy), and the Justel text of the royal decree of 19 December 2025 amending the Codex with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), whose art. 17 holds the same wording. Amendments after 3 June 2026 and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters, so some stop mid-sentence.","Art. 45 of the royal decree of 25 January 2001 (prior notice of temporary or mobile sites) was not read, and how this notice relates to it and to the art. 30bis declaration of works was not settled (see REG-8bdcdf61 and batch P1-059). The FPS form and the filing channel were not read; the FPS Employment news item of 30 December 2025 (fps-asbestos-amendment-guidance) is guidance, not law, and says the decree was published in the Belgian Official Gazette on 30 December 2025. Art. VI.3-28 (prior consultation of the Committee and the workers concerned, and passing the notice on to the employer at the place of the works) is not a claim of this proposition.","Regional asbestos rules (inventory certificates, waste) are separate and not covered. This proposition also holds what the proposition on the amending decree from batch P1-058 recorded (entry into force, recognition condition, guidance), merged here on 9 December 2026.","For Flie: a planning reminder 15 calendar days before an asbestos work order starts is a plausible office feature; Flie must not claim a notice was filed or accepted, and never sends it. Flie does not plan or supervise asbestos removal, which needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-27, Art. 64, Art. 17, Art. VI.4-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-7c21b9303488b3b4e7943c64 (context by lk-4b41fe9f-3be7-4015-b504-0459a592ad75)

```text
- Luchtvaartterrein;
- Industriestortgebied;
- Bezinkingsgebied;
- Transportzone;
- Gemengd gemeenschapsvoorzienings- en dienstverleningsgebied, andere dan scholen en kinderspeelterreinen;
- Gebied voor kerninstallatie;
- Stortgebied;
- Wetenschapspark;
- Reservegebied voor ambachtelijke uitbreiding;
- Reservegebied voor beperkte industriële uitbreiding;
- Reservegebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen;
- Reservegebied voor beperkte industriële uitbreiding;
-Ermee vergelijkbare, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening.
(1) Volgens artikel 6 van de bijzondere voorschriften van het gewestplan Antwerpen is het gebied dat als geen oeverstrook met bijzondere bestemming is aangeduid, bestemd voor de heraanleg van kaaien. Buurtrecreatie, toeristische activiteiten en havenactiviteiten kunnen er samengaan. Alleen werkzaamheden en handelingen die daarmee verband houden, zijn er toegestaan.
Art. 3. Voor een grond die in een bufferzone gelegen is, wordt de bodemsaneringsnorm bepaald op basis van de bodemsaneringsnormen van de gronden die aan de bufferzone grenzen. Bij de berekening van de bodemsaneringsnormen wordt rekening gehouden met de gehaltes aan klei en organisch materiaal en de pH-KCl van de grond in de bufferzone. Na de berekening geldt de strengste bodemsaneringsnorm van de gronden die aan de bufferzone grenzen als bodemsaneringsnorm voor de grond in de bufferzone.
Art. 4. De onderstaande bestemmingen die in overdruk op de plannen van aanleg of de ruimtelijke uitvoeringsplannen worden weergegeven, worden beoordeeld krachtens deze bijlage op basis van de bestemming, bepaald door de grondkleur:
- Landschappelijk waardevol gebied;
- Ontginningsgebied;
- Uitbreiding van ontginningsgebied;
- Opspuitings- en ontginningsgebied;
```

### flemish-vlarebo-2007 p-d4d36ee8808c791007c86619 (cited by lk-4b41fe9f-3be7-4015-b504-0459a592ad75)

```text
- Reservegebied voor ontginning;
- Tijdelijk ontginningsgebied;
- Kleiontginningsgebied;
- Kleinontginningsreservegebied;
- Renovatiegebied;
- Onverstromingsgebied;
- Opspuitingsgebied;
- Revervatie- en erfdienstbaarheidsgebieden.
Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones.
Art. 5. alle gronden die niet onder de eerder genoemde bestemmingen ressorteren, worden beoordeeld op basis van de functies die de bodem er vervult. Op basis van de beoordeling van die functie wordt de grond in kwestie ingedeeld onder een van de bestemmingstype, vermeld in artikel 2.
Art. 6. De waterwingebieden, en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones, worden volledig in bestemmingstype I ingedeeld.
Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-4b41fe9f-3be7-4015-b504-0459a592ad75)

```text
§ 2. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype IV of V worden ingedeeld, maar die feitelijk voor bewoning worden gebruikt, worden beoordeeld alsof ze in bestemmingstype III ingedeeld zouden zijn.
```

### flemish-vlarel-2010 p-1f3d05c51717b1f9bfe77818 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 4. Een MER-deskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline lucht is met toepassing van dit besluit erkend als een MER-deskundige in de discipline lucht, deeldomeinen geur en luchtverontreiniging.
§ 4/1. Een MER-deskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline geluid en trillingen, is met toepassing van dit besluit erkend als MER-deskundige in de discipline geluid en trillingen voor de deeldomeinen geluid en trillingen.
```

### flemish-vlarel-2010 p-50b825ed4a911447f9135521 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 5. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline oppervlakte- en grondwater of een laboratorium voor wateranalyse, dat op de datum van de inwerkingtreding van dit besluit erkend is volgens het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, is met toepassing van dit besluit erkend als een laboratorium in de discipline water, deeldomeinen afvalwater, oppervlaktewater, grondwater en drinkwater.
```

### flemish-vlarel-2010 p-6f92b5cdf415e47aba6a0218 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 6. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline lucht is met toepassing van dit besluit erkend als een laboratorium in de discipline lucht.
```

### flemish-vlarel-2010 p-b024633a541c1fd9497f19c4 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 7. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline bodem, deeldomein bodembescherming, is met toepassing van dit besluit erkend als een laboratorium in de discipline bodem, deeldomein bodembescherming.
```

### flemish-vlarel-2010 p-9da35cc98254fd7af4cc4ef6 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 8. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline geluid en trillingen, is met toepassing van dit besluit erkend als milieudeskundige in de discipline geluid en trillingen voor de deeldomeinen geluid en trillingen.
```

### flemish-vlarel-2010 p-f7303587a0275ae8a3cf6602 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 103/3. (vanaf 2013-05-03)
De personen aan wie de afdeling, bevoegd voor bodembeheer, in het kader van artikel 36, 6°, van het VLAREBO handtekeningsbevoegdheid heeft verleend voor de vereiste vijf jaar ervaring in het leiden van de bodemsanering en voor de vereiste drie jaar ervaring in het uitvoeren van bodemonderzoeken, krijgen van rechtswege uiterlijk tot 31 december 2017 de handtekeningsbevoegdheid, vermeld in artikel 53/4, § 2, tweede lid, van dit besluit, met behoud van de toepassing van artikel 53/4, § 3, van dit besluit.
```

### flemish-vlarel-2010 p-740f522dd82d6aab540b7dca (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 105. (vanaf 2013-05-03)
Dit besluit treedt in werking op 1 januari 2011.
```

### flemish-vlarel-2010 p-954b418dc41d212db7f2c850 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 30. (vanaf 2013-05-03)
De beslissing wordt binnen een termijn van veertien dagen, te rekenen vanaf de dag na de datum van de ondertekening van de beslissing, betekend door de bevoegde afdeling met een aangetekende brief of, als de aanvraag elektronisch werd ingediend, met een elektronisch bericht van het één-loket. Bij de betekening van de beslissing worden ook de beschikbare rechtsmiddelen, de bevoegde instanties die er kennis van nemen, alsook de te respecteren formaliteiten en termijnen vermeld.
(vanaf 2013-05-03)
Een erkend opleidingscentrum als vermeld in artikel 6, 4°, b), heeft in zijn werkplaats minstens de volgende toestellen, apparaten en didactische hulpmiddelen :
1° operationele stookketel-brandercombinaties, representatief voor de markt, die voldoende variatie bieden en de volgende kenmerken hebben :
a) verschillende merken en types;
b) verschillende bouwjaren;
c) verschillende stookketelvermogens en branderdebieten;
d) branders met en zonder olievoorverwarming;
e) mogelijkheid tot regeling van de trek in de schoorsteen;
f) mogelijkheid tot voeding van de brander via een eenpijps- en een tweepijpssysteem, en met verschillende soorten vloeibare brandstof.
Het aantal combinaties is in overeenstemming met het aantal leerlingen, op voorwaarde dat per groep van drie leerlingen die tegelijkertijd de opleiding beginnen, er minstens één combinatie is;
2° didactische panelen regeltechniek, met inbegrip van een weersafhankelijke regeling;
3° een didactisch paneel simulatie branderwerking;
4° een testbank voor sproeiers, met mogelijkheid tot het verwisselen van de sproeier en het regelen van de oliedruk;
5° een testbank voor transformatoren en ontsteking;
6° een testbank voor pompen;
7° een simulatiepaneel of de didactische uitvoering van een volledige centraleverwarmingsinstallatie met stookketel/brander, aquastaat, voorziening voor sanitair warm water, ruimteverwarming, kamerthermostaat, buitenvoeler, drie- en/of vierwegmengkraan;
8° doorsneden van stookketels en branders;
9° doorsneden van pompen;
```

### flemish-vlarel-2010 p-4033bf8fb1cf3f812aa1f3e3 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
- handgereedschap : sleutels, schroevendraaiers en tangen | X | X | X
- digitale thermometer met contactsonde of infraroodthermometer | X | X
```

### flemish-vlarel-2010 p-8addb2e4b3ce6dbcfaf589e7 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 103. (vanaf 2017-09-30)
```

### flemish-vlarel-2010 p-73fffb037c9368ea9134a624 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 1. Een MER-deskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline monumenten en landschappen en materiële goederen in het algemeen of in de discipline onroerend erfgoed en materiële goederen in het algemeen, is met toepassing van dit besluit erkend in de discipline landschap, bouwkundig erfgoed en archeologie waarbij de erkenning voor de deeldomeinen cultureel erfgoed en materiële goederen in het algemeen nu geldt als erkenning voor de deeldomeinen bouwkundig erfgoed en archeologie en de erkenning voor het deeldomein onroerend erfgoed nu geldt als erkenning voor het deeldomein bouwkundig erfgoed.
```

### holiday-illness-act-2023-07-17 p-07285b1e31ec79ee3ef1dbf7 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### holiday-illness-act-2023-07-17 p-cecfbf768664ea7e02bb2cce (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 31/2 ingevoegd, luidende:
"Art. 31/2. Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, § 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.".
```

### holiday-illness-act-2023-07-17 p-d039277dbb8ac7ede8c0d711 (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Art. 3. Artikel 6, § 1, 10°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vervangen bij de wet van 12 augustus 2000, wordt aangevuld met een punt c), luidende:
"c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;".
```

### holiday-illness-act-2023-07-17 p-13b3ee9b922644fe100e0683 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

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
Dossiernummer : 2023071708
Naar boven
Naar boven
```

### holiday-illness-act-2023-07-17 p-422a4e9c2d6aad2ddaeefb01 (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Titel
2023203842
17 JULI 2023. - Wet tot wijziging van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de wet van 8 april 1965 tot instelling van de arbeidsreglementen met betrekking tot de samenloop van jaarlijkse vakantie en arbeidsongeschiktheid
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 juli 2023
Nummer: 2023203842
bladzijde: 64172
Dossiernummer: 2023-07-17/08
Inwerkingtreding : 1 januari 2024
Deze tekst heeft de volgende teksten gewijzigd:
1965040816 1978070303
```

### holiday-illness-act-2023-07-17 p-f1513e3c877b59dd9a8f63b0 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Inhoudstafel
```

### holiday-illness-act-2023-07-17 p-98fad5db12597ff6fceb89fd (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 4. Artikel 14 van dezelfde wet, laatstelijk gewijzigd bij de wet van 7 oktober 2022, wordt aangevuld met een bepaling onder 3°, luidende:
"3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.".
```

### holiday-illness-act-2023-07-17 p-a11a4cc80c07e2a1b8a973d7 (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 5. Deze wet zal twee jaar na de inwerkingtreding ervan worden geëvalueerd door de Nationale Arbeidsraad. Die evaluatie zal aan de Kamer van volksvertegenwoordigers worden bezorgd.
```

### holiday-illness-act-2023-07-17 p-4fe06a836c213e4ab490f716 (cited by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 6. Deze wet treedt in werking op 1 januari 2024.
```

### holiday-illness-act-2023-07-17 p-59fde3d83431dcf34e4eb767 (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 55 3370/ (2022/2023): 001: Wetsontwerp. 002 en 003: Amendementen. 004: Verslag. 005: Tekst aangenomen door de commissie. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 13 juli 2023
```

### labour-act-1971 p-5b67f18852dfb00ca8b013dd (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 8.[1 De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen.]1
De Koning kan het verrichten van ondergrondse arbeid die niet in de mijnen, graverijen en groeven wordt verricht, aan jeugdige werknemers verbieden, of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-9b2d06475906bdde298fe879 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 9. Jeugdige werknemers mogen geen arbeid verrichten die hun krachten te boven gaat, hun gezondheid bedreigt of hun zedelijkheid in gevaar brengt. De Koning kan bepalen welke arbeid in elk geval als zodanig moet worden aangemerkt.
```

### labour-act-1971 p-c41018141022578d322ead46 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-a456173ae86363327de67984 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 7.15. [1 In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
Afdeling 2. _ Verbod om bepaalde arbeid te verrichten.
```

### labour-act-1971 p-436105e921b38c5a30d79880 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### night-work-royal-decree-1998-04-16 p-66a0821b79e6d5ac220c1e84 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Artikel 1. Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :
- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;
- werknemers die gewoonlijk beginnen te werken vanaf 5 uur.
HOOFDSTUK II. - Raadpleging van de werknemersvertegenwoordigers of van het personeel.
```

### night-work-royal-decree-1998-04-16 p-988c2690eb3002f5dc92a6ca (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38, § 3 van de arbeidswet van 16 maart 1971 en in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid moet over de volgende onderwerpen gaan :
- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;
- de nodige veiligheidsmaatregelen;
- de mogelijkheden inzake kinderopvang;
- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;
- het aantal betrokken werknemers.
```

### night-work-royal-decree-1998-04-16 p-36f808fff4d0282098e993f0 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 3.§ 1.[1 ...]1
§ 2. Het verslag van de raadplegingen, bedoeld in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid, wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comité waaronder de onderneming ressorteert.
----------
(1)<W 2026-05-18/10, art. 17, 002; Inwerkingtreding : 01-06-2026>
HOOFDSTUK III. - Slotbepalingen.
```

### night-work-royal-decree-1998-04-16 p-6b898e781db5cdaf0c3d6f18 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 5. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 16 april 1998.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### night-work-royal-decree-1998-04-16 p-714fd648e4145be2a77ab20b (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op artikel 38, § 3 en § 4, gewijzigd bij de wet van 17 februari 1997;
Gelet op de wet van 17 februari 1997 betreffende de nachtarbeid inzonderheid op artikel 9, § 4;
Gelet op het advies van de Nationale Arbeidsraad;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### night-work-royal-decree-1998-04-16 p-ae493a31d7f9a47cdba10281 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :3
```

### night-work-royal-decree-1998-04-16 p-b13f3efea3312362de601f3b (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 4. Dit besluit heeft uitwerking op 9 april 1998.
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### night-work-royal-decree-1998-04-16 p-13b88be30af551a8bca9f190 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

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
Dossiernummer : 1998041631
Naar boven
Naar boven
```

### night-work-royal-decree-1998-04-16 p-964bc07c133d2d6e3a366f69 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Titel
1998012225
16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid(NOTA : Raadpleging van vroegere versies vanaf 24-04-1998 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 24 april 1998
Nummer: 1998012225
bladzijde: 12651
Dossiernummer: 1998-04-16/31
Inwerkingtreding : 9 april 1998
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### night-work-royal-decree-1998-04-16 p-24d8e2e68e4f92c2cf31922c (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Inhoudstafel
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### labour-act-2026-05-18 p-a47df46bb34311e45e98aa51 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 15. Artikel 37 van dezelfde wet, vervangen bij de wet van 17 februari 1997, wordt opgeheven.
```

### labour-act-2026-05-18 p-bd70385da941a05e63650178 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 16. In artikel 38 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de paragrafen 1 en 2 worden vervangen als volgt:
"Art. 38. § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.";
2° in paragraaf 3 wordt het vierde lid opgeheven;
3° in paragraaf 5 worden de woorden "bepalingen van de § § 1 en 2, of van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen" vervangen door de woorden "bepalingen van de paragrafen 1 en 2".
Onderafdeling 2. - Wijziging van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid
```

### labour-act-2026-05-18 p-43240e3432cbc9d42acc975e (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 17. In artikel 3 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid wordt paragraaf 1 opgeheven.
Onderafdeling 3. - Wijzigingen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (context by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (cited by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (context by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (cited by lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (context by lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### rsz-royal-decree-1969 p-0189465e4133c72be59aba2c (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 33.(§ 1. De Rijksdienst voor sociale zekerheid kent aan iedere bijdrageplichtige werkgever een inschrijvingsnummer toe dat hem wordt meegedeeld binnen acht dagen volgend op de verzending van de ter post aangetekende aanvraag.) <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
(§ 2.) De werkgever bezorgt het in artikel 21 van de wet bedoelde aangifteformulier aan de Rijksdienst voor maatschappelijke zekerheid uiterlijk de laatste dag van de maand na elk kalenderkwartaal, waarop de aangifte betrekking heeft. <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
De erkende sociale secretariaten van werkgevers beschikken over een termijn van [1 veertien]1 werkdagen te rekenen van het verstrijken van de in het eerste lid bepaalde termijn om de Rijksdienst voor maatschappelijke zekerheid de aangiften van hun aangeslotenen te doen geworden. ([2 De Federale Overheidsdienst Beleid en Ondersteuning]2 beschikt over eenzelfde termijn van [1 veertien]1 werkdagen om de Rijksdienst voor maatschappelijke zekerheid de aangifte betreffende het door zijn bemiddeling betaalde overheidspersoneel, te doen geworden.) <KB 5-02-1979, art. 1>
De werkgever moet (vijf jaar) lang een afschrift van zijn aangiften bewaren. <KB 1996-12-20/31, art. 2, 067; Inwerkingtreding : 01-07-1996>
(De werkgever moet de Rijksdienst voor sociale zekerheid inlichten overeenkomstig artikel 21bis van de wet uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld.) <KB 2000-07-20/47, art. 1, 093; Inwerkingtreding : 01-10-2000>
----------
(1)<KB 2012-07-02/01, art. 1, 156; Inwerkingtreding : 01-06-2012>
(2)<KB 2026-04-14/05, art. 4, 259; Inwerkingtreding : 02-05-2026>
```

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 34.Het bedrag van de bijdragen is door de werkgever aan de Rijksdienst voor maatschappelijke zekerheid verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december.
[1 [4 De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal.]4 Voor het eerste, tweede en derde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde verschuldigde voorschot gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. Voor het vierde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde te betalen voorschot gelijk aan respectievelijk, 30, 35 en 15 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. [3 [4 Als de bedoelde werkgever geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of de werkgever geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of de betrokken werkgever geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4,]4 is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand. Deze som van 450 euro]3 is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels moeten worden meegedeeld. Wanneer het bedrag van de percentages berekend ten aanzien van de verschuldigde bijdrage van het overeenstemmende kwartaal van het vorige kalenderjaar, het bedrag van de percentages van de vermoedelijke bijdragen van het lopende kwartaal overschrijdt, kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen, onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is.]1
(Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken de bedragen van [1 [5 4.000,00]5 euro]1 en [3 450 euro]3, bedoeld bij het vorige lid, aanpassen. De nieuwe, aldus vastgestelde bedragen, worden in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.) [5 Het bedrag van de voorschotten bedoeld in de voorgaande leden wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]5 <KB 1994-07-25/39, art. 1, 056; Inwerkingtreding : 01-10-1994>
(Vierde lid opgeheven) <KB 2005-10-14/39, art. 1, 125; Inwerkingtreding : 01-10-2005>
(lid opgeheven) <KB 1993-01-25/31, art. 1, 048; Inwerkingtreding : 01-01-1993>
De bijdragen die voor het verstreken kwartaal verschuldigd zijn, alsook het saldo van die bijdragen, wanneer het een bij het tweede lid beoogde werkgever betreft, dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald [7 , of, als de werkgever een provinciaal of plaatselijk bestuur is, voor wie de betaling van het saldo via automatische inning wordt geregeld, uiterlijk de laatste dag van de tweede maand na dit kwartaal]7.
De erkende sociale secretariaten van werkgevers beschikken over een termijn van zes werkdagen, te rekenen van het verstrijken van de bij het tweede lid beoogde termijnen, en van [2 veertien]2 werkdagen, te rekenen van het verstrijken van [1 de bij het vierde lid beoogde termijnen, om de Rijksdienst]1 voor maatschappelijke zekerheid de bijdragen te doen geworden die zij binnen die termijnen van hun aangeslotenen hebben bekomen.
[6 De erkende sociale secretariaten beschikken over een termijn tot 24 april 2020 om de bijdragen die zij van hun aangeslotenen hebben ontvangen voor het derde voorschot voor het eerste kwartaal 2020 van hun aangeslotenen hebben ontvangen, aan de Rijksdienst voor Sociale Zekerheid door te storten.]6
----------
(1)<KB 2010-01-22/02, art. 1, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-07-02/01, art. 2, 156; Inwerkingtreding : 01-06-2012>
(3)<KB 2013-03-20/06, art. 1, 158; Inwerkingtreding : 01-04-2013>
(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>
(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>
(6)<KB 2020-04-09/09, art. 1, 209; Inwerkingtreding : 20-03-2020>
(7)<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>
```

### rsz-royal-decree-1969 p-8f327d75a41e1d939a376f21 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 34bis.[1 § 1. In afwijking van artikel 34, is de werkgever, die ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde [2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
§ 2. De werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf, die procentuele voorschotten verschuldigd is in toepassing van artikel 34, is bovenop deze procentuele voorschotten gehouden een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
[3 § 2/1. Het bedrag van de voorschotten bedoeld in de voorgaande paragrafen wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]3
§ 3. Indien betalingen worden ontvangen zowel in het kader van procentuele als van forfaitaire voorschotten, worden deze prioritair toegerekend op de procentuele voorschotten.]1
----------
(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>
(3)<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>
```

### wellbeing-at-work-code-2017 p-b86184b8f8d5e1edc8249485 (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-52. De toepassing van de technieken bedoeld in dit hoofdstuk doet geen afbreuk aan de toepassing van de andere bepalingen van deze titel, tenzij er in hoofdstuk X van deze titel specifieke bepalingen zijn vastgesteld.
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-fff5aa897918b53ab0eca300 (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-62.[1 Tijdens de werken worden dagelijks metingen van de concentratie aan asbestvezels in de omgevingslucht uitgevoerd, volgens de bepalingen van de bijlage VI.3-4, 1.B, alsook de andere metingen vermeld in deze bijlage.
Wanneer de werken uitgevoerd worden bij een werkgever, stelt de werkgever-opdrachtgever het [2 laboratorium of de laboratoria bedoeld in artikel VI.3-18]2 voor deze metingen aan. Voorafgaand aan deze aanstelling wordt advies aan het Comit� gevraagd. De werkgever die de sloop- en verwijderingswerken zal uitvoeren kan de werken niet beginnen indien de werkgever-opdrachtgever geen laboratorium heeft aangesteld.]1
----------
(1)<KB 2023-02-12/02, art. 12, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 31, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-664fcdd9241fe12fd83e120d (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-72. [1 De organisator van de basisopleiding en de bijscholing bedoeld in deze afdeling stelt een jaarverslag op van zijn activiteiten aan de hand van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld, en maakt dit over aan de algemene directie HUA ten laatste op 1 maart van het jaar dat volgt op dat waarop het betrekking heeft.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK XI. [1 - Aanpassingen aan de stand van de techniek]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e13fc2b194c1e38eafd1c97 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-73. [1 Indien een nieuwe methode of werkwijze een beter resultaat waarborgt en de bescherming van de werknemer bij toepassing ervan gelijkwaardig of beter is en deze methode niet conform is met ��n of meerdere bepalingen in deze titel, kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW.
In dat geval legt de werkgever die de werken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW:
1� een gedetailleerde beschrijving van de nieuwe methode of werkwijze, gebruikte installaties en werktuigen, en de structuren/materialen waarop deze zal toegepast worden;
2� een lijst van de bepalingen waarvan wordt afgeweken;
3� een motivering die aantoont dat deze nieuwe methode een beter resultaat waarborgt en minstens een equivalent beschermingsniveau garandeert;
4� een werkplan.
De leidend ambtenaar TWW kan de werkgever vragen om een voorstel voor een proefwerf waar de nieuwe methode zal worden uitgevoerd en gevalideerd, in de aanwezigheid van een met het toezicht belaste ambtenaar. Na uitvoering van de proefwerf wordt de validering van de methode voorgelegd aan de leidend ambtenaar TWW.
Nadat de goedkeuring bedoeld in het tweede lid, werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring wordt uitsluitend verleend aan de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd of, indien uitdrukkelijk vermeld, voor andere werven van dezelfde onderneming.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
TITEL 4. [1 - Specifieke bepalingen voor asbestverwijderaars]1
----------
(1)<KB 2025-12-19/29, art. 38, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK I. [1 - Erkenning van ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren waarbij belangrijke hoeveelheden asbest kunnen vrijkomen]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
Afdeling 1. [1 - Algemene bepalingen en definities]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8662a5687d6e965715d351ce (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.4-1.Voor de toepassing van [1 dit hoofdstuk]1 wordt verstaan onder :
1� de aanvrager : elke onderneming [1 ...]1, die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;
2� sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;
3� soorten technieken voor sloop- of asbestverwijderingswerken : de technieken voor sloop - of asbestverwijderingswerken bedoeld in titel 3 van dit boek.
----------
(1)<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover?
Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard.
Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden. Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen.
Voor herstel ‑ of onderhoudswerkzaamheden waarbij verwacht wordt dat, ondanks preventieve technische maatregelen, de grenswaarde kan worden overschreden, bepaalt titel 3 dat wanneer de werkzaamheden in een afgesloten ruimte plaatsvinden, deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie. Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering: voor deze laatste wordt in titel 3 een uitgebreider en technisch specifieker kader vastgelegd. Natuurlijk kan dit kader ook worden toegepast in het kader van herstel ‑ of onderhoudswerken.
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk?
Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan. Als meerdere ondernemingen, erkend en/of opgenomen in de lijst, op eenzelfde werf werkzaam zijn (in om het even welke samenwerkingsvorm), moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten.
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?
Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet). Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn.
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23?
Het antwoord op deze vraag is ja, in zoverre deze werken betrekking hebben op plaatsen waar werknemers, worden of kunnen worden blootgesteld aan asbest.
Immers voor wat sloop en verwijderingswerken betreft, (waarbij belangrijke hoeveelheden asbest kunnen vrijkomen) stelt artikel 6bis van de welzijnswet in samenhang met artikel VI.3-50 van de Codex dat deze ondernemingen moeten erkend zijn overeenkomstig hoofdstuk I van titel 4 van boek VI en waarbij het toepassingsgebied van titel 3 inzake asbest eveneens van toepassing gemaakt wordt op erkende en op de in de lijst opgenomen ‘ondernemingen’, onafgezien of deze ondernemingen ressorteren onder het reguliere toepassingsgebied van werkgevers, die werknemers tewerkstellen.
Hetzelfde geldt voor ondernemingen die eenvoudige handelingen toepassen: uit art. VI.3-50, tweede lid, en het toepassingsgebied het toepassingsgebied van titel 3 van boek VI volgt dat een zelfstandig verwijderaar die eenvoudige handelingen toepast op de desbetreffende lijst zal moeten zijn opgenomen, wil de zelfstandig aannemer deze werken uitvoeren op plaatsen waar werknemers worden of kunnen worden blootgesteld.
Hierbij is het van belang dat deze mogelijke blootstelling van werknemers, niet alleen betrekking heeft op de werknemers, die zich simultaan op de arbeidsplaats zouden kunnen bevinden op het moment van de verwijderingswerken, doch ook op werknemers die na de verwijderingswerken, werkzaamheden zouden verrichten
Dit gebeurt in uitvoering van artikel 15 van Richtlijn (EU) 2023/2668, dat ondernemingen – ongeacht of zij personeel hebben – verplicht om vóór de start van sloop- of asbestverwijderingswerkzaamheden een vergunning van de bevoegde autoriteit te verkrijgen.
Enkele voorbeelden ter illustratie:
Een zelfstandig verwijderaar, die bij een particulier een asbesthoudend dak verwijdert, waarna eveneens een zelfstandig dakwerker, zonder tussenkomst van personeel, een nieuw dak legt: opname van de zelfstandig verwijderaar eenvoudige handelingen op de lijst is niet verplicht.
De dakwerken werden uitgevoerd door dezelfde zelfstandige verwijderaar, doch bijgestaan door één of meerdere van zijn werknemers: verplichte opname op de lijst en moet zich uiteraard ook strikt aan de bepalingen van titel 3 van boek VI houden.
Diezelfde verwijderaar gaat de stal van een zelfstandige landbouwer zonder personeel in dienst verwijderen, waarna een nieuw dak wordt gelegd, waarvoor beroep gedaan wordt op 3 onderscheiden aannemers voor respectievelijk het dak-, zink- en schrijnwerk, waarbij het werk telkens door ploegen van 2 werknemers worden uitgevoerd: verplichte opname op de lijst.
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog werknemers op de werf zullen komen?
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### wellbeing-at-work-code-2017 p-72c493d192676a8f37e35596 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.1-5. [1 Onverminderd de artikelen I.2-16 tot I.2-21, draagt de werkgever er zorg voor dat de werknemers en het Comit� informatie en een passende opleiding ontvangen inzake de musculoskeletale risico's op het werk, in het bijzonder betreffende:
1� de aard van de risico's en de biomechanische en andere risicofactoren zoals bedoeld in artikel VIII.1-1, evenals de mogelijke gevolgen voor de gezondheid, zoals MSA;
2� de getroffen preventiemaatregelen en de passende werkmethodes, evenals de wijze waarop deze worden toegepast;
3� de rol van de hi�rarchische lijn bij de toepassing en opvolging van de preventiemaatregelen;
4� het gezondheidstoezicht;
5� de werkwijze voor de opsporing en de melding van MSA of andere gezondheidsproblemen die door musculoskeletale risico's op het werk worden veroorzaakt.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
Hoofdstuk III. [1 Gezondheidstoezicht]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-89e860f50072edaff5d037cc (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.1-6. [1 De werkgever neemt de nodige maatregelen om de werknemers die worden blootgesteld aan musculoskeletale risico's op het werk zoals bedoeld in artikel I.4-1, � 2, 3�, b) te onderwerpen aan een passend gezondheidstoezicht.
Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
TITEL 2. - BEELDSCHERMEN
Art.VIII.2-1 . � 1. Deze titel is van toepassing op de werkposten uitgerust met beeldschermen.
� 2. Deze titel is niet van toepassing op :
1� bestuurdersplaatsen op voertuigen of machines;
2� computersystemen in transportmiddelen;
3� computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;
4� zogenaamde "draagbare" systemen die niet aanhoudend worden gebruikt op een werkpost;
5� rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;
6� conventionele schrijfmachines met leesvenster.
```

### wellbeing-at-work-code-2017 p-6cb14f4490bac2715001a47c (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.2-2. Voor de toepassing van deze titel wordt verstaan onder :
a) beeldscherm: een alfanumeriek of grafisch scherm, ongeacht het gebruikte afbeeldingsproc�d�;
b) beeldschermwerkpost: het geheel dat bestaat uit beeldschermapparatuur, in voorkomend geval voorzien van een toetsenbord of voorziening voor gegevensinvoer of de interface mens/machine bepalende programmatuur, facultatieve accessoires, nevenapparatuur met inbegrip van de schijveneenheid, een telefoon, een modem, een printer, een documenthouder, een stoel en een werktafel of werkvlak, alsmede de onmiddellijke werkomgeving.
```

### wellbeing-at-work-code-2017 p-8be02572c2c98692724073dd (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.2-4.� 1. Onverminderd de bepalingen van artikel I.2-21 moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd.
� 2.Onverminderd de bepalingen van artikel I.2-16 moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-511390b734f4f1704d5754d1 (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.2-5.Voor de werknemers die gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur, moet de werkgever ervoor waken dat de volgende maatregelen worden genomen :
1� indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3, � 2 blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;
2� als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt, moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt. De kosten van dit speciale middel vallen ten laste van de werkgever.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art.VIII.2-6 . De werkgever neemt passende maatregelen opdat de beeldschermwerkposten voldoen aan de minimumvoorschriften in bijlage VIII.2-1.
TITEL 3. - MANUEEL HANTEREN VAN LASTEN
```

### wellbeing-at-work-code-2017 p-775b658c9ba44fef40be8e37 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.3-1. Voor de toepassing van deze titel wordt onder manueel hanteren van lasten verstaan, elke handeling waarbij een last door ��n of meer werknemers wordt vervoerd of ondersteund, zoals het optillen, neerzetten, duwen, trekken, dragen of verplaatsen van een last, en die vanwege de kenmerken ervan of ergonomisch ongunstige omstandigheden risico's inhoudt voor de werknemers, met name voor rugletsels.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-f3e254fba98cf7a5d521d06f (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-8. Vooraleer de stagiair te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling van deze dienst en na advies van het Comit�, de nodige maatregelen inzake onthaal en begeleiding van de stagiairs, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om ervoor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
HOOFDSTUK III. - Specifieke tariefregeling
```

### wellbeing-at-work-code-2017 p-19c4a649fecb531e4f72e8ba (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-9. De werkgever die een beroep doet op de externe dienst van de onderwijsinstelling is voor de uitvoering van het gezondheidstoezicht jaarlijks een bijdrage verschuldigd van 61,13 euro vermenigvuldigd met het aantal stagiairs.
Het aantal stagiairs dat in aanmerking moet genomen worden voor de berekening van de bijdrage in het eerste lid stemt overeen met het aantal stagiairs ingeschreven op de lijsten van werknemers die aan het gezondheidstoezicht onderworpen zijn, bedoeld in artikel I.4-5, � 1, 2�.
De bijdrage bedoeld in het eerste lid wordt ge�ndexeerd, overeenkomstig de bepalingen van artikel II.3-20.
HOOFDSTUK IV. - Voorwaarden waaronder de onderwijsinstelling belast kan worden met de verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-9f40e9dfdd82da0f12255ee2 (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-10. Indien de kandidaat-stagiair in de onderwijsinstelling een activiteit uitvoert die gelijkaardig is aan de arbeid die hij zal uitvoeren bij de werkgever, is de onderwijsinstelling belast met de volgende opdrachten :
1� zij voert de risicoanalyse bedoeld in artikel X.3-3 uit voor de activiteiten verricht in de onderwijsinstelling;
2� zij stelt in toepassing van artikel X.3-3 de preventiemaatregelen vast die van toepassing zijn in de onderwijsinstelling;
3� zij stelt de werkgever in kennis van de resultaten van de risicoanalyse en van de toe te passen preventiemaatregelen.
Wanneer de kandidaat-stagiairs gelijkaardige activiteiten verrichten als de werknemers van de onderwijsinstelling en voor zover er voor deze werknemers een risicoanalyse werd uitgevoerd overeenkomstig artikel I.2-6, blijft de in het eerste lid, 1� bedoelde risicoanalyse beperkt tot een aanvulling van deze risicoanalyse met de gegevens die in toepassing van artikel X.3-3 specifiek zijn voor de jongeren op het werk.
In dat geval worden de preventiemaatregelen die vastgesteld werden voor de werknemers van de onderwijsinstelling aangevuld met de preventiemaatregelen die specifiek zijn voor de jongeren op het werk, om te beantwoorden aan de verplichting bedoeld in het eerste lid, 2�.
Voor het uitoefenen van de in het eerste lid bedoelde verplichtingen doet de onderwijsinstelling een beroep op de interne of externe dienst van de onderwijsinstelling.
```

### wellbeing-at-work-code-2017 p-06fad1d9b98f1f8943e2126a (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. II.3-20. De forfaitaire minimumbijdragen worden gekoppeld aan het indexcijfer van de consumptieprijzen overeenkomstig de beginselen bepaald door de artikelen 2, 4, 5 en 6, 1� van de wet van 1 maart 1977 houdende inrichting van een stelsel waarbij sommige uitgaven in de overheidssector aan het indexcijfer van de consumptieprijzen van het Rijk worden gekoppeld.
```

### wellbeing-at-work-code-2017 p-ed3a2f92096baed1c8e8220e (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Artikel 4 van dezelfde wet, aangevuld met artikel 18, � 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van het concurrentievermogen, voorziet dat enkel de gezuiverde gezondheidsindex in aanmerking mag worden genomen voor de sociale prestaties.
De basisspilindex bedraagt 101,02.
De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex.
```

### wellbeing-at-work-code-2017 p-cdebd53359d222a75ba26592 (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. II.3-21.De werkgever stelt de externe dienst schriftelijk in gebreke indien deze dienst de prestaties bedoeld in artikel II.3-16 niet heeft uitgevoerd. Indien de externe dienst kennelijk in gebreke blijft om zijn prestaties alsnog uit te voeren, is de werkgever de forfaitaire minimumbijdrage bedoeld in artikel II.3-15 niet verschuldigd.
Een afschrift van de ingebrekestelling wordt voorgelegd aan het adviescomit� bedoeld in artikel II.3-22, volgens de modaliteiten bepaald in het [1 kwaliteitssysteem]1 van de externe dienst.
----------
(1)<KB 2024-05-12/20, art. 56, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. - De organisatie van de externe dienst
```

### wellbeing-at-work-code-2017 p-b22f32fe7feb1573585ff89a (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-5. Vooraleer een stagiair te werk te stellen op een werkpost of aan een activiteit waarvoor een type van gezondheidstoezicht noodzakelijk is, verstrekt de werkgever aan de stagiair en aan de onderwijsinstelling waar deze stagiair is ingeschreven, een document dat informatie bevat betreffende :
1� de beschrijving van de werkpost of de activiteit die een passend gezondheidstoezicht vereist;
2� alle toe te passen preventiemaatregelen;
3� de aard van het risico dat een specifiek gezondheidstoezicht vereist;
4� de verplichtingen die de stagiair moet naleven in verband met de risico's eigen aan de werkpost of de activiteit;
5� in voorkomend geval, de aangepaste opleiding met het oog op de toepassing van de preventiemaatregelen.
Dit document wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
```

### wellbeing-at-work-code-2017 p-358d534f264d2e6bf245f868 (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-6.� 1. Wanneer uit de risicoanalyse blijkt dat de stagiair wordt tewerkgesteld aan een activiteit waarvoor een type van gezondheidstoezicht van toepassing is, zorgt de werkgever ervoor dat dit type van gezondheidstoezicht wordt uitgevoerd.
Bovendien onderwerpt hij de stagiair, in voorkomend geval, aan de inentingen of aan de dosimetrische controle, indien de stagiair, rekening houdend met het verbod bedoeld in artikel X.3-8, wordt blootgesteld aan ioniserende stralingen.
Elk type van gezondheidstoezicht wordt uitgevoerd door het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst van de werkgever.
� 2. In afwijking van � 1, derde lid, kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de [1 preventieadviseur-arbeidsarts]1 van de interne of externe dienst van de onderwijsinstelling.
Een exemplaar van het formulier voor de gezondheidsbeoordeling afgeleverd door deze [1 preventieadviseur-arbeidsarts]1, wordt aan de onderwijsinstelling bezorgd.
De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-95b2f096b9bad2d70f6c0a5b (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-7.� 1. De eerste werkgever bij wie de stagiair wordt tewerkgesteld voor zijn allereerste stage, zorgt ervoor dat de stagiair waarop een type van gezondheidstoezicht van toepassing is, de voorafgaande gezondheidsbeoordeling ondergaat, voordat hij hem belast met de arbeid.
Bij elke opeenvolgende stage wordt de voorafgaande gezondheidsbeoordeling enkel herhaald, indien de stagiair wordt blootgesteld aan een nieuw risico waarvoor er nog geen gezondheidsbeoordeling is gebeurd.
Indien een stage een duurtijd heeft van meer dan zes maanden en indien de stagiair tijdens deze stage wordt blootgesteld aan de risico's die voorkomen in bijlage X.3-1, kan de [1 preventieadviseur-arbeidsarts]1 beslissen dat de voorafgaande gezondheidsbeoordeling wordt aangevuld met een periodieke gezondheidsbeoordeling.
Het bewijs dat de stagiair werd onderworpen aan de voorafgaande gezondheidsbeoordeling en, in voorkomend geval, aan een periodieke gezondheidsbeoordeling wordt geleverd door het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, dat de stagiair ter beschikking moet houden van elke nieuwe werkgever bij wie hij nadien zal worden tewerkgesteld.
� 2. De voorafgaande gezondheidsbeoordeling, bedoeld in � 1, eerste lid, is niet verplicht wanneer een stagiair :
1� ofwel jonger is dan 18 jaar en uit de resultaten van de risicoanalyse is gebleken dat elk type van gezondheidstoezicht overbodig is;
2� ofwel een activiteit verricht die er hoofdzakelijk in bestaat met een beeldscherm te werken.
De in het eerste lid bedoelde vrijstelling is enkel mogelijk wanneer de stagiair bedoeld in het eerste lid, 1� of 2�, beschikt over een attest dat bewijst dat hij minder dan vijf jaar geleden werd onderworpen aan het medisch schooltoezicht, in het kader van de van kracht zijnde onderwijsreglementering.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.3-12. � 1. De werkgever zorgt voor passend gezondheidstoezicht op de jongeren op het werk, overeenkomstig de bepalingen van boek I, titel 4 en staat in voor de kosten ervan.
� 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27 :
1� de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leeftijd van 18 jaar nog niet bereikt hebben;
2� de jongeren op het werk die nachtarbeid verrichten;
3� de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de agentia en proc�d�s of tewerkgesteld worden aan de werkzaamheden of op de plaatsen waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheidsboordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
� 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studenten bedoeld in artikel X.3-2, 1�, d) betreft, in werking op de datum bepaald door de Koning.
TITEL 4. - STAGIAIRS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-2. Voor de toepassing van deze titel wordt verstaan onder :
1� stagiair : elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring;
2� werkgever : de werkgever die de stagiair tewerkstelt;
3� onderwijsinstelling : elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2, � 1, tweede lid, 1�, b) van de wet;
4� passend gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 1;
5� specifiek gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 2;
6� type van gezondheidstoezicht : het passend gezondheidstoezicht of het specifiek gezondheidstoezicht.
HOOFDSTUK II. - Verplichtingen van de werkgever inzake risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-bd4825aaf65539e0a5f36c5b (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.3-26. � 1. Het asbestgehalte in de lucht wordt ten minste maandelijks gemeten en telkens wanneer zich een technische wijziging voordoet.
Deze meetfrequentie kan verminderd worden tot ��nmaal om de drie maanden wanneer beide volgende voorwaarden vervuld zijn :
1� de situatie op de arbeidsplaats zich niet wezenlijk wijzigt;
2� de resultaten van de twee vorige metingen niet hoger liggen dan de helft van de grenswaarde voor asbestvezels.
� 2. Wanneer groepen werknemers op dezelfde plaats identieke of gelijkaardige taken uitvoeren en hun gezondheid derhalve aan hetzelfde risico wordt blootgesteld, mag de monsterneming groepsgewijze worden verricht en mogen de resultaten van individuele monsternemingen derhalve worden ge�xtrapoleerd naar de individuen van die groep.
HOOFDSTUK VII. - Algemene maatregelen bij blootstelling aan asbest
Afdeling 1. - Melding
```

### wellbeing-at-work-code-2017 p-41b2119d0d8d65b66f98d5fd (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.3-27.[1 � 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
� 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initi�le melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
� 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
� 4. Voor de meldingen bedoeld in � 1, � 2, eerste lid en � 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a6dccb877eb938803f29b85c (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.3-28.[1 � 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, � 1, eerste lid, � 2, eerste lid en � 3, raadpleegt de werkgever zijn Comit� en de betrokken werknemers.
� 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1� de preventieadviseur-arbeidsarts;
2� de preventieadviseur arbeidsveiligheid;
3� het Comit�, opgericht in zijn onderneming.]1
----------
(1)<KB 2025-12-19/29, art. 18, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. - Register
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c033d484843fbeb0de0a350c (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 16. In artikel VI.3-25 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden de woorden "4.4 van de norm NBN T96-102" vervangen door de woorden "7.2 van de norm NBN ISO 14966:2021";
2° het artikel wordt aangevuld met een lid, luidende:
"In afwijking van het tweede lid, mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102. In dat geval wordt de duur van de afzonderlijke monsternemingen eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt 4.4 van deze norm.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-9a723a8595af7de13e4cb034 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 17. Artikel VI.3-27 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-27.- § 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
§ 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initiële melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
§ 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
§ 4. Voor de meldingen bedoeld in § 1, § 2, eerste lid en § 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-9126bfae06f532f812220500 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 18. Artikel VI.3-28 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-28.- § 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, § 1, eerste lid, § 2, eerste lid en § 3, raadpleegt de werkgever zijn Comité en de betrokken werknemers.
§ 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1° de preventieadviseur-arbeidsarts;
2° de preventieadviseur arbeidsveiligheid;
3° het Comité, opgericht in zijn onderneming.".
```

### wellbeing-at-work-code-2017 p-978a7f39c401646ab7c828c8 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.4-3.Enkel de ondernemingen erkend volgens de bepalingen van [2 dit hoofdstuk]2 mogen de benaming "Onderneming voor asbestverwijdering erkend door de [1 FOD Werkgelegenheid]1" dragen en sloop- of verwijderingswerkzaamheden [2 ...]2 verrichten.
[2 ...]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 42, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Erkenningsvoorwaarden]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-255f3e3cc540e047213b6c92 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.4-4.[1 Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden]1 :
1� [1 een onderneming zijn, opgericht]1 in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� het bewijs leveren dat hij een kwaliteitsborgingsysteem toepast dat voldoet aan de volgende voorwaarden :
a) beantwoorden aan de bepalingen vermeld in bijlage VI.4-1;
b) en gecertificeerd zijn door :
- een instelling, geaccrediteerd volgens de norm NBN EN ISO/IEC 17021 overeenkomstig boek VIII, titel 2 van het Wetboek van economisch recht van 28 februari 2013,
- of een instelling, geaccrediteerd door een instelling die medeondertekenaar is van de akkoorden van wederzijdse erkenning van de "European Cooperation for Accredition" voor de sector "kwaliteitsmanagementsystemen".
Het in het eerste lid bedoelde bewijs wordt geleverd door een certificaat, afgeleverd door een in het eerste lid, b), bedoelde geaccrediteerde certificatie-instelling;
3� aantonen over de technische en organisatorische onderlegdheid te beschikken om, wat betreft de gekozen soorten technieken voor sloop- of asbestverwijderingswerken [1 vermeld in de aanvraag]1, het referentieel te kunnen naleven bedoeld in bijlage VI.4-2;
4� [1 zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur, of indien de rechtspositie van deze personen eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die in de aanvraag werden vermeld;]1
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
[1 7� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen de personen bedoeld in 4� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
8� indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7� inzetten, waarbij de opleiding van minstens ��n persoon moet beantwoorden aan de opleiding voor werfleider, bedoeld in artikel VI.3-68, � 1;
9� indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;
10� geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;
11� indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;
12� de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28.]1
----------
(1)<KB 2025-12-19/29, art. 43, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-1cd3cdbc6e3098192a3d1c97 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Afdeling 3. [1 - Erkenningsprocedure]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### fps-asbestos-amendment-guidance p-709125ebd270c58bde7f4280 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Aanpassing van de asbestregelgeving
Gepubliceerd op
30 december 2025
in
Theme
Welzijn op het werk
Het Koninklijk besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest werd op 30 december 2025 gepubliceerd in het Belgisch Staatsblad.
Dit KB zet de bepalingen van Richtlijn (EU) 2023/2668 tot wijziging van Richtlijn 2009/148/EG betreffende de bescherming van werknemers tegen de risico’s van blootstelling aan asbest op het werk, om in nationaal recht.
De belangrijkste wijzigingen zijn de stapsgewijze verlaging van de grenswaarde voor beroepsmatige blootstelling voor asbest en de verandering van de meettechniek:
De huidige beroepsblootstellingsgrenswaarde wordt in eerste instantie verlaagd naar 0,01 vezel per cm³;
Vanaf 21 december 2029 wordt deze verder verlaagd naar 0,002 vezel per cm³;
Vanaf 21 december 2027 worden metingen uitsluitend uitgevoerd aan de hand van elektronenmicroscopie, een meer performante techniek dan de momenteel gebruikte lichtmicroscopie.
De invoering van deze nieuwe grenswaarden en meetmethode vereiste verdere aanpassingen in de regelgeving, onder meer rond persoonlijke beschermingsmiddelen en meet-technische aspecten.
Naast deze wijzigingen zijn ook andere onderdelen van de regelgeving aangepast:
Er worden kwaliteitsvereisten ingevoerd voor inventariseerders, en bij het beheer van aanwezig asbest wordt expliciet benadrukt dat verwijdering prioriteit krijgt.
De meldingsprocedure voor werken wordt verder uitgewerkt, met gebruik van een online formulier.
Voor opleidingen wordt de focus op de kenmerken van het beroep expliciet vermeld, en organisatoren van opleidingen voor asbestverwijderaars worden opgenomen in een lijst op de FOD-website, mits ze voldoen aan voorwaarden i.v.m. inhoud, infrastructuur en expertise van de opleiders.
Ook ondernemingen die eenvoudige handelingen uitvoeren, worden opgenomen in een overzichtslijst op de FOD-website. De praktische aanbevelingen voor gezondheidstoezicht worden uitgebreid, onder meer met aanvullende asbestgerelateerde ziekten.
Tot slot voorziet een nieuw hoofdstuk ‘Aanpassing aan de stand van de techniek’ in de mogelijkheid om nieuwe, betere en eenvoudigere werkwijzen toe te kunnen passen, ook wanneer die (nog) niet volledig in de huidige regels passen, mits ze eerst grondig gevalideerd worden, bijvoorbeeld via een proefwerf.
Het KB trad in werking op 22 december 2025. Lees de volledige tekst van het KB op de website van het Belgisch Staatsblad.
```

### fps-asbestos-amendment-guidance p-9bc77f7408d24f10ad4a7288 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
De regelgevende teksten inzake asbest en de toelichting hierover op de website zullen zo snel mogelijk worden aangepast.
Om de implementering van deze regelgeving te faciliteren, heeft de Europese Commissie nieuwe richtsnoeren gepubliceerd. De tekst van de richtsnoeren kan geraadpleegd worden via de volgende link: Guidelines for managing asbestos related health and safety risks at work .
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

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
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

