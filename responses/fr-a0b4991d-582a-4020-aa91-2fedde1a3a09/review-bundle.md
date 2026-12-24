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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 }
]
```

## lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17

- inputSha256: `79a574a314cc610b1330fdf59848422bcd99b81857bde59e0429bf987b783443`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-de6bbf06a80c74fe81ddaa29 (context), flemish-soil-decree-2006/p-f9de2e42bd7975cfad06ed3b (cited), flemish-soil-decree-2006/p-1cae5b4346306e9a63ed4371 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17","kind":"obligation","title":"Soil Decree art. 7, § 1, first sentence (version from 23 February 2017): each municipality manages an inventory of the risk land situated on its territory","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f9de2e42bd7975cfad06ed3b","versionId":"1256764","versionStart":"2017-02-23","quote":"§ 1. Elke gemeente beheert een inventaris van de risicogronden die op haar grondgebied gelegen zijn."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"}],"actor":{"text":"Each municipality (gemeente) in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Manages an inventory of the risk land (land on which a risk installation is or was established, art. 2, 13°) situated on its territory.","evidenceIds":["e1","e2"]},"limitations":["Related rules not asserted here: the provincial deputation's duty to supply data on first request (art. 7, § 1, second sentence) is stated in lk-559556db-805e-4e65-980d-3c3041ca8258; § 2 (the municipality sends OVAM an extract without delay when land is added to or removed from the inventory, and OVAM enters it in the land information register) and § 3 (the Flemish Government sets rules on management and access and may add non-risk land) are separate rules; the implementing VLAREBO rules were not read here.","Version: art. 7 Codex version 1256764 (from 23 February 2017, no end date); no future version archived. Publisher dates are not a verified effective period.","Construction relevance: a duty of municipalities; no duty on a construction company. The inventory feeds the land information register that soil certificates draw on.","LR5 improvement 2026-12-16: split from the compound record lk-5b6da384-b538-41f2-9d98-b40f09410854, which blind Opus initial review run-lr5-opus-w17-77f3-b (package lp-77f381bf5224164c7432b2e9) found to join two duties of different actors (municipality and provincial deputation). Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5b6da384-b538-41f2-9d98-b40f09410854","evidenceIds":["e1"],"note":"Atomic successor: the municipal inventory of risk land (art. 7, § 1, first sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2239b610-2796-49e6-8b7c-f04f09e9e70b

- inputSha256: `d89927976dc70b87eaf095adb1bbf2fdc3b747677ca8ce31f3909215ad1dc089`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-292473e84b99ea6b00d6bbdc (context), flemish-soil-decree-2006/p-d6126be75542f236d9435a1b (cited), flemish-soil-decree-2006/p-8e87edcaca29d0bd705325a2 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2239b610-2796-49e6-8b7c-f04f09e9e70b","kind":"reference","title":"Site-level soil remediation (Soil Decree Chapter XIV) does not suspend the decree's other provisions for land within a site unless OVAM expressly decides otherwise (art. 145, first paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d6126be75542f236d9435a1b","versionId":"1248672","versionStart":"2015-01-01","quote":"De toepassing van dit hoofdstuk heeft geen schorsend effect op de toepassing van de bepalingen van dit decreet op een grond die deel uitmaakt van een site, behalve in geval van een uitdrukkelijk andersluidende beslissing van de OVAM."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-d6126be75542f236d9435a1b","versionId":"1248672","versionStart":"2015-01-01","quote":"De OVAM garandeert zo nodig een optimale coördinatie."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;"}],"actor":{"text":"OVAM, for land (grond) that forms part of a site established under the Soil Decree (art. 2, 15°).","evidenceIds":["e1","e3"]},"action":{"text":"Applying the site chapter (Chapter XIV) has no suspensive effect on the application of the other provisions of the Soil Decree to land forming part of a site, unless OVAM expressly decides otherwise; OVAM ensures optimal coordination where needed.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"An express decision of OVAM to the contrary suspends the application of the decree's provisions to the land concerned; the archived text sets no criteria or procedure for that decision.","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-a6a7c726-645c-43cf-9634-cce1de659fbb; passages: p-d6126be75542f236d9435a1b, p-91b257234afbfd0f06fd8b1a.","Text read in the archived Codex Vlaanderen consolidation of the Flemish Soil Decree of 27 October 2006 (flemish-soil-decree-2006): art. 145, version 1248672, publisher start 2015-01-01 and no end date, sits in Title III, Chapter XIV (Sites), Section IV 'Site versus grond', which the Codex heading says was replaced by the decree of 28 March 2014, art. 82, in force 1 January 2015. The archive holds no later or future version of art. 145; art. 2 is read in version 1505113 (from 2024-06-22). Force on 16 December 2026 was not verified against the Belgian Official Gazette.","Relevance to Flie: indirect; a construction company is concerned only where it owns, uses or operates land within an established site.","LR5 improvement 2026-12-16: split from the compound record lk-a6a7c726-645c-43cf-9634-cce1de659fbb, which two blind Opus initial reviews (run-lr5-opus-w17-8aab-a and -b, package lp-8aabdf49b53481d5791803dd) found joined the non-suspension rule of art. 145, first paragraph, and the OVAM exemption power of its second paragraph, whose wording the original did not quote; this record states the non-suspension rule of the first paragraph and OVAM's coordination task. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a6a7c726-645c-43cf-9634-cce1de659fbb","evidenceIds":["e1"],"note":"Atomic successor: art. 145, first paragraph (no suspensive effect of the site chapter; OVAM coordination)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-22b34796-4318-404c-a5fb-31834c94cec4

- inputSha256: `2372abf5f69d75d9e494f5062688012da939688a9c458eee1d5d68fc5b3ced6f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-9c870695c216e9a8f05b3be6 (cited), flemish-soil-decree-2006/p-040af99ade28440742236ad6 (cited), flemish-soil-decree-2006/p-7272f128589dc8e07b0445f3 (context), flemish-soil-decree-2006/p-fc73c9266de8d92c73dd1553 (context), flemish-vlarebo-2007/p-d8387e0db2304f7b2e170da4 (context), flemish-vlarebo-2007/p-76be2f9b6b5921836e87a65a (cited), flemish-vlarebo-2007/p-977b991269fdb33a9884f033 (context), flemish-soil-decree-2006/p-8b26fc459ce7cdc5cd230500 (context), flemish-soil-decree-2006/p-03bcf20b7265bf527b3f20c2 (cited), flemish-soil-decree-2006/p-77c250263c1fb2133e3aa4f5 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b34796-4318-404c-a5fb-31834c94cec4","kind":"deadline","title":"Soil Decree art. 5, § 2, third paragraph (version from 8 January 2016): OVAM delivers a requested soil certificate within fourteen days after receiving the admissible request, or within sixty days if the land is included in the land information register","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-040af99ade28440742236ad6","versionId":"1280392","versionStart":"2016-01-08","quote":"De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-040af99ade28440742236ad6","versionId":"1280392","versionStart":"2016-01-08","quote":"Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-9c870695c216e9a8f05b3be6","versionId":"1280392","versionStart":"2016-01-08","quote":"§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-76be2f9b6b5921836e87a65a","versionId":"1277547","versionStart":"2016-02-01","quote":"stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-03bcf20b7265bf527b3f20c2","versionId":"1248635","versionStart":"2015-01-01","quote":"§ 1. Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."}],"actor":{"text":"OVAM; the applicant, such as a construction company that transfers land and must have the certificate before it concludes the agreement, depends on the term.","evidenceIds":["e1","e5"]},"action":{"text":"Delivers the requested soil certificate (bodemattest).","evidenceIds":["e1"]},"conditions":[{"text":"An admissible (ontvankelijk) request was received.","evidenceIds":["e1"]},{"text":"For the longer term: the request concerns land that is included in the land information register (grondeninformatieregister) that OVAM keeps.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If OVAM declares the request inadmissible, it sends that decision with the reason within fourteen days after receipt (VLAREBO art. 18); the delivery term then does not run on that request.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Fourteen days after receipt of the admissible request.","evidenceIds":["e1"]},{"text":"Sixty days after receipt of the admissible request if the land is included in the land information register.","evidenceIds":["e2"]},{"text":"The term expires at midnight of its last day; if that day is a Saturday, Sunday or legal holiday, it expires on the next working day (art. 4, § 1).","evidenceIds":["e6"]}],"quantities":[{"text":"14 days; 60 days for land in the land information register.","evidenceIds":["e1","e2"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 5 is quoted in Codex version 1280392 (from 8 January 2016), without an end date and without an archived future version. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The text sets no consequence for late delivery and gives no tacit certificate; whether a late certificate has any effect for the transferor is unknown.","How the request is made is in VLAREBO art. 17 (version from 1 January 2026: Vastgoedinformatieplatform, or an application form filed with the Vlaams Datanutsbedrijf), held in lk-7016b71a-2f4a-42a2-af92-000000000001 and -000000000002. When a request filed through that platform counts as received by OVAM was not found and is unknown.","The duty to request the certificate and disclose it before the agreement is a separate rule, held in lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5. OVAM also issues certificates of its own motion when land enters the register (first and second paragraphs); that is not recorded here.","Planning use: an applicant who does not know whether the land is in the register should count on sixty days. That is advice drawn from the text, not a rule in it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2866505c-373e-4eeb-8f3c-fca2c20b572a

- inputSha256: `8de8c034e128723f989e269b61688c0f5752ef7ff9174c4b4c30fa4063bea363`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-826913472e6f9978d714cb7c (cited), flemish-soil-decree-2006/p-ea7c1ab433fc8f6b0b2ad8c5 (cited), flemish-soil-decree-2006/p-e534a73a551ea978e1634366 (cited), flemish-soil-decree-2006/p-292473e84b99ea6b00d6bbdc (context), flemish-soil-decree-2006/p-872cf3769468a34dd4deb6a1 (context), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (context), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (cited), flemish-soil-decree-2006/p-738fe7806669ccfa14b8fc23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2866505c-373e-4eeb-8f3c-fca2c20b572a","kind":"reference","title":"Soil Decree art. 140, § 2 (version from 1 January 2015): the Flemish Government may, after OVAM's advice on the (potential) contamination, designate a site on factors other than (potential) soil contamination, optionally with a potential after-use, published by extract in the Belgian Official Gazette; in that designation it may derogate from the soil-materials rules set under art. 138 and, in that case, may determine that art. 141 (site investigation by OVAM) does not apply to the site","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-ea7c1ab433fc8f6b0b2ad8c5","versionId":"1248666","versionStart":"2015-01-01","quote":"§ 2. De Vlaamse Regering kan een site vaststellen op basis van andere factoren dan bodemverontreiniging of potentiële bodemverontreiniging, na advies van de OVAM over de bodemverontreiniging of potentiële bodemverontreiniging. Bij die vaststelling kan een potentiële nabestemming gevoegd zijn en ze wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-ea7c1ab433fc8f6b0b2ad8c5","versionId":"1248666","versionStart":"2015-01-01","quote":"In de vaststelling, vermeld in het eerste lid, kan de Vlaamse Regering afwijken van de regeling, vastgesteld krachtens artikel 138. In dat geval kan de Vlaamse Regering bepalen dat artikel 141 niet van toepassing is op de site."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e534a73a551ea978e1634366","versionId":"1248667","versionStart":"2015-01-01","quote":"De vaststelling als site heeft van rechtswege tot gevolg dat de OVAM een siteonderzoek uitvoert."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-826913472e6f9978d714cb7c","versionId":"1248666","versionStart":"2015-01-01","quote":"§ 1. De OVAM kan een site vaststellen op basis van bodemverontreiniging of potentiële bodemverontreiniging."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-78c424dada467c41a117b496","versionId":"1540454","versionStart":"2026-03-23","quote":"§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen"}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May designate a site on the basis of factors other than soil contamination or potential soil contamination, after OVAM's advice on the (potential) contamination; a potential after-use may be attached and the designation is published by extract in the Belgian Official Gazette. In that designation it may derogate from the rules set under art. 138 (conditions for the use of soil materials and their tracing) and, if it does, it may determine that art. 141 does not apply to the site.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The disapplication of art. 141 is possible only in a designation under § 2 in which the Flemish Government derogates from the art. 138 rules, and only by an express determination; it is not an automatic effect of the designation or of the derogation.","evidenceIds":["e2"]},{"text":"Without such a determination, the designation as a site has by operation of law the effect that OVAM carries out a site investigation (art. 141); this applies equally to a site designated by OVAM under § 1 on the basis of (potential) soil contamination, for which § 2 provides no derogation.","evidenceIds":["e3","e4"]}],"limitations":["Default consequence: designation as a site by operation of law means that OVAM carries out a site investigation (art. 141, version from 1 January 2015, Codex 1248667), within the term set in the site decision; that consequence applies unless the Flemish Government has determined under § 2 that art. 141 does not apply.","Distinguish art. 140, § 1: OVAM may designate a site on the basis of soil contamination or potential soil contamination (published by extract in the Belgian Official Gazette); the derogation and the art. 141 disapplication of § 2 belong only to the Government's designation.","Versions: art. 140 Codex version 1248666 and art. 141 version 1248667 (both from 1 January 2015, no end date; no future version archived); art. 138 is quoted in version 1540454 (from 23 March 2026). Publisher dates are not a verified effective period. Whether any site has been designated under § 2, and with which derogations, is a fact of the individual Government decision and was not verified.","Construction relevance: a government power, no duty on a construction company; it matters on a designated site because a § 2 designation can derogate from the art. 138 soil-materials (earth-moving) rules that otherwise bind works on that site.","LR5 improvement 2026-12-16: after GPT-6.2 review chatgpt-p1-016-20261213-1923 and Opus reviews run-lr5-opus-w17-77f3-a and -b, the action now includes the optional potential after-use and the Government's power to disapply art. 141 in a derogating designation, stated as a discretionary decision with art. 141's default site investigation and OVAM's § 1 designation distinguished.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 138, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-34370481-46ae-4766-975a-19b841a024ea

- inputSha256: `f55525d7c71446a7fb0da934ec4d50d21199fdea71ddd6fffbcc418e762c94be`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-54328e26f8c5f5eeced4336a (context), flemish-soil-decree-2006/p-cf2f5cc5dee46a43a8444b11 (cited), flemish-soil-decree-2006/p-11d8792084093fbbea00f789 (context), flemish-soil-decree-2006/p-d6126be75542f236d9435a1b (context), flemish-soil-decree-2006/p-8e87edcaca29d0bd705325a2 (cited), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34370481-46ae-4766-975a-19b841a024ea","kind":"obligation","title":"Soil Decree art. 148 (version from 1 January 2015): an appeal under art. 146 against OVAM's conformity declaration of a soil remediation project or limited soil remediation project, or its setting of conditions and term for the remediation works, must on pain of inadmissibility attach a copy of the contested decision and, for appellants relying on publication by posting, a mayor's certificate showing the posting, plus any document the Flemish Government prescribes","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-cf2f5cc5dee46a43a8444b11","versionId":"1248675","versionStart":"2015-01-01","quote":"Bij het beroepschrift worden, op straffe van onontvankelijkheid, de volgende documenten gevoegd :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-cf2f5cc5dee46a43a8444b11","versionId":"1248675","versionStart":"2015-01-01","quote":"1° een afschrift van de bestreden beslissing;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-cf2f5cc5dee46a43a8444b11","versionId":"1248675","versionStart":"2015-01-01","quote":"2° als het beroep wordt ingediend door personen die aangewezen zijn op de bekendmaking via aanplakking, een attest van de burgemeester waaruit de bekendmaking blijkt."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-cf2f5cc5dee46a43a8444b11","versionId":"1248675","versionStart":"2015-01-01","quote":"De Vlaamse Regering kan bepalen welke andere documenten op straffe van onontvankelijkheid bij het beroepschrift moeten worden gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-8e87edcaca29d0bd705325a2","versionId":"1248673","versionStart":"2015-01-01","quote":"Alle belanghebbenden kunnen tegen de volgende beslissingen van de OVAM beroep indienen bij de Vlaamse Regering:"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-8e87edcaca29d0bd705325a2","versionId":"1248673","versionStart":"2015-01-01","quote":"1° de conformverklaring van het bodemsaneringsproject of van het beperkt bodemsaneringsproject;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-8e87edcaca29d0bd705325a2","versionId":"1248673","versionStart":"2015-01-01","quote":"2° de vaststelling van de voorwaarden en de termijn voor de uitvoering van de bodemsaneringswerken."}],"actor":{"text":"An interested party (belanghebbende) who appeals to the Flemish Government under art. 146.","evidenceIds":["e5"]},"action":{"text":"Must attach to the appeal, on pain of inadmissibility: a copy of the contested decision; if the appellant is a person who relies on publication by posting, a certificate of the mayor showing the publication; and any other document the Flemish Government prescribes.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The appeal is lodged under art. 146 against one of OVAM's decisions listed there: the conformity declaration of a soil remediation project or limited soil remediation project (1°), or the setting of conditions and the term for carrying out the remediation works (2°).","evidenceIds":["e5","e7","e8"]},{"text":"The mayor's certificate is required only where the appeal is lodged by persons who rely on publication by posting.","evidenceIds":["e3"]}],"exceptions":[{"text":"Appeals against other OVAM decisions follow arts. 153 to 155, not this article (art. 153 applies except in the cases for which arts. 146 to 152 lay down the procedure); their attachments are set by art. 154, § 1.","evidenceIds":["e6"]}],"limitations":["Versions: arts. 146, 147 and 148 are archived in Codex versions 1248673-1248675 (from 1 January 2015, no end date) with no future version; art. 153 in version 1124492 (from 14 February 2009, publisher end 2999-12-31 because a future version with unknown commencement exists). Publisher dates are not a verified effective period.","Not stated here: the form and thirty-day term of the art. 146 appeal (art. 147: registered letter or delivery against receipt, within thirty days after notification of the conformity certificate, or after the first day of posting for persons relying on posting). Whether the Flemish Government has prescribed other documents was not verified and is unknown.","Construction relevance: a construction company may be an interested party (owner, user, neighbour, contractor-remediator) appealing a conformity declaration of a remediation project or its conditions and term.","LR5 improvement 2026-12-16: after Opus reviews run-lr5-opus-w17-77f3-a and -b, the record is scoped to appeals under art. 146 (title, actor, condition and evidence of art. 146), items 1°, 2° and the Government's power are quoted, and the separate regime of arts. 153 to 155 for other OVAM decisions is recorded as an exception.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2","e3","e4","e5","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 148, Art. 146, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7

- inputSha256: `103f45629d51145f6cb9368d8166c487ac12a0bb4558997598c98ea30f2774ca`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (cited), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (context), flemish-soil-decree-2006/p-aeb9447882a808f53b660a05 (cited), flemish-soil-decree-2006/p-13e51997d1c93dcd4f24d7c6 (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-00f837685556155237967b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7","kind":"deadline","title":"VLAREBO art. 152/1 with Soil Decree art. 122, § 5: an operator who received OVAM's summons after closing a risk installation and seeks exemption must send its reasoned position to OVAM by letter within 90 days of receipt of the summons, on pain of forfeiture","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a37bd0d900424041353bf417","versionId":"1356528","versionStart":"2019-04-01","quote":"De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-aeb9447882a808f53b660a05","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of a closed risk installation who received an OVAM summons under art. 122, § 4, of the Soil Decree.","evidenceIds":["e1","e6"]},"action":{"text":"Sends (betekent) its reasoned position seeking exemption from the remediation duty under art. 122, § 5, of the Soil Decree to OVAM by letter.","evidenceIds":["e1"]},"conditions":[{"text":"Exemption is granted only if OVAM, on the basis of the land file or the operator's reasoned position, finds that the operator cumulatively (1°) did not cause the contamination himself and (2°) the contamination arose before he took the land into operation (art. 122, § 5, first paragraph).","evidenceIds":["e2"]},{"text":"If the conditions are met for part of the contamination, the operator is exempted for that part only.","evidenceIds":["e3"]},{"text":"Trigger: OVAM's summons to carry out a descriptive soil investigation (within 60 days of receipt of an admissible closure notification) or to proceed to remediation and any aftercare (art. 122, § 4).","evidenceIds":["e6"]}],"exceptions":[{"text":"Derogation (art. 122, § 5, second paragraph): the operator must still respond to the summons if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor operated the land.","evidenceIds":["e4"]}],"timing":[{"text":"Within ninety days after receipt of the summons, on pain of forfeiture (op straffe van verval). The Soil Decree authorises the Flemish Government to set such a deadline on pain of inadmissibility (art. 122, § 5, last paragraph); VLAREBO art. 152/1 sets it.","evidenceIds":["e1","e5"]},{"text":"OVAM's 60-day decision period is a separate rule, held in lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3.","evidenceIds":["e1"]}],"limitations":["Soil Decree art. 122 read in version 1319827 (in force since 17 July 2017; its end date 31 December 2999 in the Codex only marks the open-ended replacement by the future version). VLAREBO art. 152/1 read in version 1356528 (in force since 1 April 2019); no later or future VLAREBO version of art. 152/1 is archived and the Flemish government decree of 16 October 2026 does not amend it.","The archived Soil Decree also holds a future version of art. 122 (version 1429130) whose commencement is to be set by the Flemish Government (placeholder start 3000-01-01 in the Codex); in it § 6 (appeal) is left empty ('....') and § 5 is unchanged. Its commencement is unknown; it is not in force and is not stated as law here.","LR5 improvement 2026-12-16: split from lk-31b5aa34-fcb2-4725-aeaf-83a075bafedd, which two blind Opus initial reviews (run-lr5-opus-w17-94d8-a and -b, package lp-94d8c09921bee817b97aabad) found joined independently amendable rules with different actors; this record holds one of them (the operator's 90-day forfeiture deadline; the cumulative conditions and predecessor derogation of art. 122, § 5, are now cited from the Soil Decree). Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-31b5aa34-fcb2-4725-aeaf-83a075bafedd","evidenceIds":["e1"],"note":"Atomic successor: operator's reasoned position within 90 days on pain of forfeiture."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 152/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3822e406-7c93-48de-b95e-4255060ffcd3

- inputSha256: `4148d33401b5286d20e7bf42126b608142aa130699b1ab320739e55e78d35d89`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-d39862839ecea9f602fc9987 (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (cited), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3822e406-7c93-48de-b95e-4255060ffcd3","kind":"obligation","title":"Soil Decree art. 27, § 1, first and second sentences (version from 1 January 2015; unchanged in the archived future version, commencement unknown): when mixed soil contamination is established, the soil remediation expert must in all reasonableness make as accurate a split as possible into a part that arose before 29 October 1995 and a part that arose after 28 October 1995, and OVAM decides on the split on the expert's reasoned proposal in the soil investigation report","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9d20fa8782c8bd5c6a173584","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-9d20fa8782c8bd5c6a173584","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;"}],"actor":{"text":"The soil remediation expert (bodemsaneringsdeskundige) who reports the soil investigation, and OVAM.","evidenceIds":["e1","e2"]},"action":{"text":"The expert makes, in all reasonableness, as accurate a split as possible of the contamination into a part that arose before 29 October 1995 and a part that arose after 28 October 1995, and gives a reasoned proposal in the soil investigation report; OVAM decides on the split on the basis of that proposal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Mixed soil contamination is established: contamination that arose partly before 29 October 1995 and partly after 28 October 1995 (art. 2, 8°).","evidenceIds":["e1","e3"]}],"limitations":["Consequence of the split (art. 27, § 2): if the larger part, or an equal part, arose before 29 October 1995 only the rules for historical contamination apply; if the larger part arose after 28 October 1995 only the rules for new contamination apply. That rule is stated in lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502 and not restated here.","The interested parties' appeal against OVAM's decision on the split (art. 27, § 1, last sentence, with arts. 153 to 155) is stated in lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06.","Versions: art. 27 Codex version 1248593 (from 1 January 2015, publisher end 2999-12-31 because a future version exists) and art. 2 version 1505113 (from 22 June 2024). Archived future version of art. 27 (Codex 1429113, publisher start 3000-01-01, commencement to be determined by the Flemish Government): its § 1 keeps the expert's split and OVAM's decision word for word but no longer contains the appeal sentence; arts. 153 to 155 also have future versions (Codex 1429133-1429135) whose text is only '...'. Their commencement is unknown; they are not presented as law in force, and until commencement the current text applies.","Construction relevance: the split decides whether the historical or the new-contamination regime applies to land a construction company owns, uses or transfers; the duty to split lies with the expert and the decision with OVAM, not with the owner or contractor.","LR5 improvement 2026-12-16: split from the compound record lk-2343e65a-b31d-4681-ba68-d53355eeef30, which blind Opus initial reviews run-lr5-opus-w17-77f3-a and -b (package lp-77f381bf5224164c7432b2e9) found to join the expert's split and OVAM's decision with the interested parties' right of appeal, a rule with another actor that the archived future version of art. 27 removes independently. Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2343e65a-b31d-4681-ba68-d53355eeef30","evidenceIds":["e1","e2"],"note":"Atomic successor: the expert's split of mixed contamination and OVAM's decision on it (art. 27, § 1, first and second sentences)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e3d3584-9640-4857-83b6-8f016afb774a

- inputSha256: `42e86dcf7ba3f18e308817ee26a9b4051f4becaa8fd4ec0991a86289a6711767`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-f02d650f177625ccc07565eb (context), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (cited), flemish-soil-decree-2006/p-60b98cefc002b168be51130b (cited), flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-0a65ed5a9624097630a8dc00 (context), flemish-soil-decree-2006/p-2d8c64e199667b75fc2b93c9 (cited), flemish-soil-decree-2006/p-46c7dcb6c51ce0a8740627f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e3d3584-9640-4857-83b6-8f016afb774a","kind":"exception","title":"Soil Decree art. 105, § 1, 1° and § 2 (version from 20 July 2024): on the transfer of risk land affected by new soil contamination, the transferor (or mandatary) need not carry out the descriptive soil investigation or meet the requirements of art. 104, § 2 if OVAM, on the land's file or the transferor's reasoned position, finds that the contamination did not arise on the land to be transferred, unless OVAM shows that a legal predecessor caused it or that it arose while a legal predecessor operated, used or owned the land","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-2d8c64e199667b75fc2b93c9","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had."}],"actor":{"text":"The transferor of risk land or, where applicable, its mandatary; OVAM decides.","evidenceIds":["e1","e2"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation (art. 104, § 1) or to meet the requirements of art. 104, § 2 before the transfer, if OVAM, on the basis of the land's file or the reasoned position of the transferor or mandatary, finds that the soil contamination did not arise on the land to be transferred.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The transfer concerns risk land for which art. 104 applies, i.e. OVAM finds clear indications of new soil contamination exceeding or threatening to exceed the soil remediation standards (Chapter VIII, Section II, Subsection II 'Nieuwe bodemverontreiniging').","evidenceIds":["e4"]},{"text":"OVAM is of the opinion, on the land's file or on the reasoned position of the transferor or mandatary, that the contamination did not arise on the land to be transferred.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Notwithstanding § 1, the transferor must still carry out the descriptive soil investigation or meet the obligations of art. 104, § 2 if OVAM shows that a legal predecessor of the transferor caused the contamination, or that it arose while a legal predecessor of the transferor had the land in operation, use or ownership (art. 105, § 2).","evidenceIds":["e3","e5","e6"]}],"limitations":["Scope limited to art. 105, § 1, 1° with § 2. The other grounds of § 1 (2°: transferor who is a user meeting the art. 12, § 1 conditions; 3°: transferor who is an owner meeting the art. 12, § 2 conditions) are separate claims, and only for those grounds § 3 requires a reasoned exemption request to OVAM before the transfer, on pain of inadmissibility; that deadline does not apply to the 1° ground as written.","Versions: art. 105 Codex version 1511877 (from 20 July 2024) and art. 104 version 1505131 (from 22 June 2024), no end date and no future version archived. Publisher dates are not a verified effective period. The exemption concerns only the transfer duties of art. 104; it says nothing on the remediation duty under arts. 9 to 12 outside the transfer.","Construction relevance: concerns a construction company that transfers risk land affected by new contamination (for example selling or granting rights on a yard or depot).","LR5 improvement 2026-12-16: after Opus reviews run-lr5-opus-w17-77f3-a and -b, the art. 105, § 2 counter-exception (legal predecessor caused the contamination or it arose during a predecessor's operation, use or ownership) is added as an exception with evidence, the art. 104 new-contamination scope is anchored, and the title names the risk-land transfer with new contamination.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e3","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 105, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-559556db-805e-4e65-980d-3c3041ca8258

- inputSha256: `1edc475077de19c22644af02ab30d1bbe0583b87cdaf8616c439d67517020cb0`
- dependencyDigests: `{"lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17": "79a574a314cc610b1330fdf59848422bcd99b81857bde59e0429bf987b783443"}`
- passages: flemish-soil-decree-2006/p-de6bbf06a80c74fe81ddaa29 (context), flemish-soil-decree-2006/p-f9de2e42bd7975cfad06ed3b (cited), flemish-soil-decree-2006/p-1cae5b4346306e9a63ed4371 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-559556db-805e-4e65-980d-3c3041ca8258","kind":"obligation","title":"Soil Decree art. 7, § 1, second sentence (version from 23 February 2017): on first request, the provincial deputation supplies to the municipalities the data that allow them to manage their inventory of risk land","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f9de2e42bd7975cfad06ed3b","versionId":"1256764","versionStart":"2017-02-23","quote":"Op eerste verzoek verstrekt de Deputatie van de provincie aan de gemeenten die gegevens die hen moeten toelaten de inventaris te beheren."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-f9de2e42bd7975cfad06ed3b","versionId":"1256764","versionStart":"2017-02-23","quote":"§ 1. Elke gemeente beheert een inventaris van de risicogronden die op haar grondgebied gelegen zijn."}],"actor":{"text":"The deputation (Deputatie) of the province.","evidenceIds":["e1"]},"action":{"text":"Supplies to the municipalities the data that allow them to manage the inventory of risk land.","evidenceIds":["e1"]},"conditions":[{"text":"A municipality has asked for the data (on first request).","evidenceIds":["e1"]}],"limitations":["The municipal duty to manage the inventory (art. 7, § 1, first sentence) is stated in lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17. Which data the province holds and in what form is not set by this sentence and is unknown.","Version: art. 7 Codex version 1256764 (from 23 February 2017, no end date); no future version archived. Publisher dates are not a verified effective period.","Construction relevance: a duty between public authorities; no duty on a construction company.","LR5 improvement 2026-12-16: split from the compound record lk-5b6da384-b538-41f2-9d98-b40f09410854, which blind Opus initial review run-lr5-opus-w17-77f3-b (package lp-77f381bf5224164c7432b2e9) found to join two duties of different actors (municipality and provincial deputation). Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5b6da384-b538-41f2-9d98-b40f09410854","evidenceIds":["e1"],"note":"Atomic successor: the provincial deputation's supply of data on first request (art. 7, § 1, second sentence)."},{"type":"DEPENDS_ON","target":"lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17","evidenceIds":["e2"],"note":"The data serve the municipal inventory stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06

- inputSha256: `6ea52e5cf7225d4d1bbf7a95d49ad02f95ee0705cbfed325bce61929f0074127`
- dependencyDigests: `{"lk-3822e406-7c93-48de-b95e-4255060ffcd3": "4148d33401b5286d20e7bf42126b608142aa130699b1ab320739e55e78d35d89"}`
- passages: flemish-soil-decree-2006/p-d39862839ecea9f602fc9987 (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (cited), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06","kind":"deadline","title":"Soil Decree art. 27, § 1, last sentence, with arts. 153 and 154, § 1 (current versions; not in the archived future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decision on the split of mixed soil contamination, by registered letter or delivery against receipt within thirty days after notification of the decision and with a copy of it, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9d20fa8782c8bd5c6a173584","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."}],"actor":{"text":"Any interested party (alle belanghebbenden), for example the owner, user or operator of the land concerned.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decision on the split of mixed soil contamination (art. 27, § 1), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, and a copy of the contested decision is attached, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility; whether such rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"The appeal is non-suspensive ('niet-schorsend').","evidenceIds":["e2"]},{"text":"Reading, not a confirmed qualification: the split decision is not one on designating the liable person or on exemption, for which art. 155, § 1 provides a full appeal, so the Government's review is read as limited to manifest unreasonableness (art. 155, § 1, second paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Within thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"The start day of the term follows art. 4, § 1 (depending on the mode of notification), and the term expires at midnight of its last day, or on the next working day if that day is a Saturday, Sunday or legal holiday.","evidenceIds":["e6","e7"]}],"limitations":["Review intensity: art. 155, § 1 makes the appeal a full appeal only for OVAM decisions on designating the liable person or on exemption; a decision on the split is not named there, so the review read here is the marginal review of the second paragraph (manifest unreasonableness). This is a reading of the text, not a confirmed qualification.","Versions: art. 27 Codex version 1248593 (from 1 January 2015), art. 153 version 1124492 (from 14 February 2009), arts. 154 and 155 versions 1548629 and 1548630 (from 20 August 2026), all with publisher end 2999-12-31, and art. 4 version 1329939 (from 1 April 2019). Earlier versions of arts. 154 and 155 are not archived; for a decision notified before 20 August 2026 the applicable form and term are unverified. Archived future version of art. 27 (Codex 1429113, publisher start 3000-01-01, commencement to be determined by the Flemish Government): its § 1 keeps the expert's split and OVAM's decision word for word but no longer contains the appeal sentence; arts. 153 to 155 also have future versions (Codex 1429133-1429135) whose text is only '...'. Their commencement is unknown; they are not presented as law in force, and until commencement the current text applies. What review route, if any, replaces this appeal once the future versions take effect is not archived and is unknown.","The split itself and OVAM's decision are stated in lk-3822e406-7c93-48de-b95e-4255060ffcd3; the detailed computation of the term under art. 4, § 1 for each mode of notification is set out in lk-1a606400-0e54-43f3-9350-d2153a74d1aa for the parallel art. 11 appeal.","Construction relevance: a construction company that owns, uses or operates the land concerned may be an interested party.","LR5 improvement 2026-12-16: split from the compound record lk-2343e65a-b31d-4681-ba68-d53355eeef30, which blind Opus initial reviews run-lr5-opus-w17-77f3-a and -b (package lp-77f381bf5224164c7432b2e9) found to join the expert's split and OVAM's decision with the interested parties' right of appeal, a rule with another actor that the archived future version of art. 27 removes independently. Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2343e65a-b31d-4681-ba68-d53355eeef30","evidenceIds":["e1"],"note":"Atomic successor: the interested parties' appeal against OVAM's decision on the split (art. 27, § 1, last sentence, with arts. 153 to 155)."},{"type":"DEPENDS_ON","target":"lk-3822e406-7c93-48de-b95e-4255060ffcd3","evidenceIds":["e1"],"note":"The appeal lies against OVAM's decision on the split stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-de6bbf06a80c74fe81ddaa29 (context by lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17, lk-559556db-805e-4e65-980d-3c3041ca8258)

```text
...
```

### flemish-soil-decree-2006 p-f9de2e42bd7975cfad06ed3b (cited by lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17, lk-559556db-805e-4e65-980d-3c3041ca8258)

```text
§ 1. Elke gemeente beheert een inventaris van de risicogronden die op haar grondgebied gelegen zijn.
Op eerste verzoek verstrekt de Deputatie van de provincie aan de gemeenten die gegevens die hen moeten toelaten de inventaris te beheren.
```

### flemish-soil-decree-2006 p-1cae5b4346306e9a63ed4371 (context by lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17, lk-559556db-805e-4e65-980d-3c3041ca8258)

```text
§ 2. Bij de opname van een grond in en de verwijdering van een grond uit de gemeentelijke inventaris, bezorgt de gemeente onverwijld een uittreksel betreffende de in de inventaris opgenomen gegevens aan de OVAM. De OVAM neemt deze gegevens op in het grondeninformatieregister.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17, lk-2239b610-2796-49e6-8b7c-f04f09e9e70b, lk-3822e406-7c93-48de-b95e-4255060ffcd3)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17, lk-2239b610-2796-49e6-8b7c-f04f09e9e70b, lk-3822e406-7c93-48de-b95e-4255060ffcd3)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-1c1ed843-af6a-452a-b5c6-3a102a2dfa17, lk-2239b610-2796-49e6-8b7c-f04f09e9e70b, lk-3822e406-7c93-48de-b95e-4255060ffcd3)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-292473e84b99ea6b00d6bbdc (context by lk-2239b610-2796-49e6-8b7c-f04f09e9e70b, lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
De bepalingen van artikel 9 tot en met 27quinquies, artikel 47 tot en met 68 en artikel 92 zijn van overeenkomstige toepassing op bodemsanering op siteniveau.
```

### flemish-soil-decree-2006 p-d6126be75542f236d9435a1b (cited by lk-2239b610-2796-49e6-8b7c-f04f09e9e70b, lk-34370481-46ae-4766-975a-19b841a024ea)

```text
De toepassing van dit hoofdstuk heeft geen schorsend effect op de toepassing van de bepalingen van dit decreet op een grond die deel uitmaakt van een site, behalve in geval van een uitdrukkelijk andersluidende beslissing van de OVAM. De OVAM garandeert zo nodig een optimale coördinatie.
Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1.
```

### flemish-soil-decree-2006 p-8e87edcaca29d0bd705325a2 (cited by lk-2239b610-2796-49e6-8b7c-f04f09e9e70b, lk-34370481-46ae-4766-975a-19b841a024ea)

```text
Alle belanghebbenden kunnen tegen de volgende beslissingen van de OVAM beroep indienen bij de Vlaamse Regering:
1° de conformverklaring van het bodemsaneringsproject of van het beperkt bodemsaneringsproject;
2° de vaststelling van de voorwaarden en de termijn voor de uitvoering van de bodemsaneringswerken.
```

### flemish-soil-decree-2006 p-9c870695c216e9a8f05b3be6 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd.
```

### flemish-soil-decree-2006 p-040af99ade28440742236ad6 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. Bij de opname van een grond in het grondeninformatieregister levert de OVAM ambtshalve een bodemattest af aan :
1° de eigenaar en de gebruiker van de grond en de exploitant op de grond, voor zover deze door de OVAM gekend zijn;
2° de gemeente van de plaats waar de grond gelegen is. De gemeente legt de ontvangen bodemattesten ter inzage van belangstellenden.
In afwijking van het eerste lid, levert de OVAM niet ambtshalve een bodemattest af als een grond louter vanwege informatie uit de gemeentelijke inventaris van risicogronden in het grondeninformatieregister wordt opgenomen.
De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag. Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag.
```

### flemish-soil-decree-2006 p-7272f128589dc8e07b0445f3 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 3. Het bodemattest vermeldt de identificatie van de grond en geeft een overzicht van de meest actuele informatie die over de grond beschikbaar is in het grondeninformatieregister.
De OVAM is niet verantwoordelijk voor de juistheid van de informatie die door derden aan haar werd verstrekt.
```

### flemish-soil-decree-2006 p-fc73c9266de8d92c73dd1553 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :
1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;
2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;
3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam.
```

### flemish-vlarebo-2007 p-d8387e0db2304f7b2e170da4 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :
1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;
2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen.
```

### flemish-vlarebo-2007 p-76be2f9b6b5921836e87a65a (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Als de OVAM de aanvraag van een bodemattest onontvankelijk verklaart, stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid.
Binnen een termijn van zestig dagen na ontvangst van die beslissing zorgt de aanvrager ervoor dat de aanvraag voldoet aan alle ontvankelijkheidsvereisten, vermeld in het eerste lid. Als dat niet het geval is, wordt de aanvraag geacht definitief onontvankelijk te zijn.
```

### flemish-vlarebo-2007 p-977b991269fdb33a9884f033 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Als de persoon die de grond overdraagt voor een bepaalde bodemverontreiniging krachtens artikel 12 of 23 van het Bodemdecreet vrijstelling van de verplichting tot het uitvoeren van het beschrijvend bodemonderzoek of de bodemsanering heeft verkregen, gaat die vrijstelling op het moment van de verwerving van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :
1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;
3° de verwerver heeft op het moment dat de grond wordt overgedragen geen eigendomsrechten op de grond.
```

### flemish-soil-decree-2006 p-8b26fc459ce7cdc5cd230500 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
...
```

### flemish-soil-decree-2006 p-03bcf20b7265bf527b3f20c2 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
```

### flemish-soil-decree-2006 p-77c250263c1fb2133e3aa4f5 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4, lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-826913472e6f9978d714cb7c (cited by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
§ 1. De OVAM kan een site vaststellen op basis van bodemverontreiniging of potentiële bodemverontreiniging. Die vaststelling wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-soil-decree-2006 p-ea7c1ab433fc8f6b0b2ad8c5 (cited by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
§ 2. De Vlaamse Regering kan een site vaststellen op basis van andere factoren dan bodemverontreiniging of potentiële bodemverontreiniging, na advies van de OVAM over de bodemverontreiniging of potentiële bodemverontreiniging. Bij die vaststelling kan een potentiële nabestemming gevoegd zijn en ze wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
In de vaststelling, vermeld in het eerste lid, kan de Vlaamse Regering afwijken van de regeling, vastgesteld krachtens artikel 138. In dat geval kan de Vlaamse Regering bepalen dat artikel 141 niet van toepassing is op de site.
```

### flemish-soil-decree-2006 p-e534a73a551ea978e1634366 (cited by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
De vaststelling als site heeft van rechtswege tot gevolg dat de OVAM een siteonderzoek uitvoert.
Met behoud van de toepassing van het eerste lid kan een andere persoon dan de OVAM beslissen om het siteonderzoek vrijwillig uit te voeren.
Het siteonderzoek wordt uitgevoerd binnen de termijn die in het sitebesluit is vastgelegd.
```

### flemish-soil-decree-2006 p-872cf3769468a34dd4deb6a1 (context by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts.
```

### flemish-soil-decree-2006 p-c131c6ea2ae4af0d11c30f14 (context by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld.
```

### flemish-soil-decree-2006 p-78c424dada467c41a117b496 (cited by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen en de taken die een bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum en inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 139 hierbij vervult.
Bij het bepalen van nadere regels betreffende de voorwaarden voor het gebruik van bodemmaterialen, vermeld in het eerste lid, kan de Vlaamse Regering waarden voor het gebruik van bodemmaterialen vaststellen.
De waarden voor vrij gebruik van bodemmaterialen zijn gelijk aan de richtwaarden voor bodemkwaliteit, vermeld in artikel 3, §2.
```

### flemish-soil-decree-2006 p-738fe7806669ccfa14b8fc23 (context by lk-2866505c-373e-4eeb-8f3c-fca2c20b572a)

```text
§ 2. De Vlaamse Regering kan het gebruik van bodemmaterialen afhankelijk maken van het opstellen van een technisch verslag. De Vlaamse Regering stelt nadere regelen vast met betrekking tot de inhoud van het technisch verslag.
Een technisch verslag wordt opgesteld onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij ontstentenis van dergelijke standaardprocedure wordt het technisch verslag opgesteld volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-54328e26f8c5f5eeced4336a (context by lk-34370481-46ae-4766-975a-19b841a024ea)

```text
Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs.
Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend binnen dertig dagen na de kennisgeving van het conformiteitsattest door de OVAM overeenkomstig de bepalingen, vastgesteld krachtens artikel 51. De personen die aangewezen zijn op de bekendmaking via aanplakking, kunnen beroep indienen binnen dertig dagen na de eerste dag van de aanplakking van de beslissing overeenkomstig de bepalingen, vastgesteld krachtens artikel 51.
```

### flemish-soil-decree-2006 p-cf2f5cc5dee46a43a8444b11 (cited by lk-34370481-46ae-4766-975a-19b841a024ea)

```text
Bij het beroepschrift worden, op straffe van onontvankelijkheid, de volgende documenten gevoegd :
1° een afschrift van de bestreden beslissing;
2° als het beroep wordt ingediend door personen die aangewezen zijn op de bekendmaking via aanplakking, een attest van de burgemeester waaruit de bekendmaking blijkt.
De Vlaamse Regering kan bepalen welke andere documenten op straffe van onontvankelijkheid bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-11d8792084093fbbea00f789 (context by lk-34370481-46ae-4766-975a-19b841a024ea)

```text
De OVAM kan beslissen om bodemsanering of de andere maatregelen, vermeld in titel III, hoofdstuk VI, afdeling III en VI, op siteniveau ambtshalve uit te voeren.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-34370481-46ae-4766-975a-19b841a024ea, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-34370481-46ae-4766-975a-19b841a024ea, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-34370481-46ae-4766-975a-19b841a024ea, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (context by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

### flemish-soil-decree-2006 p-13e51997d1c93dcd4f24d7c6 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 5. De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen. Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had.
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag van de vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering en de eventuele nazorg uit te voeren. De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (context by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-d39862839ecea9f602fc9987 (context by lk-3822e406-7c93-48de-b95e-4255060ffcd3, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
...
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (cited by lk-3822e406-7c93-48de-b95e-4255060ffcd3, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (context by lk-3822e406-7c93-48de-b95e-4255060ffcd3, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (context by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (cited by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-60b98cefc002b168be51130b (cited by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-0a65ed5a9624097630a8dc00 (context by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§4. De Vlaamse Regering kan nadere regels vaststellen over de wijze waarop de inhoud van de bodemverontreinigingsverkenner en de bodemverontreinigingsfiches wordt weergegeven.
```

### flemish-soil-decree-2006 p-2d8c64e199667b75fc2b93c9 (cited by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-46c7dcb6c51ce0a8740627f6 (context by lk-3e3d3584-9640-4857-83b6-8f016afb774a)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

