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
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-57a67ef1-c183-4c55-89c1-585db4d61122

- inputSha256: `b7aed1d15ca0712e82b52d27675aa7a4ab8c54d843ab2c1818f24079213a4be9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (context), flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (cited), flemish-heritage-government-decree-2014/p-31175e6dd360ca70838c5888 (cited), flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57a67ef1-c183-4c55-89c1-585db4d61122","kind":"deadline","title":"Multi-year heritage premium agreement: request before 1 September for the advance for a phase","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-efb5f03a4245bd41c8ed551e","versionId":"1413768","versionStart":"2020-12-15","quote":"De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-31175e6dd360ca70838c5888","versionId":"1413769","versionStart":"2020-12-15","quote":"Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-31175e6dd360ca70838c5888","versionId":"1413769","versionStart":"2020-12-15","quote":"Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst."}],"actor":{"text":"Beneficiary of a premium under a multi-year premium agreement","evidenceIds":["e1","e2"]},"action":{"text":"To receive the contribution of the Flemish Region for a phase as an advance, asks the agency, in writing or through the designated digital platform, to pay out the funds committed for the year concerned. After the agency agrees, the contribution committed for that phase is paid in full as an advance.","evidenceIds":["e1"]},"conditions":[{"text":"The advance concerns a given phase of a multi-year premium agreement.","evidenceIds":["e1","e2"]},{"text":"The agency has received the request and agrees.","evidenceIds":["e1"]}],"exceptions":[{"text":"For the last phase of the agreement, only a 50% advance can be requested. The agency pays the remaining balance only after a full check of the final file, which the beneficiary submits after the works or services end and within the period set in the agreement (lk-f8560214-6252-4b42-903e-00f6af2ff878).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before 1 September of the year concerned; 1 September itself is too late.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.4.11. (Codex version 1413768; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The article does not say what follows if the request is filed on or after 1 September. The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN. Negative scenario: for the last phase, a request for payment in full as an advance does not fit this rule.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the exception for the last phase (article 11.4.12, first paragraph) was added, and the scope (a phase of a multi-year premium agreement), the payment in full and the deadline were made explicit."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.4.11, Art. 11.4.12, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59598462-892e-40c5-9da9-4748cd5af218

- inputSha256: `0f917321ca97d13ff04024034dc630a136a72a3e146aad5ddfb3b62aa7b6d0f1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8e33d7f64b9de0cd057f9a03 (context), flemish-heritage-government-decree-2014/p-33f5711c42b4b1332dc0958f (cited), flemish-heritage-government-decree-2014/p-2905d5a3998b336ab474fd56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59598462-892e-40c5-9da9-4748cd5af218","kind":"exception","title":"Sufficient non-intrusive archaeological preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-33f5711c42b4b1332dc0958f","versionId":"1278803","versionStart":"2016-04-01","quote":"Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk."}],"actor":{"text":"Party arranging archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"No subsequent intrusive investigation is required if the non-intrusive investigation generates adequate information for a compliant note.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.2; version 1278803 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9

- inputSha256: `60eb3c5459b9423f0d55bcd5e27f70f1ecdd4a8ce496e0bd8d5eb5c4683ded7c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (context), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (cited), flemish-heritage-government-decree-2014/p-061c4657a18aae944a0f6e5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9","kind":"deadline","title":"Incomplete protected works authorisation dossier: supplementary request and deemed refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd."}],"actor":{"text":"Agency or recognised heritage municipality and applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Authority may request missing material within twenty days; failure to supply it within the specified supplementary period results in deemed refusal.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Incomplete application or one not allowing substantive examination.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Authority request within twenty days starting the day after submission; applicant deadline set by authority.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 6.3.3; version 1413696 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.3.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8

- inputSha256: `f4df7bae3a47708c636a81532156c3ba03c0981c2fc4cd6828a8de3d4cdee907`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (cited), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8","kind":"deadline","title":"Heritage municipality cooperation application","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8206755bd00c21209306e2af","versionId":"1455998","versionStart":"2023-01-01","quote":"De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8206755bd00c21209306e2af","versionId":"1455998","versionStart":"2023-01-01","quote":"De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd."}],"actor":{"text":"Municipality subsidy applicant","evidenceIds":["e1","e2"]},"action":{"text":"Apply by 15 January in year one or four of local policy cycle for six- or three-year agreement; agreement begins 1 January following approval year.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.30. (Codex version 1455998; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.30, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-65a31ef4-9b05-4f81-87c5-4d726f133490

- inputSha256: `1accdc20fb9dd7be346024ea35c12766a06a9378ef42726a18064f1f74b823f6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-22ab96f8afee967a364b0a6e (context), flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (cited), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65a31ef4-9b05-4f81-87c5-4d726f133490","kind":"obligation","title":"Human remains archaeology premium application form","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen."}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit application to agency with completed signed form; minister may prescribe further dossier rules.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.11.6. (Codex version 1456030; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.11.6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68c2172c-d75c-45d2-8000-df758de35ff1

- inputSha256: `0accf71e8f58aea86981238cac6d13bf8c8ec3d78cbe4458dbba8c8e5113e8e1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-4bca3fa844743fcd2438773c (context), flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (cited), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (cited), flemish-heritage-government-decree-2014/p-96a7a86c085652d1ffc5e498 (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68c2172c-d75c-45d2-8000-df758de35ff1","kind":"financial","title":"Heritage municipality subsidised under a cooperation agreement: yearly 80% advance by 1 April and balance after supervision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."}],"actor":{"text":"Recognised heritage municipality subsidised under a cooperation agreement, as the recipient of the payments. The article names no paying authority.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Receives the subsidy each year of the cooperation agreement in two parts: an advance of 80% of the yearly subsidy amount, and a balance paid after the yearly supervision of the use of the subsidy, on the basis of justified costs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The balance is paid only after the yearly supervision under article 10.1.40 and on the basis of justified costs.","evidenceIds":["e3"]}],"exceptions":[{"text":"If the yearly supervision finds serious shortcomings, the balance is not paid or is paid only in part.","evidenceIds":["e4"]}],"timing":[{"text":"Advance: no later than 1 April of the current operating year.","evidenceIds":["e2"]},{"text":"Balance: after the yearly supervision. The article gives no date.","evidenceIds":["e3"]}],"quantities":[{"text":"Advance: 80% of the yearly subsidy amount.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.39. (Codex version 1456007; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree does not define serious shortcomings, nor who decides how much of the balance is withheld. Negative scenario: a recognised municipality without a cooperation agreement subsidy receives neither payment.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the reduction or refusal of the balance for serious shortcomings (article 10.1.40, last paragraph) was added as an exception, and the municipality is now described as the recipient of the payments."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.39, Art. 10.1.40, Art. 10.1.31, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6993e460-eb30-48f8-a323-9f198666c7f4

- inputSha256: `f0a5ce9536428504bb28b27729fe361a3307af1c34ea9b487466b03746e4a952`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-a1b1e86a90b94ed025eb06d0 (context), flemish-heritage-government-decree-2014/p-2177b6017a1ad215767bc56c (cited), flemish-heritage-government-decree-2014/p-32fd83054b57e561b74ae892 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6993e460-eb30-48f8-a323-9f198666c7f4","kind":"prohibition","title":"Heritage premium via call: no start before the official notification of the ministerial award decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2177b6017a1ad215767bc56c","versionId":"1413732","versionStart":"2020-12-15","quote":"De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;"}],"actor":{"text":"Party for whose works or services a heritage premium via call is requested","evidenceIds":["e1"]},"action":{"text":"Must not start the works or services concerned before the award, on pain of losing the premium. \"Award\" means the official notification to the premium beneficiary of the ministerial decision that fixes the amount of the premium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A heritage premium via call is requested for the works or services.","evidenceIds":["e1"]}],"timing":[{"text":"The start is allowed only after that official notification. A start after the minister has decided but before the notification is too early.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.27/1; version 1413732 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The decree of 2 July 2021 on the 2021 recovery calls, which derogates from parts of this decree, is not archived. Whether those calls allowed an earlier start is UNKNOWN. The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN. Negative scenario: an application under the standard procedure has its own start rule (article 11.2.17) and is outside this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the statutory definition of award (article 2, 25°) was quoted and the earliest start was tied to the official notification."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6af535fa-6f02-401d-9d61-15e31bf683c6

- inputSha256: `42ad5d94e4b8a8793787a56c598a4567f260f995dd4bf6f98a5369151fc4aa79`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (context), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6af535fa-6f02-401d-9d61-15e31bf683c6","kind":"financial","title":"Flemish heritage premium via call (Government decree Articles 11.2.27, first paragraph, and 11.2.27/5): projects are selected in a preselection round with a jury, and only those selected can file a premium dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen."}],"actor":{"text":"The minister responsible for immovable heritage","evidenceIds":["e1","e3"]},"action":{"text":"Selects projects in a preselection round, on the basis of the advice of a jury. The selected applicants can then file a premium dossier.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The preselection dossier meets the participation conditions; only then is it submitted to the jury.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27/5, version 1553532 (publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The Flemish Government decree that gave Article 11.2.27/5 its version with publisher start 3 December 2026 is not archived. Its transitional rules, and the earlier text for calls launched before that date, are UNKNOWN.","The jury gives advice; the minister decides. Selection gives access to the premium dossier and is not yet the grant of a premium (Articles 11.2.30 and 11.2.31). The content of the preselection dossier is in lk-439c97e0-9b51-4f52-b673-c04092ea8e1b and the premium dossier deadline in lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db. The jury rules and minimum criteria of Article 11.2.27/4 are not stated here.","Negative scenario: an applicant that was not selected cannot file a premium dossier under the call.","LR5 improvement 2026-12-23: split from lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59","evidenceIds":["e1"],"note":"Selection part of the compound record; e1 repeats its e1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.27/5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72433e81-7dd9-4825-87a6-c415cafdab96

- inputSha256: `c2b31d0072dbea1bdc26030a2b51f37002225851a7a3c21ab47061e5d14d8bd5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (context), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72433e81-7dd9-4825-87a6-c415cafdab96","kind":"obligation","title":"Recognised archaeologist: fieldwork identification","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Be able to present a copy of recognised archaeologist identification during fieldwork.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.5.7/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72eadc8c-4ea3-422e-9e27-56a10b168c76

- inputSha256: `cb1cceaec0c3f32222f5b4d298f3aaafdcb1ae286e7f4040a5c01edb2c162db6`
- dependencyDigests: `{"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd": "14a839beaed7e2e52cbf47288c3a90a995c0be81357497936fe2343cd85c2a65"}`
- passages: flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (context), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-5d959453f7cab7b537f9c2e0 (context), flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (cited), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (cited), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (context), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (cited), flemish-heritage-government-decree-2014/p-82868714a79eab6b3db037b4 (context), flemish-heritage-government-decree-2014/p-7a567f1665d31aca195f80cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72eadc8c-4ea3-422e-9e27-56a10b168c76","kind":"deadline","title":"Protected townscape notification and conditional waiting period","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-366c27092409ec55fde17112","versionId":"1361346","versionStart":"2019-01-01","quote":"De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:"}],"actor":{"text":"Person planning listed publicly visible works in a protected townscape or village view","evidenceIds":["e1"]},"action":{"text":"Submit written or digital notification to the municipal executive. If the executive timely notifies the applicant of interference with essential properties, the notification becomes an authorization procedure and work requires authorization.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The works are listed in Article 6.2.5 or the protection decision and visible from the public road.","evidenceIds":["e1"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"Approved management plan expressly exempts the intervention from authorization or notification.","evidenceIds":["e1"]},{"text":"Notification procedure does not apply if overlapping monument, cultural-historical landscape or archaeological-site protection also requires authorization.","evidenceIds":["e4"]},{"text":"Full or partial demolition, erection, placement or rebuilding of a building or construction in the protected townscape or village view is subject to the separate authorization procedure under Article 6.3.12, last paragraph, rather than notification alone; Article 6.4.7 additionally requires that heritage value not be substantially impaired.","evidenceIds":["e6","e7"]}],"timing":[{"text":"For works actually within the notification route, and absent earlier adverse notification, commencement is permitted from the thirtieth day after notification; this waiting period is not sufficient for the separately authorized acts.","evidenceIds":["e2","e6"]},{"text":"After timely adverse notification, commencement requires authorization under Articles 6.3.2–6.3.11, including the deemed approval rule in Article 6.3.5; the authorization decision period begins on referral to the agency or, in a recognized heritage municipality, dispatch of the adverse notification to the notifier. Expiry of the original notification period alone does not grant authorization.","evidenceIds":["e3","e8"]},{"text":"An express or deemed authorization may not be used at once. The applicant must first post the grant at the site or notify the interested parties (Article 6.3.7). Work may start only if the applicant was not informed of a suspensive administrative appeal within thirty days. That term starts on the day after posting, or on the day after the last interested party received the notice.","evidenceIds":["e3","e9","e10"]}],"limitations":["Draft reading of archived Article 6.3.12. (Codex version 1455978; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The notification file contents, referral procedure and separate authorization for demolition, erection, placement or rebuilding are separate requirements under Article 6.3.12; the waiting period is not a general permission to commence.","The thirty days after posting or notice (Article 6.3.8) are separate from the thirty days after the notification (Article 6.3.12). The effect of a suspensive appeal and its outcome (Article 6.3.14 and following) are not stated in this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the waiting term of Article 6.3.8 after an express or deemed authorization was added to the timing, with a link to the notice duty of Article 6.3.7."],"relationships":[{"type":"DEPENDS_ON","target":"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd","evidenceIds":["e9","e10"],"note":"The thirty-day appeal term of Article 6.3.8 starts from the posting or notice of the grant that this target describes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78100c62-a61a-45d2-970a-4e9af96c4b2b

- inputSha256: `90cb3e1a362de09227e22099faef1128a2af9004c809e531675c9c0e47b7acba`
- dependencyDigests: `{"lk-e1d6f5cf-f686-45ae-8ee4-8749db063519": "fe2a4816265e29f323968af7c3ea859e049e60e41eec1712e2adf16f1a643663"}`
- passages: flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78100c62-a61a-45d2-970a-4e9af96c4b2b","kind":"deadline","title":"Heritage premium under the standard procedure: request for missing data within 60 days, and deemed refusal if they are not added in time","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure"}],"actor":{"text":"The heritage agency, towards the applicant","evidenceIds":["e1"]},"action":{"text":"May ask the applicant, in writing or through the designated digital platform, to add the missing data or documents, and sets the period for doing so. If the applicant does not add them within that period, the application is deemed refused, and the agency informs the applicant of this.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The premium file is incomplete or does not allow an examination of its substance.","evidenceIds":["e1"]},{"text":"The application is for a heritage premium under the standard procedure.","evidenceIds":["e1","e5"]}],"timing":[{"text":"The agency may ask within 60 days, starting on the day after the application is filed.","evidenceIds":["e1"]},{"text":"The agency itself sets the period for adding the material; the article gives no length. The 120-day decision term is suspended during that period.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 11.2.20, second paragraph (version 1413726, publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period.","The article does not say what follows if the agency asks after the 60 days. The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN.","Negative scenario: a complete file that allows an examination of its substance gives no ground for this request or for deemed refusal.","LR5 improvement 2026-12-23: split from the compound record lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312, which the Opus review claude-20261223-rv2c found to join separately amendable rules. This record states only the request for missing data or documents, its term and the deemed refusal (article 11.2.20, second paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312","evidenceIds":["e1"],"note":"One-rule successor: the request for missing data or documents, its term and the deemed refusal (article 11.2.20, second paragraph)."},{"type":"EXCEPTION_TO","target":"lk-e1d6f5cf-f686-45ae-8ee4-8749db063519","evidenceIds":["e2"],"note":"Suspends the 120-day decision term during the period set for adding missing data or documents."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.20, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71

- inputSha256: `b2d1418cb2c73a23a23ee1f743bd7db48fa71557782392bf3f8033ace74b4302`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (context), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (cited), flemish-heritage-government-decree-2014/p-6edf155aba8b5f496e6a820b (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (context), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-government-decree-2014/p-86a085268bce9be2faa47954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","kind":"financial","title":"Increased heritage premium of 60% for six categories of protected heritage","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"3° onderwijsgebouwen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging."},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;"},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6edf155aba8b5f496e6a820b","versionId":"1361427","versionStart":"2019-01-01","quote":"§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°."}],"actor":{"text":"Beneficiary of a heritage premium for property in one of the six listed categories","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Receives an increased heritage premium of 60% of the accepted cost estimate, excluding VAT, for the management of the property or for works or services to or in it.","evidenceIds":["e1"]},"conditions":[{"text":"The property falls in at least one of six alternative categories: (1) protected monuments intended for a recognised religion, but Roman Catholic buildings other than cathedrals only if a current church policy plan designates them for a use other than worship (valorisation, shared use, secondary use or a new use); (2) protected property owned by a municipality, autonomous municipal company, OCMW, welfare association or housing company that has a public function, unless its main use is commercial or another use that generates economic returns; a building intended for worship must also meet the conditions of category 1; (3) educational buildings, meaning property that is exempt from property tax (onroerende voorheffing) because of its educational use; (4) mills protected as a monument that are able to grind and are open to the public; (5) ZEN heritage as stated in an approved management plan, meaning protected property, heritage landscapes or independent parts of them that can have no decisive economic use or whose management generates none; (6) recognised open heritage, or heritage being developed into open heritage along the development path in the management plan.","evidenceIds":["e2","e3","e4","e5","e6","e7","e14","e15"]},{"text":"Public function in category 2 means open to the public or meant for common use, even if access is limited to one or more specific categories of persons. Zones accessible only to employees do not count.","evidenceIds":["e8"]},{"text":"For open heritage (category 6), article 11.2.11 adds conditions: heritage under development is recognised as open heritage within six years, starting on the day after the first application for an increased premium was filed; the location keeps meeting the recognition conditions for twelve years, starting on the day after that first application or, for heritage under development, from the recognition; and during those twelve years it is open at least fifty days and three hundred hours a year, unless different opening terms in the approved management plan apply (article 8.1.4, § 2, third paragraph).","evidenceIds":["e9","e16","e17","e18"]}],"exceptions":[{"text":"For a heritage premium via call, the call may set different premium percentages.","evidenceIds":["e10"]},{"text":"In case of force majeure and on a reasoned request, the agency can allow deviations from the six-year and twelve-year terms for open heritage.","evidenceIds":["e19"]}],"quantities":[{"text":"60% of the accepted cost estimate, excluding VAT.","evidenceIds":["e1"]},{"text":"Under the standard procedure, at most EUR 250,000, excluding VAT, of the accepted cost estimate counts. The minister may lower this maximum, but not below EUR 50,000, excluding VAT. Admissible applications filed before such a decision keep the earlier maximum.","evidenceIds":["e11","e12","e13"]}],"limitations":["Draft reading of archived Article 11.2.10. (Codex version 1497983; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","No ministerial decision that lowers the maximum cost estimate is archived, so the maximum now in use is UNKNOWN. The decree of 20 December 2024 behind the version of 1 January 2025, with its transitional articles, is not archived; the rule for applications filed before 2025 is UNKNOWN. The quoted article 11.2.27/2 is the version from 3 December 2026; whether earlier calls could also set different percentages was not checked.","Article 11.2.11 also provides for repayment if the open-heritage conditions are not met; that rule is not stated here. The difference in cost base between the two procedures is in lk-89c13456-a739-4959-83cc-033e6f04e107. Negative scenario: a protected town hall let mainly as a commercial venue is outside category 2. A school or training building without a property-tax exemption on the ground of its educational use is outside category 3.","Other limits are not stated here. The standard procedure has a ceiling of EUR 500,000 in accepted cost estimates over five consecutive years (article 11.2.14, lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60). Article 11.1.1 (p-23f7b6b1cba91cf89d82053b) excludes some property from all premiums, such as property owned by the Flemish government or a province, with a derogation for, among others, cathedrals and educational buildings. The tax-exemption rules for educational property were not read.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the six categories with their restrictions, the definition of public function, the possible different percentages in a call and the maximum cost estimate under the standard procedure were added. Not split: one rate with alternative categories.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr2, the definitions of educational building and ZEN heritage (article 2, 17° and 28°, version 1497978), the content of the open-heritage conditions (article 11.2.11, §§ 1 and 2, version 1361427) and the references to articles 11.2.14 and 11.1.1 were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.27/2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13

- inputSha256: `fc719cbc08e3a0642a0ad21ecc413088fb212114254a4fcdac4092a8d6efa8d3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-77fe6f8a602c328974197906 (context), flemish-heritage-government-decree-2014/p-db3f3cb66a0cab79ce2a24c7 (cited), flemish-heritage-government-decree-2014/p-9527032ff4643bd1c64189e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13","kind":"deadline","title":"Heritage management agreement application timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-db3f3cb66a0cab79ce2a24c7","versionId":"1255573","versionStart":"2015-01-01","quote":"Uiterlijk op 1 oktober van het jaar voor het gewenste aanvangsjaar van de beheersovereenkomst wordt de aanvraag tot het sluiten van de beheersovereenkomst ingediend bij de beheersdienst."}],"actor":{"text":"Rights holder or manager seeking a management agreement","evidenceIds":["e1"]},"action":{"text":"Submit the application to the management service.","evidenceIds":["e1"]},"timing":[{"text":"No later than 1 October of the year preceding the intended start year.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.2.12; version 1255573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.2.12, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e3920f6-021e-4191-ba28-47ac69251e36

- inputSha256: `03866a453840dc7575fbe255f5f55b865e3ab8e8b9d0dd59624a03f535c3134d`
- dependencyDigests: `{"lk-2b1b9f42-439c-41db-a833-f971c3e329b2": "a462dbc47cf855c36673ffe719a8a9362dce36622b67490eb26d8d8f2055dee8"}`
- passages: flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (cited), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e3920f6-021e-4191-ba28-47ac69251e36","kind":"deadline","title":"Flemish research premium (Government decree Article 11.3.12, third paragraph): the heritage agency can ask within 60 days for missing documents in a payment request, and the request is deemed refused if they are not supplied in time","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."}],"actor":{"text":"The heritage agency","evidenceIds":["e1","e2"]},"action":{"text":"Can ask the applicant, in writing or through the designated digital platform, to add the missing data or documents, and sets the term for doing so. If the applicant does not add them in that term, the payment request is deemed refused and the agency informs the applicant.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The payment request is incomplete or does not permit an assessment on the merits.","evidenceIds":["e1"]}],"timing":[{"text":"Request by the agency: within 60 days, starting on the day after the payment request was filed.","evidenceIds":["e1"]},{"text":"Answer by the applicant: within the term that the agency sets.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.12, version 1456020 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article sets no minimum or maximum for the term that the agency gives the applicant, and does not say whether a new payment request is possible after a deemed refusal.","Negative scenario: a complete payment request that permits an assessment on the merits gives no ground for this request.","LR5 improvement 2026-12-23: split from lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-23: the dependency on lk-f9149052-00b4-425c-b648-9fc8858ee43c, which was split, now names its successor lk-2b1b9f42-439c-41db-a833-f971c3e329b2 (filing and payment request).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15","evidenceIds":["e1","e2"],"note":"Third paragraph of the same Article 11.3.12, which the compound record left out."},{"type":"DEPENDS_ON","target":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","evidenceIds":["e1"],"note":"The request concerns the payment request stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.12, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7ead6225-7e4d-4f14-8443-9165860f1e19

- inputSha256: `29a8f1be74517fab27656fcf8812e1f3be2a12e8fa5063e55c83accf99839ff9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-b798339e976fafd3154c55f9 (cited), flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ead6225-7e4d-4f14-8443-9165860f1e19","kind":"obligation","title":"Heritage operating subsidy (article 10.1.44): substantive and financial reports with the request for the balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"1° een inhoudelijk rapport met daarin minstens de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"a) een overzicht van de gesubsidieerde activiteiten;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"2° een financieel rapport met daarin minstens de volgende elementen:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"a) een gedetailleerde financiële afrekening;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"d) bijkomende stavingstukkenstukken als het agentschap die opvraagt."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen."}],"actor":{"text":"Beneficiary of an operating subsidy under article 10.1.44, first paragraph","evidenceIds":["e1"]},"action":{"text":"Submits two reports on the use of the subsidy to the agency. The substantive report contains at least an overview of the subsidised activities and a justification showing that the objectives and indicators of the award decision were met, with a clear explanation of those that were not met. The financial report contains at least a detailed financial account, a statement of the actual income relating to the subsidised activities, any subsidies received from other authorities for the same activities, and further supporting documents if the agency asks for them.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The beneficiary requests the balance of the subsidy (article 10.1.51).","evidenceIds":["e1"]},{"text":"The award decision may set specific reporting rules, and the minister may also ask for interim reports.","evidenceIds":["e10"]}],"timing":[{"text":"With the request for the balance. The article gives no calendar date.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 10.1.52. (Codex version 1553527; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree that inserted this version from 3 December 2026, with its transitional articles, is not archived. Whether an operating subsidy awarded before that date falls under this article is UNKNOWN. The specific reporting rules depend on the award decision. Negative scenario: a request for an advance does not trigger these two reports under this article.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the minimum content of the financial report (point 2°), the explanation of unmet objectives and indicators, and the possible further reporting rules and interim reports were added. Not split: two parts of one report duty with one actor and one trigger."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.52, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878

- inputSha256: `7dc72850a85e58c7129feb647a08b9f4f95d2ceb7eeefbcda138a4423e973a7a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-12ce13a2bcfa48d9512c7c28 (context), flemish-heritage-government-decree-2014/p-02d7a34c81b894e1c92135f5 (cited), flemish-heritage-government-decree-2014/p-5bac4a744f9f81e57bce4ed7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878","kind":"obligation","title":"Management agreement compliance and inspection cooperation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02d7a34c81b894e1c92135f5","versionId":"1255564","versionStart":"2015-01-01","quote":"Vanaf het sluiten van de beheersovereenkomst moet de zakelijkrechthouder of de beheerder de beheersovereenkomst naleven, zich onderwerpen aan de controle van de naleving ervan en alle gegevens die nodig zijn om de evaluatie van de maatregelen mogelijk te maken aan de beheersdienst ter beschikking stellen."}],"actor":{"text":"Rights holder or manager","evidenceIds":["e1"]},"action":{"text":"Comply with the management agreement, submit to compliance checks and provide the management service the data necessary to evaluate measures.","evidenceIds":["e1"]},"timing":[{"text":"From conclusion of the agreement.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.2.3; version 1255564 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.2.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86cf34a6-de70-4033-911b-b50528c75abc

- inputSha256: `750fb3dd9d9f06160fc70bdaa20beadfe5de78a9d75ae80d47ba185e2e9ffdeb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86cf34a6-de70-4033-911b-b50528c75abc","kind":"financial","title":"Heritage operating subsidy (article 10.1.44): proportional reduction if total proven costs are lower than the total subsidies granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The authority that settles the operating subsidy (the text is passive and names no body)","evidenceIds":["e1"]},"action":{"text":"Reduces the operating subsidy proportionally in relation to the total proven costs, and recovers the amounts paid in excess.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the operating subsidy of article 10.1.44, which the minister may grant on their own initiative to a foundation or association with legal personality whose regular work contributes to Flemish heritage policy.","evidenceIds":["e2"]},{"text":"The total of the costs proven in the supporting documents is lower than the total of the subsidies granted.","evidenceIds":["e1"]}],"quantities":[{"text":"The comparison is between the total proven costs and the total of the subsidies granted, not only this operating subsidy.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.54, fourth paragraph (version 1553529, publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period.","The text gives no formula beyond 'proportionally' and does not say which other subsidies count in the total. The act that inserted articles 10.1.44 to 10.1.55 with publisher start 3 December 2026 is not archived. Its entry into force and any transitional rule for subsidies already granted are UNKNOWN.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000e167, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the proportional reduction (article 10.1.54, fourth paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000e167","evidenceIds":["e1"],"note":"One-rule successor: the proportional reduction (article 10.1.54, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.54, Art. 10.1.44, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-974b9532-1f44-49e3-97c0-acb137e77a05

- inputSha256: `167305a14741471b1711fe18fe1f2965a4fd45e1aed5758f675cfdec69f39ad9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (cited), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-974b9532-1f44-49e3-97c0-acb137e77a05","kind":"obligation","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): final reports for payment of the balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"1° een beschrijving van het verloop van het project;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"2° een weergave van de beoogde en de bereikte resultaten van het project;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"3° een staat van de werkelijke inkomsten die betrekking hebben op het project;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid."}],"actor":{"text":"Beneficiary of a project subsidy under article 10.3.19","evidenceIds":["e1","e10"]},"action":{"text":"To have the balance paid, sends the heritage agency a substantive final report with a financial final report attached.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e10"]},{"text":"The substantive report contains all of: a description of how the project went, the intended and achieved results, and a short description of the activities and the work delivered.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The financial report contains all of: a detailed final account that shows what the costs were for, a request for payment of the balance, a statement of the actual income of the project, and an account of the amounts received under legislation other than this decree.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"The minister may set further rules in the grant decision on the mandatory entries and documents of both reports.","evidenceIds":["e11"]}],"timing":[{"text":"Within the period set in the grant decision, which starts on the day after the end of the project.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 6, second and third paragraphs (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13. The length of the period is in the individual grant decision, not in the decree. § 6, fourth paragraph, lets the agency ask for more proof and allows a reduction for costs not justified; that rule is not stated here and has no record yet.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000dbfc, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the final reports for the balance (article 10.3.19, § 6, second and third paragraphs). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000dbfc","evidenceIds":["e1"],"note":"One-rule successor: the final reports for the balance (article 10.3.19, § 6, second and third paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.3.19, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-978dc713-d885-47e6-bf37-9d15120b45e3

- inputSha256: `0a6502bab5b53c86c0b456949b004a6541062b948ace3b21fa8402089e575fd8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (context), flemish-heritage-government-decree-2014/p-d30d097e1e11ce7d3a2d0d07 (cited), flemish-heritage-government-decree-2014/p-49b990578d022e01fea68fed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-978dc713-d885-47e6-bf37-9d15120b45e3","kind":"obligation","title":"Heritage premium notice at construction site","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d30d097e1e11ce7d3a2d0d07","versionId":"1255619","versionStart":"2015-01-01","quote":"Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Indicate at the site that a heritage premium has been awarded.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.22; version 1255619 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.22, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-97f07cef-159c-40e4-8003-59e2f6a50dbb

- inputSha256: `fc6685b443ab614516b14a78fccbdf63c8818b02ec1aed29bbb18431d7049c8c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context), flemish-heritage-government-decree-2014/p-651d8847a35450a3f731c389 (context), flemish-heritage-government-decree-2014/p-b8b8c36148983be1b6410e17 (cited), flemish-heritage-government-decree-2014/p-eed863a204d2497a64822363 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97f07cef-159c-40e4-8003-59e2f6a50dbb","kind":"financial","title":"Heritage municipality subsidy under a cooperation agreement: recognition is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8b8c36148983be1b6410e17","versionId":"1455930","versionStart":"2023-01-01","quote":"Op basis van het advies van het agentschap beslist de minister over de erkenning van de onroerenderfgoedgemeente."}],"actor":{"text":"Municipality seeking a subsidy under a cooperation agreement","evidenceIds":["e1"]},"action":{"text":"Must be recognised as a heritage municipality under article 3.2.4 to be subsidised.","evidenceIds":["e1"]},"conditions":[{"text":"The minister decides on the recognition, on the advice of the heritage agency.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.31, first paragraph (version 1455999, publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period.","Recognition is a necessary condition, not a right to the subsidy: the application, the decision and the agreement have their own rules in articles 10.1.29 to 10.1.37.","LR5 improvement 2026-12-23: split from the compound record lk-0d9c65dd-c752-4340-9c4f-007601cb3456, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the recognition condition (article 10.1.31, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0d9c65dd-c752-4340-9c4f-007601cb3456","evidenceIds":["e1"],"note":"One-rule successor: the recognition condition (article 10.1.31, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.31, Art. 3.2.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-09e529ee3ec0e2e28b53ae70 (context by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid.
In voorkomend geval stuurt het agentschap een kopie van de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten.
```

### flemish-heritage-government-decree-2014 p-efb5f03a4245bd41c8ed551e (cited by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden.
```

### flemish-heritage-government-decree-2014 p-31175e6dd360ca70838c5888 (cited by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst.
Als de premienemer nalaat een einddossier in te dienen binnen de daarvoor vastgelegde termijn in de meerjarenpremieovereenkomst, kan het agentschap de reeds uitbetaalde voorschotten terugvorderen.
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-government-decree-2014 p-8e33d7f64b9de0cd057f9a03 (context by lk-59598462-892e-40c5-9da9-4748cd5af218)

```text
Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet.
In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-33f5711c42b4b1332dc0958f (cited by lk-59598462-892e-40c5-9da9-4748cd5af218)

```text
Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk.
```

### flemish-heritage-government-decree-2014 p-2905d5a3998b336ab474fd56 (context by lk-59598462-892e-40c5-9da9-4748cd5af218)

```text
Als het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente het archeologisch vooronderzoek met ingreep in de bodem weigert of er voorwaarden aan koppelt, kan de initiatiefnemer of de daartoe door hem aangestelde erkende archeoloog een georganiseerd administratief beroep instellen bij de minister volgens de procedure, vermeld in afdeling 6.
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (context by lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9)

```text
De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt.
Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (cited by lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-061c4657a18aae944a0f6e5a (context by lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9)

```text
Een beheersovereenkomst is een overeenkomst tussen de beheersdienst en een zakelijkrechthouder of een beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap, waarbij die zich er vrijwillig toe verbindt om gedurende een bepaalde termijn een of meer maatregelen uit de beheerspakketten uit te voeren tegen betaling van een vooraf bepaalde vergoeding, binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap.
De beheersdienst kan geen beheersovereenkomst sluiten met de diensten en agentschappen die afhangen van het Vlaamse Gewest, de besturen, alsook de publiekrechtelijke en privaatrechtelijke rechtspersonen die in het Vlaamse Gewest belast zijn met taken van openbaar nut.
```

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (context by lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (cited by lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8, lk-68c2172c-d75c-45d2-8000-df758de35ff1, lk-97f07cef-159c-40e4-8003-59e2f6a50dbb)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (cited by lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8, lk-68c2172c-d75c-45d2-8000-df758de35ff1, lk-97f07cef-159c-40e4-8003-59e2f6a50dbb)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-22ab96f8afee967a364b0a6e (context by lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (cited by lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-4bca3fa844743fcd2438773c (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De subsidie omvat personeelsmiddelen voor eigen personeel en bedraagt:
1° als de subsidie wordt aangevraagd door Antwerpen, Brugge, Gent, Leuven en Mechelen: 90.000 euro;
2° als de subsidie wordt aangevraagd door een centrumstad als vermeld in artikel 19ter decies van het decreet van 5 juli 2002 tot vaststelling van de regels inzake de dotatie en de verdeling van het Vlaams Gemeentefonds, of door een gemeente waarin minstens twee werelderfgoederen gelegen zijn, met uitzondering van de steden, vermeld in punt 1° : 50.000 euro;
3° als de subsidie wordt aangevraagd door een gemeente die niet is vermeld in punt 1° of 2° : 10.000 euro.
In het eerste lid, 2° wordt verstaan onder werelderfgoed: een onroerend goed dat erkend is als werelderfgoed conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972.
```

### flemish-heritage-government-decree-2014 p-78bc76eedd9c834497c1448d (cited by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-3a22c9fe35168d6061fd595d (cited by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-96a7a86c085652d1ffc5e498 (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
Het agentschap voert jaarlijks een evaluatie uit op de naleving van de samenwerkingsovereenkomst. De erkende onroerenderfgoedgemeente bezorgt hiertoe aan het agentschap een jaarlijks rapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van de evaluatie, vermeld in het eerste lid.
Als er bij de jaarlijkse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1, lk-97f07cef-159c-40e4-8003-59e2f6a50dbb)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-a1b1e86a90b94ed025eb06d0 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
Een premienemer wordt geacht afstand te doen van de erfgoedpremie als hij niet verzoekt om de uitbetaling ervan als vermeld in artikel 11.2.25, binnen een termijn van drie jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden met maximaal drie jaar. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (cited by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4, lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-6993e460-eb30-48f8-a323-9f198666c7f4, lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-6993e460-eb30-48f8-a323-9f198666c7f4, lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-6af535fa-6f02-401d-9d61-15e31bf683c6)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-6af535fa-6f02-401d-9d61-15e31bf683c6)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-6af535fa-6f02-401d-9d61-15e31bf683c6, lk-7e3920f6-021e-4191-ba28-47ac69251e36)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-6af535fa-6f02-401d-9d61-15e31bf683c6, lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (cited by lk-6af535fa-6f02-401d-9d61-15e31bf683c6, lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-72433e81-7dd9-4825-87a6-c415cafdab96)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-72433e81-7dd9-4825-87a6-c415cafdab96)

```text
In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:
1° wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;
2° bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;
3° archeologisch onderzoek uitvoeren overeenkomstig de bepalingen van het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk;
4° minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;
5° bij zijn archeologisch onderzoek voldoende toezicht houden op de aspecten van het onderzoek die hij niet zelf uitvoert;
6° als het een natuurlijk persoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over een archeologische opgravingservaring van minimaal een jaar gedurende de afgelopen tien jaar;
7° als het een rechtspersoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over minstens één erkende archeoloog type 1 die beschikt over een opgravingservaring van minstens drie jaar gedurende de afgelopen tien jaar.
```

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-72433e81-7dd9-4825-87a6-c415cafdab96)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-5d959453f7cab7b537f9c2e0 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De minister stelt een code van goede praktijk vast voor de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren als vermeld in artikel 5.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-82868714a79eab6b3db037b4 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen, ingaand:
1° de dag na de datum waarop de personen of instanties, vermeld in artikel 6.3.6 en 6.3.7, eerste lid, 2°, het afschrift van de bestreden beslissing of de mededeling ontvangen;
2° de dag na de eerste dag van de aanplakking van de bestreden beslissing overeenkomstig artikel 6.3.7, eerste lid, 1°, in de overige gevallen.
```

### flemish-heritage-government-decree-2014 p-7a567f1665d31aca195f80cb (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als de toelating in beroep verleend wordt nadat ze in eerste aanleg is geweigerd, plakt de aanvrager gedurende tien dagen een mededeling die te kennen geeft dat de toelating is verleend op een goed zichtbare plek aan op de plaats waarop de toelating betrekking heeft.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-78100c62-a61a-45d2-970a-4e9af96c4b2b)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-78100c62-a61a-45d2-970a-4e9af96c4b2b)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (context by lk-78100c62-a61a-45d2-970a-4e9af96c4b2b)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-6edf155aba8b5f496e6a820b (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
...
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-government-decree-2014 p-86a085268bce9be2faa47954 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 3. Als de locatie niet erkend wordt als open erfgoed binnen de termijn, vermeld in paragraaf 1, 1°, wordt het verschil tussen verhoogde en gewone premie, inclusief de al toegekende premies, verrekend bij de eindafrekening en betaalt de premienemer eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf de dag na het verstrijken van de termijn, vermeld in paragraaf 1, 1°.
Als de locatie minder dan twaalf jaar voldoet aan de erkenningsvoorwaarden voor open erfgoed, vermeld in paragraaf 1, 2°, wordt het verschil tussen de verhoogde en de gewone premie, verminderd met 8% voor elk jaar dat volledig verstreken is, inclusief de al toegekende premies, verrekend bij de eindafrekening. De premienemer betaalt eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf het moment dat de locatie niet meer voldoet aan de erkenningsvoorwaarden.
```

### flemish-heritage-government-decree-2014 p-77fe6f8a602c328974197906 (context by lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13)

```text
Naargelang de ernst, de omvang en het permanente karakter van de niet-naleving legt de beheersdienst de volgende sancties op:
1° de beheersvergoeding voor het betreffende jaar wordt verlaagd of niet uitbetaald;
2° de reeds betaalde beheersvergoedingen worden gedeeltelijk of volledig teruggevorderd;
3° de beheersovereenkomst of een deel van de beheersovereenkomst wordt onmiddellijk beëindigd en de reeds betaalde beheersvergoedingen worden gedeeltelijk of volledig teruggevorderd.
De minister kan nadere regels vaststellen voor de controle en de toe te passen sancties.
```

### flemish-heritage-government-decree-2014 p-db3f3cb66a0cab79ce2a24c7 (cited by lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13)

```text
Uiterlijk op 1 oktober van het jaar voor het gewenste aanvangsjaar van de beheersovereenkomst wordt de aanvraag tot het sluiten van de beheersovereenkomst ingediend bij de beheersdienst.
De minister bepaalt de gegevens die de aanvraag moet bevatten. In voorkomend geval laat de beheersdienst aan de zakelijkrechthouder of de beheerder weten welke gegevens in de aanvraag ontbreken of een nadere toelichting vereisen.
De beheersdienst kan een model van aanvraagformulier ter beschikking stellen.
```

### flemish-heritage-government-decree-2014 p-9527032ff4643bd1c64189e7 (context by lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13)

```text
De zakelijkrechthouder, de beheerder of zijn rechtsopvolger kan een gemotiveerde aanvraag indienen om de beheersovereenkomst of een deel van de beheersovereenkomst vervroegd te beëindigen wegens overmacht of uitzonderlijke omstandigheid. De aanvraag wordt schriftelijk ingediend bij de beheersdienst.
De beheersdienst beslist of het meegedeelde geval overmacht of een uitzonderlijke omstandigheid is. In geval van overmacht of uitzonderlijke omstandigheid eindigt de beheersovereenkomst of het betreffende deel van de beheersovereenkomst.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (cited by lk-7e3920f6-021e-4191-ba28-47ac69251e36)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (context by lk-7e3920f6-021e-4191-ba28-47ac69251e36)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-b798339e976fafd3154c55f9 (cited by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:
1° een inhoudelijk rapport met daarin minstens de volgende elementen:
a) een overzicht van de gesubsidieerde activiteiten;
b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;
2° een financieel rapport met daarin minstens de volgende elementen:
a) een gedetailleerde financiële afrekening;
b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;
c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;
d) bijkomende stavingstukkenstukken als het agentschap die opvraagt.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen. De nadere modaliteiten voor tussentijdse rapportering worden bepaald in het toekenningsbesluit, vermeld in artikel 10.1.48.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-7ead6225-7e4d-4f14-8443-9165860f1e19, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-12ce13a2bcfa48d9512c7c28 (context by lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van het erkende onroerenderfgoeddepot en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-02d7a34c81b894e1c92135f5 (cited by lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878)

```text
Vanaf het sluiten van de beheersovereenkomst moet de zakelijkrechthouder of de beheerder de beheersovereenkomst naleven, zich onderwerpen aan de controle van de naleving ervan en alle gegevens die nodig zijn om de evaluatie van de maatregelen mogelijk te maken aan de beheersdienst ter beschikking stellen.
```

### flemish-heritage-government-decree-2014 p-5bac4a744f9f81e57bce4ed7 (context by lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878)

```text
In de beheerspakketten worden beheersmaatregelen opgenomen, die wezenlijk bijdragen tot de instandhouding en bescherming van de erfgoedkenmerken en de erfgoedwaarden.
De minister bepaalt voor elk beheerspakket de beheersmaatregelen en voorwaarden.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited by lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (context by lk-974b9532-1f44-49e3-97c0-acb137e77a05)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (cited by lk-974b9532-1f44-49e3-97c0-acb137e77a05)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-974b9532-1f44-49e3-97c0-acb137e77a05)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-974b9532-1f44-49e3-97c0-acb137e77a05)

```text
...
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-974b9532-1f44-49e3-97c0-acb137e77a05)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (context by lk-974b9532-1f44-49e3-97c0-acb137e77a05)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (context by lk-978dc713-d885-47e6-bf37-9d15120b45e3)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d30d097e1e11ce7d3a2d0d07 (cited by lk-978dc713-d885-47e6-bf37-9d15120b45e3)

```text
Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen.
```

### flemish-heritage-government-decree-2014 p-49b990578d022e01fea68fed (context by lk-978dc713-d885-47e6-bf37-9d15120b45e3)

```text
Het bedrag van de erfgoedpremie dat in totaal uitgekeerd moet worden, ligt niet hoger dan het definitieve premiebedrag dat aan de premienemer is meegedeeld in de beslissing van het agentschap waarbij de aanvraag is goedgekeurd.
Bij de afrekening van een toegekende erfgoedpremie neemt de premienemer bijgevolg de aanvullende kosten voor de meer- en bijwerken voor zijn rekening als het bedrag van de eindafrekening hoger is dan het definitieve premiebedrag dat aan de premienemer is meegedeeld.
```

### flemish-heritage-government-decree-2014 p-651d8847a35450a3f731c389 (context by lk-97f07cef-159c-40e4-8003-59e2f6a50dbb)

```text
Het agentschap kan het advies van de Commissie inwinnen over de aanvraag tot erkenning van de onroerenderfgoedgemeente. De Commissie bezorgt haar advies aan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de adviesvraag. Als er niet tijdig advies wordt verleend, wordt aan de adviesvraag voorbijgegaan.
Het agentschap beoordeelt de aanvraag tot erkenning van de onroerenderfgoedgemeente op basis van de invulling van de Vlaamse beleidsprioriteiten voor het onroerenderfgoedbeleid en brengt daarover een advies uit aan de minister uiterlijk op 15 maart van hetzelfde jaar waarin de voormelde invulling van de Vlaamse beleidsprioriteiten is ingediend.
```

### flemish-heritage-government-decree-2014 p-b8b8c36148983be1b6410e17 (cited by lk-97f07cef-159c-40e4-8003-59e2f6a50dbb)

```text
Op basis van het advies van het agentschap beslist de minister over de erkenning van de onroerenderfgoedgemeente.
```

### flemish-heritage-government-decree-2014 p-eed863a204d2497a64822363 (context by lk-97f07cef-159c-40e4-8003-59e2f6a50dbb)

```text
Uiterlijk op 30 april van elk jaar rapporteert de erkende onroerenderfgoedgemeente over de uitvoering van haar engagementen, behalve in het jaar van de aanvraag tot erkenning. De gemeente bezorgt daartoe de relevante onderdelen van de door de gemeenteraad goedgekeurde jaarrekening van het voorafgaande jaar aan de Vlaamse Regering. Daarin geeft de gemeente aan welke activiteiten en prestaties werden verricht of effecten werden bereikt in het kader van de Vlaamse beleidsprioriteiten inzake het onroerenderfgoedbeleid. De gemeente kan op eigen initiatief aanvullende documenten bezorgen over de activiteiten en de prestaties die werden verricht of de effecten die werden bereikt.
```

