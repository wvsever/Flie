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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-00de820a-9ae9-4d7b-92f9-2435d677ae8a

- inputSha256: `66187ea3fa611c07d74449d604802ee91236aa5d8bab17dda54146c597f20e8d`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-042b4e28206a62b404f4cf03 (context), flemish-soil-decree-2006/p-c6118fa79b74730f15d35966 (cited), flemish-soil-decree-2006/p-69b7d806f315f67669bda986 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00de820a-9ae9-4d7b-92f9-2435d677ae8a","kind":"deadline","title":"OVAM remediation commencement deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-c6118fa79b74730f15d35966","versionId":"1083032","versionStart":"2008-06-01","quote":"De OVAM kan de termijn bepalen waarbinnen de bodemsaneringswerken moeten worden aangevat."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"May set the period within which soil remediation works must commence.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 53. (Codex version 1083032; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 53, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-011dacd7-2d65-41d4-ab4c-c687d1c7efed

- inputSha256: `56b0921b9f65c7b362f7fd0c36eab4b6fca98447ed487f2045137c9b4694ba16`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a1bdb74b29f6bbe800841cdb (context), flemish-soil-decree-2006/p-aefb6bd43d8fda833c42ed90 (cited), flemish-soil-decree-2006/p-657fedf252e783660f96e75e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-011dacd7-2d65-41d4-ab4c-c687d1c7efed","kind":"reference","title":"Soil transfer exemption application implementing rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-aefb6bd43d8fda833c42ed90","versionId":"1124466","versionStart":"2009-02-14","quote":"De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag tot vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren. De Vlaamse Regering kan nadere regelen vaststellen betreffende de stukken die, op straffe van onontvankelijkheid van de aanvraag, bij het gemotiveerd standpunt, vermeld in artikel 105, § 1, moeten worden gevoegd."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Prescribes processing rules for exemption requests and may require supporting documents on pain of inadmissibility.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 106. (Codex version 1124466; publisher start 2009-02-14T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-02-14","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 106, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-080d82a9-833a-4715-8a10-2d88d13eda66

- inputSha256: `b4d9f668d7f8437696b384d8fbd9701eb67c50bd928cc49fde8ab16ec0c1c3d7`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-83c67ba6d43ea239a9150349 (context), flemish-permit-government-decree-2015/p-2ea842eab46bdcc3baf1bc11 (cited), flemish-permit-government-decree-2015/p-3b8bd9b46aa3b76dba20ca20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-080d82a9-833a-4715-8a10-2d88d13eda66","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 84, second paragraph (version from 23 February 2017): if the competent authority finds during the simplified permit procedure that the ordinary procedure applies, it stops the procedure; no administrative appeal is possible against the stop, the applicant is informed and must file an application under the ordinary procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2ea842eab46bdcc3baf1bc11","versionId":"1283700","versionStart":"2017-02-23","quote":"Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure."}],"actor":{"text":"Competent authority handling an application in the simplified permit procedure; the permit applicant.","evidenceIds":["e1"]},"action":{"text":"The authority stops the simplified procedure when the ordinary procedure applies and informs the applicant, who must file a new application under the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the authority finds, during the simplified procedure, that the ordinary permit procedure applies.","evidenceIds":["e1"]}],"exceptions":[{"text":"No administrative appeal is possible against the stop of the procedure.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 84 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 of the decree of 25 April 2014 and the time limits of the simplified procedure were not read; possible judicial remedies against the stop were not examined.","The first paragraph of art. 84 (the minimum content of a decision on the application taken under art. 46 of the decree of 25 April 2014) is a separate rule and is not stated in this record.","LR5 improvement 2026-12-23: the timing entry and its evidence on art. 84, first paragraph (minimum content of a decision), were removed because that is a separate rule and not a time element of the stop of the simplified procedure (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 84, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ac99ffe-3518-4a25-ab7a-116145d9bd23

- inputSha256: `f2f7cab81d7f9348a4c034f6a3220362f95a09d370a6daa31c6a16a780256632`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-16cb955802ca20b7ae2d7d5b (context), flemish-soil-decree-2006/p-9659c29c978b0c02c075c3d8 (cited), flemish-soil-decree-2006/p-93c3f2abe50dc7a809228620 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ac99ffe-3518-4a25-ab7a-116145d9bd23","kind":"financial","title":"Mixed contamination remediation financing allocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9659c29c978b0c02c075c3d8","versionId":"1248596","versionStart":"2015-01-01","quote":"In afwijking van artikel 13, eerste lid, en artikel 24 gebeurt de (pre)financiering van de uitvoering van het beschrijvend bodemonderzoek en de bodemsanering door de saneringsplichtige personen, vermeld in artikel 27ter, volgens een verdeelsleutel die door de OVAM op basis van de beschikbare gegevens naar alle redelijkheid wordt vastgesteld. De Vlaamse Regering bepaalt nadere regels voor de vaststelling van de verdeelsleutel."}],"actor":{"text":"Persons responsible under article 27ter","evidenceIds":["e1"]},"action":{"text":"Prefinance or finance descriptive investigation and remediation according to an allocation key determined reasonably by OVAM from available information, subject to government detailed rules.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 27quater. (Codex version 1248596; publisher start 2015-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 27quater, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-0000000049e6

- inputSha256: `8a407f12e7aa606d57986eaa72748daf55a6ec9ef463846e47ed668df5273928`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-ec56218ff3b2ef3571de3675 (context), flemish-soil-decree-2006/p-868a0f8149318d9b4f9a5d09 (cited), flemish-soil-decree-2006/p-30cc16c83841819c2ed605a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-0000000049e6","kind":"deadline","title":"Municipal risk land inventory personal data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-868a0f8149318d9b4f9a5d09","versionId":"1505165","versionStart":"2024-06-22","quote":"§6. De persoonsgegevens die de gemeente in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, verwerkt, worden door de gemeente bewaard tot maximaal zolang de grond is opgenomen in de gemeentelijke inventaris, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn."}],"actor":{"text":"Municipality","evidenceIds":["e1"]},"action":{"text":"Retain personal data for risk land inventory at most while land is listed, or at most one year after expiry of applicable limitation periods if longer.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 174ter (Codex version 1505165; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 174ter, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-0000000049e7

- inputSha256: `8a17aa6b6f57ee1e8f6c0d2eb99b1ce0144c5555cf95708100b47dbdd4fb89e3`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-ec56218ff3b2ef3571de3675 (context), flemish-soil-decree-2006/p-868a0f8149318d9b4f9a5d09 (cited), flemish-soil-decree-2006/p-30cc16c83841819c2ed605a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-0000000049e7","kind":"deadline","title":"Municipal soil incident personal data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-868a0f8149318d9b4f9a5d09","versionId":"1505165","versionStart":"2024-06-22","quote":"De persoonsgegevens die in het kader van het optreden van de burgemeester als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid, worden verwerkt, worden door de gemeente bewaard tot maximaal 10 jaar na het afhandelen van het dossier, of tot maximaal 1 jaar na het verstrijken van de toe- passelijke verjaringstermijnen als die termijnen langer zijn."}],"actor":{"text":"Municipality","evidenceIds":["e1"]},"action":{"text":"Retain personal data processed for mayor's competent-authority incident role at most ten years after dossier closure, or one year after expiry of applicable limitation periods if longer.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 174ter (Codex version 1505165; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 174ter, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-000000004a47

- inputSha256: `347d5c9ee988951802a4fe97d93c4d040231aa574a1d8ac056b55e9bfcc30ffb`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-74bd8b37bc203754fa4818fb (context), flemish-soil-decree-2006/p-c113b957f6106c2711d243af (cited), flemish-soil-decree-2006/p-4694bdb4bd75042b283cd921 (context), flemish-soil-decree-2006/p-868a0f8149318d9b4f9a5d09 (context), flemish-soil-decree-2006/p-30cc16c83841819c2ed605a6 (cited), flemish-soil-decree-2006/p-675918744460d75d33485098 (cited), flemish-soil-decree-2006/p-35e0c9f18434d92eab5b973d (context), flemish-soil-decree-2006/p-079b58e863d442824e2833e5 (context), flemish-soil-decree-2006/p-b2a64a2f990014f0aa8d22d6 (cited), flemish-soil-decree-2006/p-4178dc85b1f1addb25eeefc2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-000000004a47","kind":"deadline","title":"Soil Decree art. 174sexies § 6: the heating-oil-tank Fund (art. 82bis, 2°) may keep personal data processed for following up soil files at most ten years after its § 2 activities end, or at most one year after longer limitation periods expire","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-c113b957f6106c2711d243af","versionId":"1505178","versionStart":"2024-06-22","quote":"§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de in paragraaf 2 vermelde werkzaamheden van het Fonds, vermeld in artikel 82bis, 2°, of tot maximaal 1 jaar na het verstrijken van de toepas- selijke verjaringstermijnen als die termijnen langer zijn."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-30cc16c83841819c2ed605a6","versionId":"1505178","versionStart":"2024-06-22","quote":"Het Fonds, vermeld in artikel 82bis, 2°, treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-675918744460d75d33485098","versionId":"1505178","versionStart":"2024-06-22","quote":"Het Fonds, vermeld in artikel 82bis, 2°, verwerkt de persoonsgegevens voor de opvolging van bodemdossiers, vermeld in titel III, hoofdstuk VI, afdeling VIbis."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-b2a64a2f990014f0aa8d22d6","versionId":"1368941","versionStart":"2019-04-07","quote":"2° Fonds: de rechtspersoon die erkend is conform artikel 14 van het samenwerkingsakkoord van 25 juli 2018;"}],"actor":{"text":"The Fund of Soil Decree art. 82bis, 2°: the legal person recognised under art. 14 of the cooperation agreement of 25 July 2018 on soil remediation of filling stations and heating-oil tanks, acting as controller for the purposes of art. 174sexies § 2.","evidenceIds":["e1","e2","e4"]},"action":{"text":"May keep the personal data it processes for following up soil files under title III, chapter VI, section VIbis for at most ten years after those activities of the Fund end, or for at most one year after the applicable limitation periods expire if those periods are longer.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The data are processed by the Fund for the purpose of § 2: following up soil files under title III, chapter VI, section VIbis (heating-oil tanks).","evidenceIds":["e3"]}],"timing":[{"text":"Maximum retention: ten years after the end of the Fund's § 2 activities, or one year after expiry of the applicable limitation periods where those are longer.","evidenceIds":["e1"]}],"quantities":[{"text":"Ten years; one year.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 174sexies (Codex version 1505178; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Section 6 sets a maximum ('tot maximaal'), not a minimum retention period. Data categories (§ 3: identity, address and land data) and data subjects (§ 4: owner and user of the land, operator on the land, soil remediation expert) and disclosure to OVAM or to third parties under a legal duty (§ 5) are in the same article and not restated as claims.","Actor: only the recognised Fund is bound; a construction company, tank installer or soil remediation expert processing its own customer data is not the Fund and is not governed by this paragraph. The cooperation agreement of 25 July 2018 (art. 14) and the current recognition decision were not read; which body is recognised is not established here. Construction relevance is low.","LR5 improvement 2026-12-16: a GPT-6.2 initial review (chatgpt-p1-016-20261213-1923) found the actor 'Fund' and the unanchored 'paragraph 2' too vague; the actor now cites art. 82bis, 2° and art. 174sexies § 1, the § 2 purpose is a condition, and both maxima are kept. Quotations checked against the archived Codex text (version 1505178, from 22 June 2024).","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 174sexies, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-000000004a9f

- inputSha256: `64ae2610a7d9681515de55a6488b8525fd6ebc7f1025c09df5ccfb8e8d2c6cb0`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-c09dd3ba1121843ccd952a79 (context), flemish-soil-decree-2006/p-37282d8925691ffa34bff62f (cited), flemish-soil-decree-2006/p-aa8e345e7bfd7028ff3ed62e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-000000004a9f","kind":"financial","title":"Soil remediation exemption request fee authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-37282d8925691ffa34bff62f","versionId":"1507022","versionStart":"2026-04-01","versionEnd":"2999-12-31","quote":"§ 3. De Vlaamse Regering kan de beoordeling van een aanvraag tot vrijstelling van de saneringsplicht afhankelijk stellen van de betaling van een retributie."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May make assessment of remediation obligation exemption request conditional on payment of a fee.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 162. (Codex version 1507022; publisher start 2026-04-01T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 162, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-000000004cfa

- inputSha256: `fd30784d365ce51551ce3805c52a02371db2594c3a0d9b8c9e20481a62bf3c7a`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-fcbf867f5787355454ad36d1 (context), flemish-soil-decree-2006/p-f02d650f177625ccc07565eb (cited), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-000000004cfa","kind":"exception","title":"Soil ex officio execution legal mortgage bankruptcy exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f02d650f177625ccc07565eb","versionId":"1510496","versionStart":"2024-07-20","quote":"§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring."}],"actor":{"text":"OVAM and persons subject to cost recovery","evidenceIds":["e1"]},"action":{"text":"Economic Law Code article XX.113 second paragraph does not apply to statutory mortgage for ex officio execution costs when OVAM decided and notified article 160 persons before bankruptcy judgment.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 161. (Codex version 1510496; publisher start 2024-07-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 161, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-000000004eea

- inputSha256: `c21fe503cd28f9f03ce3b4c4e3b86218bb13ccd7bdf5fbf400eaf8050dbf3ed2`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context), flemish-soil-decree-2006/p-f432ce9c7e03aed3e51b577d (cited), flemish-soil-decree-2006/p-fa7ae2b45e6e0cc3b482b6af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-000000004eea","kind":"reference","title":"Soil Decree art. 3, § 2 (version from 23 March 2026): soil remediation policy aims as far as possible at the soil-quality reference values (richtwaarden), which the Flemish Government sets; where full multifunctional quality is not feasible it may set values approaching it as far as reasonably possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f432ce9c7e03aed3e51b577d","versionId":"1540452","versionStart":"2026-03-23","quote":"§ 2. Het beleid inzake bodemsanering is er op gericht om zoveel mogelijk de richtwaarden voor bodemkwaliteit te realiseren. Deze richtwaarden worden door de Vlaamse Regering vastgesteld en beantwoorden aan het gehalte aan verontreinigende stoffen of organismen op of in de bodem, dat toelaat dat de bodem al zijn functies kan vervullen zonder dat enige beperking moet worden opgelegd. Als het vanwege wetenschappelijk-technische vaststellingen of socio-economische overwegingen niet haalbaar is om dit multifunctionele kwaliteitsniveau volledig te waarborgen, kan de Vlaamse Regering richtwaarden vaststellen die het voormelde kwaliteitsniveau zoveel als redelijkerwijze mogelijk is, te benaderen, rekening houdend met voormelde vaststellingen en overwegingen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Sets the reference values for soil quality (richtwaarden): the content of pollutants or organisms on or in the soil at which the soil can fulfil all its functions without any restriction. Where scientific-technical findings or socio-economic considerations make it infeasible to guarantee that multifunctional quality level fully, it may ('kan') set reference values that approach that level as far as reasonably possible. The soil remediation policy aims to achieve the reference values as far as possible; this is a policy objective, not a duty on a company to reach them.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 3. (Codex version 1540452; publisher start 2026-03-23T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The reference values (richtwaarden, art. 3, § 2) are distinct from the target values for soil quality (streefwaarden, art. 3, § 3, p-fa7ae2b45e6e0cc3b482b6af: the normal background content of non-contaminated soils, which soil protection policy aims to maintain) and from the soil remediation standards (bodemsaneringsnormen) that trigger the duties of art. 9; the remediation goals of arts. 10 (new contamination) and 21 (historical contamination) differ again. Exceeding a reference value does not by itself trigger art. 9. Under art. 138, § 1, third paragraph (p-78c424dada467c41a117b496), the values for free use of soil materials equal these reference values.","The numerical reference values are set by the Flemish Government in VLAREBO and were not read for this record; they stay unknown here.","LR5 improvement 2026-12-16 (after blind Opus reviews run-lr5-opus-w17-c435-a and -b and GPT-6.2 review chatgpt-p1-016-20261213-1923): 'target values' was replaced by 'reference values (richtwaarden)' to keep them apart from the streefwaarden of § 3 and the remediation standards, and the action now states the policy aim as an objective and the approximating values as an option.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-000000004f51

- inputSha256: `c2f90c8201420322dc279bc42b02708a51c9ef89edbbbeecf787381a8308a74b`
- dependencyDigests: `{"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8": "923cea5fc84181b9ded402c27a76cfa2332a1357aa0496df780d500d7af1f94a", "lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3": "3f27bd3a26acb2be57867e123fbe044c8dcc466250083610a7ef0cc8b16d9704", "lk-95361508-c4d5-4fef-b39f-4655f36c9f81": "77f14d7f794f8cd89a124fd6d31df7c66e26c5d54e0f6cd14d231a53751f006f", "lk-da6c82f9-9a21-4419-bb85-14a427d6982b": "e05ab63119d5d18fdbf1d9953363b7c0155644a40bdbc38088eed11241fed390"}`
- passages: flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (cited), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (cited), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (context), flemish-soil-decree-2006/p-48b9b65585d070c2bbaa8c60 (context), flemish-soil-decree-2006/p-6948cb17a7411ef3dba1ca7b (cited), flemish-soil-decree-2006/p-c3f76654d80e3e21b8a91333 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-000000004f51","kind":"exception","title":"Soil Decree art. 9, § 5 (version from 23 March 2026), with art. 74: art. 9, § 2 (descriptive soil investigation without delay) and § 4 (remediation criterion where the standards cannot be applied) do not apply to soil damage incidents handled under arts. 74 to 82, which cover only incidents reported to the competent authority within thirty days and whose effective treatment lasts at most one hundred and eighty days","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-c131c6ea2ae4af0d11c30f14","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-6948cb17a7411ef3dba1ca7b","versionId":"1329960","versionStart":"2018-02-12","quote":"De bepalingen van deze afdeling zijn enkel van toepassing op schadegevallen die gemeld worden bij de bevoegde overheid binnen een termijn van dertig dagen nadat ze zich hebben voorgedaan en waarbij de effectieve behandeling van de bodemverontreiniging maximaal honderdtachtig dagen duurt."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-b90ecb9ce532f1fb744acb67","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2."}],"actor":{"text":"Person who treats a soil damage incident under arts. 74 to 82 and who would otherwise be bound by the new-contamination duties of art. 9 (art. 9, § 5 itself names no actor).","evidenceIds":["e1"]},"action":{"text":"For such an incident, art. 9, § 2 (descriptive soil investigation without delay where there are clear indications that the soil remediation standards are or may be exceeded) and § 4 (the remediation criterion of art. 19, §§ 1 and 2, where the contamination cannot be tested against the standards) do not apply. Art. 9, § 5 does not disapply the other paragraphs of art. 9, such as § 3.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"The event is a soil damage incident (schadegeval): an unforeseen event that gives rise to soil contamination (art. 2, 26°).","evidenceIds":["e2"]},{"text":"The incident is handled in accordance with arts. 74 to 82, which apply only to incidents reported to the competent authority within thirty days after they occurred and whose effective treatment of the soil contamination lasts at most one hundred and eighty days (art. 74). An incident that misses either condition stays under art. 9, § 2 and § 4.","evidenceIds":["e1","e3"]}],"limitations":["Draft reading of archived Article 9. (Codex version 1540453; publisher start 2026-03-23T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Art. 74 read in Codex version 1329960 (from 12 February 2018) and art. 2, 26° in version 1505113 (from 22 June 2024); no future version of arts. 9 or 74 is archived.","The competent authority, the immediate notification and treatment duties and the separate 180-day treatment order of arts. 75 to 82 are not restated; see lk-95361508-c4d5-4fef-b39f-4655f36c9f81. The thirty-day reporting window of art. 74 is an eligibility condition, not permission to delay notification. Residual contamination after treatment (art. 79) and the separate heating-oil-tank regime (art. 82quater and following) are not covered.","LR5 improvement 2026-12-16 (after blind Opus reviews run-lr5-opus-w17-c435-a and -b and GPT-6.2 review chatgpt-p1-016-20261213-1923): the title no longer speaks of exclusion from 'ordinary contamination provisions' but names art. 9, §§ 2 and 4 only; the schadegeval definition and the art. 74 conditions (reporting within thirty days, effective treatment of at most one hundred and eighty days) were added, and the exception was linked to the art. 11 duties that carry out art. 9, § 2.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3","evidenceIds":["e1","e3"],"note":"Art. 9, § 5 disapplies the art. 9, § 2 investigation duty, which art. 11, first paragraph, 1° places on the operator, for incidents handled under arts. 74 to 82."},{"type":"EXCEPTION_TO","target":"lk-da6c82f9-9a21-4419-bb85-14a427d6982b","evidenceIds":["e1","e3"],"note":"Same exception for the duty art. 11, first paragraph, 2° places on the user."},{"type":"EXCEPTION_TO","target":"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8","evidenceIds":["e1","e3"],"note":"Same exception for the duty art. 11, first paragraph, 3° places on the owner."},{"type":"DEPENDS_ON","target":"lk-95361508-c4d5-4fef-b39f-4655f36c9f81","evidenceIds":["e1"],"note":"The exception applies only to incidents treated in accordance with arts. 74 to 82, whose treatment duty that record states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e1","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-00000000526f

- inputSha256: `6f7e468527813385f3ffac352a85f1c2e6bf01a4a4d743168ff8ab53f485cd67`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-41d3e33e8faad16a3d971093 (context), flemish-soil-decree-2006/p-486b62f5fbd3a4617881197f (cited), flemish-soil-decree-2006/p-97e356c581d8b16eb736c282 (context), flemish-soil-decree-2006/p-b3e0cb660bbb4244bdd9bebc (context), flemish-soil-decree-2006/p-86b8a28778da001d4911a19b (cited), flemish-soil-decree-2006/p-de2b2da54b7d7727b9a87ee1 (context), flemish-soil-decree-2006/p-c8be7638ee59ce44ecbdb628 (context), flemish-soil-decree-2006/p-951d4e895821464fccfa67ab (cited), flemish-soil-decree-2006/p-c0fb903629bfe6b446f64a6e (context), flemish-soil-decree-2006/p-c0f48091c372d35699b337af (context), flemish-soil-decree-2006/p-65932e48a1ab600a0e08cd65 (cited), flemish-soil-decree-2006/p-d6c60fe1277c1710464181b3 (context), flemish-soil-decree-2006/p-99e259364e287a571dcfece9 (context), flemish-soil-decree-2006/p-a193f828e9cfdf7050d7f61b (cited), flemish-soil-decree-2006/p-2924b6e6da268967d428cf9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-00000000526f","kind":"definition","title":"Soil Decree art. 174bis, § 2 (version from 20 August 2026): OVAM is the GDPR controller for processing of personal data described in or following from the Soil Decree and its implementing decrees, without prejudice to the second paragraph, arts. 174ter and 174quater and other express provisions; the Flemish Government is controller for administrative appeals and for arts. 95, 98, 139, 164 and 165","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-486b62f5fbd3a4617881197f","versionId":"1548632","versionStart":"2026-08-20","quote":"§2. Met behoud van de toepassing van het tweede lid en artikel 174ter en 174quater en tenzij uitdrukkelijk elders bepaald, treedt de OVAM op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevens- bescherming voor verwerkingen van persoonsgegevens beschreven in of volgend uit dit decreet en haar uitvoeringsbesluiten."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-486b62f5fbd3a4617881197f","versionId":"1548632","versionStart":"2026-08-20","quote":"De Vlaamse Regering verwerkt persoonsgegevens in het kader van het administratief beroep en in het kader van artikel 95, 98, 139, 164 en 165. Ze treedt daarbij op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-86b8a28778da001d4911a19b","versionId":"1505165","versionStart":"2024-06-22","quote":"§1. De gemeenten treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, en waar de burgemeester optreedt als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-951d4e895821464fccfa67ab","versionId":"1548634","versionStart":"2026-08-20","quote":"De bodemsaneringsdeskundige treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-65932e48a1ab600a0e08cd65","versionId":"1548635","versionStart":"2026-08-20","quote":"De organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-a193f828e9cfdf7050d7f61b","versionId":"1548636","versionStart":"2026-08-20","quote":"§ 1. De erkende organisaties, vermeld in artikel 95, treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2."}],"actor":{"text":"OVAM and Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"OVAM acts as controller within the meaning of GDPR art. 4(7) for processing of personal data described in or following from the Soil Decree and its implementing decrees, except where the exceptions below apply. The Flemish Government processes personal data for the administrative appeal and for arts. 95, 98, 139, 164 and 165 and acts as controller for that processing.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The Flemish Government's own controller role for the administrative appeal and arts. 95, 98, 139, 164 and 165 (§ 2, second paragraph).","evidenceIds":["e1","e2"]},{"text":"Art. 174ter: municipalities are controllers for managing the municipal inventory (art. 7) and where the mayor acts as competent authority for soil damage incidents (art. 75, second paragraph).","evidenceIds":["e1","e3"]},{"text":"Art. 174quater: the soil remediation expert is controller for the purposes of art. 174quater, § 2.","evidenceIds":["e1","e4"]},{"text":"Other express provisions ('tenzij uitdrukkelijk elders bepaald'), an open clause; for example art. 174quinquies makes the organisations of title III, chapter XIII, section II controllers for their § 2 purposes and art. 174septies makes the recognised organisations of art. 95 controllers for their § 2 purposes.","evidenceIds":["e1","e5","e6"]}],"limitations":["Draft reading of archived Article 174bis (Codex version 1548632; publisher start 2026-08-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Arts. 174ter (version 1505165, from 22 June 2024), 174quater (version 1548634), 174quinquies (version 1548635) and 174septies (version 1548636, all from 20 August 2026) were read for the exceptions; no future versions are archived. The list of other express provisions is open and was not exhausted.","The decree's allocation of controller roles does not decide every data-sharing purpose, nor the GDPR role of an ordinary contractor that is not one of the named actors; a soil remediation expert is not OVAM's processor merely because OVAM receives its reports. Retention under art. 174bis, § 7 is stated in lk-0b160003-b110-4e16-8016-00000000529d.","LR5 improvement 2026-12-16 (after blind Opus reviews run-lr5-opus-w17-c435-a and -b and GPT-6.2 review chatgpt-p1-016-20261213-1923): the 'stated exceptions' are now listed with evidence: the second paragraph, arts. 174ter and 174quater and the open clause for other express provisions (arts. 174quinquies and 174septies as examples).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 174bis, Art. 174quater, Art. 174quinquies, Art. 174septies, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-00000000529d

- inputSha256: `ed89f1e545f591e4110d0574f3f3b85b13123828634b741ac9b08e28cd611402`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-82808c1b0ccd3fe2dce39cff (context), flemish-soil-decree-2006/p-c8be7638ee59ce44ecbdb628 (cited), flemish-soil-decree-2006/p-951d4e895821464fccfa67ab (context), flemish-soil-decree-2006/p-b1af062c4eecd6482b8862f9 (context), flemish-soil-decree-2006/p-41d3e33e8faad16a3d971093 (cited), flemish-soil-decree-2006/p-486b62f5fbd3a4617881197f (context), flemish-soil-decree-2006/p-fc73c9266de8d92c73dd1553 (context), flemish-soil-decree-2006/p-9c870695c216e9a8f05b3be6 (cited), flemish-soil-decree-2006/p-040af99ade28440742236ad6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-00000000529d","kind":"deadline","title":"Soil Decree art. 174bis, § 7 (version from 20 August 2026): the controllers of art. 174bis, § 2 keep personal data at most ten years after the dossier is closed, or at most one year after the applicable limitation periods expire if those are longer; land information register data (art. 5, § 1) are kept as long as the statutory task lasts","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-c8be7638ee59ce44ecbdb628","versionId":"1548632","versionStart":"2026-08-20","quote":"§7. De persoonsgegevens worden bewaard tot maximaal 10 jaar na de afhandeling van het dossier of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-c8be7638ee59ce44ecbdb628","versionId":"1548632","versionStart":"2026-08-20","quote":"In afwijking van het eerste lid worden de gegevens van het grondeninformatieregister, vermeld in artikel 5, §1, bewaard zolang de decretale taak duurt."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-41d3e33e8faad16a3d971093","versionId":"1548632","versionStart":"2026-08-20","quote":"§1. Deze bepaling regelt de verwerking van persoonsgegevens door de verwerkingsverantwoordelijken, vermeld in paragraaf 2, in het kader van dit decreet en haar uitvoeringsbesluiten."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-9c870695c216e9a8f05b3be6","versionId":"1280392","versionStart":"2016-01-08","quote":"§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd."}],"actor":{"text":"The controllers of art. 174bis, § 2 (OVAM and, for the administrative appeal and arts. 95, 98, 139, 164 and 165, the Flemish Government). § 7 names no actor; art. 174bis, § 1 limits the article to processing by the controllers of § 2.","evidenceIds":["e1","e3"]},"action":{"text":"Keep the personal data at most ten years after the dossier is closed (afhandeling van het dossier) or, where the applicable limitation periods are longer, at most one year after they expire. Both periods are maximum retention periods, not minimums.","evidenceIds":["e1"]},"exceptions":[{"text":"By derogation, the data of the land information register that OVAM keeps under art. 5, § 1 are kept as long as the statutory task lasts. The derogation covers that register only, not every soil-data file.","evidenceIds":["e2","e4"]}],"limitations":["Draft reading of archived Article 174bis (Codex version 1548632; publisher start 2026-08-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Art. 5, § 1 read in Codex version 1280392 (from 8 January 2016). Which limitation period applies, and how long data are actually needed, depends on the case and is not settled here; GDPR storage limitation still applies within the ceilings.","Other controllers have their own retention rules: municipalities (art. 174ter, § 6), soil remediation experts (art. 174quater, § 6, lk-0b160003-b110-4e16-8016-0000000052ea), the organisations of title III, chapter XIII, section II (art. 174quinquies, § 6, lk-0b160003-b110-4e16-8016-000000005346) and the recognised organisations of art. 95 (art. 174septies, § 6). This record sets no retention rule for a construction company's own records.","LR5 improvement 2026-12-16 (after blind Opus reviews run-lr5-opus-w17-c435-a and -b and GPT-6.2 review chatgpt-p1-016-20261213-1923): the land information register derogation moved from the action to the exceptions and is limited to the OVAM register of art. 5, § 1; the actor is now derived from art. 174bis, §§ 1 and 2; the start of the ten-year period is stated as the closure of the dossier.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 174bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-b110-4e16-8016-0000000052ea

- inputSha256: `c0ba24edc16f5d90d022cceeb31c38cf6be98ea1aff7cb2bd0d911b3287d2acc`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-b93c3cc6b6d29eba36901813 (context), flemish-soil-decree-2006/p-c0f48091c372d35699b337af (cited), flemish-soil-decree-2006/p-65932e48a1ab600a0e08cd65 (context), flemish-soil-decree-2006/p-c8be7638ee59ce44ecbdb628 (context), flemish-soil-decree-2006/p-951d4e895821464fccfa67ab (cited), flemish-soil-decree-2006/p-c0fb903629bfe6b446f64a6e (cited), flemish-soil-decree-2006/p-7e2132b40a68232cb568bd73 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-b110-4e16-8016-0000000052ea","kind":"deadline","title":"Soil Decree art. 174quater, § 6 (version from 20 August 2026): a soil remediation expert may keep the personal data it processes as controller for the purposes of § 2 at most ten years after the end of that work, or at most one year after the applicable limitation periods expire if those are longer","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-c0f48091c372d35699b337af","versionId":"1548634","versionStart":"2026-08-20","quote":"§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de bodemsaneringsdeskundige, vermeld in paragraaf 2, of tot maximaal 1 jaar na het verstrijken van de toepasselijke ver- jaringstermijnen als die termijnen langer zijn."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-951d4e895821464fccfa67ab","versionId":"1548634","versionStart":"2026-08-20","quote":"§1. Deze bepaling regelt de verwerking van persoonsgegevens door de bodemsaneringsdeskundige in het kader van dit decreet en de uitvoeringsbesluiten ervan, en in het kader van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de uitvoeringsbesluiten ervan."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-c0fb903629bfe6b446f64a6e","versionId":"1548634","versionStart":"2026-08-20","quote":"§2. De bodemsaneringsdeskundige verwerkt de persoonsgegevens voor de volgende doeleinden:\n1° de uitvoering van bodemonderzoeken en de opmaak van het verslag ervan;\n2° het opstellen van bodemsaneringsprojecten;\n3° de opvolging van bodemsaneringswerken;\n4° het nemen van maatregelen ten aanzien van de bodem;\n5° het beheer van het gebruik en de traceerbaarheid van bodemmaterialen."}],"actor":{"text":"Soil remediation expert","evidenceIds":["e1"]},"action":{"text":"May keep ('kunnen') the personal data at most ten years after the end of its work referred to in § 2, or, where the applicable limitation periods are longer, at most one year after they expire. Both periods are ceilings, not minimum retention periods.","evidenceIds":["e1"]},"conditions":[{"text":"Only personal data the soil remediation expert processes under the Soil Decree and its implementing decrees, and under DABM title V, chapter 6 and its implementing decrees (art. 174quater, § 1).","evidenceIds":["e2"]},{"text":"Processed for the purposes of § 2: carrying out soil investigations and reporting on them, drawing up soil remediation projects, following up soil remediation works, taking measures concerning the soil, and managing the use and traceability of soil materials.","evidenceIds":["e1","e3"]}],"limitations":["Draft reading of archived Article 174quater (Codex version 1548634; publisher start 2026-08-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The rule does not govern the expert's other records, such as staff or customer administration outside the § 2 purposes. The period runs from the end of the statutory work in § 2, not from a customer contract date; which limitation period applies is case-specific and not settled here.","LR5 improvement 2026-12-16 (after blind Opus reviews run-lr5-opus-w17-c435-a and -b and GPT-6.2 review chatgpt-p1-016-20261213-1923): the 'paragraph 2 work' is now anchored in art. 174quater, §§ 1 and 2 with the five purposes quoted.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 174quater, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684

- inputSha256: `3d7b1969dea0ca0117656e2ef4b57bb87f5d19aee89430b74597ae6735548a40`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6f225306456045a321d9def3 (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (cited), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684","kind":"definition","title":"Flemish Environmental Permit Government Decree 2015, art. 12 (version from 23 February 2017): a change to the permitted operation of a classified installation or activity counts as a limited change (beperkte verandering) when it brings no significant additional risk for people or the environment and does not significantly increase nuisance; a change adding a new class 1 or 2 classification rubric, a change by addition under DABM art. 5.1.1, 12°, c), an extension of permitted installations by more than 50% and certain changes to IPPC (GPBV) installations are always deemed significant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;\n2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :\n1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :"}],"actor":{"text":"Operator (exploitant) of a permitted classified installation or activity that changes its operation; the competent authority judging the change.","evidenceIds":["e1"]},"action":{"text":"Treats the change as a limited change when it brings no significant additional risk to people or the environment and does not significantly increase nuisance. Art. 11, 1°, a) refers to this definition; the procedure that follows from it is described in lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6, not here.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Always deemed significant (not a limited change): a change by modification and extension that adds a new classification rubric with a class 1 or class 2 installation or activity, and a change by addition as defined in DABM art. 5.1.1, 12°, c).","evidenceIds":["e2"]},{"text":"Always deemed significant: certain changes of IPPC (GPBV) installations, namely those with significant negative effects and those that on their own meet the threshold of a rubric marked X in the fourth column of the classification list.","evidenceIds":["e4"]}],"quantities":[{"text":"An extension of one or more permitted installations or activities by more than 50% is always deemed significant; the 50% is measured against the installation or activity permitted after a procedure with a public inquiry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 12 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The classification list (indelingslijst, annex 1 to VLAREM II) and DABM art. 5.1.1 were not checked; whether a given depot, workshop or site installation is classified, and in which class, was not verified.","Art. 17, §§ 3 and 4, of the decree of 25 April 2014, which art. 11 reserves (archived flemish-permit-decree-2014, version from 1 September 2019, passages p-20818f5d529b7a4d6e4fe6bc and p-d404a2c2e05d2279ac855364), make the simplified permit procedure inapplicable to projects whose application must include an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 on nature conservation, and to projects for which a decision of the municipal council under art. 31 on the construction, change, relocation or removal of a municipal road is required. They limit the procedure, not the definition of a limited change.","LR5 improvement 2026-12-23: the consequence under art. 11, 1°, a) now states its two qualifiers from the art. 11 text: only for a project that concerns exclusively the operation of a classified installation or activity, and without prejudice to art. 17, §§ 3 and 4, of the decree of 25 April 2014 (finding of review claude-w25-rev-a).","LR5 improvement 2026-12-24: the action now keeps only the art. 12 test and refers to lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6 for the art. 11, 1°, a) procedure (finding f1 of the blind Opus final review claude-w25-rev-a); the limitation that art. 17, §§ 3 and 4, of the decree of 25 April 2014 were not read is replaced by their content from the archived text (finding f1 of claude-w25-rev-b, package lp-8e09609e22f7115d53809a94).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-10-23","evidenceIds":["e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 11, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-21afa945-f924-4a0e-a973-7eb90b86b4f2

- inputSha256: `4a9d3431c82f12728b12cef28c9b0e26dec5d64e8a3dc2c4cb49e3f49e8bc73e`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-387ffbe2e5bac6820dc98615 (context), flemish-permit-government-decree-2015/p-2c20d1af119d7e54a2d30c57 (cited), flemish-permit-government-decree-2015/p-1561599049d9d0fc5405ceaf (context), flemish-permit-government-decree-2015/p-e387591e5451cc6cfed60198 (cited), flemish-permit-government-decree-2015/p-3ca90a8678e074425480184e (context), vcro-codex/p-760ebb2c3759b0a98979d5ce (context), vcro-codex/p-76017944172658422393ecec (cited), vcro-codex/p-c803303b139b81db17c3a525 (cited), vcro-codex/p-746cd607c17cbc81827eb641 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21afa945-f924-4a0e-a973-7eb90b86b4f2","kind":"definition","title":"Flemish Spatial Planning Code (VCRO) art. 4.1.1, 11° (version from 20 July 2024), repeated in addenda B38 and B39 of the Omgevingsvergunningsbesluit notification forms (attached outbuildings and subordinate dwelling units, version from 3 November 2026): for the application of the VCRO title that contains art. 4.1.1, stability works (stabiliteitswerken) are works on the structural elements of a construction, such as replacing roof trusses or load-bearing roof beams (except local repairs) and wholly or partly rebuilding or replacing exterior walls or load-bearing interior walls, even when the existing bricks are reused; the forms ask whether the notification concerns such works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:\na) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Heeft de melding betrekking op stabiliteitswerken?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e387591e5451cc6cfed60198","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:"},{"id":"e4","sourceId":"vcro-codex","passageId":"p-76017944172658422393ecec","versionId":"1510516","versionStart":"2024-07-20","quote":"Voor de toepassing van deze titel wordt verstaan onder :"},{"id":"e5","sourceId":"vcro-codex","passageId":"p-76017944172658422393ecec","versionId":"1510516","versionStart":"2024-07-20","quote":"11° stabiliteitswerken : werken die betrekking hebben op de constructieve elementen van een constructie, zoals :"},{"id":"e6","sourceId":"vcro-codex","passageId":"p-c803303b139b81db17c3a525","versionId":"1510516","versionStart":"2024-07-20","quote":"a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;"},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"In hetzelfde besluit worden de volgende artikelen opgeheven:\n1° artikel 2 tot en met 4;"},{"id":"e8","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying an attached outbuilding (B38) or a subordinate dwelling unit (B39), who answers the form question; the definition itself binds no actor.","evidenceIds":["e2","e3"]},"action":{"text":"States in the notification whether it concerns stability works, which the form describes in the words of VCRO art. 4.1.1, 11°.","evidenceIds":["e4","e5","e6","e1","e2"]},"exceptions":[{"text":"Local repairs of roof trusses or beams are excluded from the examples.","evidenceIds":["e6","e1"]}],"timing":[{"text":"Art. 2, 1° of the Flemish Government decree of 6 February 2026 repeals arts. 2 to 4 of the notification decree (art. 4 of the notification decree concerned the attached outbuildings of addendum B38), in force on 1 March 2026; acts notified before that date are handled under the procedural rules valid on the date of notification (its art. 3).","evidenceIds":["e7","e9","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The definition is VCRO art. 4.1.1, 11° (vcro-codex, version 1510516 from 20 July 2024, the only version of art. 4.1.1 in the archived consolidation, p-76017944172658422393ecec and p-c803303b139b81db17c3a525); it applies 'voor de toepassing van deze titel', the VCRO title that contains art. 4.1.1, and gives examples ('zoals') rather than a closed list. The form text repeats it with the same examples. Whether the notification decree or the forms rely on that definition is not stated in the texts read. In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) art. 1 keeps only the definition of 'het goed', the other definitions having been removed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df). Consequences of answering 'yes' (for example the need for an architect) are not stated in these passages.","Could help a renovation company label work orders that touch structural elements, as a reminder for the office; Flie should not decide whether a notification or permit is required.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-23: the definition now rests on the archived VCRO art. 4.1.1, 11°, with its scope, and the B38 and B39 form text is cited only as its repetition; the notes that no operative definition is archived and that the repealing decree is not archived are corrected, the repeal of art. 4 from 1 March 2026 and the transitional rule of art. 3 of the decree of 6 February 2026 are stated (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Art. 2, 1° of the Flemish Government decree of 6 February 2026 (flemish-notification-acts-amendment-decree-2026-02-06, archived, described in lk-25165a94-d2ef-4f27-bdb1-3edc581a73df) repeals arts. 2 to 4 of the notification decree, and its art. 4 puts it in force on 1 March 2026; under its art. 3, acts notified before that date are handled under the procedural rules valid on the date of notification. Art. 4 of the notification decree concerned the attached outbuildings of addendum B38, although the form version from 3 November 2026 still carries B38; art. 5/1 (addendum B39) is not among the repealed articles. The term 'stabiliteitswerken' is also used, without a definition, in the exemption decree of 16 July 2010 (arts. 2.1 and 3.1, version from 5 September 2026)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31630df3-35b1-4391-8b50-b49eca2651cb

- inputSha256: `d6d128fba03ea71ce41d18405c67c4f9fe43fed55975004377406ae0bc102ba5`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-038645ef0d7587a8a7c16a23 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-ab72ed32d0f32333ec24c9df (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-879a98e88594a328ef0a3509 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-92d55bac1fbdc708b1472888 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f1c9df09dc7c27a731adbca0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-ba59975285746dbdc3d93c41 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8e3f595eda68056d833c6729 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-427aa42350050312011d13eb (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-1b31f84009fb70ee965ea7ef (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b1ff0ae8d1443e6018721a46 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-01f3451f37685cba5383ab62 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0c8063a1ad7f92270adf7575 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-90a8f0e2cc1c29fb75a168d7 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d79192081c539466771db15e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-66fb8ed275e13f9eb47e4e27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-45fa62d45d468a32cb9e75ae (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-8ad178910dd10b6d4d08324b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-bdb6328e58f4f655ae2c666b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e5b9988c96211d03e3368f6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31630df3-35b1-4391-8b50-b49eca2651cb","kind":"exception","title":"Permit-free acts decree art. 4.3 (chapter 4, acts in industrial areas; point 5° as replaced from 1 March 2026), read with art. 4.4: no environmental permit for urban-development acts is needed to erect a building with the function industry and business, related to the existing industry and business and not a company dwelling, where a special land-use plan or spatial implementation plan exists for the place, within 50 m of a mainly permitted or deemed-permitted building in a delimited seaport area (elsewhere 30 m), keeping fire-compartment conditions when attached to an existing building and otherwise at least 5 m from other buildings, with an exempted ground area of at most 100% of the already permitted building area and at most 500 m² per project zone in a delimited seaport area (elsewhere 100 m²), at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, of one storey and at most 20 m high in a delimited seaport area (elsewhere 10 m), without reducing access for emergency vehicles, with a fire load below 350 MJ/m², and only if the art. 4.4 conditions are met (industrial area in the broad sense, not in front of the building line, not in an ecological infrastructure zone, no deforestation, no conflict with urban-development rules, rainwater kept on site); the general exclusions of arts. 1.2 to 1.6 apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"vijf meter van alle perceelsgrenzen;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"bouwlaag en tien meter in overige gebieden;"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e16","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-92d55bac1fbdc708b1472888","versionId":"1539334","versionStart":"2026-03-01","quote":"In artikel 4.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt punt 5° vervangen door wat volgt:"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn gelegen in een industriegebied in de ruime zin;"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet voor de rooilijn;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze gaan niet gepaard met een ontbossing;"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein."},{"id":"e24","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;"},{"id":"e25","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;"},{"id":"e26","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-1b31f84009fb70ee965ea7ef","versionId":"1539331","versionStart":"2026-03-01","quote":"projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken"},{"id":"e27","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-d7a4fccf269555d4f8f83cd0","versionId":"1278933","versionStart":"2016-06-01","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere"},{"id":"e28","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e29","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-90a8f0e2cc1c29fb75a168d7","versionId":"1354741","versionStart":"2018-11-22","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg,"},{"id":"e30","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0c8063a1ad7f92270adf7575","versionId":"1299054","versionStart":"2016-09-29","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e31","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen"},{"id":"e32","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;"},{"id":"e33","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-bdb6328e58f4f655ae2c666b","versionId":"1539354","versionStart":"2026-03-01","quote":"Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026."}],"actor":{"text":"Art. 4.3 names no actor: whoever erects such a building or has it erected, such as an industrial company and the contractor building for it.","evidenceIds":["e1"]},"action":{"text":"May erect such a building without an environmental permit for urban-development acts if all conditions are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building has the function industry and business, is related to the existing industry and business and is not a company dwelling; a special land-use plan or spatial implementation plan exists for the place.","evidenceIds":["e2","e3"]},{"text":"It is erected within 50 m of a mainly permitted or deemed-permitted building in a delimited seaport area, or within 30 m of such a building in other areas.","evidenceIds":["e4","e5"]},{"text":"If attached to an existing, permitted or deemed-permitted building, the fire-compartment conditions continue to apply; otherwise it stands at least 5 m from other buildings.","evidenceIds":["e6"]},{"text":"The exempted ground area is at most 100% of the already permitted ground area of the buildings and at most 500 m² per project zone in a delimited seaport area, 100 m² per project zone elsewhere (point 5° as replaced from 1 March 2026).","evidenceIds":["e7","e8","e9","e16"]},{"text":"It lies at least 30 m from a residential area in the broad sense and from a spatially vulnerable area other than a park area, and at least 5 m from all plot boundaries.","evidenceIds":["e10","e11"]},{"text":"It has one storey and is at most 20 m high in a delimited seaport area, 10 m elsewhere.","evidenceIds":["e12","e13"]},{"text":"Access for emergency vehicles, including fire engines, is not reduced, and the fire load of the building is less than 350 MJ/m².","evidenceIds":["e14","e15"]},{"text":"Art. 4.4: the exemption applies only if the acts lie in an industrial area in the broad sense (any area designated for industry and business, art. 1.1, 5°), not in front of the building line, not in a zone of the network for ecological infrastructure designated in a management plan or species protection programme under arts. 50septies or 51 of the Nature Conservation Decree of 21 October 1997, involve no deforestation, do not conflict with urban-development regulations, and the rainwater falling on the constructions is not drained from the site.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e25"]},{"text":"Definitions (art. 1.1, version from 1 March 2026): a delimited seaport area is the area within the limits of the seaports of Ostend, Zeebrugge, Ghent and Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the Seaports Decree of 2 March 1999; a project zone is the spatially determinable area that, given the nature and size of the exempted act, is functionally and objectively necessary for carrying it out.","evidenceIds":["e24","e26"]}],"exceptions":[{"text":"General provisions of chapter 1: the decree applies without prejudice to other rules, in particular on protected monuments, townscapes, cultural-historical landscapes, archaeological sites and archaeology (art. 1.2); only for acts that do not conflict with regional, provincial or municipal urban-development regulations or with express conditions of environmental permits for urban-development acts (art. 1.3), or with municipal spatial implementation plans, special land-use plans and subdivision permits less than fifteen years old not on the municipal list (art. 1.4).","evidenceIds":["e27","e28","e29"]},{"text":"The decree does not apply to acts for which an environmental impact report, an appropriate assessment or a mobility study must be drawn up (art. 1.5), nor to acts wholly or partly in the 5 m strip from the top of the bank of classified watercourses or their bed, in the easement zone along ditches of general interest, or in a delimited riparian zone, unless carried out by, for or with the approval or authorisation of the manager of the watercourse or ditch (art. 1.6, from 1 January 2025).","evidenceIds":["e30","e31","e32"]}],"timing":[{"text":"Article version in force from 1 March 2026: point 5° was replaced by art. 8 of the amending decree of 6 February 2026, which entered into force on 1 March 2026 (its art. 27). Art. 4.4 in its version from 24 August 2024.","evidenceIds":["e16","e33","e17"]}],"quantities":[{"text":"Delimited seaport area: within 50 m, one storey and at most 20 m high, at most 500 m² per project zone. Elsewhere: within 30 m, one storey and at most 10 m high, at most 100 m² per project zone. In both cases at most 100% of the already permitted building area. Distances: at least 30 m from residential and spatially vulnerable areas (not park areas), 5 m from plot boundaries, 5 m from other buildings unless attached. Fire load below 350 MJ/m².","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e15"]}],"limitations":["LR5 improvement 2026-12-17: split from lk-72979cee-72b3-41bc-a522-72c4120461fc, which two blind Opus initial reviews (run-lr5-opus-w24-6065-a and -b, package lp-6065cc39a7a6c60e1d6e2785) found joined the repeal by the decree of 6 February 2026 with independently amendable rules of the permit-free acts decree (the architect condition of arts. 2.1 and 3.1, 2° and 4°, already held in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3, and the seaport ceilings of arts. 4.1 to 4.3). This successor states art. 4.3 (buildings) in full with art. 4.4 and the general exclusions; the original held only the 500 m² seaport ceiling. The old seaport notification conditions (for example the fire-load class A statement printed in the Omgevingsvergunningsbesluit forms) are not the same as art. 4.3. Quotations checked against the archived texts.","Fire-compartment conditions referred to in point 4° are set by other rules (fire-safety regulations), not archived for this record.","Source: Codex Vlaanderen consolidation of the Flemish government decree of 16 July 2010 on urban-development acts that need no environmental permit (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…; no future article versions listed); the archived Justel text (flemish-permit-free-acts-decree-2010-07-16, updated to 26 November 2026) shows the same wording of arts. 4.1 to 4.4. The amending decree of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) has no transitional article; its art. 27 sets 1 March 2026. The wording of the replaced point before 1 March 2026 is not stated here.","Whether a site lies in an industrial area in the broad sense, a delimited seaport area, a residential area in the broad sense or a spatially vulnerable area depends on the applicable land-use plans and seaport delimitation, which are not archived. The terms 'woongebied in de ruime zin' and 'ruimtelijk kwetsbaar gebied' are not defined in art. 1.1 and were not summarised. Municipal and provincial urban-development regulations are not archived.","Per the report to the government on the amending decree (explanation, not operative text), the seaport rules of old art. 5 of the notification decree, repealed from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df), were dropped and this article was slightly extended instead.","For Flie: whether specific works are permit-free is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-72979cee-72b3-41bc-a522-72c4120461fc","evidenceIds":["e8"],"note":"Atomic successor: permit-free acts decree art. 4.3 (buildings in industrial areas, including delimited seaport areas)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e24","e25","e26","e33"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3, Art. 8, Art. 1.1, Art. 27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-35c4413d-847c-464d-8778-ab117cc303c7

- inputSha256: `e873c5d572eb6c7641815688344bb3e0a3f6e2c38c9affba96c833536b169de0`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-a06df09c68ae91f97841662a (context), flemish-permit-government-decree-2015/p-6c1210063c930ca66967d19e (cited), flemish-permit-government-decree-2015/p-d0f7bcd28a9e9c7482b62694 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35c4413d-847c-464d-8778-ab117cc303c7","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 155 (version from 23 February 2017): when an application or notification is filed digitally and an architect's involvement is mandatory, the architect responsible for the plans logs in to the omgevingsloket as architect and co-signs it; the architect is registered with the Order of Architects; digitally co-signed applications and notifications are exempt from the Order's visa, and if the architect signs the application digitally the applicant's co-signature is not required (the text says this of an application, not of a notification)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"Als de vergunningsaanvraag of de melding digitaal wordt ingediend en de medewerking van een architect verplicht is, meldt de architect die verantwoordelijk is voor de plannen bij de aanvraag of melding, zich aan in het omgevingsloket in de hoedanigheid van architect en ondertekent hij mee de aanvraag of melding in het omgevingsloket. De architect in kwestie is ingeschreven bij de Orde van Architecten en is als zodanig opgenomen in hun databank van ingeschreven architecten."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"De aanvragen of meldingen die conform het eerste lid digitaal worden medeondertekend, zijn vrijgesteld van het visum van de Orde van Architecten."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"Als de architect de aanvraag digitaal ondertekent, is de medeondertekening door de aanvrager niet vereist."}],"actor":{"text":"The architect responsible for the plans of a digitally filed permit application or notification.","evidenceIds":["e1"]},"action":{"text":"Logs in to the omgevingsloket as architect and co-signs the application or notification there.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the application or notification is filed digitally and the involvement of an architect is mandatory; the architect is registered with the Order of Architects and listed in its database.","evidenceIds":["e1"]}],"exceptions":[{"text":"Digitally co-signed applications or notifications are exempt from the visa of the Order of Architects.","evidenceIds":["e2"]},{"text":"If the architect signs the application (aanvraag) digitally, the applicant's co-signature is not required. The sentence names only an application; it says nothing of a notification (melding), so it is not extended to notifications.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…, copy taken on 5 December 2026); in that copy art. 155 has a single version (1283771), from 23 February 2017 with no end date. Any amendment after the copy was taken was not verified.","Art. 155 does not say when an architect's involvement is mandatory. That follows from other rules, among them the Architect Act of 20 February 1939, art. 4 (lk-6d292207-ef99-486d-8fdc-0b5d02c312dc) and the exemptions in the Flemish government decree of 23 May 2003 (lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd); this record does not restate them and does not decide when an architect is required.","LR5 improvement 2026-12-23: the title now names notifications as well as applications for the visa exemption (e2: 'De aanvragen of meldingen'), and the applicant's co-signature exemption is limited to an application, as the third paragraph of art. 155 names only 'de aanvraag' (e3); the version statement now reflects the single art. 155 version in the 5 December 2026 copy; the trigger for mandatory architect involvement is cross-referenced to the records on the Architect Act art. 4 and the Flemish exemption decree of 23 May 2003 instead of being called unchecked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-409a84c2-8771-48a0-abe4-1012f1839c5d

- inputSha256: `fe9e434e4788df0c0da50d6b3a2de31155617b81324121545d94e6340bd17ae8`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "4add85edb485f6a95346a38e570bacd59e83d6d3a704a9fde6bcbbdb68fd7bb6", "lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6": "7cb5a9976b5ea76405f127c48737f9fcc21e808accda6bae05753c9291bba51f"}`
- passages: flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (cited), flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (cited), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-government-decree-2015/p-b2b305f72801aa9e877a501e (cited), flemish-permit-government-decree-2015/p-953d71056089535ed79a5b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-409a84c2-8771-48a0-abe4-1012f1839c5d","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 13, first paragraph, 1°, read with art. 11, 2° (versions from 23 October 2020): for a project that exclusively concerns permit-requiring urban-planning works, parcelling or the adjustment of a parcelling permit, the simplified permit procedure applies to urban-planning works that either conform to a municipal or provincial spatial implementation plan, special zoning plan (BPA) or unexpired parcelling permit, or do not involve erecting buildings or constructions above 20 m, converting lower ones so that they exceed 20 m or raising those above 20 m by more than 5 m, infrastructure works longer than 500 m, function changes over 500 m² gross ground area (bruto grondoppervlakte), deviations from parcelling rules or listed VCRO derogations, and, only outside industrial areas in the broad sense, buildings over 500 m² gross ground area or 3000 m³ gross volume, or deforestation, significant relief changes, land use or recreational grounds over more than 1000 m²; it does not apply where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required (art. 17, §§ 3 and 4, of the decree of 25 April 2014)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;\nii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;\niii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;\n2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :\ni) het ontbossen;\nii) het aanmerkelijk wijzigen van het reliëf van de bodem;\niii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;\n7) aanvragen die afwijken van verkavelingsvoorschriften;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"iv) het aanleggen of wijzigen van recreatieve terreinen;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"De vereenvoudigde vergunningsprocedure is van toepassing op :"},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"b) de handelingen hebben geen betrekking op :"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e15","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e16","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e17","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."},{"id":"e18","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :"},{"id":"e19","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13."}],"actor":{"text":"Applicant for an environmental permit for urban-planning works (stedenbouwkundige handelingen) and the competent authority.","evidenceIds":["e1"]},"action":{"text":"The application follows the simplified permit procedure when the requested works meet one of the two alternative conditions a) or b), unless art. 17, § 3 or § 4, of the decree of 25 April 2014 excludes it.","evidenceIds":["e11","e1","e13","e16","e17"]},"conditions":[{"text":"Through art. 11, 2°, the art. 13 cases apply to a project that exclusively concerns permit-requiring urban-planning works, the parcelling of land or the adjustment of a parcelling permit; a project concerning at least two of the permit duties of art. 5, 1°, of the decree of 25 April 2014 falls under art. 11, 5°, and art. 14 instead; art. 14 (version from 1 August 2018) applies the simplified procedure to such a project only if all its conditions are met, among them that the urban-planning works fall under art. 13.","evidenceIds":["e13","e14","e15","e18","e19"]},{"text":"Condition a): the works are in an area covered by a municipal or provincial spatial implementation plan, a special zoning plan (BPA) or an unexpired parcelling permit and conform to it.","evidenceIds":["e2"]},{"text":"Condition b): the works do not involve any of the listed larger categories (height, length, area, volume, land use, function change, deviations from parcelling rules, listed VCRO derogations).","evidenceIds":["e12","e3","e4","e5","e6","e10","e7","e8"]},{"text":"The area, volume and land-use limits in b) 3) to 5) apply only outside an industrial area in the broad sense, which covers areas mainly intended for industry and business, including areas for crafts and SMEs and regional or local business parks.","evidenceIds":["e4","e5","e6","e9"]}],"exceptions":[{"text":"Art. 11 applies the simplified procedure 'met behoud van de toepassing van artikel 17, § 3 en § 4' of the decree of 25 April 2014: it does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 (§ 3), nor to projects for which a decision of the municipal council on the construction, change, relocation or abolition of a municipal road is required under art. 31 (§ 4).","evidenceIds":["e13","e16","e17"]}],"quantities":[{"text":"Height: erecting buildings or constructions above 20 m, converting lower ones so they exceed 20 m, or raising those above 20 m by more than 5 m; infrastructure works longer than 500 m.","evidenceIds":["e3"]},{"text":"Outside industrial areas: erecting buildings or constructions over 500 m² gross ground area (bruto grondoppervlakte) or over 3000 m³ gross volume; converting smaller ones so that they reach that area or exceed that volume; extending them by more than 500 m² or by more than 3000 m³.","evidenceIds":["e4","e5"]},{"text":"Only outside industrial areas, each over more than 1000 m²: deforestation, significant relief changes, habitual use or laying out of land, and creating or changing recreational grounds. Wherever the works are: function changes of a built property over 500 m² gross ground area (bruto grondoppervlakte).","evidenceIds":["e6","e10","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 13 is shown in a single version (1406271), from 23 October 2020 with no end date, and the copy lists no future article version. Any amendment after the copy was taken was not verified.","The 'simplified procedure' reading for urban-planning works rests on art. 11, 2°, which refers to this article; art. 13, 1°, b), 1) ii), 3) ii)-iii) and 4) ii)-iii) are only summarised. VCRO articles referred to in point 9) and the parcelling, plan and zoning status of any site were not checked. Points 2° (parcelling) and 3° (military installations) are not covered.","The archive lists a future version of art. 17 of the decree of 25 April 2014 without a fixed start date (shown as 3000-01-01), whose text concerns the competent authorities rather than the simplified procedure; when and in what form that renumbered text enters into force is unknown, and it was not applied here.","LR5 improvement 2026-12-23: added the scope of art. 11, 2° (only projects exclusively concerning urban-planning works, parcelling or parcelling adjustments; mixed projects under art. 11, 5°, and art. 14) and the exclusions of art. 17, §§ 3 and 4, of the decree of 25 April 2014, quoted from the archived version of 1 September 2019, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; 'bruto grondoppervlakte' is now rendered as gross ground area with the Dutch term, and the conversion and extension limbs of points 3) and 4) are stated separately.","LR5 improvement 2026-12-23: the title's height limb now also names converting lower buildings or constructions so that they exceed 20 m (art. 13, 1°, b), 1) ii)); art. 14 (version from 1 August 2018) is now quoted for mixed projects; the currency limitation states what the archived copy shows; after the FINAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e13","e16","e17"],"note":"Art. 11 applies the simplified procedure subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","evidenceIds":["e13","e14"],"note":"Art. 11, 2°, recorded in the target, makes the art. 13 projects subject to the simplified procedure only for projects exclusively concerning urban-planning works, parcelling or parcelling adjustments."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-10-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 13, Art. 11, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6

- inputSha256: `7de0ead21120470b3d1e610877a4668232890358ef0288ea8d0a273165a9982a`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-774b07d9e24996c05c6ddb79 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-038645ef0d7587a8a7c16a23 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-9017d4728cff0c6b69a9ab3b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-879a98e88594a328ef0a3509 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-92d55bac1fbdc708b1472888 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-ba59975285746dbdc3d93c41 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8e3f595eda68056d833c6729 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-427aa42350050312011d13eb (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-1b31f84009fb70ee965ea7ef (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b1ff0ae8d1443e6018721a46 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-01f3451f37685cba5383ab62 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0c8063a1ad7f92270adf7575 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-90a8f0e2cc1c29fb75a168d7 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d79192081c539466771db15e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-66fb8ed275e13f9eb47e4e27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-45fa62d45d468a32cb9e75ae (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-8ad178910dd10b6d4d08324b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-bdb6328e58f4f655ae2c666b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e5b9988c96211d03e3368f6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6","kind":"exception","title":"Permit-free acts decree art. 4.2 (chapter 4, acts in industrial areas; point 4° as replaced from 1 March 2026), read with art. 4.4: no environmental permit for urban-development acts is needed to lay paving that serves the existing industry and business where a special land-use plan or spatial implementation plan exists for the place, within 50 m of a mainly permitted or deemed-permitted building or paving in a delimited seaport area (elsewhere 30 m of a building), with an exempted ground area of at most 100% of the already permitted paved area and at most 500 m² per project zone in a delimited seaport area (elsewhere 200 m²), at least 10 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 3 m from all plot boundaries, and only if the art. 4.4 conditions are met (industrial area in the broad sense, not in front of the building line, not in an ecological infrastructure zone, no deforestation, no conflict with urban-development rules, rainwater kept on site); the general exclusions of arts. 1.2 to 1.6 apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"drie meter van alle perceelsgrenzen;"},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-879a98e88594a328ef0a3509","versionId":"1539333","versionStart":"2026-03-01","quote":"In artikel 4.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 4° vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn gelegen in een industriegebied in de ruime zin;"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet voor de rooilijn;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze gaan niet gepaard met een ontbossing;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein."},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-1b31f84009fb70ee965ea7ef","versionId":"1539331","versionStart":"2026-03-01","quote":"projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-d7a4fccf269555d4f8f83cd0","versionId":"1278933","versionStart":"2016-06-01","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere"},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e24","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-90a8f0e2cc1c29fb75a168d7","versionId":"1354741","versionStart":"2018-11-22","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg,"},{"id":"e25","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0c8063a1ad7f92270adf7575","versionId":"1299054","versionStart":"2016-09-29","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e26","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen"},{"id":"e27","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;"},{"id":"e28","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-bdb6328e58f4f655ae2c666b","versionId":"1539354","versionStart":"2026-03-01","quote":"Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026."}],"actor":{"text":"Art. 4.2 names no actor: whoever lays such paving or has it laid, such as an industrial company and the contractor working for it.","evidenceIds":["e1"]},"action":{"text":"May lay paving serving the existing industry and business without an environmental permit for urban-development acts if all conditions are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The paving serves the existing industry and business, and a special land-use plan or spatial implementation plan exists for the place.","evidenceIds":["e2","e3"]},{"text":"It is laid within 50 m of a mainly permitted or deemed-permitted building or paving in a delimited seaport area, or within 30 m of a mainly permitted or deemed-permitted building in other areas.","evidenceIds":["e4","e5"]},{"text":"The exempted ground area is at most 100% of the already permitted paved ground area and at most 500 m² per project zone in a delimited seaport area, 200 m² per project zone elsewhere (point 4° as replaced from 1 March 2026).","evidenceIds":["e6","e7","e8","e11"]},{"text":"The paving lies at least 10 m from a residential area in the broad sense and from a spatially vulnerable area other than a park area, and at least 3 m from all plot boundaries.","evidenceIds":["e9","e10"]},{"text":"Art. 4.4: the exemption applies only if the acts lie in an industrial area in the broad sense (any area designated for industry and business, art. 1.1, 5°), not in front of the building line, not in a zone of the network for ecological infrastructure designated in a management plan or species protection programme under arts. 50septies or 51 of the Nature Conservation Decree of 21 October 1997, involve no deforestation, do not conflict with urban-development regulations, and the rainwater falling on the constructions is not drained from the site.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e20"]},{"text":"Definitions (art. 1.1, version from 1 March 2026): a delimited seaport area is the area within the limits of the seaports of Ostend, Zeebrugge, Ghent and Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the Seaports Decree of 2 March 1999; a project zone is the spatially determinable area that, given the nature and size of the exempted act, is functionally and objectively necessary for carrying it out.","evidenceIds":["e19","e21"]}],"exceptions":[{"text":"General provisions of chapter 1: the decree applies without prejudice to other rules, in particular on protected monuments, townscapes, cultural-historical landscapes, archaeological sites and archaeology (art. 1.2); only for acts that do not conflict with regional, provincial or municipal urban-development regulations or with express conditions of environmental permits for urban-development acts (art. 1.3), or with municipal spatial implementation plans, special land-use plans and subdivision permits less than fifteen years old not on the municipal list (art. 1.4).","evidenceIds":["e22","e23","e24"]},{"text":"The decree does not apply to acts for which an environmental impact report, an appropriate assessment or a mobility study must be drawn up (art. 1.5), nor to acts wholly or partly in the 5 m strip from the top of the bank of classified watercourses or their bed, in the easement zone along ditches of general interest, or in a delimited riparian zone, unless carried out by, for or with the approval or authorisation of the manager of the watercourse or ditch (art. 1.6, from 1 January 2025).","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Article version in force from 1 March 2026: point 4° was replaced by art. 7 of the amending decree of 6 February 2026, which entered into force on 1 March 2026 (its art. 27). Art. 4.4 in its version from 24 August 2024.","evidenceIds":["e11","e28","e12"]}],"quantities":[{"text":"Delimited seaport area: within 50 m, at most 500 m² per project zone. Elsewhere: within 30 m, at most 200 m² per project zone. In both cases at most 100% of the already permitted paved area. Distances: at least 10 m from residential and spatially vulnerable areas (not park areas), 3 m from plot boundaries.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["LR5 improvement 2026-12-17: split from lk-72979cee-72b3-41bc-a522-72c4120461fc, which two blind Opus initial reviews (run-lr5-opus-w24-6065-a and -b, package lp-6065cc39a7a6c60e1d6e2785) found joined the repeal by the decree of 6 February 2026 with independently amendable rules of the permit-free acts decree (the architect condition of arts. 2.1 and 3.1, 2° and 4°, already held in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3, and the seaport ceilings of arts. 4.1 to 4.3). This successor states art. 4.2 (paving) in full with art. 4.4 and the general exclusions; the original held only the 500 m² seaport ceiling. Quotations checked against the archived texts.","Source: Codex Vlaanderen consolidation of the Flemish government decree of 16 July 2010 on urban-development acts that need no environmental permit (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…; no future article versions listed); the archived Justel text (flemish-permit-free-acts-decree-2010-07-16, updated to 26 November 2026) shows the same wording of arts. 4.1 to 4.4. The amending decree of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) has no transitional article; its art. 27 sets 1 March 2026. The wording of the replaced point before 1 March 2026 is not stated here.","Whether a site lies in an industrial area in the broad sense, a delimited seaport area, a residential area in the broad sense or a spatially vulnerable area depends on the applicable land-use plans and seaport delimitation, which are not archived. The terms 'woongebied in de ruime zin' and 'ruimtelijk kwetsbaar gebied' are not defined in art. 1.1 and were not summarised. Municipal and provincial urban-development regulations are not archived.","Per the report to the government on the amending decree (explanation, not operative text), the seaport rules of old art. 5 of the notification decree, repealed from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df), were dropped and this article was slightly extended instead.","For Flie: whether specific works are permit-free is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-72979cee-72b3-41bc-a522-72c4120461fc","evidenceIds":["e7"],"note":"Atomic successor: permit-free acts decree art. 4.2 (paving in industrial areas, including delimited seaport areas)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e19","e20","e21","e28"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2, Art. 7, Art. 1.1, Art. 27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-042b4e28206a62b404f4cf03 (context by lk-00de820a-9ae9-4d7b-92f9-2435d677ae8a)

```text
De Vlaamse Regering stelt nadere regelen vast betreffende de procedure tot openbaar onderzoek en adviesverlening met betrekking tot het bodemsaneringsproject.
```

### flemish-soil-decree-2006 p-c6118fa79b74730f15d35966 (cited by lk-00de820a-9ae9-4d7b-92f9-2435d677ae8a)

```text
De OVAM kan de termijn bepalen waarbinnen de bodemsaneringswerken moeten worden aangevat.
```

### flemish-soil-decree-2006 p-69b7d806f315f67669bda986 (context by lk-00de820a-9ae9-4d7b-92f9-2435d677ae8a)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikelen 146 tot en met 152 geregeld is, kan elke belanghebbende tegen de beslissingen van de OVAM, vermeld in artikelen 50, § 1, 52 en 53, bij de Vlaamse Regering een beroep indienen overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-a1bdb74b29f6bbe800841cdb (context by lk-011dacd7-2d65-41d4-ab4c-c687d1c7efed)

```text
§ 3. Als tijdens de uitvoering van de bodemsaneringswerken in het kader van een conformverklaard beperkt bodemsaneringsproject blijkt dat de bodemverontreiniging niet binnen de termijn van honderdtachtig dagen, vermeld in artikel 56, kan behandeld worden, kan de opdrachtgever van de bodemsaneringswerken een eenmalige verlenging van het conformiteitsattest voor het beperkt bodemsaneringsproject voor een termijn van honderdtachtig dagen aanvragen. De gemotiveerde aanvraag tot verlenging moet, op straffe van onontvankelijkheid, uiterlijk dertig dagen voor het einde van de termijn van honderdtachtig dagen bij de OVAM worden ingediend. Uiterlijk dertig dagen na ontvangst van de aanvraag, spreekt de OVAM zich uit over de verlenging.
```

### flemish-soil-decree-2006 p-aefb6bd43d8fda833c42ed90 (cited by lk-011dacd7-2d65-41d4-ab4c-c687d1c7efed)

```text
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag tot vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren. De Vlaamse Regering kan nadere regelen vaststellen betreffende de stukken die, op straffe van onontvankelijkheid van de aanvraag, bij het gemotiveerd standpunt, vermeld in artikel 105, § 1, moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-657fedf252e783660f96e75e (context by lk-011dacd7-2d65-41d4-ab4c-c687d1c7efed)

```text
De Vlaamse Regering kan nadere regelen vaststellen betreffende de overdraagbaarheid en het verval van de vrijstelling van de verplichtingen, vermeld in artikel 104.
```

### flemish-permit-government-decree-2015 p-83c67ba6d43ea239a9150349 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over een ingesteld beroep wordt bekendgemaakt conform titel 3, hoofdstuk 9, afdeling 3.
```

### flemish-permit-government-decree-2015 p-2ea842eab46bdcc3baf1bc11 (cited by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over de vergunningsaanvraag, genomen conform artikel 46 van het decreet van 25 april 2014, bevat ten minste de gegevens, vermeld in titel 3, hoofdstuk 9, afdeling 1, van dit besluit.
Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure.
```

### flemish-permit-government-decree-2015 p-3b8bd9b46aa3b76dba20ca20 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over de vergunningsaanvraag wordt bekendgemaakt conform titel 3, hoofdstuk 9, afdeling 3.
```

### flemish-soil-decree-2006 p-16cb955802ca20b7ae2d7d5b (context by lk-0ac99ffe-3518-4a25-ab7a-116145d9bd23)

```text
De kwalificatie als vermengde bodemverontreiniging heeft van rechtswege tot gevolg dat de personen die met toepassing van artikel 9 en 11 saneringsplichtig zijn of met toepassing van artikel 19 en 22 saneringsplichtig werden gesteld, de verplichting hebben om gezamenlijk een beschrijvend bodemonderzoek of bodemsanering voor de vermengde bodemverontreiniging uit te voeren.
Op voorwaarde dat de saneringsplichtige personen akkoord gaan, kan de OVAM overgaan tot uitvoering van het beschrijvend bodemonderzoek of de bodemsanering voor de vermengde bodemverontreiniging. Dat gebeurt op kosten van de saneringsplichtige personen overeenkomstig de verdeelsleutel, vastgesteld met toepassing van artikel 27quater.
```

### flemish-soil-decree-2006 p-9659c29c978b0c02c075c3d8 (cited by lk-0ac99ffe-3518-4a25-ab7a-116145d9bd23)

```text
In afwijking van artikel 13, eerste lid, en artikel 24 gebeurt de (pre)financiering van de uitvoering van het beschrijvend bodemonderzoek en de bodemsanering door de saneringsplichtige personen, vermeld in artikel 27ter, volgens een verdeelsleutel die door de OVAM op basis van de beschikbare gegevens naar alle redelijkheid wordt vastgesteld. De Vlaamse Regering bepaalt nadere regels voor de vaststelling van de verdeelsleutel.
```

### flemish-soil-decree-2006 p-93c3f2abe50dc7a809228620 (context by lk-0ac99ffe-3518-4a25-ab7a-116145d9bd23)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikel 27bis en 27quater, beroep aantekenen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-ec56218ff3b2ef3571de3675 (context by lk-0b160003-b110-4e16-8016-0000000049e6, lk-0b160003-b110-4e16-8016-0000000049e7)

```text
§5. De gemeente kan de persoonsgegevens, vermeld in paragraaf 1, verstrekken aan:
1° de OVAM in het kader van artikel 7, §2;
2° derden als de gemeente een wettelijke verplichting heeft of een taak van algemeen belang om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-868a0f8149318d9b4f9a5d09 (cited by lk-0b160003-b110-4e16-8016-0000000049e6, lk-0b160003-b110-4e16-8016-0000000049e7, lk-0b160003-b110-4e16-8016-000000004a47)

```text
§6. De persoonsgegevens die de gemeente in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, verwerkt, worden door de gemeente bewaard tot maximaal zolang de grond is opgenomen in de gemeentelijke inventaris, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
De persoonsgegevens die in het kader van het optreden van de burgemeester als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid, worden verwerkt, worden door de gemeente bewaard tot maximaal 10 jaar na het afhandelen van het dossier, of tot maximaal 1 jaar na het verstrijken van de toe- passelijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-30cc16c83841819c2ed605a6 (cited by lk-0b160003-b110-4e16-8016-0000000049e6, lk-0b160003-b110-4e16-8016-0000000049e7, lk-0b160003-b110-4e16-8016-000000004a47)

```text
§1. Het Fonds, vermeld in artikel 82bis, 2°, treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door het Fonds, vermeld in artikel 82bis, 2°, zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-74bd8b37bc203754fa4818fb (context by lk-0b160003-b110-4e16-8016-000000004a47)

```text
§5. Het Fonds, vermeld in artikel 82bis, 2°, kan de persoonsgegevens, vermeld in paragraaf 3, verstrekken aan:
1° de OVAM;
2° derden als het voormelde Fonds een wettelijke of decretale verplichting heeft om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-c113b957f6106c2711d243af (cited by lk-0b160003-b110-4e16-8016-000000004a47)

```text
§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de in paragraaf 2 vermelde werkzaamheden van het Fonds, vermeld in artikel 82bis, 2°, of tot maximaal 1 jaar na het verstrijken van de toepas- selijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-4694bdb4bd75042b283cd921 (context by lk-0b160003-b110-4e16-8016-000000004a47)

```text
§ 1. De Vlaamse Regering kan de toegankelijkheid van het grondeninformatieregiser afhankelijk stellen van de betaling van een retributie.
```

### flemish-soil-decree-2006 p-675918744460d75d33485098 (cited by lk-0b160003-b110-4e16-8016-000000004a47)

```text
§2. Het Fonds, vermeld in artikel 82bis, 2°, verwerkt de persoonsgegevens voor de opvolging van bodemdossiers, vermeld in titel III, hoofdstuk VI, afdeling VIbis.
```

### flemish-soil-decree-2006 p-35e0c9f18434d92eab5b973d (context by lk-0b160003-b110-4e16-8016-000000004a47)

```text
§3. De verwerkte persoonsgegevens hebben betrekking op de volgende gegevens:
1° identiteitsgegevens;
2° adresgegevens;
3° gegevens die verband houden met de grond.
```

### flemish-soil-decree-2006 p-079b58e863d442824e2833e5 (context by lk-0b160003-b110-4e16-8016-000000004a47)

```text
Het beroep schorst de uitvoering van de bestreden beslissingen, vermeld in artikel 146, tot de dag na de datum van de betekening van de beslissing.
```

### flemish-soil-decree-2006 p-b2a64a2f990014f0aa8d22d6 (cited by lk-0b160003-b110-4e16-8016-000000004a47)

```text
In deze afdeling wordt verstaan onder:
1° aanvrager: de huidige of vroegere eigenaar, gebruiker, exploitant of zijn gemandateerde die zich aanmeldt bij het Fonds;
2° Fonds: de rechtspersoon die erkend is conform artikel 14 van het samenwerkingsakkoord van 25 juli 2018;
3° gasolietank: elke tank die bij de eindgebruiker ligt voor opslag van gasolie voor verwarming, ongeacht het inhoudsvermogen, die gebruikt wordt of werd voor de verwarming van gebouwen, met inbegrip van alle leidingen van en naar de tank en de aansluitingen op de verwarmingsinstallatie;
4° samenwerkingsakkoord van 25 juli 2018: het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden.
```

### flemish-soil-decree-2006 p-4178dc85b1f1addb25eeefc2 (context by lk-0b160003-b110-4e16-8016-000000004a47)

```text
De bepalingen van deze afdeling zijn alleen van toepassing op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-c09dd3ba1121843ccd952a79 (context by lk-0b160003-b110-4e16-8016-000000004a9f)

```text
§ 2. De Vlaamse Regering kan de beoordeling van een verslag van oriënterend bodemonderzoek, een verslag van site-onderzoek, een verslag van beschrijvend bodemonderzoek, een verslag van oriënterend en beschrijvend bodemonderzoek, een verslag van aanvullende onderzoeksverrichtingen, evenals een bodemsaneringsproject, een beperkt bodemsaneringsproject, een aangevuld of gewijzigd bodemsaneringsproject ", een eindevaluatieonderzoek afhankelijk stellen van de betaling van een retributie.
```

### flemish-soil-decree-2006 p-37282d8925691ffa34bff62f (cited by lk-0b160003-b110-4e16-8016-000000004a9f)

```text
§ 3. De Vlaamse Regering kan de beoordeling van een aanvraag tot vrijstelling van de saneringsplicht afhankelijk stellen van de betaling van een retributie.
```

### flemish-soil-decree-2006 p-aa8e345e7bfd7028ff3ed62e (context by lk-0b160003-b110-4e16-8016-000000004a9f)

```text
§ 4. De Vlaamse Regering kan de beoordeling van een aanvraag tot cofinanciering en van de aanvraag tot toepassing van de draagkrachtregeling afhankelijk stellen van de betaling van een retributie.
```

### flemish-soil-decree-2006 p-fcbf867f5787355454ad36d1 (context by lk-0b160003-b110-4e16-8016-000000004cfa)

```text
§ 4. De hypotheek wordt ingeschreven op verzoek van de ambtenaar daartoe aangewezen door de Vlaamse Regering.
De inschrijving heeft plaats, niettegenstaande beroep, op voorlegging van een afschrift van de beslissing van de OVAM tot ambtshalve uitvoering krachtens de bepalingen van dit decreet, die eensluidend wordt verklaard door die ambtenaar en die melding maakt van de betekening ervan.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (cited by lk-0b160003-b110-4e16-8016-000000004cfa)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (context by lk-0b160003-b110-4e16-8016-000000004cfa)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-c755b3cabfb0f7fb15bca131 (context by lk-0b160003-b110-4e16-8016-000000004eea)

```text
§ 1. Het bodembeleid is het beleid gericht op een duurzaam bodembeheer waarbij tegemoet gekomen wordt aan de behoeften van de huidige generaties zonder de mogelijkheden van toekomstige generaties om aan hun behoeften te voldoen in gedrang te brengen. Daarvoor dient het beleid de kwaliteit van de bodem door bodemsanering en bodembescherming te verzekeren, te behouden en te herstellen, zodat onze bodems in de toekomst nog zoveel mogelijk functies kunnen uitoefenen en er nog verschillende types landgebruik mogelijk blijven. Tevens is het bodembeleid er op gericht een zo breed mogelijk maatschappelijk draagvlak te scheppen, waarbij educatie en voorlichting van de doelgroepen inzake bodembeheer wordt gestimuleerd.
```

### flemish-soil-decree-2006 p-f432ce9c7e03aed3e51b577d (cited by lk-0b160003-b110-4e16-8016-000000004eea)

```text
§ 2. Het beleid inzake bodemsanering is er op gericht om zoveel mogelijk de richtwaarden voor bodemkwaliteit te realiseren. Deze richtwaarden worden door de Vlaamse Regering vastgesteld en beantwoorden aan het gehalte aan verontreinigende stoffen of organismen op of in de bodem, dat toelaat dat de bodem al zijn functies kan vervullen zonder dat enige beperking moet worden opgelegd. Als het vanwege wetenschappelijk-technische vaststellingen of socio-economische overwegingen niet haalbaar is om dit multifunctionele kwaliteitsniveau volledig te waarborgen, kan de Vlaamse Regering richtwaarden vaststellen die het voormelde kwaliteitsniveau zoveel als redelijkerwijze mogelijk is, te benaderen, rekening houdend met voormelde vaststellingen en overwegingen.
```

### flemish-soil-decree-2006 p-fa7ae2b45e6e0cc3b482b6af (context by lk-0b160003-b110-4e16-8016-000000004eea)

```text
§ 3. Het beleid inzake bodembescherming is er op gericht de bodem te beschermen tegen verontreiniging en verstoring, en de waardevolle bodems te vrijwaren. De bescherming van de bodem tegen verontreiniging heeft tot doel zoveel mogelijk de streefwaarden voor bodemkwaliteit te behouden. Deze streefwaarden worden door de Vlaamse Regering vastgesteld en beantwoorden aan het gehalte aan verontreinigende stoffen of organismen op of in de bodem, dat als normale achtergrond in niet-verontreinigde bodems met vergelijkbare bodemkenmerken teruggevonden wordt.
```

### flemish-soil-decree-2006 p-b90ecb9ce532f1fb744acb67 (cited by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2.
```

### flemish-soil-decree-2006 p-c131c6ea2ae4af0d11c30f14 (cited by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld.
```

### flemish-soil-decree-2006 p-78c424dada467c41a117b496 (context by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen en de taken die een bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum en inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 139 hierbij vervult.
Bij het bepalen van nadere regels betreffende de voorwaarden voor het gebruik van bodemmaterialen, vermeld in het eerste lid, kan de Vlaamse Regering waarden voor het gebruik van bodemmaterialen vaststellen.
De waarden voor vrij gebruik van bodemmaterialen zijn gelijk aan de richtwaarden voor bodemkwaliteit, vermeld in artikel 3, §2.
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-0b160003-b110-4e16-8016-000000004f51)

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

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-0b160003-b110-4e16-8016-000000004f51)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (context by lk-0b160003-b110-4e16-8016-000000004f51)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

### flemish-soil-decree-2006 p-48b9b65585d070c2bbaa8c60 (context by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 4. Een bodemsaneringsproject kan gefaseerd worden opgesteld in de gevallen en overeenkomstig de voorwaarden bepaald in de standaardprocedure, vermeld in § 2.
```

### flemish-soil-decree-2006 p-6948cb17a7411ef3dba1ca7b (cited by lk-0b160003-b110-4e16-8016-000000004f51)

```text
De bepalingen van deze afdeling zijn enkel van toepassing op schadegevallen die gemeld worden bij de bevoegde overheid binnen een termijn van dertig dagen nadat ze zich hebben voorgedaan en waarbij de effectieve behandeling van de bodemverontreiniging maximaal honderdtachtig dagen duurt.
```

### flemish-soil-decree-2006 p-c3f76654d80e3e21b8a91333 (context by lk-0b160003-b110-4e16-8016-000000004f51)

```text
...
```

### flemish-soil-decree-2006 p-d6859018a23a37f58f2e6b49 (context by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 1. De Vlaamse Regering stelt bodemsaneringsnormen vast. Deze bodemsaneringsnormen beantwoorden aan een niveau van bodemverontreiniging dat een aanmerkelijk risico inhoudt van negatieve effecten voor de mens of het milieu, gelet op de kenmerken van de bodem en de functies die deze vervult.
```

### flemish-soil-decree-2006 p-274a0d517be488b80925f489 (cited by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd.
```

### flemish-soil-decree-2006 p-a7dfa620d8ce06db27a9f853 (context by lk-0b160003-b110-4e16-8016-000000004f51)

```text
§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering.
```

### flemish-soil-decree-2006 p-41d3e33e8faad16a3d971093 (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-00000000529d)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de verwerkingsverantwoordelijken, vermeld in paragraaf 2, in het kader van dit decreet en haar uitvoeringsbesluiten.
De verwerking van persoonsgegevens in het kader van dit decreet en haar uitvoeringsbesluiten is noodzakelijk voor de vervulling van een wettelijke of decretale verplichting overeenkomstig artikel 6, eerste lid, c), van de algemene verordening gegevensbescherming of voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-486b62f5fbd3a4617881197f (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-00000000529d)

```text
§2. Met behoud van de toepassing van het tweede lid en artikel 174ter en 174quater en tenzij uitdrukkelijk elders bepaald, treedt de OVAM op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevens- bescherming voor verwerkingen van persoonsgegevens beschreven in of volgend uit dit decreet en haar uitvoeringsbesluiten.
De Vlaamse Regering verwerkt persoonsgegevens in het kader van het administratief beroep en in het kader van artikel 95, 98, 139, 164 en 165. Ze treedt daarbij op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-97e356c581d8b16eb736c282 (context by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§3. De persoonsgegevens worden verwerkt voor de volgende doeleinden:
1° de opvolging van de bodemdossiers;
2° het beheer van bodeminformatie;
3° het beheer van ambtshalve opdrachten;
4° de behandeling van bodemrapporten;
5° de behandeling van financiële instrumenten;
6° het beheer van doelgroepgerichte instrumenten;
7° de aflevering van erkenningen in het kader van het bodembeheer;
8° de ontsluiting en verspreiding van bodeminformatie;
9° het toezicht op de bodemsaneringsdeskundigen en de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, en de bevordering van de kwaliteit van de uitvoering van hun taken;
10° de rapportage aan het Vlaams Parlement;
11° het beheer van het administratief beroep;
12° het beheer van het toezicht en de handhaving;
13° de beveiliging van systemen in het kader van de bovenstaande doelstellingen.
```

### flemish-soil-decree-2006 p-b3e0cb660bbb4244bdd9bebc (context by lk-0b160003-b110-4e16-8016-00000000526f)

```text
De OVAM kan beslissen om ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in afdelingen III en VI van hoofdstuk VI, uit te voeren, als de exploitant, gebruiker en eigenaar van de gronden waar de bodemverontreiniging tot stand kwam niet gehouden is om een beschrijvend bodemonderzoek of bodemsanering uit te voeren krachtens de bepalingen van artikel 12 of 23, artikel 105 of 110, of artikel 133. Als de eigenaar krachtens de voormelde bepalingen voor een deel van de bodemverontreiniging van de saneringsplicht vrijgesteld is, kan de OVAM beslissen om voor dat deel van de bodemverontreiniging ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in titel III, hoofdstuk VI, afdeling III en VI, uit te voeren.Vooraleer de beslissing te nemen om de bodemsanering voor de betreffende bodemverontreiniging ambtshalve uit te voeren, kan de OVAM op basis van het verslag van het beschrijvend bodemonderzoek de persoon die de betreffende bodemverontreiniging heeft veroorzaakt of de rechtsopvolgers van die persoon, aanmanen om de bodemsanering of de andere maatregelen, vermeld in afdeling III en VI van hoofdstuk VI, uit te voeren binnen de door haar bepaalde termijn. Alle belanghebbenden kunnen tegen de aanmaning van de OVAM beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
Als een grond die het voorwerp uitmaakt van een ambtshalve bodemsanering, door de OVAM in de periode tussen de beslissing tot ambtshalve uitvoering van het beschrijvend bodemonderzoek of de bodemsanering en de aflevering van de eindverklaring voor de ambtshalve bodemsanering in het kader van een voorlopig of definitief vast- gesteld ruimtelijk uitvoeringsplan of bijzonder plan van aanleg een bestemming krijgt waardoor met toepassing van artikel 10, § 2, of artikel 21, § 1, een aangepast saneringsdoel op de bodemsanering van toepassing wordt, worden de eventuele meerkosten van de ambtshalve uitvoering van de bodemsanering vanwege de toepassing van het aan- gepaste saneringsdoel ge(pre)financierd door de persoon die eigenaar is van die grond op het moment van de definitieve vaststelling van het ruimtelijk uitvoeringsplan of het bijzonder plan van aanleg.
De vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die de exploitant, gebruiker, eigenaar of de verwerver krachtens de bepalingen van het Bodemdecreet heeft verkregen, vervalt van rechtswege voor de betrokken exploitant, gebruiker, eigenaar of verwerver bij vaststelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken exploitant, gebruiker, eigenaar of verwerver van rechtswege de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren binnen de door de OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-86b8a28778da001d4911a19b (cited by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§1. De gemeenten treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, en waar de burgemeester optreedt als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid.
De verwerkingen door de gemeenten zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-de2b2da54b7d7727b9a87ee1 (context by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§2. De gemeente verwerkt de persoonsgegevens voor de volgende doeleinden:
1° het beheer van de gemeentelijke inventaris, vermeld in artikel 7;
2° de beoordeling van de schadegevallen, vermeld in artikel 75, tweede lid.
```

### flemish-soil-decree-2006 p-c8be7638ee59ce44ecbdb628 (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-00000000529d, lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§7. De persoonsgegevens worden bewaard tot maximaal 10 jaar na de afhandeling van het dossier of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
In afwijking van het eerste lid worden de gegevens van het grondeninformatieregister, vermeld in artikel 5, §1, bewaard zolang de decretale taak duurt.
```

### flemish-soil-decree-2006 p-951d4e895821464fccfa67ab (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-00000000529d, lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de bodemsaneringsdeskundige in het kader van dit decreet en de uitvoeringsbesluiten ervan, en in het kader van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de uitvoeringsbesluiten ervan.
De bodemsaneringsdeskundige treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door de bodemsaneringsdeskundige zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-c0fb903629bfe6b446f64a6e (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§2. De bodemsaneringsdeskundige verwerkt de persoonsgegevens voor de volgende doeleinden:
1° de uitvoering van bodemonderzoeken en de opmaak van het verslag ervan;
2° het opstellen van bodemsaneringsprojecten;
3° de opvolging van bodemsaneringswerken;
4° het nemen van maatregelen ten aanzien van de bodem;
5° het beheer van het gebruik en de traceerbaarheid van bodemmaterialen.
```

### flemish-soil-decree-2006 p-c0f48091c372d35699b337af (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de bodemsaneringsdeskundige, vermeld in paragraaf 2, of tot maximaal 1 jaar na het verstrijken van de toepasselijke ver- jaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-65932e48a1ab600a0e08cd65 (cited by lk-0b160003-b110-4e16-8016-00000000526f, lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, in het kader van dit decreet en de uitvoeringsbesluiten ervan.
De organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-d6c60fe1277c1710464181b3 (context by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§2. De organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, verwerken de persoonsgegevens voor het beheer van het gebruik en de traceerbaarheid van bodemmaterialen en de doeleinden, vermeld in artikel 138, §1.
```

### flemish-soil-decree-2006 p-99e259364e287a571dcfece9 (context by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-a193f828e9cfdf7050d7f61b (cited by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§ 1. De erkende organisaties, vermeld in artikel 95, treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door de erkende organisaties, vermeld in artikel 95, zijn noodzakelijk om de taken van algemeen belang te vervullen overeenkomstig artikel 6, lid 1, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-2924b6e6da268967d428cf9b (context by lk-0b160003-b110-4e16-8016-00000000526f)

```text
§ 2. De erkende organisaties, vermeld in artikel 95, verwerken de persoonsgegevens in het kader van hun verplichte en facultatieve taken, vermeld in artikel 96 en 97.
```

### flemish-soil-decree-2006 p-82808c1b0ccd3fe2dce39cff (context by lk-0b160003-b110-4e16-8016-00000000529d)

```text
§6. De OVAM en de Vlaamse Regering kunnen de persoonsgegevens, vermeld in paragraaf 5, verstrekken aan:
1° natuurlijke personen of rechtspersonen aan wie gegevens ter beschikking moeten worden gesteld in het kader van de uitvoering van dit decreet;
2° Europese, internationale, Belgische en Vlaamse instellingen waaraan de OVAM of de Vlaamse Regering moeten rapporteren;
3° toezichthouders die belast zijn met het toezicht op de bepalingen van dit decreet;
4° professionele raadgevers van de betrokkenen, vermeld in paragraaf 6, 1°, of van de OVAM of andere belanghebbenden;
5° bodemsaneringsdeskundigen, het Fonds, vermeld in artikel 82bis, 2°, of de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II;
6° derden wanneer de OVAM of de Vlaamse Regering een verplichting heeft om de persoonsgegevens te verstrekken;
7° de Vlaamse Milieumaatschappij;
8° het Departement Omgeving van de Vlaamse overheid;
9° het Departement Mobiliteit en Openbare Werken van de Vlaamse overheid;
10° de overheidsdiensten aan wie de OVAM of de Vlaamse Regering gegevens verstrekt in het kader van haar bevoegdheden.
```

### flemish-soil-decree-2006 p-b1af062c4eecd6482b8862f9 (context by lk-0b160003-b110-4e16-8016-00000000529d)

```text
De saneringsplichtige, vermeld in artikel 11, 22, 132, § 1, en artikel 157, eerste lid, stelt op verzoek van de OVAM, financiële zekerheden tot waarborg van de uitvoering van de verplichting tot beschrijvend bodemonderzoek, bodemsanering en eventuele nazorg opgelegd door of krachtens dit decreet. De OVAM kan de aanpassing van de voormelde financiële zekerheid eisen. De Vlaamse Regering stelt nadere regels vast over het bedrag en de looptijd van de financiële zekerheden, en de wijze waarop die financiële zekerheden worden gesteld en aangepast.
```

### flemish-soil-decree-2006 p-fc73c9266de8d92c73dd1553 (context by lk-0b160003-b110-4e16-8016-00000000529d)

```text
De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :
1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;
2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;
3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam.
```

### flemish-soil-decree-2006 p-9c870695c216e9a8f05b3be6 (cited by lk-0b160003-b110-4e16-8016-00000000529d)

```text
§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd.
```

### flemish-soil-decree-2006 p-040af99ade28440742236ad6 (context by lk-0b160003-b110-4e16-8016-00000000529d)

```text
§ 2. Bij de opname van een grond in het grondeninformatieregister levert de OVAM ambtshalve een bodemattest af aan :
1° de eigenaar en de gebruiker van de grond en de exploitant op de grond, voor zover deze door de OVAM gekend zijn;
2° de gemeente van de plaats waar de grond gelegen is. De gemeente legt de ontvangen bodemattesten ter inzage van belangstellenden.
In afwijking van het eerste lid, levert de OVAM niet ambtshalve een bodemattest af als een grond louter vanwege informatie uit de gemeentelijke inventaris van risicogronden in het grondeninformatieregister wordt opgenomen.
De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag. Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag.
```

### flemish-soil-decree-2006 p-b93c3cc6b6d29eba36901813 (context by lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§5. De bodemsaneringsdeskundige kan de persoonsgegevens, vermeld in paragraaf 1, verstrekken aan:
1° de OVAM;
2° derden als de bodemsaneringsdeskundige een wettelijke of decretale verplichting heeft om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-7e2132b40a68232cb568bd73 (context by lk-0b160003-b110-4e16-8016-0000000052ea)

```text
§3. De verwerkte persoonsgegevens hebben betrekking op de volgende gegevens:
1° identiteitsgegevens;
2° adresgegevens;
3° gegevens die verband houden met de grond.
```

### flemish-permit-government-decree-2015 p-6f225306456045a321d9def3 (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De aanvraag wordt ingediend bij de overheid die bevoegd is conform artikel 15 van het decreet van 25 april 2014.
```

### flemish-permit-government-decree-2015 p-15669fa538a338555791d202 (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot.
De volgende veranderingen van de exploitatie van een ingedeelde inrichting of activiteit worden in elk geval geacht een betekenisvol bijkomend risico voor de mens of het milieu in te houden of de hinder significant te vergroten :
1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;
2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;
3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;
4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst.
```

### flemish-permit-government-decree-2015 p-5d6a793a0a30eb1b8fd9f09b (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :
1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;
2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag.
Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag.
De vergunningsaanvraag wordt bekendgemaakt door :
1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;
2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;
3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;
5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;
6° in voorkomend geval, een informatievergadering, conform artikel 25.
In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :
1° de publicatie op de website van de bevoegde overheid, conform artikel 21;
2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :
a) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;
b) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;
4° in voorkomend geval, een informatievergadering, conform artikel 25.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-government-decree-2015 p-387ffbe2e5bac6820dc98615 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
6
Wat is de afstand van het nieuwe gebouw tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
7
Wat is de afstand van het nieuwe gebouw tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
8
Tot welke klasse behoort het gebouw op basis van de brandbelasting voor industriegebouwen?
Deze informatie is belangrijk in het kader van de brandwetgeving. Voor industriegebouwen is niet de hoogte van het gebouw bepalend, maar wel de brandbelasting per m², uitgedrukt in MJ/m², zoals bepaald in het koninklijk besluit van 7 juli 1994. Enkel gebouwen van klasse A mogen gemeld worden.
klasse A. De brandbelasting bedraagt minder dan 350 MJ/m².
klasse B. De brandbelasting bedraagt tussen 350 MJ/m² en 900 MJ/m².
klasse C. De brandbelasting bedraagt meer dan 900 MJ/m².
9
Ligt het nieuw gebouw volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw?
Nee. Het gebouw mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-2c20d1af119d7e54a2d30c57 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B38 Melding bijgebouwen aangebouwd aan de woning
1
Vul dit addendum in voor elk bijgebouw waarop de melding betrekking heeft.
2
Wat is het nummer van het bijgebouw op de plannen?
3
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
4
Waar ligt het bijgebouw?
zijtuin
achtertuin
5
Vul de gegevens van het bijgebouw in.
Grondoppervlakte nieuw aangebouwd bijgebouw
m²
```

### flemish-permit-government-decree-2015 p-1561599049d9d0fc5405ceaf (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
grondoppervlakte bestaande aangebouwde bijgebouwen
m²
volume
m³
hoogste kroonlijsthoogte
m
hoogste nokhoogte
m
afstand tot de dichtstbijzijnde perceelsgrens
m
```

### flemish-permit-government-decree-2015 p-e387591e5451cc6cfed60198 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B39 Melding: ondergeschikte wooneenheid
1
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
2
Waarop heeft de melding betrekking?
zorgwoning in bestaande woning
zorgwoning in bestaand losstaand bijgebouw
zorgwoning in nieuw te plaatsen tijdelijke, verplaatsbare constructie
tijdelijk huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers van wie de woning onbewoonbaar is geworden door onvoorziene omstandigheden
3
Wat is de brutovloeroppervlakte van de ondergeschikte wooneenheid (eventuele gemeenschappelijke delen niet meegerekend)?
m²
4
Als de ondergeschikte wooneenheid wordt voorzien in een bestaande woning, wat is dan de brutovloeroppervlakte van de totale woning ?
m²
```

### flemish-permit-government-decree-2015 p-3ca90a8678e074425480184e (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B40 Units
1
Waarop heeft de aanvraag betrekking?
een te verbouwen unit in een gebouw. Kruis aan wat van toepassing is.
De bestaande unit behoudt dezelfde afmetingen.
De bestaande unit wordt vergroot.
De bestaande unit wordt verkleind.
De bestaande unit wordt gesplitst.
Verbouwen van meerdere units in een gebouw. Kruis aan wat van toepassing is.
Samenvoegen van twee of meer units.
Herverdelen van bestaande units.
Toevoegen van een of meer nieuwe units.
2
Geef de bestaande, bij de werken betrokken unitnummers en hun hoofdfunctie.
Mogelijke hoofdfuncties zijn wonen, detailhandel (winkel), dancing, restaurant en café, kantoorfunctie, dienstverlening en vrije beroepen, land- en tuinbouw in de ruime zin, industrie en bedrijvigheid, dagrecreatie, met inbegrip van sport, verblijfsrecreatie, gemeenschapsvoorzieningen en openbare nutsvoorzieningen, militaire functie.
unitnummer
bestaande hoofdfunctie
3
Geef de nieuwe, bij de werken betrokken unitnummers en hun hoofdfunctie.
unitnummer
```

### vcro-codex p-760ebb2c3759b0a98979d5ce (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Op verzoek van de onteigenende instantie wordt de afdeling Vastgoedtransacties bij de Vlaamse Belastingdienst belast met alle aankopen en onteigeningen van percelen ter uitvoering van de ruimtelijke uitvoeringsplannen.
```

### vcro-codex p-76017944172658422393ecec (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Voor de toepassing van deze titel wordt verstaan onder :
1° bestemmingsvoorschrift : een stedenbouwkundig voorschrift dat is neergelegd in :
a) een gewestplan, in welk geval het betrekking heeft op de omschrijving van de bestemmingsgebieden, in de zin van artikel 1, § 1, tweede lid, van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerpgewestplannen en gewestplannen,
b) een algemeen plan van aanleg, in welk geval het betrekking heeft op de omschrijving van de algemene bestemming van de verschillende delen van het grondgebied voor bewoning, nijverheid, landbouw of enig ander gebruik,
c) een bijzonder plan van aanleg, in welk geval het betrekking heeft op de omschrijving van de gedetailleerde bestemming van de verschillende delen van het grondgebied voor bewoning, nijverheid, landbouw of enig ander gebruik,
d) een ruimtelijk uitvoeringsplan, in welk geval het betrekking heeft op de omschrijving van de bestemming van een gebied overeenkomstig artikel 2.2.5, § 1, eerste lid, 3°;
e) het herkenbare onderdeel van een projectbesluit dat geldt als ruimtelijk uitvoeringsplan, in welk geval het betrekking heeft op de omschrijving van de bestemming van een gebied conform artikel 2.2.5, § 1, eerste lid, 3°;
2° bouwvolume : het bruto-bouwvolume van een constructie en haar fysisch aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw, zoals een aangebouwde garage, veranda of berging, gemeten met inbegrip van buitenmuren en dak, en met uitsluiting van het volume van de gebruikelijke onderkeldering onder het maaiveld;
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
4° gebouwencomplex : een functioneel geheel bestaande uit fysiek niet met elkaar verbonden gebouwen;
5° handelingen van algemeen belang : door de Vlaamse Regering aangewezen handelingen die betrekking hebben op openbare infrastructuur of openbare wegen, nutsvoorzieningen, infrastructuur op het grondgebied van meerdere gemeenten of infrastructuur ten behoeve of ten bate van de uitoefening van een openbare dienst;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
7° hoofdzakelijk vergund : een vergunningstoestand, waarbij voor de omgevingsvergunning voor stedenbouwkundige handelingen geldt dat:
a) bedrijven en hun constructies slechts hoofdzakelijk vergund zijn indien de voor een normale bedrijfsvoering noodzakelijke constructies vergund of vergund geacht zijn, ook wat de functie betreft,
b) overige constructies slechts hoofdzakelijk vergund zijn indien ten minste negentig procent van het bruto-bouwvolume van de constructie, gemeten met inbegrip van buitenmuren en dak, en met uitsluiting van het volume van de gebruikelijke onderkeldering onder het maaiveld en van de fysisch aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw, vergund of vergund geacht is, ook wat de functie betreft;
8° ...;
9° onderhoudswerken : werken, andere dan stabiliteitswerken, die het gebruik van een constructie voor de toekomst ongewijzigd veilig stellen door het bijwerken, herstellen of vervangen van geërodeerde of versleten materialen of onderdelen;
9°/1 publiciteitsinrichting: elk visueel middel en elke constructie, met inbegrip van alle onderdelen ervan en ongeacht het verplaatsbare of tijdelijke karakter ervan, met als doel publiciteitsboodschappen op een vaste plaats kenbaar te maken aan het publiek;
10° rechtens toegelaten bewijsmiddelen : de bewijsmiddelen, vermeld in boek 8, hoofdstuk 3, van het Burgerlijk Wetboek;
11° stabiliteitswerken : werken die betrekking hebben op de constructieve elementen van een constructie, zoals :
```

### vcro-codex p-c803303b139b81db17c3a525 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
13° ...;
14° verkavelen : een grond vrijwillig verdelen in twee of meer kavels om ten minste één van deze kavels te verkopen of te verhuren voor méér dan negen jaar, om er een recht van erfpacht of opstal op te vestigen, of om één van deze overdrachtsvormen aan te bieden, zelfs onder opschortende voorwaarde, zulks met het oog op woningbouw of de oprichting van constructies;
15° verkrot : niet voldoend aan de elementaire eisen van stabiliteit;
16° woning : een goed, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
17° zonevreemde constructie : hetzij een constructie die niet beantwoordt aan de voor het perceel geldende bestemmingsvoorschriften en die niet gelegen is binnen een minder dan vijftien jaar oude niet-vervallen verkaveling, hetzij een constructie die gelegen is in een reservatiestrook en die niet behoort tot de nutswerken waarvoor de reservatiestrook is afgebakend;
18° zorgwonen: een vorm van wonen waarbij voldaan is aan alle hiernavolgende voorwaarden:
a) in of bij een bestaande hoofdzakelijk vergunde woning wordt één ondergeschikte wooneenheid gecreëerd;
b) de ondergeschikte wooneenheid, vermeld in punt a), wordt gecreëerd met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
c) de eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, vermeld in punt a), of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
```

### vcro-codex p-746cd607c17cbc81827eb641 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-930218ccc00746b9a41c570e (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-038645ef0d7587a8a7c16a23 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ab72ed32d0f32333ec24c9df (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of wordt niet afgevoerd van het eigen terrein;
c) de constructies zijn niet gelegen in een van de volgende gebieden:
1) ...;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen;
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd;
4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-879a98e88594a328ef0a3509 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
In artikel 4.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 4° vervangen door wat volgt:
“4° de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-92d55bac1fbdc708b1472888 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
In artikel 4.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt punt 5° vervangen door wat volgt:
“5° de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f1c9df09dc7c27a731adbca0 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb)

```text
In artikel 5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, wordt punt 3° wordt vervangen door wat volgt:
“3° schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd;”.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ba59975285746dbdc3d93c41 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De bepalingen van dit besluit zijn niet van toepassing op handelingen die volledig of gedeeltelijk zijn gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
3° een afgebakende oeverzone als vermeld in artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
In afwijking van het eerste lid, is dit besluit van toepassing op handelingen, uitgevoerd door“, in opdracht van of na goedkeuring of machtiging van de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-a6815242aed29e097b6ef95e (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.
6° het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-19f86fb107ea7c7278daba5d (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde;
3° het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;
4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-8e3f595eda68056d833c6729 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze handelingen niet voor komen op bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-427aa42350050312011d13eb (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
3°/0. baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;
3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
3°/2 gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben. Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° ...;
8° open afsluiting : afsluiting in draad of draadgaas;
8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn of voorgevellijnen van het hoofdgebouw ligt;
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-1b31f84009fb70ee965ea7ef (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b1ff0ae8d1443e6018721a46 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° de handelingen, vermeld in artikel 2.1, 1° tot en met 5°, 8° tot en met 9°, 11° tot en met 14° en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van de betrokken hoofdzakelijk vergunde of vergund geachte residentiële woning of bedrijfswoning;
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° ...
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-01f3451f37685cba5383ab62 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d7a4fccf269555d4f8f83cd0 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-03c47f66de1acf65fdf8a19a (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-f0429990d80e1b406a810b27 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0c8063a1ad7f92270adf7575 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-90a8f0e2cc1c29fb75a168d7 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg, minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d79192081c539466771db15e (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-66fb8ed275e13f9eb47e4e27 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-45fa62d45d468a32cb9e75ae (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Voor de toepassing van dit artikel zijn de definities, vermeld in artikel 2 van de Publiciteitsverordening van 12 mei 2023, van toepassing.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig om de volgende handelingen uit te voeren, voor zover de handelingen voldoen aan de voorwaarden, vermeld in artikel 5, 6, 7 en 8 van de Publiciteitsverordening van 12 mei 2023:
1° het plaatsen of aanbrengen van niet-lichtgevende zaakgebonden publiciteitsinrichtingen aan een vergund of vergund geacht gebouw, met een totale oppervlakte van maximaal 4 vierkante meter per zaak;
2° het plaatsen of aanbrengen van publiciteitsinrichtingen op straatmeubilair dat geplaatst is door of in opdracht van een overheid, of op nutsvoorzieningen die behoren tot het openbaar domein, op voorwaarde dat de publiciteitsboodschap maximaal de helft van de oppervlakte of tijd inneemt;
3° het plaatsen of aanbrengen van publiciteitsinrichtingen die voortvloeien uit wettelijke of reglementaire bepalingen;
4° het plaatsen of aanbrengen van publiciteitsinrichtingen die alleen informatie van de overheid bevatten of die deel uitmaken van sensibiliseringscampagnes van de overheid;
5° het plaatsen of aanbrengen van publiciteitsinrichtingen door of in opdracht van een overheid met het oog op politieke affichage of affichage voor activiteiten van sociale, culturele, pedagogische, caritatieve, levensbeschouwelijke, sportieve en recreatieve aard;
6° het plaatsen of aanbrengen van publiciteitsinrichtingen voor verkiezingen van het Europees, Federaal of Vlaams Parlement, of voor provincie-, gemeente- of districtsraadsverkiezingen als de voorwaarden van het Lokaal en Provinciaal Kiesdecreet van 8 juli 2011 vervuld zijn;
7° het plaatsen of aanbrengen van publiciteitsinrichtingen op een onroerend goed, waarbij wordt bekendgemaakt dat dat goed te koop of te huur is als al de volgende voorwaarden vervuld zijn:
a) de totale maximale oppervlakte bedraagt niet meer dan vier vierkante meter per onroerend goed;
b) de publiciteitsinrichting wordt uiterlijk veertien dagen na de verhuring of verkoop verwijderd;
8° het plaatsen of aanbrengen van publiciteitsinrichtingen waarmee het publiek geïnformeerd wordt over tijdelijke en kleinschalige activiteiten van sociale, culturele, pedagogische, caritatieve, levensbeschouwelijke, sportieve en recreatieve aard als al de volgende voorwaarden vervuld zijn:
a) de publiciteitsinrichting wordt niet geplaatst of aangebracht op plaatsen waar de publiciteitsboodschap herkenbaar is vanaf autosnelwegen;
b) de publiciteitsinrichting wordt geplaatst of aangebracht in de gemeente waar de activiteit plaatsvindt of in de omliggende gemeenten;
c) de activiteit wordt georganiseerd door een niet-commerciële organisator;
d) de totale maximale oppervlakte bedraagt niet meer dan vier vierkante meter per bord;
e) er wordt maximaal een bord per perceel geplaatst of, bij percelen die een straatbreedte van meer dan vijftig lopende meter hebben, maximaal een bord per begonnen vijftig lopende meter aan de straat;
f) eventuele vermeldingen van sponsors bedragen maximaal een derde van de totale oppervlakte;
g) de publiciteitsinrichting wordt maximaal zestig dagen voor het begin van de activiteit geplaatst of aangebracht en wordt uiterlijk veertien dagen na de activiteit verwijderd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-8ad178910dd10b6d4d08324b (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
In artikel 23, §1, van het besluit van de Vlaamse Regering van 7 mei 2021 tot uitvoering van diverse bepalingen uit de wet van 28 december 1967 betreffende de onbevaarbare waterlopen en tot wijziging van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft het toezicht op de naleving van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, wordt het eerste lid opgeheven.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-bdb6328e58f4f655ae2c666b (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e5b9988c96211d03e3368f6b (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-a06df09c68ae91f97841662a (context by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, bepalen samen :
1° de stukken en gegevens die het uitwisselingsplatform minstens bevat;
2° de personen en instanties die toegang hebben tot de stukken en de gegevens, vermeld in punt 1° ;
3° de voorwaarden van toegang tot de stukken en de gegevens, vermeld in punt 1°. Ze kunnen daarbij in differentiatie voorzien voor de stukken, vermeld in punt 1°, waartoe de personen en instanties, vermeld in punt 2°, toegang hebben, het tijdstip waarop en de duur waarbinnen ze toegang hebben.
```

### flemish-permit-government-decree-2015 p-6c1210063c930ca66967d19e (cited by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
Als de vergunningsaanvraag of de melding digitaal wordt ingediend en de medewerking van een architect verplicht is, meldt de architect die verantwoordelijk is voor de plannen bij de aanvraag of melding, zich aan in het omgevingsloket in de hoedanigheid van architect en ondertekent hij mee de aanvraag of melding in het omgevingsloket. De architect in kwestie is ingeschreven bij de Orde van Architecten en is als zodanig opgenomen in hun databank van ingeschreven architecten.
De aanvragen of meldingen die conform het eerste lid digitaal worden medeondertekend, zijn vrijgesteld van het visum van de Orde van Architecten.
Als de architect de aanvraag digitaal ondertekent, is de medeondertekening door de aanvrager niet vereist.
```

### flemish-permit-government-decree-2015 p-d0f7bcd28a9e9c7482b62694 (context by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
De adviezen, vermeld in dit besluit, worden via het uitwisselingsplatform aangevraagd en uitgebracht.
```

### flemish-permit-government-decree-2015 p-64ee1fc6d2c7fc15b63a0f65 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
iv) het aanleggen of wijzigen van recreatieve terreinen;
6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;
7) aanvragen die afwijken van verkavelingsvoorschriften;
8) ...;
9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;
2° aanvragen voor een omgevingsvergunning voor het verkavelen van gronden of voor de bijstelling van een dergelijke omgevingsvergunning als aan al de volgende voorwaarden is voldaan :
a) de kavels waarop de aanvraag betrekking heeft, liggen in een gebied waarvoor een goedgekeurd provinciaal of gemeentelijk ruimtelijk uitvoeringsplan of een goedgekeurd bijzonder plan van aanleg geldt;
b) de aanvraag is in overeenstemming met het voor de kavels geldende plan, vermeld in punt a);
c) het voor de kavels geldende plan, vermeld in punt a), bevat zowel bestemmingsvoorschriften als voorschriften voor de inplanting, de grootte en het uiterlijk van de constructies;
3° aanvragen van de militaire overheid tot oprichting van militaire installaties en gebouwen in gebieden die op de plannen van aanleg of op de ruimtelijke uitvoeringsplannen aangegeven zijn als militair domein als ze voorkomen op een lijst die gevoegd is bij een protocol, gesloten tussen de minister van Landsverdediging en de Vlaamse minister, bevoegd voor de ruimtelijke ordening, dat in het Belgisch Staatsblad is bekendgemaakt.
In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein.
```

### flemish-permit-government-decree-2015 p-b447d78815d982366734fd74 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 1. Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse, brengt de gemeente de eigenaars van de percelen op de hoogte als hun gebouwen of percelen in een straal van 100 meter liggen rond :
1° de perceelsgrenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel met een kadastraal nummer;
2° de uiterste grenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel zonder kadastraal nummer.
Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse, stelt de gemeente de eigenaars van de aanpalende percelen in kennis van het openbaar onderzoek.
Als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen op een perceel met een kadastraal nummer of het verkavelen van gronden met een kadastraal nummer of kleinhandelsactiviteiten, stelt de gemeente de eigenaars van de aanpalende percelen in kennis tenzij de vergunningsaanvraag betrekking heeft op :
1° lijninfrastructuren en aanhorigheden;
2° de bijstelling van de omgevingsvergunning voor het verkavelen van gronden. In dat geval gebeurt de individuele kennisgeving overeenkomstig artikel 85 of artikel 86 van het decreet van 25 april 2014.
De inkennisstelling, vermeld in het eerste, tweede en derde lid, gebeurt door de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek te bezorgen op volgende wijze :
1° bij beveiligde zending voor wat betreft de eigenaars van aanpalende percelen;
2° bij gewone of beveiligde zending in de andere gevallen.
In het tweede, derde en vierde lid wordt verstaan onder aanpalend perceel : een perceel met kadastraal nummer dat op minstens één punt grenst aan de plaats waar het voorwerp van de vergunningsaanvraag zal worden uitgevoerd of aan percelen in eigendom van de vergunningsaanvrager, die palen aan die plaats.
Bij een combinatie van kennisgevingen als vermeld in het eerste, tweede of derde lid, geldt de ruimste kennisgeving.
```

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-permit-government-decree-2015 p-8671cdd393691dcf5bedd2f9 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Als het departement vaststelt of op basis van technische indicaties verwacht dat een algemene technische storing minimaal veertien dagen de digitale indiening of behandeling van aanvragen, verzoeken, meldingen of beroepen in het gedrang brengt of zal brengen, brengt het de Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, daarvan op de hoogte.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, worden gemachtigd om, na daarvan op de hoogte te zijn gebracht, tijdelijk de analoge indiening of indiening per digitale drager en analoge behandeling toe te laten of te verplichten. De voormelde ministers kunnen daarbij een onderscheid maken tussen de soorten aanvragen, verzoeken of ambtshalve initiatieven of meldingen, vermeld in artikel 14/1, tweede lid, van het decreet van 25 april 2014, de verschillende vergunningsplichten, vermeld in artikel 5 van het voormelde decreet, en het feit of het een aanvraag, een verzoek of een melding betreft. De voormelde ministers bepalen in één of meerdere beslissingen het begin en het einde van de langdurige technische storing.
Het bevoegd bestuur bepaalt in het geval van een tijdelijk toegelaten of verplichte analoge indiening of behandeling het aantal benodigde exemplaren van de aanvraag, het verzoek of de melding.
De beslissingstermijnen van de met toepassing van dit artikel met een analoge zending ingediende aanvragen, verzoeken of meldingen worden met veertien dagen verlengd.".
```

### flemish-permit-government-decree-2015 p-b2b305f72801aa9e877a501e (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :
1° de vergunningsplichtige exploitatie valt onder de toepassing van artikel 11, 1°, a), b) en d);
2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13.
3° de kleinhandelsactiviteiten vallen onder de toepassing van artikel 11, 3° ;
4° de vegetatiewijzigingen vallen onder de toepassing van artikel 11, 4°.
```

### flemish-permit-government-decree-2015 p-953d71056089535ed79a5b0e (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Als een vergunningsaanvraag of een beroep uitgaat van een instantie die conform artikel 35, 37, 38/1 of 38/3 advies moet uitbrengen, verleent die instantie geen advies.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-774b07d9e24996c05c6ddb79 (context by lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw of de betrokken hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-9017d4728cff0c6b69a9ab3b (context by lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
In artikel 4.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 7 juni 2024, wordt punt 5° vervangen door wat volgt:
“5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);”.
```

