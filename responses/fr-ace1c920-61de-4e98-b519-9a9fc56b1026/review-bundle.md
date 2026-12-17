# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 26.9,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 }
]
```

## lk-10d23dc9-257e-4ab8-82bb-452efd09c37e

- inputSha256: `83f2cfc5e931dc450c90c84622b802b6c39cab573791441cebd9bbaaa0150f28`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (context), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (cited), eu-reach-regulation-1907-2006/p-3ab8c8c096a20fac97f8fd66 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10d23dc9-257e-4ab8-82bb-452efd09c37e","kind":"obligation","title":"REACH Article 37(2) — distributors forward identified-use information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e5eba2ac8f73340b35fe4a69","quote":"De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen."}],"actor":{"text":"Distributor receiving downstream-use information under Article 37(2).","evidenceIds":["e1"]},"action":{"text":"Forward that information to the preceding actor or distributor in the supply chain.","evidenceIds":["e1"]},"conditions":[{"text":"Information communicated by a downstream user to make a use identified under Article 37(2).","evidenceIds":["e1"]}],"limitations":["Distinguish a distributor's forwarding duty from the downstream user's alternatives of preparing an exposure scenario or passing information upstream.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-120a704e-1141-4148-bc65-07178672868a

- inputSha256: `92a5f95a703f5e9d9db4223657c951f07671aa7f1ea6524d8d60f193c9b17083`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-739dbf0307e66b485d7a0fee (context), eu-reach-regulation-1907-2006/p-b7f756a27cd57c8389f1d037 (cited), eu-reach-regulation-1907-2006/p-a4a66c3f8db610e998a92a73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-120a704e-1141-4148-bc65-07178672868a","kind":"obligation","title":"REACH Article 41(5) — selection of dossiers below 100 tonnes","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b7f756a27cd57c8389f1d037","quote":"Het Agentschap selecteert in de periode tot en met 31 december 2027 ook ten minste 20 % van het totale aantal door het Agentschap ontvangen registratiedossiers voor hoeveelheidsklassen van minder dan 100 ton per jaar."}],"actor":{"text":"ECHA.","evidenceIds":["e1"]},"action":{"text":"Select at least the stated proportion of received registration dossiers for the specified lower tonnage bands for compliance checking.","evidenceIds":["e1"]},"conditions":[{"text":"Tonnage bands below 100 tonnes per year.","evidenceIds":["e1"]}],"timing":[{"text":"Through 31 December 2027.","evidenceIds":["e1"]}],"limitations":["Agency selection target, not a probability guarantee or a company compliance deadline; Article 41(7) permits modification of selection percentages.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-2b0d3368-1fd5-49e9-83c4-5f5e211c8021

- inputSha256: `2560a5c49dd89d3c033880b795f3b9202b1e6482c7f01b70b2280471cc4fb3dc`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3349e926226764b90d01eda7 (context), eu-reach-regulation-1907-2006/p-9e9362cb63cfd2d297e175c3 (cited), eu-reach-regulation-1907-2006/p-c0c4cfc7e1149dd82ad369cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b0d3368-1fd5-49e9-83c4-5f5e211c8021","kind":"obligation","title":"REACH Article 28(2)–(3) — historical preregistration window","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9e9362cb63cfd2d297e175c3","quote":"De in lid 1 bedoelde informatie wordt ingediend binnen een tijdspanne die op 1 juni 2008 begint en op 1 december 2008 eindigt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9e9362cb63cfd2d297e175c3","quote":"Registranten die de overeenkomstig lid 1 vereiste informatie niet indienen, kunnen zich niet op artikel 23 beroepen."}],"actor":{"text":"Historical potential registrant relying on the phase-in transitional regime.","evidenceIds":["e1","e2"]},"action":{"text":"Record the historical submission window and consequence of failure to preregister.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Historical Article 28(1) information requirement; Article 23 transitional regime.","evidenceIds":["e1","e2"]}],"timing":[{"text":"1 June to 1 December 2008.","evidenceIds":["e1","e2"]}],"limitations":["Historical only; the phase-in registration deadlines expired. Article 28(6) provided a separate late-preregistration route.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-3e908a95-aa42-4e88-9a5d-cd381ac72114

- inputSha256: `38b14c09e3e772ffb31472725aec5e01ff8cdd77e13b10f01ecee58efa754edb`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e24d33916925962048d2c4d3 (context), eu-reach-regulation-1907-2006/p-382cce195b617c718d20cb53 (cited), eu-reach-regulation-1907-2006/p-7582e3a5f0b19f479ab1267d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3e908a95-aa42-4e88-9a5d-cd381ac72114","kind":"reference","title":"REACH Article 5 no data no market heading","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-382cce195b617c718d20cb53","quote":"Zonder gegevens geen handel"}],"actor":{"text":"Actor locating registration prerequisite","evidenceIds":["e1"]},"action":{"text":"Locate Article 5 no-data-no-market requirement; the heading alone is not sufficient to determine the registration obligation or exceptions.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-3f89f252-3c22-4fa9-8d03-fb59df98a86d

- inputSha256: `6987dadffc00acd59e980ed2f64548c2b558576ebfe014f174287375f182f44e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-74111e1b4d47cedf1841bda9 (context), eu-reach-regulation-1907-2006/p-77939a9f81b29837b455b425 (cited), eu-reach-regulation-1907-2006/p-29e276357d2390449b192a45 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f89f252-3c22-4fa9-8d03-fb59df98a86d","kind":"obligation","title":"REACH Article 45(4) — assessment by designated competent authority","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-77939a9f81b29837b455b425","quote":"De overeenkomstig de leden 2 en 3 vastgestelde bevoegde instantie beoordeelt de toegewezen stoffen overeenkomstig dit hoofdstuk."}],"actor":{"text":"Competent authority determined under Article 45(2) and (3).","evidenceIds":["e1"]},"action":{"text":"Evaluate the allocated substances in accordance with the substance-evaluation chapter.","evidenceIds":["e1"]},"conditions":[{"text":"Substances allocated to competent authority under Article 45.","evidenceIds":["e1"]}],"limitations":["Administrative responsibility; not a new obligation for manufacturers or downstream users merely because a substance is allocated.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-54664189-dbe5-4db4-b2b9-7cd62171e0b0

- inputSha256: `f4b21e37715abb7f7c0607634d0cd9474f8f0f2639f9af3f46b22639d6bd3a52`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ec9fdd898566587a4f2f2e88 (context), eu-reach-regulation-1907-2006/p-284ffcd8e1ccaf7ad4b477e4 (cited), eu-reach-regulation-1907-2006/p-14b746092fb3777f8fdc6d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-54664189-dbe5-4db4-b2b9-7cd62171e0b0","kind":"obligation","title":"REACH Article 50(3) — cessation after draft decision","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-284ffcd8e1ccaf7ad4b477e4","quote":"De registrant kan de vervaardiging of invoer van de stof of de productie of invoer van het voorwerp, of de downstreamgebruiker het gebruik ervan, beëindigen na ontvangst van het ontwerp-besluit."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-284ffcd8e1ccaf7ad4b477e4","quote":"In dergelijke gevallen stelt de registrant of de downstreamgebruiker het Agentschap daarvan op de hoogte, waardoor zijn registratie of rapport haar geldigheid verliest en geen nadere informatie over die stof kan worden gevraagd, tenzij hij een nieuwe registratie of rapport indient."}],"actor":{"text":"Registrant or downstream user ceasing the relevant activity after receiving a draft decision.","evidenceIds":["e1","e2"]},"action":{"text":"Notify ECHA of cessation; registration or report loses validity and further information cannot be requested subject to the stated new-submission condition and paragraph 4.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Cessation after receipt of draft decision.","evidenceIds":["e1","e2"]}],"limitations":["Article 50(4) provides an exception for certain long-term potential risks; do not treat cessation as universally extinguishing information duties.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-547cc0b5-337f-46a1-866e-c96e6295d8a0

- inputSha256: `c8328a5c47cf02e390140f71e68d81ccface685e5b6f1d582e1c8baa3f55f7a3`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-acf19378de29ad399d07cf47 (context), eu-reach-regulation-1907-2006/p-b79dc5d31b08ec1d582d7dcc (cited), eu-reach-regulation-1907-2006/p-ec9fdd898566587a4f2f2e88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-547cc0b5-337f-46a1-866e-c96e6295d8a0","kind":"obligation","title":"REACH Article 48 — notification of substance evaluation conclusions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b79dc5d31b08ec1d582d7dcc","quote":"De bevoegde instantie informeert het Agentschap over haar conclusies over de wijze waarop de verkregen informatie moet worden gebruikt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b79dc5d31b08ec1d582d7dcc","quote":"Het Agentschap stelt op zijn beurt de Commissie, de registrant en de bevoegde instanties van de andere lidstaten op de hoogte."}],"actor":{"text":"Competent authority and ECHA.","evidenceIds":["e1","e2"]},"action":{"text":"Communicate the authority's conclusions on use of information obtained in substance evaluation to ECHA, which notifies the Commission, registrant and other competent authorities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance evaluation completed.","evidenceIds":["e1","e2"]}],"limitations":["Evaluation conclusions are not themselves a new restriction or harmonised classification; check any subsequent formal measures.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-5fa9053a-88b6-44dc-a6c1-775db8a49877

- inputSha256: `979198af6291393acba33e5f3e657b056f8abe8c24c32e324ae62b962a7caaaf`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a457ec7df72b03c3603fe4e6 (context), eu-reach-regulation-1907-2006/p-739dbf0307e66b485d7a0fee (cited), eu-reach-regulation-1907-2006/p-b7f756a27cd57c8389f1d037 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5fa9053a-88b6-44dc-a6c1-775db8a49877","kind":"obligation","title":"REACH Article 41(4) — registration compliance decision information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-739dbf0307e66b485d7a0fee","quote":"De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap."}],"actor":{"text":"Registrant subject to an Article 41 compliance-check decision.","evidenceIds":["e1"]},"action":{"text":"Supply required information to ECHA by the established deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable Article 41 decision requiring further information.","evidenceIds":["e1"]}],"timing":[{"text":"Deadline established in the decision.","evidenceIds":["e1"]}],"limitations":["Distinct from Article 40 testing proposal and Article 46 substance evaluation; confirm the actual decision.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-6de25af8-4ebc-4f85-9100-355e0f294046

- inputSha256: `784da6ed7fa61b23dd0e9b954d3d7cdfd9acd402a26aaabab7b6c65bbc423f49`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8182ccee3b1d0893583ffe2c (context), eu-reach-regulation-1907-2006/p-d970700586c2c6aa3265e2c5 (cited), eu-reach-regulation-1907-2006/p-3349e926226764b90d01eda7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6de25af8-4ebc-4f85-9100-355e0f294046","kind":"obligation","title":"REACH Article 27(3) — fair transparent non-discriminatory data-sharing costs","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d970700586c2c6aa3265e2c5","quote":"De eerdere registrant en de potentiële registrant(en) stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d970700586c2c6aa3265e2c5","quote":"Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen."}],"actor":{"text":"Earlier and prospective registrants in Article 27 data sharing.","evidenceIds":["e1","e2"]},"action":{"text":"Make every effort to establish fair, transparent and non-discriminatory data-sharing costs; share only the costs of information needed for their registration requirements.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Article 27 data-sharing context.","evidenceIds":["e1","e2"]}],"limitations":["Check implementing provisions, applicable ECHA guidance and dispute mechanisms. This does not prescribe a fixed fee.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-7270102b-30f4-4c97-928b-cb322d346b4f

- inputSha256: `6dba9e29a1b3218d9c90a5626f8951828acdca2539e45d3d5b6f59a1614a0fba`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7270102b-30f4-4c97-928b-cb322d346b4f","kind":"obligation","title":"REACH Article 31(2) — safety data sheet consistency","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling."}],"actor":{"text":"Supply-chain actor required to carry out a chemical safety assessment under Article 14 or 37.","evidenceIds":["e1"]},"action":{"text":"Ensure the safety data sheet information is consistent with the assessment.","evidenceIds":["e1"]},"conditions":[{"text":"A chemical safety assessment is required for the substance under Article 14 or 37.","evidenceIds":["e1"]}],"limitations":["Read the remainder of Article 31(2), including its mixture-specific alternative.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-759dc435-59f9-4737-9187-42d104918eaf

- inputSha256: `fd7f1fc4dde005aebd67a9eda21af48f9e0d9b9dc6c812ddb394c1898922be74`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-9e9362cb63cfd2d297e175c3 (context), eu-reach-regulation-1907-2006/p-c0c4cfc7e1149dd82ad369cc (cited), eu-reach-regulation-1907-2006/p-ca942c1dd84143fad03850da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-759dc435-59f9-4737-9187-42d104918eaf","kind":"exception","title":"REACH Article 28(6) — historical late preregistration","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c0c4cfc7e1149dd82ad369cc","quote":"binnen zes maanden nadat zij de stof voor het eerst in hoeveelheden van 1 ton of meer per jaar vervaardigen, invoeren of gebruiken en uiterlijk twaalf maanden vóór het verstrijken van de desbetreffende termijn van artikel 23 aan het Agentschap doen toekomen."}],"actor":{"text":"Historical potential registrant satisfying Article 28(6).","evidenceIds":["e1"]},"action":{"text":"Record the two cumulative historical time limits for late preregistration and potential reliance on Article 23.","evidenceIds":["e1"]},"conditions":[{"text":"Qualifying first manufacture, import or use after 1 December 2008 as specified in Article 28(6).","evidenceIds":["e1"]}],"timing":[{"text":"Within six months of qualifying first activity and at least twelve months before applicable Article 23 deadline.","evidenceIds":["e1"]}],"limitations":["Historical only; all Article 23 transitional deadlines expired. Do not treat this as a current preregistration route.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-75a7c7d1-2092-4ee0-9cb6-cf85bf05de9a

- inputSha256: `eafbbcc054ae36d88a826cdc9d1e5dbaf669813500a32b0877198e759d52a8f6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ec9fdd898566587a4f2f2e88 (context), eu-reach-regulation-1907-2006/p-284ffcd8e1ccaf7ad4b477e4 (cited), eu-reach-regulation-1907-2006/p-14b746092fb3777f8fdc6d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75a7c7d1-2092-4ee0-9cb6-cf85bf05de9a","kind":"obligation","title":"REACH Article 50(1) — consultation on draft evaluation decisions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-284ffcd8e1ccaf7ad4b477e4","quote":"Het Agentschap stelt de betrokken registrant(en) of downstreamgebruiker(s) op de hoogte van elk krachtens de artikelen 40, 41 of 46 genomen ontwerp-besluit, onder vermelding dat zij gerechtigd zijn binnen 30 dagen na ontvangst opmerkingen te maken."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-284ffcd8e1ccaf7ad4b477e4","quote":"Indien de betrokken registrant(en) of downstreamgebruiker(s) opmerkingen wensen te maken, dienen zij hun opmerkingen bij het Agentschap in."}],"actor":{"text":"ECHA; affected registrants or downstream users.","evidenceIds":["e1","e2"]},"action":{"text":"Notify affected parties of draft decisions and their right to submit comments to ECHA.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Draft decision under Article 40, 41 or 46.","evidenceIds":["e1","e2"]}],"timing":[{"text":"30 days from receipt for comments.","evidenceIds":["e1","e2"]}],"limitations":["Comments are voluntary. Verify receipt date and decision-specific instructions.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-7b5f9079-fde2-48ab-b1b4-9cc3a08d21e6

- inputSha256: `7cd03dada98c6191d52e836ee3f1fe4cefe458cd25e37d625c6b47ff16a99a98`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (context), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (cited), eu-reach-regulation-1907-2006/p-a457ec7df72b03c3603fe4e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b5f9079-fde2-48ab-b1b4-9cc3a08d21e6","kind":"obligation","title":"REACH Article 40(2) — consultation on vertebrate test proposals","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-190658e8f7d7a0c97aad37f7","quote":"Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-190658e8f7d7a0c97aad37f7","quote":"Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies."}],"actor":{"text":"ECHA.","evidenceIds":["e1","e2"]},"action":{"text":"Publish the substance, hazard endpoint and third-party submission deadline for proposed vertebrate testing; take received scientifically valid information and studies into account.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Test proposal involving vertebrate animals.","evidenceIds":["e1","e2"]}],"limitations":["Article 40(2) specifies a 45-day third-party submission period. Participation is voluntary; consult the actual publication.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-92f44375-254d-47f1-8c22-f9739f9e8557

- inputSha256: `43578651de673ceb16e374685ab3ac519afa7414e9496a5463e05c1d0a5ba758`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a4a66c3f8db610e998a92a73 (context), eu-reach-regulation-1907-2006/p-6f8b9f087374da10d1996804 (cited), eu-reach-regulation-1907-2006/p-74111e1b4d47cedf1841bda9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92f44375-254d-47f1-8c22-f9739f9e8557","kind":"deadline","title":"REACH Article 43(1) — draft testing proposal decision for non-phase-in substances","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f8b9f087374da10d1996804","quote":"In het geval van niet-geleidelijk geïntegreerde stoffen stelt het Agentschap binnen 180 dagen nadat het een registratie of een rapport van een downstreamgebruiker met een testvoorstel ontvangt, een ontwerp-besluit op overeenkomstig artikel 40, lid 3."}],"actor":{"text":"ECHA.","evidenceIds":["e1"]},"action":{"text":"Prepare the draft decision under Article 40(3) within the stated period.","evidenceIds":["e1"]},"conditions":[{"text":"Non-phase-in substance; registration or downstream-user report containing a testing proposal received.","evidenceIds":["e1"]}],"timing":[{"text":"180 days after receipt.","evidenceIds":["e1"]}],"limitations":["Draft decision deadline for the agency, not the deadline for the registrant to complete tests.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-93eaa504-ec73-4931-bdd0-464776b1de89

- inputSha256: `1c73645b6eb794f8c4819f98da48b0e3b9686be5da9579ad642dec62e97388c1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-284ffcd8e1ccaf7ad4b477e4 (context), eu-reach-regulation-1907-2006/p-14b746092fb3777f8fdc6d65 (cited), eu-reach-regulation-1907-2006/p-d6899fbd0d2b54babf7c5249 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93eaa504-ec73-4931-bdd0-464776b1de89","kind":"obligation","title":"REACH Article 51(5) — comments on proposed draft decision amendments","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-14b746092fb3777f8fdc6d65","quote":"Het Agentschap deelt elk wijzigingsvoorstel onverwijld aan de betrokken registranten of downstreamgebruikers mee en stelt hen in staat binnen 30 dagen opmerkingen te maken."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-14b746092fb3777f8fdc6d65","quote":"Het Comité lidstaten houdt rekening met eventueel ontvangen opmerkingen."}],"actor":{"text":"ECHA and Member State Committee.","evidenceIds":["e1","e2"]},"action":{"text":"Communicate each amendment proposal without delay and permit affected parties to comment; committee considers received comments.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Amendment proposal in the dossier-evaluation decision procedure.","evidenceIds":["e1","e2"]}],"timing":[{"text":"30 days for comments.","evidenceIds":["e1","e2"]}],"limitations":["Separate from the initial Article 50(1) consultation. Comments are voluntary.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-a4c619e5-e153-4aad-b485-4a7c262ec574

- inputSha256: `8b72be6da530466b74ebb8f77e3cf13adb94760157cd6b7db3312feca76fc370`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6f8b9f087374da10d1996804 (context), eu-reach-regulation-1907-2006/p-74111e1b4d47cedf1841bda9 (cited), eu-reach-regulation-1907-2006/p-77939a9f81b29837b455b425 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4c619e5-e153-4aad-b485-4a7c262ec574","kind":"obligation","title":"REACH Article 44(2) — annual rolling action plan update","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-74111e1b4d47cedf1841bda9","quote":"Het Agentschap legt uiterlijk op 28 februari van ieder jaar het ontwerp van een jaarlijks geactualiseerde versie van het voortschrijdende actieplan aan de lidstaten voor."}],"actor":{"text":"ECHA.","evidenceIds":["e1"]},"action":{"text":"Submit the draft annually updated rolling action plan to Member States.","evidenceIds":["e1"]},"conditions":[{"text":"Annual rolling action plan update.","evidenceIds":["e1"]}],"timing":[{"text":"By 28 February each year.","evidenceIds":["e1"]}],"limitations":["Distinguish submission of the draft from publication of the final CoRAP and any substance-specific decision.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ac36d9a8-6f9c-485e-a167-210d75c97949

- inputSha256: `1950cbbdb2ae1f8107da46652f92f317a126d642ac9d5baef06910a58a50fdb8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d6899fbd0d2b54babf7c5249 (context), eu-reach-regulation-1907-2006/p-50ecdb0854653eb80b1f3c37 (cited), eu-reach-regulation-1907-2006/p-679f25e0ae7f18c4aec2bc9d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac36d9a8-6f9c-485e-a167-210d75c97949","kind":"obligation","title":"REACH Article 53(1) — coordination of testing required by evaluation decision","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-50ecdb0854653eb80b1f3c37","quote":"Wanneer registranten of downstreamgebruikers ingevolge een krachtens deze titel genomen besluit een proef moeten uitvoeren, stellen zij alles in het werk om overeen te komen wie de proef namens de andere registranten of downstreamgebruikers zal uitvoeren, en om het Agentschap daarvan binnen 90 dagen op de hoogte te stellen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-50ecdb0854653eb80b1f3c37","quote":"Indien het Agentschap niet binnen 90 dagen van een dergelijke overeenstemming in kennis is gesteld, wijst het een van de registranten of downstreamgebruikers aan om de proef namens hen allen uit te voeren."}],"actor":{"text":"Affected registrants or downstream users; ECHA.","evidenceIds":["e1","e2"]},"action":{"text":"Make every effort to agree who will perform the required test for the others and notify ECHA; absent timely notification ECHA designates a party.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Testing required by decision under Title VI.","evidenceIds":["e1","e2"]}],"timing":[{"text":"90 days for notification of agreement.","evidenceIds":["e1","e2"]}],"limitations":["Do not infer a testing obligation without the relevant decision. Check Article 53 in full.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c7bd7a42-d9b7-44be-bc16-c805061d8580

- inputSha256: `4ccf739429046ab792bea9728b83520e4fb1f5e9d14fe4527220f17f0c8f6abf`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0b45a3473a9f5728a0736590 (context), eu-reach-regulation-1907-2006/p-6bb0fb8b366ddc6a2525dbc2 (cited), eu-reach-regulation-1907-2006/p-8182ccee3b1d0893583ffe2c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7bd7a42-d9b7-44be-bc16-c805061d8580","kind":"prohibition","title":"REACH Article 25(2) — registrant market information exchange","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6bb0fb8b366ddc6a2525dbc2","quote":"Het gezamenlijk gebruiken en indienen van informatie overeenkomstig deze verordening betreft technische gegevens en in het bijzonder informatie over de intrinsieke eigenschappen van stoffen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6bb0fb8b366ddc6a2525dbc2","quote":"Over hun marktgedrag, in het bijzonder over productiecapaciteiten, geproduceerde of omgezette hoeveelheden, ingevoerde hoeveelheden of marktaandelen, wisselen de registranten geen informatie uit."}],"actor":{"text":"Registrants participating in REACH data sharing and joint submission.","evidenceIds":["e1","e2"]},"action":{"text":"Do not exchange market behaviour information, including production capacity, produced or processed volumes, imports or market shares.","evidenceIds":["e1","e2"]},"conditions":[{"text":"REACH joint use and submission of information.","evidenceIds":["e1","e2"]}],"limitations":["This is a specific data-sharing restriction, not a comprehensive competition-law analysis.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-c84d48b1-a122-4fd7-9c4a-9c7bc41ac587

- inputSha256: `173e8b763218876a6fe2963cc29f3c98d6ef3ce8543666ac9cf0624f72e1ab41`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-a457ec7df72b03c3603fe4e6 (cited), eu-reach-regulation-1907-2006/p-739dbf0307e66b485d7a0fee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c84d48b1-a122-4fd7-9c4a-9c7bc41ac587","kind":"obligation","title":"REACH Article 40(4) — information required by testing decision","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a457ec7df72b03c3603fe4e6","quote":"De registrant of downstreamgebruiker verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap."}],"actor":{"text":"Registrant or downstream user subject to an Article 40 decision.","evidenceIds":["e1"]},"action":{"text":"Supply required information to ECHA by the established deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable testing-proposal decision specifies required information.","evidenceIds":["e1"]}],"timing":[{"text":"Deadline established in the decision.","evidenceIds":["e1"]}],"limitations":["No fixed universal period is inferred; read the actual decision and any amendments.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-d0a6de7d-2b13-47d2-8d81-f6cafcd8f7e1

- inputSha256: `3cec9f02e8721cf17eb4a9996f706d8f29a710cba285f63122aa7a213a451244`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ec9fdd898566587a4f2f2e88 (context), eu-reach-regulation-1907-2006/p-284ffcd8e1ccaf7ad4b477e4 (cited), eu-reach-regulation-1907-2006/p-14b746092fb3777f8fdc6d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d0a6de7d-2b13-47d2-8d81-f6cafcd8f7e1","kind":"obligation","title":"REACH Article 50(2) — notification of cessation before draft decision","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-284ffcd8e1ccaf7ad4b477e4","quote":"Indien een registrant de vervaardiging of invoer van de stof of de productie of invoer van een voorwerp, of een downstreamgebruiker het gebruik ervan, heeft beëindigd, stelt hij het Agentschap daarvan op de hoogte"}],"actor":{"text":"Registrant or downstream user who has ceased the relevant activity.","evidenceIds":["e1"]},"action":{"text":"Notify ECHA of cessation of manufacture, import, article production or use as applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Cessation in the context of Article 50(2).","evidenceIds":["e1"]}],"limitations":["Read Article 50(2) in full for registration volume and restart consequences; Article 50(4) provides exceptions. Distinguish cessation after receipt of a draft decision under paragraph 3.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-daeae974-ec54-47dc-85b7-7c890ef6ed7e

- inputSha256: `a49b89a6b609354c8f4ee531edaf7b182995efce6217998ac2bd1b586a563b7a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-77939a9f81b29837b455b425 (context), eu-reach-regulation-1907-2006/p-29e276357d2390449b192a45 (cited), eu-reach-regulation-1907-2006/p-acf19378de29ad399d07cf47 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-daeae974-ec54-47dc-85b7-7c890ef6ed7e","kind":"obligation","title":"REACH Article 46(2) — information required by substance evaluation decision","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-29e276357d2390449b192a45","quote":"De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap."}],"actor":{"text":"Registrant subject to an Article 46 substance-evaluation information decision.","evidenceIds":["e1"]},"action":{"text":"Provide required information to ECHA by the established deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable Article 46 decision requiring further information.","evidenceIds":["e1"]}],"timing":[{"text":"Deadline established in the decision.","evidenceIds":["e1"]}],"limitations":["The authority may require information beyond Annexes VII to X; verify the specific decision and applicable procedure under Articles 50 and 52.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-db64aa91-a7fa-4a24-a5d4-c03660867dc1

- inputSha256: `8935b290b98e0b1f298a0bb3d6cff4a3012437b404f4e8a54ee8bc5f60d97e96`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0b45a3473a9f5728a0736590 (context), eu-reach-regulation-1907-2006/p-6bb0fb8b366ddc6a2525dbc2 (cited), eu-reach-regulation-1907-2006/p-8182ccee3b1d0893583ffe2c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db64aa91-a7fa-4a24-a5d4-c03660867dc1","kind":"exception","title":"REACH Article 25(3) — reuse of older study summaries","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6bb0fb8b366ddc6a2525dbc2","quote":"Onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen die ten minste twaalf jaar eerder voor een registratie overeenkomstig deze verordening zijn ingediend, kunnen ook door een andere fabrikant of importeur ten behoeve van registratie worden gebruikt."}],"actor":{"text":"Other manufacturer or importer preparing a registration.","evidenceIds":["e1"]},"action":{"text":"May reuse study summaries or robust study summaries previously submitted for REACH registration.","evidenceIds":["e1"]},"conditions":[{"text":"Summaries previously submitted under REACH.","evidenceIds":["e1"]}],"timing":[{"text":"At least twelve years since the earlier submission.","evidenceIds":["e1"]}],"limitations":["Verify the date of the earlier submission and the exact information eligible for use; not a blanket right to obtain or disclose full study reports.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-dc59cd5a-d53b-4dcf-934b-e2227364faed

- inputSha256: `603af72b82b587903fcc708243e11f7d05c8830e1c0aca493c65fb5e00ce4cec`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b79dc5d31b08ec1d582d7dcc (context), eu-reach-regulation-1907-2006/p-ec9fdd898566587a4f2f2e88 (cited), eu-reach-regulation-1907-2006/p-284ffcd8e1ccaf7ad4b477e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc59cd5a-d53b-4dcf-934b-e2227364faed","kind":"exception","title":"REACH Article 49 — evaluation exception for on-site isolated intermediates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ec9fdd898566587a4f2f2e88","quote":"Op locatiegebonden geïsoleerde tussenproducten die onder strikt gecontroleerde voorwaarden worden gebruikt, zijn de beoordeling van het dossier en de beoordeling van de stof niet van toepassing."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ec9fdd898566587a4f2f2e88","quote":"van de registrant eisen dat hij nadere informatie verstrekt die rechtstreeks verband houdt met het vastgestelde risico. Bij dit verzoek wordt een schriftelijke motivering gevoegd;"}],"actor":{"text":"Registrant of an on-site isolated intermediate; competent authority at the site.","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the evaluation exception under strictly controlled conditions while preserving the authority's power to require risk-related information under the specified conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On-site isolated intermediate used under strictly controlled conditions; authority intervention only where Article 49 risk criteria are met.","evidenceIds":["e1","e2"]}],"limitations":["Read the complete first paragraph for the cumulative equivalent-concern and inadequately controlled risk criteria. Not a general exemption from registration or risk management.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e2eb5a5e-2c36-4f9f-9963-11c5aac0c08e

- inputSha256: `fd22779c504d4d411abba2e65c94e540e53ed289f359b95ffb8731dedc63fa57`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6bb0fb8b366ddc6a2525dbc2 (context), eu-reach-regulation-1907-2006/p-8182ccee3b1d0893583ffe2c (cited), eu-reach-regulation-1907-2006/p-d970700586c2c6aa3265e2c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2eb5a5e-2c36-4f9f-9963-11c5aac0c08e","kind":"obligation","title":"REACH Article 26(1) — pre-registration enquiry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8182ccee3b1d0893583ffe2c","quote":"Elke potentiële registrant van een niet-geleidelijk geïntegreerde stof of de potentiële registrant van een geleidelijk geïntegreerde stof die geen preregistratie heeft verricht overeenkomstig artikel 28, wint bij het Agentschap informatie in over de vraag of voor de stof reeds een registratie is ingediend."}],"actor":{"text":"Potential registrant within the scope of Article 26(1).","evidenceIds":["e1"]},"action":{"text":"Enquire with ECHA whether the substance has already been registered.","evidenceIds":["e1"]},"conditions":[{"text":"Non-phase-in substance or phase-in substance not pre-registered under Article 28.","evidenceIds":["e1"]}],"limitations":["Verify present-day registration procedure and implementing measures; legacy phase-in wording is not an instruction to pre-register today.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-e2fe091b-f7bc-4ac4-86ac-7c8e8d128e33

- inputSha256: `d1dc6b2f0201e7ab90f3569b7005c9bd2f1eec3f5a4e23b5026752a42e6921c0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ca942c1dd84143fad03850da (context), eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (cited), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2fe091b-f7bc-4ac4-86ac-7c8e8d128e33","kind":"obligation","title":"REACH Article 30(1) — historical SIEF existing-study inquiry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-24609967f83c1cfcca4b56ac","quote":"Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-24609967f83c1cfcca4b56ac","quote":"Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek."}],"actor":{"text":"Historical SIEF participant.","evidenceIds":["e1","e2"]},"action":{"text":"Check whether a relevant study is available before testing and request the report where an available relevant study involved vertebrate testing.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Historical participation in SIEF; testing contemplated.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before testing.","evidenceIds":["e1","e2"]}],"limitations":["Article 29(3) states that each SIEF was operational until 1 June 2018. Do not present SIEF membership as a current obligation; assess current data-sharing requirements separately.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context by lk-10d23dc9-257e-4ab8-82bb-452efd09c37e)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited by lk-10d23dc9-257e-4ab8-82bb-452efd09c37e)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (context by lk-10d23dc9-257e-4ab8-82bb-452efd09c37e)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-739dbf0307e66b485d7a0fee (cited by lk-120a704e-1141-4148-bc65-07178672868a, lk-5fa9053a-88b6-44dc-a6c1-775db8a49877, lk-c84d48b1-a122-4fd7-9c4a-9c7bc41ac587)

```text
Artikel 41
Nalevingscontrole van registraties
1.
Het Agentschap kan elke registratie onderzoeken om deze op een of meer van de volgende punten te controleren:
a)
of de informatie in de overeenkomstig artikel 10 ingediende technische dossiers aan de voorschriften van de artikelen 10, 12 en 13 en de bijlagen III en VI tot en met X voldoet;
b)
of de in de technische dossiers ingediende aanpassingen van de standaardinformatie en de motiveringen ervan aan de voorschriften voor die aanpassingen van de bijlagen VII tot en met X en aan de algemene regels van bijlage XI voldoen;
c)
of de chemischeveiligheidsbeoordeling en het chemischeveiligheidsrapport die eventueel vereist zijn, voldoen aan de voorschriften van bijlage I, en of de voorgestelde risicobeheersmaatregelen adequaat zijn;
d)
of de overeenkomstig artikel 11, lid 3, of artikel 19, lid 2, ingediende toelichting een objectieve grondslag heeft.
2.
De lijst van dossiers die voor nalevingscontrole door het Agentschap worden behandeld, wordt aan de bevoegde autoriteiten van de lidstaten ter beschikking gesteld.
3.
Op basis van een onderzoek overeenkomstig lid 1, kan het Agentschap binnen twaalf maanden na het begin van de nalevingscontrole een ontwerp-besluit opstellen waarbij de registrant of registranten worden verplicht de informatie in te dienen die nodig is om de registratie(s) aan de desbetreffende informatie-eisen te laten voldoen, en waarbij adequate termijnen voor de indiening van verdere informatie worden vastgesteld. Een dergelijk besluit wordt vastgesteld volgens de procedure van de artikelen 50 en 51.
4.
De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
5.
►M57 Om te controleren of de registratiedossiers aan de voorschriften van de verordening voldoen, selecteert het Agentschap in de periode tot en met 31 december 2023 in de hoeveelheidsklassen van 100 ton of meer per jaar per hoeveelheidsklasse ten minste 20 % van het totale aantal door het Agentschap ontvangen dossiers voor nalevingscontrole.
```

### eu-reach-regulation-1907-2006 p-b7f756a27cd57c8389f1d037 (cited by lk-120a704e-1141-4148-bc65-07178672868a, lk-5fa9053a-88b6-44dc-a6c1-775db8a49877)

```text
Het Agentschap selecteert in de periode tot en met 31 december 2027 ook ten minste 20 % van het totale aantal door het Agentschap ontvangen registratiedossiers voor hoeveelheidsklassen van minder dan 100 ton per jaar.
Bij het selecteren van dossiers voor nalevingscontrole geeft het Agentschap, zonder de overige dossiers te veronachtzamen, prioriteit aan dossiers die ten minste aan een van de volgende criteria voldoen: ◄
a)
het dossier bevat de in artikel 10, onder a), iv), vi) en/of vii), vermelde informatie, die overeenkomstig artikel 11, lid 3, afzonderlijk is ingediend; of
b)
het dossier betreft een stof die wordt vervaardigd of ingevoerd in hoeveelheden van 1 ton of meer per jaar en voldoet niet aan de voorschriften van bijlage VII die gelden overeenkomstig artikel 12, lid 1, onder a) of b), naargelang het geval; of
c)
het dossier betreft een stof die in de lijst van het in artikel 44, lid 2, bedoelde communautaire voortschrijdende actieplan is vermeld.
6.
Iedere derde partij kan informatie met betrekking tot stoffen die op de in artikel 28, lid 4, bedoelde lijst zijn vermeld, in elektronische vorm aan het Agentschap toezenden. Het Agentschap zal deze informatie samen met de overeenkomstig artikel 124 ingediende informatie in aanmerking nemen bij het controleren en selecteren van dossiers.
7.
De Commissie kan na overleg met het Agentschap besluiten het percentage geselecteerde dossiers te wijzigen en overeenkomstig de in artikel 134, lid 4, bedoelde procedure nadere criteria op te nemen in lid 5.
```

### eu-reach-regulation-1907-2006 p-a4a66c3f8db610e998a92a73 (context by lk-120a704e-1141-4148-bc65-07178672868a, lk-92f44375-254d-47f1-8c22-f9739f9e8557)

```text
Artikel 42
Controle van de ingediende informatie en follow-up van de beoordeling van het dossier
1.
Het Agentschap onderzoekt alle informatie die ingevolge een besluit overeenkomstig artikel 40 of 41 wordt ingediend en stelt zo nodig passende ontwerp-besluiten op overeenkomstig deze artikelen.
2.
Zodra de beoordeling van het dossier is voltooid, geeft het Agentschap de Commissie en de bevoegde instanties van de lidstaten kennis van de verkregen informatie en van eventuele conclusies. De bevoegde instanties gebruiken de uit deze beoordeling verkregen informatie voor de toepassing van artikel 45, lid 5, artikel 59, lid 3, en artikel 69, lid 4. Het Agentschap gebruikt de uit deze beoordeling verkregen informatie voor de toepassing van artikel 44.
```

### eu-reach-regulation-1907-2006 p-3349e926226764b90d01eda7 (context by lk-2b0d3368-1fd5-49e9-83c4-5f5e211c8021, lk-6de25af8-4ebc-4f85-9100-355e0f294046)

```text
Tegen de besluiten van het Agentschap overeenkomstig lid 6 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
8.
Voor de nieuwe registrant wordt de wachtperiode na een registratie overeenkomstig artikel 21, lid 1, met vier maanden verlengd indien de eerdere registranten daartoe een verzoek indienen.
HOOFDSTUK 3
Regels voor geleidelijk geïntegreerde stoffen
```

### eu-reach-regulation-1907-2006 p-9e9362cb63cfd2d297e175c3 (cited by lk-2b0d3368-1fd5-49e9-83c4-5f5e211c8021, lk-759dc435-59f9-4737-9187-42d104918eaf)

```text
Artikel 28
Preregistratieplicht voor geleidelijk geïntegreerde stoffen
1.
Om te kunnen gebruikmaken van de in artikel 23 beschreven overgangsregeling moet elke potentiële registrant van een geleidelijk geïntegreerde stof in hoeveelheden van 1 ton of meer per jaar, met inbegrip van alle tussenproducten, de volgende informatie bij het Agentschap indienen:
a)
de naam van de stof overeenkomstig punt 2 van bijlage VI, met inbegrip van de EINECS- en CAS-nummers of, indien deze niet beschikbaar zijn, eventuele andere identiteitscodes;
b)
zijn naam en adres en de naam van de contactpersoon en, in voorkomend geval, de naam en het adres van de persoon die hem conform artikel 4 vertegenwoordigt overeenkomstig punt 1 van bijlage VI;
c)
de beoogde termijn voor de registratie en de hoeveelheidsklasse;
d)
de naam (namen) van de stof(fen) overeenkomstig punt 2 van bijlage VI, met inbegrip van de EINECS- en CAS-nummers, of, indien deze niet beschikbaar zijn, eventuele andere identiteitscodes, waarvoor de beschikbare informatie relevant is voor de toepassing van bijlage XI, punten 1.3 en 1.5.
2.
De in lid 1 bedoelde informatie wordt ingediend binnen een tijdspanne die op 1 juni 2008 begint en op 1 december 2008 eindigt.
3.
Registranten die de overeenkomstig lid 1 vereiste informatie niet indienen, kunnen zich niet op artikel 23 beroepen.
4.
Het Agentschap publiceert uiterlijk op 1 januari 2009 op zijn website een lijst van de in lid 1, onder a) en d), bedoelde stoffen. Die lijst bevat alleen de namen van de stoffen, met inbegrip van de EINECS- en CAS-nummers, voor zover die beschikbaar zijn, en andere identiteitscodes, alsook de eerste beoogde uiterste termijn voor registratie.
5.
Na publicatie van de lijst kan een downstreamgebruiker van een stof die niet op de lijst staat, het Agentschap in kennis stellen van zijn belangstelling voor de stof, zijn contactgegevens en de gegevens van zijn huidige leverancier. Het Agentschap zal op zijn website dan de naam van de stof publiceren en, op verzoek, de contactgegevens van de downstreamgebruiker verstrekken aan een potentiële registrant.
```

### eu-reach-regulation-1907-2006 p-c0c4cfc7e1149dd82ad369cc (cited by lk-2b0d3368-1fd5-49e9-83c4-5f5e211c8021, lk-759dc435-59f9-4737-9187-42d104918eaf)

```text
6.
Potentiële registranten die na 1 december 2008 voor het eerst een geleidelijk geïntegreerde stof in hoeveelheden van 1 ton of meer per jaar vervaardigen of invoeren of voor het eerst een geleidelijk geïntegreerde stof gebruiken in verband met de productie van voorwerpen of voor het eerst een voorwerp invoeren dat een registratieplichtige geleidelijk geïntegreerde stof bevat, mogen een beroep doen op artikel 23 mits zij de in lid 1 van dit artikel bedoelde informatie binnen zes maanden nadat zij de stof voor het eerst in hoeveelheden van 1 ton of meer per jaar vervaardigen, invoeren of gebruiken en uiterlijk twaalf maanden vóór het verstrijken van de desbetreffende termijn van artikel 23 aan het Agentschap doen toekomen.
7.
Fabrikanten of importeurs van geleidelijk geïntegreerde stoffen in hoeveelheden van minder dan 1 ton per jaar die voorkomen op de overeenkomstig lid 4 van dit artikel door het Agentschap gepubliceerde lijst, alsmede downstreamgebruikers van deze stoffen en derden die beschikken over informatie over deze stoffen, kunnen de in lid 1 van dit artikel bedoelde informatie of eventuele andere relevante informatie over deze stoffen aan het Agentschap verstrekken met de bedoeling deel te nemen aan het in artikel 29 vermelde informatie-uitwisselingsforum voor stoffen.
```

### eu-reach-regulation-1907-2006 p-e24d33916925962048d2c4d3 (context by lk-3e908a95-aa42-4e88-9a5d-cd381ac72114)

```text
Artikel 4
Algemene bepaling
Iedere fabrikant, importeur of, in voorkomend geval, downstreamgebruiker kan, terwijl hij volledig verantwoordelijk blijft voor het voldoen aan zijn verplichtingen in het kader van deze verordening, een derde vertegenwoordiger aanwijzen voor alle handelingen overeenkomstig de artikelen 11 en 19, titel III en artikel 53 waarvoor besprekingen moeten worden gehouden met andere fabrikanten, importeurs of, in voorkomend geval, downstreamgebruikers. In deze gevallen wordt de identiteit van de fabrikant of importeur of downstreamgebruiker die een vertegenwoordiger heeft aangewezen normaliter niet door het Agentschap aan andere fabrikanten, importeurs of, in voorkomend geval, downstreamgebruikers bekendgemaakt.
TITEL II
REGISTRATIE VAN STOFFEN
HOOFDSTUK 1
Algemene registratieplicht en informatievereisten
```

### eu-reach-regulation-1907-2006 p-382cce195b617c718d20cb53 (cited by lk-3e908a95-aa42-4e88-9a5d-cd381ac72114)

```text
Artikel 5
Zonder gegevens geen handel
Onverminderd de artikelen 6, 7, 21 en 23 mogen stoffen als zodanig en stoffen in ►M3 mengsels ◄ of in voorwerpen niet in de Gemeenschap worden vervaardigd of in de handel worden gebracht, tenzij deze, in de gevallen waarin dit vereist is overeenkomstig de desbetreffende bepalingen van deze titel, zijn geregistreerd.
```

### eu-reach-regulation-1907-2006 p-7582e3a5f0b19f479ab1267d (context by lk-3e908a95-aa42-4e88-9a5d-cd381ac72114)

```text
Artikel 6
Algemene registratieplicht voor stoffen als zodanig of in ►M3 mengsels ◄
1.
Behalve wanneer in deze verordening anders is bepaald, dient elke fabrikant of importeur die een stof, als zodanig of in een of meer ►M3 mengsels ◄ , in hoeveelheden van 1 ton of meer per jaar vervaardigt of invoert, een registratie bij het Agentschap in.
2.
Op monomeren die als locatiegebonden geïsoleerd tussenproduct of als vervoerd geïsoleerd tussenproduct worden gebruikt, zijn de artikelen 17 en 18 niet van toepassing.
3.
De fabrikant of importeur van een polymeer dient voor de monomeren of andere stoffen die nog niet zijn geregistreerd door een actor hogerop in de toeleveringsketen, een registratie bij het Agentschap in indien aan beide onderstaande voorwaarden is voldaan:
a)
het polymeer bestaat uit minimaal 2 gewichtsprocent (g/g) van die monomeren of andere stoffen in de vorm van monomeereenheden en chemisch gebonden stoffen;
b)
de totale hoeveelheid van die monomeren of andere stoffen bedraagt 1 ton of meer per jaar.
4.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-74111e1b4d47cedf1841bda9 (cited by lk-3f89f252-3c22-4fa9-8d03-fb59df98a86d, lk-92f44375-254d-47f1-8c22-f9739f9e8557, lk-a4c619e5-e153-4aad-b485-4a7c262ec574)

```text
Artikel 44
Criteria voor de beoordeling van stoffen
1.
Om een geharmoniseerde aanpak te waarborgen stelt het Agentschap in samenwerking met de lidstaten criteria op voor de prioriteitsstelling van stoffen met het oog op nadere beoordeling. Prioriteit wordt toegekend op basis van risico's. De criteria betreffen:
a)
informatie over de gevaren, bijvoorbeeld een structurele gelijkenis van de stof met bekende zorgwekkende stoffen of met persistente en bioaccumulerende stoffen die erop wijst dat de stof of een of meer omzettingsproducten ervan zorgwekkende eigenschappen hebben of persistent en bioaccumulerend zijn;
b)
informatie over blootstelling;
c)
de hoeveelheden, met inbegrip van de geaggregeerde hoeveelheden van de registraties die door verschillende registranten zijn ingediend.
2.
Het Agentschap gebruikt de in lid 1 vermelde criteria voor de opstelling van een ontwerp van een voortschrijdend communautair actieplan voor een periode van drie jaar waarin wordt vermeld welke stoffen er ieder jaar moeten worden beoordeeld. Stoffen worden opgenomen indien er redenen zijn om (ofwel op grond van een door het Agentschap uitgevoerde dossierbeoordeling, ofwel op grond van een andere geschikte bron, met inbegrip van informatie in het registratiedossier) aan te nemen dat een bepaalde stof een risico voor de gezondheid van de mens of voor het milieu vormt. Het Agentschap legt uiterlijk op 1 december 2011 het eerste ontwerp van het voortschrijdende actieplan aan de lidstaten voor. Het Agentschap legt uiterlijk op 28 februari van ieder jaar het ontwerp van een jaarlijks geactualiseerde versie van het voortschrijdende actieplan aan de lidstaten voor.
Het Agentschap stelt het definitieve communautaire voortschrijdende actieplan vast op basis van een advies van het Comité lidstaten dat is ingesteld bij artikel 76, lid 1, onder e), (hierna „het Comité lidstaten” genoemd), en publiceert het actieplan op zijn website, met vermelding van de lidstaat die de beoordeling van de daarin vermelde stoffen zal uitvoeren, zoals bepaald overeenkomstig artikel 45.
```

### eu-reach-regulation-1907-2006 p-77939a9f81b29837b455b425 (cited by lk-3f89f252-3c22-4fa9-8d03-fb59df98a86d, lk-a4c619e5-e153-4aad-b485-4a7c262ec574, lk-daeae974-ec54-47dc-85b7-7c890ef6ed7e)

```text
Artikel 45
Bevoegde instantie
1.
Het Agentschap is verantwoordelijk voor de coördinatie van de stoffenbeoordelingsprocedure en zorgt ervoor dat de in het communautaire voortschrijdende actieplan vermelde stoffen worden beoordeeld. Daarvoor doet het Agentschap een beroep op de bevoegde instanties van de lidstaten. Voor de uitvoering van de beoordeling van een stof kunnen de bevoegde instanties een ander orgaan aanwijzen om namens hen op te treden.
2.
Een lidstaat kan een of meer stoffen kiezen uit het ontwerp-communautaire voortschrijdende actieplan om een bevoegde instantie te worden voor de toepassing van de artikelen 46, 47 en 48. Indien een stof uit het ontwerp-communautaire voortschrijdende actieplan door geen enkele lidstaat wordt gekozen, zorgt het Agentschap ervoor dat de stof wordt geëvalueerd.
3.
Wanneer twee of meer lidstaten hun belangstelling kenbaar hebben gemaakt voor het beoordelen van dezelfde stof en zij het er niet over eens raken welke de bevoegde instantie moet zijn, wordt volgens onderstaande procedure bepaald welke instantie geldt als bevoegde instantie voor de toepassing van de artikelen 46, 47 en 48.
Het Agentschap legt het vraagstuk voor aan het Comité lidstaten teneinde overeen te komen welke instantie als bevoegde instantie optreedt, waarbij rekening wordt gehouden met de lidstaat waar de fabrikant(en) of importeur(s) is (zijn) gevestigd, het respectieve aandeel in het totale bruto binnenlands product van de Gemeenschap, het aantal stoffen dat reeds door een lidstaat wordt beoordeeld en de beschikbare expertise.
Indien het Comité lidstaten binnen 60 dagen na de voorlegging overeenstemming met eenparigheid van stemmen over het ontwerp-besluit bereikt, bepalen de betrokken lidstaten dienovereenkomstig welke stoffen zij zullen beoordelen.
Indien het Comité lidstaten geen overeenstemming met eenparigheid van stemmen bereikt, legt het Agentschap de tegenstrijdige meningen voor aan de Commissie, die volgens de in artikel 133, lid 3, bedoelde procedure beslist welke instantie als bevoegde instantie zal optreden, en bepalen de betrokken lidstaten dienovereenkomstig welke stoffen zij zullen beoordelen.
4.
De overeenkomstig de leden 2 en 3 vastgestelde bevoegde instantie beoordeelt de toegewezen stoffen overeenkomstig dit hoofdstuk.
5.
Een lidstaat kan te allen tijde aan het Agentschap melding doen van een stof die niet voorkomt in het communautaire voortschrijdende actieplan, wanneer hij in het bezit is van informatie waaruit kan worden afgeleid dat de stof met prioriteit moet worden beoordeeld. Het Agentschap besluit of deze stof op basis van een advies van het Comité lidstaten aan het communautaire voortschrijdende actieplan wordt toegevoegd. Indien de stof wordt toegevoegd aan het communautaire voortschrijdende actieplan, en de lidstaat die het voorstel daartoe heeft gedaan of een andere lidstaat die daarmee instemt, verricht de beoordeling van die stof.
```

### eu-reach-regulation-1907-2006 p-29e276357d2390449b192a45 (cited by lk-3f89f252-3c22-4fa9-8d03-fb59df98a86d, lk-daeae974-ec54-47dc-85b7-7c890ef6ed7e)

```text
Artikel 46
Verzoeken om nadere informatie en controle van ingediende informatie
1.
Indien de bevoegde instantie van mening is dat nadere informatie, waaronder eventueel informatie die overeenkomstig de bijlagen VII tot en met X niet vereist is, nodig is, stelt zij een met redenen omkleed ontwerp-besluit op dat de registrant(en) ertoe verplicht binnen een uiterste termijn nadere informatie in te dienen. Binnen twaalf maanden na publicatie van het communautaire voortschrijdende actieplan op de website van het Agentschap wordt er een ontwerp-besluit opgesteld voor de stoffen die dat jaar zullen worden beoordeeld. Het besluit wordt vastgesteld volgens de procedure van de artikelen 50 en 52.
2.
De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
3.
De bevoegde instantie onderzoekt alle informatie die wordt ingediend, en stelt zo nodig binnen twaalf maanden na de indiening van de informatie passende ontwerp-besluiten op overeenkomstig dit artikel.
4.
De bevoegde instantie voltooit haar beoordelingswerkzaamheden binnen twaalf maanden na het begin van de beoordeling van de stof of binnen twaalf maanden na de indiening van de informatie overeenkomstig lid 2, en stelt het Agentschap daarvan op de hoogte. Indien deze uiterste termijn wordt overschreden, wordt de beoordeling als voltooid beschouwd.
```

### eu-reach-regulation-1907-2006 p-ec9fdd898566587a4f2f2e88 (cited by lk-54664189-dbe5-4db4-b2b9-7cd62171e0b0, lk-547cc0b5-337f-46a1-866e-c96e6295d8a0, lk-75a7c7d1-2092-4ee0-9cb6-cf85bf05de9a, lk-d0a6de7d-2b13-47d2-8d81-f6cafcd8f7e1, lk-dc59cd5a-d53b-4dcf-934b-e2227364faed)

```text
Artikel 49
Nadere informatie over locatiegebonden geïsoleerde tussenproducten
Op locatiegebonden geïsoleerde tussenproducten die onder strikt gecontroleerde voorwaarden worden gebruikt, zijn de beoordeling van het dossier en de beoordeling van de stof niet van toepassing. Wanneer de bevoegde instantie van de lidstaat waar de locatie zich bevindt echter van mening is dat een aan het gebruik van een locatiegebonden geïsoleerd tussenproduct verbonden risico voor de gezondheid van de mens of voor het milieu even zorgwekkend is als het risico dat verbonden is aan het gebruik van stoffen die aan de criteria van artikel 57 voldoen, en dat risico niet naar behoren wordt beheerst, kan zij:
a)
van de registrant eisen dat hij nadere informatie verstrekt die rechtstreeks verband houdt met het vastgestelde risico. Bij dit verzoek wordt een schriftelijke motivering gevoegd;
b)
de ingediende informatie onderzoeken en zo nodig passende risicobeperkende maatregelen aanbevelen voor de in verband met de betrokken locatie vastgestelde risico's.
De in de eerste alinea beschreven procedure kan uitsluitend door de in die alinea bedoelde bevoegde instantie worden toegepast. De bevoegde instantie stelt het Agentschap op de hoogte van de resultaten van een dergelijke beoordeling, en het Agentschap stelt vervolgens de bevoegde instanties van de andere lidstaten op de hoogte, en stelt hun de resultaten ter beschikking.
HOOFDSTUK 4
Gemeenschappelijke bepalingen
```

### eu-reach-regulation-1907-2006 p-284ffcd8e1ccaf7ad4b477e4 (cited by lk-54664189-dbe5-4db4-b2b9-7cd62171e0b0, lk-75a7c7d1-2092-4ee0-9cb6-cf85bf05de9a, lk-93eaa504-ec73-4931-bdd0-464776b1de89, lk-d0a6de7d-2b13-47d2-8d81-f6cafcd8f7e1, lk-dc59cd5a-d53b-4dcf-934b-e2227364faed)

```text
Artikel 50
Rechten van de registrant en de downstreamgebruiker
1.
Het Agentschap stelt de betrokken registrant(en) of downstreamgebruiker(s) op de hoogte van elk krachtens de artikelen 40, 41 of 46 genomen ontwerp-besluit, onder vermelding dat zij gerechtigd zijn binnen 30 dagen na ontvangst opmerkingen te maken. Indien de betrokken registrant(en) of downstreamgebruiker(s) opmerkingen wensen te maken, dienen zij hun opmerkingen bij het Agentschap in. Het Agentschap stelt vervolgens onverwijld de bevoegde instantie op de hoogte van de indiening van de opmerkingen. De bevoegde instantie (voor besluiten overeenkomstig artikel 46) en het Agentschap (voor besluiten overeenkomstig de artikelen 40 en 41) nemen alle ontvangen opmerkingen in aanmerking en kunnen het ontwerp-besluit dienovereenkomstig wijzigen.
2.
Indien een registrant de vervaardiging of invoer van de stof of de productie of invoer van een voorwerp, of een downstreamgebruiker het gebruik ervan, heeft beëindigd, stelt hij het Agentschap daarvan op de hoogte, waardoor het registreerde volume in zijn registratie, waar passend, op nul wordt gesteld en geen nadere informatie over die stof kan worden gevraagd, tenzij de registrant de nieuwe start meldt van de vervaardiging of invoer van de stof of de productie of invoer van het voorwerp, of de downstreamgebruiker de nieuwe start meldt van het gebruik ervan. Het Agentschap stelt de bevoegde instantie van de lidstaat waar de registrant of downstreamgebruiker is gevestigd op de hoogte.
3.
De registrant kan de vervaardiging of invoer van de stof of de productie of invoer van het voorwerp, of de downstreamgebruiker het gebruik ervan, beëindigen na ontvangst van het ontwerp-besluit. In dergelijke gevallen stelt de registrant of de downstreamgebruiker het Agentschap daarvan op de hoogte, waardoor zijn registratie of rapport haar geldigheid verliest en geen nadere informatie over die stof kan worden gevraagd, tenzij hij een nieuwe registratie of rapport indient. Het Agentschap stelt de bevoegde instantie van de lidstaat waar de registrant of downstreamgebruiker zich bevindt op de hoogte.
4.
Niettegenstaande de leden 2 en 3, kan overeenkomstig artikel 46 nadere informatie worden gevraagd in de volgende gevallen:
a)
wanneer de bevoegde instantie overeenkomstig bijlage XV een dossier samenstelt waaruit wordt geconcludeerd dat op lange termijn een potentieel risico voor de gezondheid van de mens of voor het milieu bestaat dat de behoefte aan nadere informatie rechtvaardigt;
b)
wanneer de blootstelling aan de door de betrokken registrant(en) vervaardigde of ingevoerde stof of aan de stof in het door de registrant(en) geproduceerde of ingevoerde voorwerp, of aan de door de downstreamgebruiker(s) gebruikte stof significant tot dat risico bijdraagt.
De procedure van de artikelen 69 tot en met 73 is van overeenkomstige toepassing.
```

### eu-reach-regulation-1907-2006 p-14b746092fb3777f8fdc6d65 (cited by lk-54664189-dbe5-4db4-b2b9-7cd62171e0b0, lk-75a7c7d1-2092-4ee0-9cb6-cf85bf05de9a, lk-93eaa504-ec73-4931-bdd0-464776b1de89, lk-d0a6de7d-2b13-47d2-8d81-f6cafcd8f7e1)

```text
Artikel 51
Aanneming van besluiten op grond van de dossierbeoordeling
1.
Het Agentschap deelt zijn ontwerp-besluit overeenkomstig artikel 40 of 41, met de opmerkingen van de registrant, aan de bevoegde instanties van de lidstaten mee.
2.
Binnen 30 dagen na de mededeling kunnen de bevoegde instantie van de lidstaten wijzigingen van het ontwerp-besluit aan het Agentschap voorstellen.
3.
Indien het Agentschap niet binnen 30 dagen een voorstel ontvangt, neemt het het besluit in de versie zoals dit krachtens lid 1 is meegedeeld.
4.
Indien het Agentschap een wijzigingsvoorstel ontvangt, kan het het ontwerp-besluit wijzigen. Het Agentschap legt binnen 15 dagen na het verstrijken van de in lid 2 bedoelde termijn van 30 dagen een ontwerp-besluit, alsmede de eventueel voorgestelde wijzigingen, aan het Comité lidstaten voor.
5.
Het Agentschap deelt elk wijzigingsvoorstel onverwijld aan de betrokken registranten of downstreamgebruikers mee en stelt hen in staat binnen 30 dagen opmerkingen te maken. Het Comité lidstaten houdt rekening met eventueel ontvangen opmerkingen.
6.
Indien het Comité lidstaten binnen 60 dagen na de voorlegging met eenparigheid van stemmen overeenstemming over het ontwerp-besluit bereikt, neemt het Agentschap dienovereenkomstig zijn besluit.
7.
Komt het Comité lidstaten niet tot overeenstemming met eenparigheid van stemmen, dan stelt de Commissie een ontwerp-besluit op dat volgens de in artikel 133, lid 3, bedoelde procedure wordt aangenomen.
8.
Tegen de besluiten van het Agentschap overeenkomstig de leden 3 en 6 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
```

### eu-reach-regulation-1907-2006 p-acf19378de29ad399d07cf47 (context by lk-547cc0b5-337f-46a1-866e-c96e6295d8a0, lk-daeae974-ec54-47dc-85b7-7c890ef6ed7e)

```text
Artikel 47
Samenhang met andere werkzaamheden
1.
De beoordeling van een stof wordt gebaseerd op alle relevante informatie die over die stof wordt ingediend en op eerdere beoordelingen overeenkomstig deze titel. Wanneer er informatie over intrinsieke eigenschappen van een stof is verkregen door verwijzing naar een of meer qua structuur verwante stoffen, kan de beoordeling ook die verwante stoffen betreffen. Wanneer al eerder een besluit over een beoordeling is genomen overeenkomstig artikel 51 of artikel 52, kan een ontwerp-besluit waarvoor krachtens artikel 46 nadere informatie nodig is, uitsluitend door gewijzigde omstandigheden of verkregen kennis worden gerechtvaardigd.
2.
Om een geharmoniseerde aanpak van verzoeken om nadere informatie te waarborgen, houdt het Agentschap toezicht op ontwerp-besluiten krachtens artikel 46 en ontwikkelt het criteria en prioriteiten. Indien passend worden uitvoeringsmaatregelen goedgekeurd volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-b79dc5d31b08ec1d582d7dcc (cited by lk-547cc0b5-337f-46a1-866e-c96e6295d8a0, lk-dc59cd5a-d53b-4dcf-934b-e2227364faed)

```text
Artikel 48
Follow-up van de beoordeling van een stof
Zodra de beoordeling van de stof is voltooid, beraadt de bevoegde instantie zich over de wijze waarop de met deze beoordeling verkregen informatie wordt aangewend voor de toepassing van artikel 59, lid 3, artikel 69, lid 4, en artikel 115, lid 1. De bevoegde instantie informeert het Agentschap over haar conclusies over de wijze waarop de verkregen informatie moet worden gebruikt. Het Agentschap stelt op zijn beurt de Commissie, de registrant en de bevoegde instanties van de andere lidstaten op de hoogte.
HOOFDSTUK 3
Beoordeling van tussenproducten
```

### eu-reach-regulation-1907-2006 p-a457ec7df72b03c3603fe4e6 (cited by lk-5fa9053a-88b6-44dc-a6c1-775db8a49877, lk-7b5f9079-fde2-48ab-b1b4-9cc3a08d21e6, lk-c84d48b1-a122-4fd7-9c4a-9c7bc41ac587)

```text
b)
een besluit als bedoeld onder a), waarbij echter de voorwaarden waaronder de test moet worden uitgevoerd worden gewijzigd;
c)
een besluit als bedoeld onder a), b) of d), waarbij echter wordt geëist dat de registrant of de downstreamgebruiker één of meer aanvullende testen uitvoert ingeval het testvoorstel niet in overeenstemming is met de bijlagen IX, X en XI;
d)
een besluit waarbij het voorstel voor de test wordt afgewezen;
e)
een besluit overeenkomstig de punten a), b) of c), indien meerdere registranten of downstreamgebruikers van dezelfde stof voorstellen voor dezelfde test hebben ingediend, dat hun de gelegenheid geeft overeen te komen wie de test namens hen allen zal uitvoeren, en binnen 90 dagen het Agentschap daarvan op de hoogte te stellen. Indien het Agentschap niet binnen 90 dagen van een dergelijke overeenstemming op de hoogte is gesteld, wijst het een van de registranten of, waar van toepassing, downstreamgebruikers aan om de proef namens hen allen uit te voeren.
4.
De registrant of downstreamgebruiker verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
```

### eu-reach-regulation-1907-2006 p-8182ccee3b1d0893583ffe2c (cited by lk-6de25af8-4ebc-4f85-9100-355e0f294046, lk-c7bd7a42-d9b7-44be-bc16-c805061d8580, lk-db64aa91-a7fa-4a24-a5d4-c03660867dc1, lk-e2eb5a5e-2c36-4f9f-9963-11c5aac0c08e)

```text
Artikel 26
Verplichting om voorafgaand aan de registratie informatie in te winnen
1.
Elke potentiële registrant van een niet-geleidelijk geïntegreerde stof of de potentiële registrant van een geleidelijk geïntegreerde stof die geen preregistratie heeft verricht overeenkomstig artikel 28, wint bij het Agentschap informatie in over de vraag of voor de stof reeds een registratie is ingediend. Bij dit verzoek om informatie verstrekt hij het Agentschap de volgende informatie:
a)
zijn identiteit overeenkomstig punt 1 van bijlage VI, met uitzondering van de gebruikslocaties;
b)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
c)
voor welke informatie-eisen hij nieuwe onderzoeken met gewervelde dieren moet uitvoeren;
d)
voor welke informatie-eisen hij andere nieuwe onderzoeken moet uitvoeren.
2.
Indien de stof niet eerder is geregistreerd, stelt het Agentschap de potentiële registrant daarvan op de hoogte.
3.
Indien de stof minder dan twaalf jaar eerder is geregistreerd, deelt het Agentschap de potentiële registrant onverwijld de namen en adressen van de eerdere registranten mee en stelt het hem op de hoogte van de eventueel reeds door hen ingediende relevante onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen.
Deze onderzoeken met gewervelde dieren worden niet herhaald.
Het Agentschap deelt de eerdere registranten tegelijkertijd de naam en het adres van de potentiële registrant mee. De beschikbare onderzoeken worden overeenkomstig artikel 27 aan de potentiële registrant ter beschikking gesteld.
4.
Indien meerdere potentiële registranten informatie voor dezelfde stof hebben ingewonnen, deelt het Agentschap alle potentiële registranten onverwijld de naam en het adres van de andere potentiële registranten mee.
```

### eu-reach-regulation-1907-2006 p-d970700586c2c6aa3265e2c5 (cited by lk-6de25af8-4ebc-4f85-9100-355e0f294046, lk-e2eb5a5e-2c36-4f9f-9963-11c5aac0c08e)

```text
Artikel 27
Gezamenlijk gebruik van bestaande gegevens in het geval van geregistreerde stoffen
1.
Indien een stof minder dan twaalf jaar eerder is geregistreerd, als bedoeld in artikel 26, lid 3,
a)
verzoekt de potentiële registrant de eerdere registrant(en), wanneer het gaat om informatie die betrekking heeft op proeven met gewervelde dieren, en
b)
kan de potentiële registrant de eerdere registrant(en) verzoeken, wanneer het gaat om informatie die geen betrekking heeft op proeven met gewervelde dieren,
om de informatie die hij overeenkomstig artikel 10, onder a), vi) en vii), voor de registratie nodig heeft.
2.
Wanneer overeenkomstig lid 1 een verzoek om informatie is gedaan, stellen de potentiële registrant en de eerdere registrant(en), als bedoeld in lid 1, alles in het werk om overeen te komen dat de door de potentiële registrant overeenkomstig artikel 10, onder a), vi) en vii), verlangde informatie wordt gedeeld. In plaats van overeenstemming kan deze aangelegenheid ook aan een arbitragecollege worden voorgelegd, waarbij de uitkomst van de arbitrage wordt aanvaard.
3.
De eerdere registrant en de potentiële registrant(en) stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiertoe kunnen de richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die door het Agentschap worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
4.
Zodra er overeenstemming is bereikt over het gezamenlijke gebruik van de informatie, stelt de eerdere registrant de overeengekomen informatie ter beschikking aan de nieuwe registrant en geeft hij de nieuwe registrant toestemming om naar het volledige studieverslag te verwijzen.
5.
Indien geen overeenstemming wordt bereikt, stelt de potentiële registrant het Agentschap en de eerdere registranten daarvan ten vroegste een maand nadat hij van het Agentschap de naam en het adres van de eerdere registranten heeft ontvangen op de hoogte.
6.
Binnen één maand na de ontvangst van de in lid 5 bedoelde informatie verleent het Agentschap de potentiële registrant toestemming te verwijzen naar de door hem verlangde informatie in zijn registratiedossier, op voorwaarde dat de potentiële registrant, op verzoek van het Agentschap, aantoont dat hij de eerdere registrant(en) voor die informatie heeft betaald voor een deel van de gemaakte kosten. Eerdere registrant(en) kunnen een proportioneel deel van de door hen gemaakte kosten opeisen van de potentiële registrant. Berekening van het proportionele deel kan worden vergemakkelijkt door de richtsnoeren die door het Agentschap zijn vastgesteld overeenkomstig artikel 77, lid 2, onder g). Eerdere registranten kunnen een gelijk deel van de door hen gemaakte kosten eisen van de potentiële registrant, mits zij laatstgenoemde het volledige onderzoeksverslag ter beschikking stellen; het betrokken bedrag is als vordering afdwingbaar voor de nationale rechter.
7.
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (cited by lk-7270102b-30f4-4c97-928b-cb322d346b4f, lk-e2fe091b-f7bc-4ac4-86ac-7c8e8d128e33)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-7270102b-30f4-4c97-928b-cb322d346b4f, lk-e2fe091b-f7bc-4ac4-86ac-7c8e8d128e33)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (context by lk-7270102b-30f4-4c97-928b-cb322d346b4f)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-ca942c1dd84143fad03850da (context by lk-759dc435-59f9-4737-9187-42d104918eaf, lk-e2fe091b-f7bc-4ac4-86ac-7c8e8d128e33)

```text
Artikel 29
Informatie-uitwisselingsforums voor stoffen
1.
Alle potentiële registranten, downstreamgebruikers en derden die overeenkomstig artikel 28 informatie bij het Agentschap hebben ingediend of over wie het Agentschap informatie heeft voor dezelfde geleidelijk geïntegreerde stof overeenkomstig artikel 15, of registranten die vóór de uiterste termijn bedoeld in artikel 23, lid 3, een registratie voor de geleidelijk geïntegreerde stof hebben aangevraagd, zijn deelnemer aan een informatie-uitwisselingsforum voor die stof (substance information exchange forum, SIEF).
2.
Elk SIEF heeft tot doel:
a)
ten behoeve van de registratie de uitwisseling van de in artikel 10, onder a), vi) en vii), vermelde informatie tussen potentiële registranten te bevorderen en zodoende herhaling van onderzoek te voorkomen; en
b)
indeling en etikettering overeen te komen in gevallen waarin de stof door potentiële registranten op verschillende wijzen ingedeeld en geëtiketteerd wordt.
3.
De deelnemers aan een SIEF verstrekken bestaande onderzoeksverslagen aan de overige deelnemers, reageren op verzoeken van andere deelnemers om informatie, stellen gezamenlijk vast of er voor de doelstellingen van lid 2, onder a), behoefte is aan nadere onderzoeken en regelen de uitvoering van dergelijke onderzoeken. Elk SIEF is operationeel tot 1 juni 2018.
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (context by lk-7b5f9079-fde2-48ab-b1b4-9cc3a08d21e6)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (cited by lk-7b5f9079-fde2-48ab-b1b4-9cc3a08d21e6, lk-c84d48b1-a122-4fd7-9c4a-9c7bc41ac587)

```text
Artikel 40
Onderzoek van testvoorstellen
▼M3
1.
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼C1
2.
Informatie in verband met testvoorstellen waarin testen met gewervelde dieren voorkomen, worden gepubliceerd op de website van het Agentschap. Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist. Het Agentschap verzoekt derde partijen om, in de door het Agentschap voorgeschreven vorm, wetenschappelijk valide informatie en studies met betrekking tot de toepasselijke stof en het eindpunt naar graad van gevaarlijkheid waarop het testvoorstel betrekking heeft binnen 45 dagen na de publicatiedatum in te dienen. Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies.
3.
Het Agentschap stelt op basis van het in lid 1 bedoelde onderzoek een ontwerp op van een van de volgende besluiten, dat volgens de procedure van de artikelen 50 en 51 wordt vastgesteld:
a)
een besluit waarbij de betrokken registranten of downstreamgebruikers worden verplicht de voorgestelde test uit te voeren en waarbij een uiterste termijn wordt gesteld voor de indiening van de samenvatting van de testresultaten, of de uitgebreide onderzoekssamenvatting, indien vereist overeenkomstig bijlage I;
```

### eu-reach-regulation-1907-2006 p-6f8b9f087374da10d1996804 (cited by lk-92f44375-254d-47f1-8c22-f9739f9e8557, lk-a4c619e5-e153-4aad-b485-4a7c262ec574)

```text
Artikel 43
Procedure en termijnen voor het onderzoek van testvoorstellen
1.
In het geval van niet-geleidelijk geïntegreerde stoffen stelt het Agentschap binnen 180 dagen nadat het een registratie of een rapport van een downstreamgebruiker met een testvoorstel ontvangt, een ontwerp-besluit op overeenkomstig artikel 40, lid 3.
2.
In het geval van geleidelijk geïntegreerde stoffen stelt het Agentschap binnen de volgende termijnen ontwerp-besluiten op overeenkomstig artikel 40, lid 3:
a)
voor alle uiterlijk op 1 december 2010 ontvangen registraties met testvoorstellen om aan de informatie-eisen van de bijlagen IX en X te voldoen, uiterlijk op 1 december 2012;
b)
voor alle uiterlijk op 1 juni 2013 ontvangen registraties met testvoorstellen om aan de informatie-eisen van uitsluitend bijlage IX te voldoen, uiterlijk op 1 juni 2016;
c)
voor uiterlijk op 1 juni 2018 ontvangen registraties met testvoorstellen, uiterlijk op 1 juni 2022.
3.
De lijst van dossiers die worden beoordeeld krachtens artikel 40, wordt aan de lidstaten ter beschikking gesteld.
HOOFDSTUK 2
Stoffenbeoordeling
```

### eu-reach-regulation-1907-2006 p-d6899fbd0d2b54babf7c5249 (context by lk-93eaa504-ec73-4931-bdd0-464776b1de89, lk-ac36d9a8-6f9c-485e-a167-210d75c97949)

```text
Artikel 52
Aanneming van besluiten in het kader van de beoordeling van stoffen
1.
De bevoegde instantie zendt haar ontwerp-besluit overeenkomstig artikel 46, met de eventuele opmerkingen van de registrant of downstreamgebruiker, toe aan het Agentschap en de bevoegde instanties van de overige lidstaten.
2.
De bepalingen van artikel 51, leden 2 tot en met 8, zijn van overeenkomstige toepassing.
```

### eu-reach-regulation-1907-2006 p-50ecdb0854653eb80b1f3c37 (cited by lk-ac36d9a8-6f9c-485e-a167-210d75c97949)

```text
Artikel 53
Deling van de kosten voor proeven zonder overeenstemming tussen de registranten en/of de downstreamgebruikers
1.
Wanneer registranten of downstreamgebruikers ingevolge een krachtens deze titel genomen besluit een proef moeten uitvoeren, stellen zij alles in het werk om overeen te komen wie de proef namens de andere registranten of downstreamgebruikers zal uitvoeren, en om het Agentschap daarvan binnen 90 dagen op de hoogte te stellen. Indien het Agentschap niet binnen 90 dagen van een dergelijke overeenstemming in kennis is gesteld, wijst het een van de registranten of downstreamgebruikers aan om de proef namens hen allen uit te voeren.
2.
Indien een registrant of downstreamgebruiker een proef namens anderen uitvoert, zullen zij de kosten van het onderzoek gelijkelijk delen.
3.
In het in lid 1 bedoelde geval verstrekt de registrant of downstreamgebruiker die de proef uitvoert een kopie van het volledige onderzoeksverslag aan alle andere betrokkenen.
4.
De persoon die het onderzoek uitvoert en indient, heeft een vordering ten opzichte van de anderen. Elke betrokken persoon kan vorderen dat een andere persoon wordt verboden de stof te vervaardigen, in te voeren of in de handel te brengen indien die persoon zijn aandeel in de kosten niet betaalt, geen zekerheid voor dat bedrag stelt of geen exemplaar van het volledige onderzoeksverslag van het uitgevoerde onderzoek overhandigt. Alle vorderingen zijn afdwingbaar voor de nationale rechter. De personen kunnen hun vorderingen inzake vergoeding voorleggen aan een arbitragecollege en de uitspraak in arbitrage aanvaarden.
```

### eu-reach-regulation-1907-2006 p-679f25e0ae7f18c4aec2bc9d (context by lk-ac36d9a8-6f9c-485e-a167-210d75c97949)

```text
Artikel 54
Publicatie van informatie over beoordeling
Jaarlijks publiceert het Agentschap uiterlijk op 28 februari op zijn website een verslag over de voortgang die in het voorafgaande kalenderjaar is geboekt bij het vervullen van zijn beoordelingsverplichtingen. Dat verslag bevat met name aanbevelingen aan potentiële registranten ten behoeve van een hogere kwaliteit van toekomstige registraties.
TITEL VII
AUTORISATIES
HOOFDSTUK 1
Autorisatieplicht
```

### eu-reach-regulation-1907-2006 p-0b45a3473a9f5728a0736590 (context by lk-c7bd7a42-d9b7-44be-bc16-c805061d8580, lk-db64aa91-a7fa-4a24-a5d4-c03660867dc1)

```text
Artikel 24
Aangemelde stoffen
1.
Een kennisgeving overeenkomstig Richtlijn 67/548/EEG wordt in deze titel als een registratie beschouwd en het Agentschap kent uiterlijk op 1 december 2008 een registratienummer toe.
2.
Indien de per fabrikant of importeur vervaardigde of ingevoerde hoeveelheid van een aangemelde stof de volgende, in artikel 12 vermelde drempelwaarde bereikt, worden de voor die drempelwaarde vereiste aanvullende informatie, alsook alle voor de lagere drempelwaarden vereiste informatie, overeenkomstig de artikelen 10 en 12 ingediend, tenzij die informatie reeds overeenkomstig die artikelen is ingediend.
TITEL III
GEZAMENLIJK GEBRUIK VAN GEGEVENS EN VOORKOMING VAN ONNODIGE PROEVEN
HOOFDSTUK 1
Doelstellingen en algemene regels
```

### eu-reach-regulation-1907-2006 p-6bb0fb8b366ddc6a2525dbc2 (cited by lk-c7bd7a42-d9b7-44be-bc16-c805061d8580, lk-db64aa91-a7fa-4a24-a5d4-c03660867dc1, lk-e2eb5a5e-2c36-4f9f-9963-11c5aac0c08e)

```text
Artikel 25
Doelstellingen en algemene regels
1.
Om dierproeven te voorkomen worden voor de toepassing van deze verordening slechts in laatste instantie proeven op gewervelde dieren uitgevoerd. Tevens moeten maatregelen worden genomen om te voorkomen dat andere proeven meerdere malen worden uitgevoerd.
2.
Het gezamenlijk gebruiken en indienen van informatie overeenkomstig deze verordening betreft technische gegevens en in het bijzonder informatie over de intrinsieke eigenschappen van stoffen. Over hun marktgedrag, in het bijzonder over productiecapaciteiten, geproduceerde of omgezette hoeveelheden, ingevoerde hoeveelheden of marktaandelen, wisselen de registranten geen informatie uit.
3.
Onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen die ten minste twaalf jaar eerder voor een registratie overeenkomstig deze verordening zijn ingediend, kunnen ook door een andere fabrikant of importeur ten behoeve van registratie worden gebruikt.
HOOFDSTUK 2
Voorschriften voor niet-geleidelijk geïntegreerde stoffen en voor registranten van geleidelijk geïntegreerde stoffen die geen preregistratie hebben verricht
```

