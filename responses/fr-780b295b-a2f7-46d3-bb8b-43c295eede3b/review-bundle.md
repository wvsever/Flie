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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 4c7c7a5cc87bace003df72731015e2e8f39580bd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 4c7c7a5cc87bace003df72731015e2e8f39580bd"
 }
]
```

## lk-114e576b-95e3-44c8-9d69-bb2584b846f1

- inputSha256: `4c7ef4b117b11d48178f1247106ef46edda65366508979104dc6d97face95f02`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3bc4777ca9ec8fd289f150cf (context), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (cited), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-114e576b-95e3-44c8-9d69-bb2584b846f1","kind":"obligation","title":"High-risk AI instructions: human oversight and log mechanisms","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider preparing the instructions under article 13.","evidenceIds":["e1"]},"action":{"text":"Describe human oversight measures and technical measures facilitating output interpretation.","evidenceIds":["e1"]},"conditions":[{"text":"Where applicable, describe mechanisms enabling deployers to collect, store and interpret logs properly under article 12.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 13 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38

- inputSha256: `912ccd76a847706caa1b48f7712fd987a58036ea42ac6a47a9f4583e9f6246cc`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (cited), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38","kind":"exception","title":"High-risk AI without training techniques: test dataset scope","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers developing high-risk AI without AI-model training techniques.","evidenceIds":["e1"]},"action":{"text":"Apply the specified data-governance and quality provisions only to test datasets under article 10(6).","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 10 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33dc535b-f958-4ccc-a8f2-4c1460202898

- inputSha256: `0608847eb5bce2bec3b8bcfb53398ad31c6559f434311fed61538d0edbb347a9`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3584ce917fd06725bb032aae (context), eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (cited), eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33dc535b-f958-4ccc-a8f2-4c1460202898","kind":"obligation","title":"High-risk AI testing before market placement or use","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d2d279a1ace58a9a1f4728e4","quote":"Het testen van AI-systemen met een hoog risico vindt, zoals passend, in de loop van het ontwikkelingsproces plaats en in ieder geval voordat het systeem in de handel wordt gebracht of in gebruik wordt gesteld. Er wordt getest aan de hand van vooraf vastgestelde beoordelingsmaatstaven en probabilistische drempels die passend zijn voor het beoogde doel van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"High-risk AI providers.","evidenceIds":["e1"]},"action":{"text":"Test against predefined evaluation metrics and probabilistic thresholds appropriate to intended purpose.","evidenceIds":["e1"]},"timing":[{"text":"As appropriate during development and in every case before market placement or putting into service.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 9 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371

- inputSha256: `cc7c57742454fb8b2e334816c28accb1f5d6fc9ec35a44703dddc9df5a9c5d9d`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-f07ed3fdc290e2c8ed5ad87b (cited), eu-ai-act-regulation-2024-1689/p-accce67ba9f052c8780ac4f1 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371","kind":"obligation","title":"High-risk AI provider documented quality management system","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f07ed3fdc290e2c8ed5ad87b","quote":"Aanbieders van AI-systemen met een hoog risico voorzien in een systeem voor kwaliteitsbeheer dat de naleving van deze verordening waarborgt. Dit systeem wordt op systematische en ordelijke wijze gedocumenteerd in de vorm van schriftelijke beleidslijnen, procedures en instructies en omvat ten minste de volgende aspecten:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f07ed3fdc290e2c8ed5ad87b","quote":"procedures voor het inspecteren, testen en valideren die vóór, tijdens en na de ontwikkeling van het AI-systeem met een hoog risico moeten worden uitgevoerd en de regelmaat waarmee zij moeten worden uitgevoerd;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"High-risk AI providers.","evidenceIds":["e1"]},"action":{"text":"Establish a documented quality management system ensuring compliance; consult the entire minimum list in article 17(1).","evidenceIds":["e1"]},"timing":[{"text":"Include inspection, testing and validation procedures before, during and after development, and their frequency.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 17 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-43d1c2f8-674e-4b72-999b-bc955423dce0

- inputSha256: `143e15c97a4389fe3de7b66c3fd3be25a2ab6627eea118c8fb973e5482d04bf4`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-e1d4c65904881baeaa2683e4 (context), eu-ai-act-regulation-2024-1689/p-4cfa1daa6fa530628ca47eb0 (cited), eu-ai-act-regulation-2024-1689/p-ea07c7ee4295aafeca91bfb8 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43d1c2f8-674e-4b72-999b-bc955423dce0","kind":"deadline","title":"Provider retention of high-risk AI logs","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cfa1daa6fa530628ca47eb0","quote":"Aanbieders van AI-systemen met een hoog risico bewaren de in artikel 12, lid 1, bedoelde logs die automatisch worden gegenereerd door hun AI-systemen met een hoog risico voor zover dergelijke logs onder hun controle vallen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cfa1daa6fa530628ca47eb0","quote":"van ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Keep automatically generated article 12(1) logs to the extent under their control.","evidenceIds":["e1"]},"exceptions":[{"text":"Applicable Union or national law may provide otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"At least six months, appropriate to intended purpose, unless applicable law provides otherwise.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 19 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c

- inputSha256: `eef13a72d7231c2a0b674f4959607315db5b1b8dbd4e193e87d7565685a0e742`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (context), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (cited), eu-ai-act-regulation-2024-1689/p-6932832199de00227f990e5a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c","kind":"obligation","title":"High-risk AI human oversight by design","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b7ba3d47d672815bd23ab72c","quote":"AI-systemen met een hoog risico worden zodanig ontworpen en ontwikkeld, met inbegrip van passende mens-machine-interface-instrumenten, dat hierop tijdens de periode dat zij worden gebruikt, op doeltreffende wijze toezicht kan worden uitgeoefend door natuurlijke personen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers designing and developing high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Design and develop systems so natural persons can exercise effective oversight while in use.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 14 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0

- inputSha256: `5ddea912520dcdc5adb08b1d1d2dec6e05dbbc052ef8419c65f9ba61bae8dbdc`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f07ed3fdc290e2c8ed5ad87b (context), eu-ai-act-regulation-2024-1689/p-accce67ba9f052c8780ac4f1 (cited), eu-ai-act-regulation-2024-1689/p-e1d4c65904881baeaa2683e4 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0","kind":"obligation","title":"High-risk AI quality management proportionate to provider size","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-accce67ba9f052c8780ac4f1","quote":"De uitvoering van de in lid 1 bedoelde aspecten is evenredig aan de omvang van de organisatie van de aanbieder, met name als de aanbieder een kmo is, met inbegrip van een start-up, of een kleine midcaponderneming. Aanbieders voldoen hoe dan ook aan de striktheid en het beschermingsniveau die nodig zijn om te garanderen dat hun AI-systemen met een hoog risico aan deze verordening voldoen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"High-risk AI providers, especially SMEs, start-ups and small mid-caps.","evidenceIds":["e1"]},"action":{"text":"Implement quality-management aspects proportionately to organisation size while maintaining required rigour and protection.","evidenceIds":["e1"]},"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 17 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-938b197c-c68d-42b8-822b-144ee1d31549

- inputSha256: `8c5caf0b26d11408f53f91dc45615b5522e2a3db7a432acf1e9ad97463f84dd2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-2badf32b04757d45c65b3390 (context), eu-clp-regulation-1272-2008/p-7a0d20632333fecef5936a43 (cited), eu-clp-regulation-1272-2008/p-eaaa084eba524abb879fbe98 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-938b197c-c68d-42b8-822b-144ee1d31549","kind":"reference","title":"CLP Annex IV: P305 + P351 + P338 is the eye-contact response statement for skin corrosion category 1, 1A, 1B or 1C, serious eye damage category 1 and eye irritation category 2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1\nOogirritatie (afdeling 3.3) | 2"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7a0d20632333fecef5936a43","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Annex IV part 1 lists the combined statement P305 + P351 + P338 (in case of eye contact: rinse cautiously with water for several minutes; remove contact lenses, if possible; continue rinsing) for the three class and category sets in the conditions. The supplier uses it on the label where the statement is selected for the product.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for skin corrosion (section 3.2) category 1, 1A, 1B or 1C, or for serious eye damage/eye irritation (section 3.3) category 1, or for eye irritation (section 3.3) category 2. Annex I table 3.3.5 also lists the statement for both categories of section 3.3.","evidenceIds":["e1","e4","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the two section 3.3 rows of the entry were added and the kind was changed from definition to reference, because the entry is a precautionary statement with selection criteria. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e9"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3

- inputSha256: `ee0b8d4ca5d2cde33ad55ceb49126cea722b4809aaf73fad8a1ae608077b22c4`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (context), eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (cited), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3","kind":"obligation","title":"High-risk AI training and validation data governance","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers developing high-risk AI using data-trained AI models.","evidenceIds":["e1"]},"action":{"text":"Use training, validation and test datasets meeting referenced quality criteria whenever used.","evidenceIds":["e1"]},"conditions":[{"text":"Data governance must address collection processes, data origin and original collection purpose for personal data.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 10 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a33e45bd-bd6d-44dd-9267-750e607f9105

- inputSha256: `9da0e72fcf4195f690def051ace69a8772292005428801c9f38e61f85caa5499`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b900341a13885d6cf72fabab (context), eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (cited), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a33e45bd-bd6d-44dd-9267-750e607f9105","kind":"obligation","title":"High-risk AI supply chain written agreement","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8c8d8f6790acb369c67243e9","quote":"De aanbieder van een AI-systeem met een hoog risico en de derde partij die een AI-systeem, een AI-model, instrumenten, diensten, onderdelen of processen levert die worden gebruikt of geïntegreerd in een AI-systeem met een hoog risico, preciseren in een schriftelijke overeenkomst de nodige informatie, capaciteiten, technische toegang en andere bijstand, op basis van de algemeen erkende stand van de techniek, om de aanbieder van het AI-systeem met een hoog risico in staat te stellen volledig te voldoen aan de verplichtingen van deze verordening. Dit lid is niet van toepassing op derden die andere instrumenten, diensten, processen of onderdelen dan AI-modellen voor algemene doeleinden onder een kosteloze en opensource licentie toegankelijk maken voor het publiek."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"High-risk AI system provider and third-party suppliers of integrated inputs.","evidenceIds":["e1"]},"action":{"text":"Specify necessary information, capabilities, technical access and assistance in a written agreement to enable the provider to comply.","evidenceIds":["e1"]},"exceptions":[{"text":"Third parties making tools, services, processes or components other than general-purpose AI models publicly available under a free and open-source licence are excluded from this paragraph.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 25 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521

- inputSha256: `c267edbf02c2f0f322707e087a1877cba24c1e343ed0e5cf1ccd2d497b3708f8`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f9586dd430c274c30d44e9b3 (context), eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (cited), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521","kind":"obligation","title":"High-risk AI provider post-market monitoring system","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f0bf8f68d9a2de96645ee720","quote":"Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Establish and document a monitoring system proportionate to technologies and system risks.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5"],"note":"Latest start among the parts the rule needs. Article 72 of Regulation (EU) 2024/1689 (AI Act) is in Chapter IX, which falls under the general application date of 2 August 2026. It concerns high-risk systems, and the classification and requirements of Chapter III, Sections 1 to 3, apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113, as changed by Regulation (EU) 2026/1744. From 2 August 2028 the rule applies to every group in the record. It applies earlier to Annex III systems, and whether it already has effect between 2 August 2026 and 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000002

- inputSha256: `72cec5bd1c90f4140c804a41169d034150bff3c38c7b820a5f644791a17454dd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (context), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (cited), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-dba3a405b9ff10781e7da85b (context), eu-clp-regulation-1272-2008/p-cea07afca17f0c50500d3a31 (cited), eu-clp-regulation-1272-2008/p-c1c902b8579efc06c042f9b6 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000002","kind":"obligation","title":"CLP Annex IV: a supplier that uses P308 + P311 on the label (specific target organ toxicity, single exposure, category 1 or 2) must specify an appropriate source of emergency medical advice","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-408b56968f0120fe50c6f5b2","quote":"P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cea07afca17f0c50500d3a31","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify an appropriate source of emergency medical advice at the three dots of P308 + P311 (if exposed or possibly exposed: call a poison centre, doctor or …).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for specific target organ toxicity after single exposure (section 3.8) category 1 or 2. Annex I table 3.8.4 gives P308 + P311 for these two categories and other response statements for category 3.","evidenceIds":["e1","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P308 + P311 is used.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the hazard class, categories and label selection were added as conditions. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e9"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-3bc4777ca9ec8fd289f150cf (context by lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
Artikel 13
Transparantie en informatieverstrekking aan gebruiksverantwoordelijken
1.
AI-systemen met een hoog risico worden op zodanige wijze ontworpen en ontwikkeld dat de werking ervan voldoende transparant is om gebruiksverantwoordelijken in staat te stellen de output van een systeem te interpreteren en op passende wijze te gebruiken. Een passende soort en mate van transparantie wordt gewaarborgd met het oog op de naleving van de relevante verplichtingen van de aanbieder en de gebruiksverantwoordelijke zoals uiteengezet in afdeling 3.
2.
AI-systemen met een hoog risico gaan vergezeld van gebruiksinstructies in een passend digitaal of ander formaat dat beknopte, volledige, juiste en duidelijke informatie bevat die relevant, toegankelijk en begrijpelijk is voor gebruiksverantwoordelijken.
3.
De gebruiksinstructies bevatten ten minste de volgende gegevens:
a)
de identiteit en de contactgegevens van de aanbieder en, in voorkomend geval, van zijn gemachtigde;
b)
de kenmerken, capaciteiten en beperkingen van de prestaties van het AI-systeem met een hoog risico, waaronder:
i)
het beoogde doel;
ii)
de mate van nauwkeurigheid, waaronder de beoordelingsmaatstaven, robuustheid en cyberbeveiliging als bedoeld in artikel 15 waarop het AI-systeem met een hoog risico is getest en gevalideerd en die kan worden verwacht, en eventuele bekende en te voorziene omstandigheden die een effect kunnen hebben op die verwachte mate van nauwkeurigheid, robuustheid en cyberbeveiliging;
iii)
eventuele bekende of te voorziene omstandigheden in verband met het gebruik van het AI-systeem met een hoog risico in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, die kunnen leiden tot risico’s voor de gezondheid en veiligheid of de grondrechten als bedoeld in artikel 9, lid 2;
iv)
in voorkomend geval, de technische capaciteiten en kenmerken van het AI-systeem met een hoog risico om informatie te verstrekken die relevant is om de output ervan toe te lichten;
```

### eu-ai-act-regulation-2024-1689 p-3bc31c3def1d257afeaf7bcd (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c)

```text
v)
in voorkomend geval, zijn prestaties met betrekking tot specifieke personen of groepen personen voor wie het systeem moet worden gebruikt;
vi)
in voorkomend geval, specificaties voor de inputdata of eventuele andere relevante informatie met betrekking tot de gebruikte datasets voor training, validatie en tests, rekening houdend met het beoogde doel van het AI-systeem met een hoog risico;
vii)
in voorkomend geval, informatie om de gebruiksverantwoordelijken in staat te stellen de output van het AI-systeem met een hoog risico te interpreteren en op passende wijze te gebruiken;
c)
de wijzigingen van het AI-systeem met een hoog risico en de prestaties ervan die vooraf door de aanbieder zijn bepaald op het moment van de eerste conformiteitsbeoordeling, indien van toepassing;
d)
de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;
e)
de benodigde rekenkracht en hardware, de verwachte levensduur van het AI-systeem met een hoog risico en eventuele noodzakelijke maatregelen — en de frequentie daarvan — voor onderhoud en verzorging ter waarborging van de goede werking van dat AI-systeem, ook in verband met software-updates;
f)
in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12.
```

### eu-ai-act-regulation-2024-1689 p-b7ba3d47d672815bd23ab72c (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c)

```text
Artikel 14
Menselijk toezicht
1.
AI-systemen met een hoog risico worden zodanig ontworpen en ontwikkeld, met inbegrip van passende mens-machine-interface-instrumenten, dat hierop tijdens de periode dat zij worden gebruikt, op doeltreffende wijze toezicht kan worden uitgeoefend door natuurlijke personen.
2.
Het menselijk toezicht is gericht op het voorkomen of beperken van de risico’s voor de gezondheid, veiligheid of grondrechten die zich kunnen voordoen wanneer een AI-systeem met een hoog risico wordt gebruikt in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, met name wanneer dergelijke risico’s blijven bestaan ondanks de toepassing van andere eisen van deze afdeling.
3.
De toezichtmaatregelen staan in verhouding met de risico’s, de mate van autonomie en de gebruikscontext van het AI-systeem met een hoog risico en worden gewaarborgd door middel van een of alle van de volgende soorten maatregelen:
a)
door de aanbieder bepaalde maatregelen die waar technisch haalbaar in het AI-systeem met een hoog risico worden ingebouwd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
b)
door de aanbieder bepaalde maatregelen voordat het AI-systeem met een hoog risico in de handel wordt gebracht of in gebruik wordt gesteld en die passend zijn om door de gebruiksverantwoordelijke te worden uitgevoerd.
4.
Met het oog op de uitvoering van de leden 1, 2 en 3 wordt het AI-systeem met een hoog risico zodanig aan de gebruiksverantwoordelijke verstrekt dat natuurlijke personen die verantwoordelijk zijn voor het menselijk toezicht, in staat worden gesteld om waar passend en evenredig:
a)
de relevante capaciteiten en beperkingen van het AI-systeem met een hoog risico goed te begrijpen en de werking ervan naar behoren te kunnen monitoren, onder meer met het oog op het opsporen en aanpakken van onregelmatigheden, storingen en onverwachte prestaties;
b)
zich bewust te blijven van de mogelijke neiging om automatisch of te veel te vertrouwen op de output van een AI-systeem met een hoog risico (de zogenaamde „automation bias”), met name voor AI-systemen met een hoog risico die worden gebruikt om informatie of aanbevelingen te verstrekken voor beslissingen die door natuurlijke personen moeten worden genomen;
c)
de output van het AI-systeem met een hoog risico juist te interpreteren, bijvoorbeeld de beschikbare instrumenten en methoden voor interpretatie;
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-a33e45bd-bd6d-44dd-9267-750e607f9105, lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-a33e45bd-bd6d-44dd-9267-750e607f9105, lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-a33e45bd-bd6d-44dd-9267-750e607f9105, lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-9ec2b25be323a5c69b79e1f6 (cited by lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3)

```text
Artikel 10
Data en datagovernance
▼M1
1.
AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt.
▼B
2.
Datasets voor training, validatie en tests worden onderworpen aan praktijken op het gebied van databeheer die stroken met het beoogde doel van het AI-systeem met een hoog risico. Deze praktijken hebben in het bijzonder betrekking op:
a)
de relevante ontwerpkeuzes;
b)
processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;
c)
relevante verwerkingsactiviteiten voor datavoorbereiding, zoals annotatie, labelen, opschoning, actualisatie, verrijking en aggregatie;
d)
het opstellen van aannames, met name met betrekking tot de informatie die de data moeten meten en vertegenwoordigen;
e)
een beoordeling van de beschikbaarheid, kwantiteit en geschiktheid van de datasets die nodig zijn;
f)
een beoordeling met het oog op mogelijke vooringenomenheid die waarschijnlijk gevolgen heeft voor de gezondheid en de veiligheid van personen, nadelige effecten heeft op de grondrechten, of leidt tot discriminatie die op grond van het Unierecht verboden is, vooral wanneer data-outputs invloed hebben op inputs voor toekomstige operaties;
```

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (cited by lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3)

```text
g)
en passende maatregelen om mogelijke overeenkomstig punt f) vastgestelde vertekeningen op te sporen, te voorkomen en te beperken;
h)
het identificeren van relevante leemten of tekortkomingen in de data die naleving van deze verordening in de weg staan, en de manier waarop deze leemten en tekortkomingen kunnen worden aangepakt.
3.
Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel. De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt. Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt.
4.
Ten aanzien van datasets wordt, voor zover vereist gezien het beoogde doel hiervan, rekening gehouden met de eigenschappen of elementen die specifiek zijn voor een bepaalde geografische, contextuele, functionele of gedragsomgeving waarin het AI-systeem met een hoog risico moet worden gebruikt.
▼M1 —————
▼M1
6.
Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests.
▼B
```

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (context by lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38)

```text
Artikel 11
Technische documentatie
1.
De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd.
▼M1
Die technische documentatie wordt op zodanige wijze opgesteld dat wordt aangetoond dat het AI-systeem met een hoog risico in overeenstemming is met de eisen van deze afdeling en dat nationale bevoegde autoriteiten en aangemelde instanties over de noodzakelijke, op heldere en begrijpelijke wijze gestelde informatie beschikken om de overeenstemming van het AI-systeem met deze voorschriften te kunnen beoordelen. De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken. Daartoe stelt de Commissie een vereenvoudigd formulier voor technische documentatie op dat is afgestemd op de behoeften van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen. Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden het formulier met het oog op de conformiteitsbeoordeling.
▼B
2.
Wanneer een AI-systeem met een hoog risico dat verband houdt met een product dat valt onder de in bijlage I, afdeling A, opgenomen harmonisatiewetgeving van de Unie in de handel wordt gebracht of in gebruik wordt gesteld, wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen.
3.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om, waar nodig, bijlage IV te wijzigen om, in het licht van de technische vooruitgang, te waarborgen dat in de technische documentatie alle noodzakelijke informatie wordt verstrekt om de overeenstemming van het systeem met de eisen van deze afdeling te kunnen beoordelen.
```

### eu-ai-act-regulation-2024-1689 p-3584ce917fd06725bb032aae (context by lk-33dc535b-f958-4ccc-a8f2-4c1460202898)

```text
Artikel 9
Systeem voor risicobeheer
1.
Met betrekking tot AI-systemen met een hoog risico wordt een systeem voor risicobeheer vastgesteld, uitgevoerd, gedocumenteerd en in stand gehouden.
2.
Onder het systeem voor risicobeheer wordt verstaan een tijdens de gehele levensduur van een AI-systeem met een hoog risico doorlopend en gepland iteratief proces, dat periodieke systematische toetsing en actualisering vereist. Het omvat de volgende stappen:
a)
het vaststellen en analyseren van de bekende en de redelijkerwijs te voorziene risico’s die het AI-systeem met een hoog risico kan inhouden voor de gezondheid, veiligheid of grondrechten indien het AI-systeem met een hoog risico in overeenstemming met het beoogde doel ervan wordt gebruikt;
b)
het inschatten en evalueren van de risico’s die zich kunnen voordoen wanneer het AI-systeem met een hoog risico wordt gebruikt in overeenstemming met het beoogde doel ervan en in een situatie van redelijkerwijs te voorzien misbruik;
c)
het evalueren van andere risico’s die zich kunnen voordoen op basis van de analyse van de data die zijn verzameld door het systeem voor monitoring na het in de handel brengen, als bedoeld in artikel 72;
d)
het vaststellen van gepaste en gerichte risicobeheersmaatregelen om de op grond van punt a) vastgestelde risico’s aan te pakken.
3.
De in dit artikel bedoelde risico’s omvatten uitsluitend risico’s die redelijkerwijs kunnen worden beperkt of weggenomen via het ontwikkelen of ontwerpen van het AI-systeem met een hoog risico of de verstrekking van adequate technische informatie.
4.
Ten aanzien van de in lid 2, punt d), bedoelde risicobeheersmaatregelen wordt naar behoren rekening gehouden met de effecten en mogelijke wisselwerking die voortvloeien uit de gecombineerde toepassing van de in deze afdeling uiteengezette eisen, teneinde de risico’s doeltreffender tot een minimum te beperken en tegelijkertijd een passend evenwicht te bereiken bij de uitvoering van de maatregelen ter vervulling van de voorschriften.
5.
De in lid 2, punt d), bedoelde risicobeheersmaatregelen zijn zodanig dat het desbetreffende restrisico in verband met elk gevaar en het totale restrisico van de AI-systemen met een hoog risico aanvaardbaar wordt geacht.
```

### eu-ai-act-regulation-2024-1689 p-d2d279a1ace58a9a1f4728e4 (cited by lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3)

```text
Bij het vaststellen van de passendste risicobeheersmaatregelen wordt het volgende gewaarborgd:
a)
uitsluiting of beperking van op grond van lid 2 vastgestelde en geëvalueerde risico’s voor zover technisch haalbaar door middel van een adequaat ontwerp en ontwikkeling van het AI-systeem met een hoog risico;
b)
waar passend worden adequate maatregelen voor beperking en controle genomen voor het aanpakken van risico’s die niet kunnen worden uitgesloten;
c)
verstrekking van op grond van artikel 13 vereiste informatie en waar passend opleiding voor gebruiksverantwoordelijken.
Teneinde de risico’s in verband met het gebruik van het AI-systeem met een hoog risico weg te nemen of te beperken, wordt naar behoren aandacht besteed aan de te verwachten technische kennis, ervaring, scholing en opleiding van de gebruiksverantwoordelijke en de vermoedelijke context waarin het systeem dient te worden gebruikt.
6.
AI-systemen met een hoog risico worden getest met het oog op het vaststellen van de passendste en gerichte risicobeheersmaatregelen. De tests zorgen ervoor dat AI-systemen met een hoog risico consistent presteren ten aanzien van het beoogde doel ervan en in overeenstemming zijn met de eisen van deze afdeling.
7.
De testprocedures kunnen onder meer bestaan in testen onder reële omstandigheden overeenkomstig artikel 60.
8.
Het testen van AI-systemen met een hoog risico vindt, zoals passend, in de loop van het ontwikkelingsproces plaats en in ieder geval voordat het systeem in de handel wordt gebracht of in gebruik wordt gesteld. Er wordt getest aan de hand van vooraf vastgestelde beoordelingsmaatstaven en probabilistische drempels die passend zijn voor het beoogde doel van het AI-systeem met een hoog risico.
9.
Bij de uitvoering van het in de leden 1 tot en met 7 bepaalde systeem voor risicobeheer houden aanbieders rekening met de vraag of het beoogde doel van het AI-systeem met een hoog risico waarschijnlijk negatieve gevolgen zal hebben voor personen jonger dan 18 jaar en, in voorkomend geval, voor andere kwetsbare groepen.
10.
Voor aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan eisen met betrekking tot interne risicobeheerprocessen uit hoofde van andere relevante bepalingen van het Unierecht, kunnen de in de leden 1 tot en met 9 bepaalde aspecten deel uitmaken van of gecombineerd worden met de op grond van dat recht vastgestelde risicobeheerprocedures.
```

### eu-ai-act-regulation-2024-1689 p-1aaf89203c2be396e0ded12f (context by lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371)

```text
leven de registratieverplichtingen als bedoeld in artikel 49, lid 1, na;
j)
nemen de noodzakelijke corrigerende maatregelen en verstrekken de uit hoofde van artikel 20 vereiste informatie;
k)
tonen op een met redenen omkleed verzoek van een nationale bevoegde autoriteit de overeenstemming aan van het AI-systeem met een hoog risico met de eisen van afdeling 2;
l)
zorgen ervoor dat het AI-systeem met een hoog risico voldoet aan de toegankelijkheidseisen overeenkomstig de Richtlijnen (EU) 2016/2102 en (EU) 2019/882.
```

### eu-ai-act-regulation-2024-1689 p-f07ed3fdc290e2c8ed5ad87b (cited by lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
Artikel 17
Systeem voor kwaliteitsbeheer
1.
Aanbieders van AI-systemen met een hoog risico voorzien in een systeem voor kwaliteitsbeheer dat de naleving van deze verordening waarborgt. Dit systeem wordt op systematische en ordelijke wijze gedocumenteerd in de vorm van schriftelijke beleidslijnen, procedures en instructies en omvat ten minste de volgende aspecten:
a)
een strategie voor de naleving van de regelgeving, inclusief de naleving van de conformiteitsbeoordelingsprocedures en de procedures voor het beheer van de wijzigingen van het AI-systeem met een hoog risico;
b)
technieken, procedures en systematische maatregelen die moeten worden toegepast voor het ontwerp, de controle van het ontwerp en de verificatie van het ontwerp van het AI-systeem met een hoog risico;
c)
technieken, procedures en systematische maatregelen die moeten worden toegepast voor de ontwikkeling, de kwaliteitscontrole en de kwaliteitsborging van het AI-systeem met een hoog risico;
d)
procedures voor het inspecteren, testen en valideren die vóór, tijdens en na de ontwikkeling van het AI-systeem met een hoog risico moeten worden uitgevoerd en de regelmaat waarmee zij moeten worden uitgevoerd;
e)
technische specificaties, met inbegrip van normen, die moeten worden toegepast en, wanneer de relevante geharmoniseerde normen niet volledig worden toegepast of geen betrekking hebben op alle relevante eisen van afdeling 2, de middelen die worden gebruikt om ervoor te zorgen dat het AI-systeem met een hoog risico in overeenstemming is met deze eisen;
f)
systemen en procedures voor databeheer, met inbegrip van dataverwerving, -verzameling, -analyse, -labeling, -opslag, -zuivering, -aggregatie en -behoud en datamining en eventuele andere operaties met betrekking tot de data die worden uitgevoerd voorafgaand aan en met het oog op het in de handel brengen of in gebruik stellen van AI-systemen met een hoog risico;
g)
het systeem voor risicobeheer zoals bedoeld in artikel 9;
h)
het opzetten, toepassen en onderhouden van een systeem voor monitoring na het in de handel brengen, overeenkomstig artikel 72;
```

### eu-ai-act-regulation-2024-1689 p-accce67ba9f052c8780ac4f1 (cited by lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
i)
procedures in verband met het melden van een ernstig incident in overeenstemming met artikel 73;
j)
de communicatie met nationale bevoegde autoriteiten, andere relevante autoriteiten, met inbegrip van autoriteiten die de toegang tot data verlenen of ondersteunen, aangemelde instanties, andere operatoren, klanten of andere belanghebbenden;
k)
systemen en procedures voor de registratie van alle relevante documentatie en informatie;
l)
het beheer van hulpmiddelen, met inbegrip van maatregelen in verband met de voorzieningszekerheid;
m)
een kader voor de verantwoording, waarin de verantwoordelijkheden van het management en ander personeel uiteen worden gezet met betrekking tot alle aspecten van dit lid.
▼M1
2.
De uitvoering van de in lid 1 bedoelde aspecten is evenredig aan de omvang van de organisatie van de aanbieder, met name als de aanbieder een kmo is, met inbegrip van een start-up, of een kleine midcaponderneming. Aanbieders voldoen hoe dan ook aan de striktheid en het beschermingsniveau die nodig zijn om te garanderen dat hun AI-systemen met een hoog risico aan deze verordening voldoen.
▼B
3.
Aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan verplichtingen met betrekking tot kwaliteitsbeheersystemen of een gelijkwaardige functie uit hoofde van het desbetreffende sectorale Unierecht, kunnen de in lid 1 genoemde aspecten opnemen als onderdeel van de op grond van dat recht vastgestelde kwaliteitsbeheersystemen.
4.
Voor aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het desbetreffende Unierecht inzake financiële diensten, wordt met uitzondering van lid 1, punten g), h) en i), van dit artikel de verplichting een systeem voor kwaliteitsbeheer in te voeren geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen uit hoofde van het desbetreffende Unierecht inzake financiële diensten. Daartoe wordt rekening gehouden met eventuele geharmoniseerde normen als bedoeld in artikel 40.
```

### eu-ai-act-regulation-2024-1689 p-e1d4c65904881baeaa2683e4 (context by lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
Artikel 18
Bewaring van documentatie
1.
De aanbieder houdt gedurende een periode van tien jaar nadat het AI-systeem met een hoog risico in de handel is gebracht of in gebruik is gesteld de volgende elementen ter beschikking van de nationale bevoegde autoriteiten:
a)
de technische documentatie als bedoeld in artikel 11;
b)
de documentatie betreffende het in artikel 17 bedoelde systeem voor kwaliteitsbeheer;
c)
in voorkomend geval de documentatie betreffende de door aangemelde instanties goedgekeurde wijzigingen;
d)
in voorkomend geval de besluiten en andere documenten die door de aangemelde instanties zijn afgegeven;
e)
de EU-conformiteitsverklaring als bedoeld in artikel 47.
2.
Elke lidstaat stelt de voorwaarden vast waaronder de in lid 1 bedoelde documentatie gedurende de in dat lid genoemde periode ter beschikking van de nationale bevoegde autoriteiten blijft voor de gevallen waarin een aanbieder of zijn op zijn grondgebied gevestigde gemachtigde failliet gaat of zijn activiteiten vóór het verstrijken van die termijn staakt.
3.
Aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht voor financiële diensten, bewaren de technische documentatie als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
```

### eu-ai-act-regulation-2024-1689 p-4cfa1daa6fa530628ca47eb0 (cited by lk-43d1c2f8-674e-4b72-999b-bc955423dce0)

```text
Artikel 19
Automatisch gegenereerde logs
1.
Aanbieders van AI-systemen met een hoog risico bewaren de in artikel 12, lid 1, bedoelde logs die automatisch worden gegenereerd door hun AI-systemen met een hoog risico voor zover dergelijke logs onder hun controle vallen. Onverminderd het toepasselijke Unie- of nationale recht worden deze logs bewaard gedurende een periode, die passend is voor het beoogde doel van het AI-systeem met een hoog risico, van ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, met name het Unierecht inzake de bescherming van persoonsgegevens.
2.
Aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de automatisch door hun AI-systemen met een hoog risico gegenereerde logs, als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende recht inzake financiële diensten.
```

### eu-ai-act-regulation-2024-1689 p-ea07c7ee4295aafeca91bfb8 (context by lk-43d1c2f8-674e-4b72-999b-bc955423dce0)

```text
Artikel 20
Corrigerende maatregelen en mededelingsverplichting
1.
Aanbieders van AI-systemen met een hoog risico die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht of in gebruik gesteld AI-systeem met een hoog risico niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om dat systeem naargelang het geval in overeenstemming te brengen, uit de handel te nemen, te deactiveren of terug te roepen. Zij stellen de distributeurs van het betrokken AI-systeem met een hoog risico en, indien van toepassing, de gebruiksverantwoordelijken, de gemachtigden en importeurs dienovereenkomstig in kennis.
2.
Wanneer het AI-systeem met een hoog risico een risico vormt in de zin van artikel 79, lid 1, en de aanbieder kennis neemt van dat risico, onderzoekt hij onmiddellijk de oorzaken in samenwerking met, in voorkomend geval, de gebruiksverantwoordelijke die het risico heeft gemeld, informeert hij de markttoezichtautoriteiten die bevoegd zijn voor het betrokken AI-systeem met een hoog risico en, in voorkomend geval, de aangemelde instantie die een certificaat voor het AI-systeem met een hoog risico heeft afgegeven overeenkomstig artikel 44, met name over de aard van de non-conformiteit en over eventuele relevante getroffen corrigerende maatregelen.
```

### eu-ai-act-regulation-2024-1689 p-6932832199de00227f990e5a (context by lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c)

```text
d)
in alle specifieke situaties te kunnen besluiten om het AI-systeem met een hoog risico niet te gebruiken of de output van het AI-systeem met een hoog risico op andere wijze te negeren, door een andere beslissing te vervangen of terug te draaien;
e)
in te grijpen in de werking van het AI-systeem met een hoog risico of het systeem te onderbreken door middel van een stopknop of een vergelijkbare procedure waarmee het systeem op veilige wijze kan worden stopgezet.
5.
Voor AI-systemen met een hoog risico als bedoeld in bijlage III, punt 1, a), zijn de maatregelen als bedoeld in lid 3 van dit artikel zodanig dat zij waarborgen dat daarnaast door de gebruiksverantwoordelijke geen maatregelen worden getroffen of beslissingen worden genomen op basis van de identificatie door het systeem, tenzij deze identificatie door ten minste twee natuurlijke personen met de nodige bekwaamheid, opleiding en bevoegdheid apart zijn geverifieerd en bevestigd.
Het vereiste van een afzonderlijke verificatie door ten minste twee natuurlijke personen is niet van toepassing op AI-systemen met een hoog risico die gebruikt worden voor rechtshandhaving, migratie, grenstoezicht of asiel, in gevallen waarin het Unierecht of het nationale recht de toepassing van dit vereiste onevenredig acht.
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-2badf32b04757d45c65b3390 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.3.3.3.2. | Wanneer gegevens over de bestanddelen van een mengsel beschikbaar zijn, maar niet over het mengsel als geheel, wordt de indeling van het mengsel als ernstig oogletsel veroorzakend of als irriterend voor de ogen in het algemeen gebaseerd op de somtheorie, dat wil zeggen dat elk bestanddeel dat bijtend is voor de huid, ernstig oogletsel veroorzaakt of irriterend is voor de ogen naar rato van zijn potentie en concentratie bijdraagt tot de algehele eigenschappen van het mengsel wat ernstig oogletsel/oogirritatie betreft. Een wegingsfactor van 10 wordt toegepast voor bestanddelen die bijtend zijn voor de huid of ernstig oogletsel veroorzaken en die in een concentratie onder de algemene concentratiegrens voor indeling in categorie 1 aanwezig zijn, maar wel in een concentratie die bijdraagt tot de indeling van het mengsel als irriterend voor de ogen. Het mengsel wordt als ernstig oogletsel veroorzakend of als irriterend voor de ogen ingedeeld als de som van de concentraties van dergelijke bestanddelen een concentratiegrens overschrijdt.
3.3.3.3.3. | In tabel 3.3.3 zijn de algemene concentratiegrenzen vermeld voor de indeling van mengsels als ernstig oogletsel veroorzakend of als irriterend voor de ogen.
3.3.3.3.4.1. | Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed. De aanpak die beschreven is in de punten 3.3.3.3.1 en 3.3.3.3.2, is mogelijk niet bruikbaar omdat dergelijke stoffen veelal ernstig oogletsel veroorzaken of irriterend zijn voor de ogen bij concentraties van minder dan 1 %.
3.3.3.3.4.2. | Voor mengsels die sterke zuren of basen bevatten, wordt de pH-waarde als indelingscriterium gebruikt (zie punt 3.3.3.1.2) omdat deze een betere indicator voor ernstig oogletsel is (op basis van de zuur-/alkalireserve) dan de algemene concentratiegrenzen in tabel 3.3.3.
3.3.3.3.4.3. | Een mengsel dat bestanddelen bevat die bijtend zijn voor de huid of ernstig oogletsel veroorzaken/irriterend voor de ogen zijn en dat niet volgens de somaanpak (tabel 3.3.3) kan worden ingedeeld omdat deze aanpak wegens chemische eigenschappen onwerkbaar is, wordt ingedeeld als ernstig oogletsel veroorzakend (categorie 1) als het voor ten minste 1 % bestaat uit een bestanddeel dat is ingedeeld als bijtend voor de huid of oogletsel veroorzakend en als irriterend voor de ogen (categorie 2) als het voor ten minste 3 % bestaat uit een bestanddeel dat irriterend is voor de ogen. De indeling van mengsels met bestanddelen waarvoor de aanpak van tabel 3.3.3 ongeschikt is, is samengevat in tabel 3.3.4.
3.3.3.3.5. | Het kan voorkomen dat betrouwbare gegevens uitwijzen dat de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4 in punt 3.3.3.3.6. In deze gevallen wordt het mengsel overeenkomstig die gegevens ingedeeld (zie ook de artikelen 10 en 11). In andere gevallen, wanneer verwacht wordt dat het gevaar voor huidcorrosie/-irritatie of de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4, moet worden overwogen het mengsel te testen. In deze gevallen wordt een gefaseerde aanpak op basis van bewijskracht gevolgd.
3.3.3.3.6. | Als er gegevens zijn waaruit blijkt dat een of meer bestanddelen bijtend voor de huid zijn of ernstig oogletsel veroorzaken/irriterend zijn voor de ogen bij een concentratie van minder dan 1 % (bijtend voor de huid of ernstig oogletsel veroorzakend) of minder dan 3 % (irriterend voor de ogen), wordt het mengsel dienovereenkomstig ingedeeld.
Tabel 3.3.3
Algemene concentratiegrenzen voor voor huidcorrosie (categorie 1, 1A, 1B of 1C) en/of ernstig oogletsel (categorie 1) of oogirritatie (categorie 2) ingedeelde bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel/oogirritatie, wanneer de somaanpak van toepassing is
Som van bestanddelen ingedeeld in: | Concentratie waarbij het mengsel wordt ingedeeld voor:
Ernstig oogletsel | Oogirritatie
Categorie 1 | Categorie 2
Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1) () | ≥ 3 % | ≥ 1 % maar < 3 %
Oogirritatie (categorie 2) | | ≥ 10 %
10 × (Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1)) + oogirritatie (categorie 2) | | ≥ 10 %
(1) Als een bestanddeel wordt ingedeeld in zowel subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) als ernstig oogletsel (categorie 1), wordt de concentratie ervan slechts eenmaal opgenomen in de berekening.
Tabel 3.3.4
Algemene concentratiegrenzen voor bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel (categorie 1) of oogirritatie (categorie 2), wanneer de somaanpak niet van toepassing is
Bestanddeel | Concentratie | Mengsel wordt ingedeeld voor:
Zuur met pH ≤ 2 | ≥ 1 % | Ernstig oogletsel (categorie 1)
```

### eu-clp-regulation-1272-2008 p-7a0d20632333fecef5936a43 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Base met pH ≥ 11,5 | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor huidcorrosie (subcategorie 1A, 1B of 1C of categorie 1) of ernstig oogletsel (categorie 1) | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor oogirritatie (categorie 2) | ≥ 3 % | Oogirritatie (categorie 2)
3.3.4. Voorlichting over de gevaren
3.3.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.3.5 vermelde etiketteringselementen gebruikt. Tabel 3.3.5 Etiketteringselementen voor ernstig oogletsel/oogirritatie () Indeling | Categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H318: Veroorzaakt ernstig oogletsel | H319: Veroorzaakt ernstige oogirritatie Veiligheidsaanbevelingen i.v.m. preventie | P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313 Veiligheidsaanbevelingen i.v.m. opslag Veiligheidsaanbevelingen i.v.m. verwijdering (1) Wanneer een chemische stof is ingedeeld in subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie), kan de etikettering voor ernstig oogletsel/oogirritatie worden weggelaten, aangezien deze informatie al is opgenomen in gevarenaanduiding voor categorie 1 (huidcorrosie) (H314).
▼B
3.4. Sensibilisatie van de luchtwegen of van de huid
3.4.1. Definities en algemene overwegingen
▼M19
3.4.1.1. Onder „sensibilisatie van de luchtwegen” wordt verstaan overgevoeligheid van de luchtwegen na inademing van een stof of mengsel.
3.4.1.2. Onder „sensibilisatie van de huid” wordt verstaan een allergische reactie die optreedt nadat de huid in contact komt met een stof of mengsel.
▼B
3.4.1.3. Voor de toepassing van punt 3.4 omvat de sensibilisatie twee fasen: de eerste fase betreft de inductie van een gespecialiseerd immunologisch geheugen bij een individu door blootstelling aan een allergeen. De tweede fase betreft de elicitatie, dat wil zeggen het opwekken van een celgemedieerde of antilichaamgemedieerde allergische reactie door blootstelling van een gesensibiliseerd individu aan een allergeen.
3.4.1.4. Het inductiepatroon waarop de elicitatiefase volgt, is voor sensibilisatie van de luchtwegen hetzelfde als voor huidsensibilisatie. Voor huidsensibilisatie is een inductiefase vereist waarin het immuunsysteem leert te reageren; vervolgens kunnen zich klinische symptomen voordoen wanneer de blootstelling voldoende is om een zichtbare huidreactie te bewerkstelligen (elicitatiefase). Voorspellende tests volgen dan ook gewoonlijk dit patroon, waarbij er eerst een inductiefase is, en vervolgens de respons op de inductie wordt gemeten in een genormaliseerde elicitatiefase, gewoonlijk met gebruikmaking van een patchtest. Een uitzondering hierop vormt de lokale lymfkliertest, waarbij de inductierespons rechtstreeks wordt gemeten. Bij mensen wordt de huidsensibilisatie gewoonlijk met een diagnostische patchtest gemeten.
3.4.1.5. Voor zowel huid- als luchtwegsensibilisatie zijn doorgaans lagere niveaus vereist voor de elicitatie dan voor de inductie. ►M2 Bijlage II, punt 2.8 ◄ bevat bepalingen betreffende het waarschuwen van gesensibiliseerde individuen voor de aanwezigheid van een bepaald allergeen in een mengsel.
3.4.1.6. De gevarenklasse sensibilisatie van de luchtwegen of van de huid is onderverdeeld in:
— sensibilisatie van de luchtwegen; ►M2 en ◄
— sensibilisatie van de huid.
▼M2
3.4.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-eaaa084eba524abb879fbe98 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.4.2.1. Inhalatieallergenen
3.4.2.1.1. Gevarencategorieën
3.4.2.1.1.1. | Inhalatieallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.1.1.2. | Als er wel voldoende gegevens zijn, worden inhalatieallergenen aan de hand van een verfijnde beoordeling overeenkomstig 3.4.2.1.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige inhalatieallergenen).
3.4.2.1.1.3. | De indeling van inhalatieallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht. Stoffen kunnen subcategorie 1A of 1B worden ingedeeld aan de hand van de bewijskracht overeenkomstig de criteria in tabel 3.4.1 en op grond van betrouwbare, kwalitatief goede gegevens over gevallen bij mensen of epidemiologische studies en/of waarnemingen uit geschikte dierproeven.
3.4.2.1.1.4. | Stoffen worden op grond van de in tabel 3.4.1 aangegeven criteria als inhalatieallergenen ingedeeld: Tabel 3.4.1 Gevarencategorie en subcategorieën voor inhalatieallergenen Categorie | Criteria Categorie 1 | Stoffen worden op grond van de volgende criteria als inhalatieallergenen (categorie 1) ingedeeld indien er onvoldoende gegevens voor een indeling in een van de subcategorieën zijn: a) gegevens bij de mens dat de stof specifieke overgevoeligheid van de luchtwegen kan veroorzaken en/of b) positieve resultaten van een geschikte dierproef. Subcategorie 1A | Stoffen waarvoor sensibilisatie bij mensen in hoge frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests groot wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. Subcategorie 1B | Stoffen waarvoor sensibilisatie bij mensen met lage tot matige frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests laag tot matig wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. (*1) Momenteel zijn geen erkende en gevalideerde diermodellen beschikbaar voor het testen van overgevoeligheid van de luchtwegen. Onder bepaalde omstandigheden kunnen gegevens uit dierproeven nuttige informatie opleveren bij een beoordeling op basis van de bewijskracht.
3.4.2.1.2. Gegevens bij de mens
3.4.2.1.2.1. | Gegevens dat een stof tot specifieke overgevoeligheid van de luchtwegen kan leiden, zullen gewoonlijk gebaseerd zijn op waarnemingen bij de mens. In deze context wordt bij overgevoeligheid doorgaans aan astma gedacht, maar ook andere overgevoeligheidsreacties, zoals rinitis/conjunctivitis en alveolitis, moeten in beschouwing worden genomen. De aandoening moet het klinisch karakter van een allergische reactie hebben. Immunologische mechanismen behoeven echter niet te worden aangetoond.
3.4.2.1.2.2. | Bij de evaluatie van de gegevens over de mens moet, alvorens een beslissing wordt genomen over de indeling van de stof, ook rekening worden gehouden met: a) de omvang van de blootgestelde populatie; b) de mate van blootstelling. Het gebruik van gegevens over de mens wordt behandeld in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.4.2.1.2.3. | Met bovengenoemde gegevens wordt bedoeld: a) klinische voorgeschiedenis en resultaten van geschikte longfunctieproeven met betrekking tot de blootstelling aan de stof, bevestigd door aanvullende bewijzen zoals: i) immunologische in-vivotests (bv. huidprikken); ii) immunologische in-vitrotests (bv. serologische analyse); iii) wanneer immunologische werkingsmechanismen niet zijn aangetoond, studies die wijzen op andere specifieke overgevoeligheidsreacties, bv. irritatie bij herhaalde toediening in lage concentratie, farmacologisch genedieerde effecten; iv) een chemische structuur die verwant is aan de structuur van stoffen waarvan bekend is dat zij overgevoeligheid van de luchtwegen veroorzaken; b) resultaten van een of meer positieve bronchiale provocatietests met de stof, verricht overeenkomstig aanvaarde richtsnoeren voor de bepaling van specifieke overgevoeligheidsreacties.
3.4.2.1.2.4. | De klinische voorgeschiedenis omvat zowel het medische als het beroepsverleden, zodat het verband kan worden vastgesteld tussen de blootstelling aan een specifieke stof en het ontstaan van overgevoeligheid van de luchtwegen. Tot de relevante informatie behoren eveneens verergerende factoren thuis en op het werk, het begin en het verloop van de ziekte, familiale voorgeschiedenis en medische voorgeschiedenis van de patiënt. In de medische voorgeschiedenis wordt ook vermeld of er vanaf de kinderjaren andere allergische reacties of aandoeningen van de luchtwegen zijn voorgekomen en of men roker is (geweest).
3.4.2.1.2.5. | De resultaten van positieve bronchiale provocatietests worden op zich als voldoende bewijs voor de indeling beschouwd. In de praktijk zullen echter al een groot aantal van bovengenoemde tests zijn verricht.
3.4.2.1.3. Dierproeven
▼M19
3.4.2.1.3.1. | Tot de gegevens van passende dierproeven ( 15 ) die indicatief kunnen zijn voor mogelijke overgevoeligheidsreacties van de mens ( 16 ) bij inademing, behoren de resultaten van: a) metingen van immunoglobuline E (IgE) en andere specifieke immunologische parameters, bijvoorbeeld bij muizen; b) specifieke pulmonaire reacties bij cavia's.
▼M2
3.4.2.2. Huidallergenen
3.4.2.2.1. Gevarencategorieën
3.4.2.2.1.1. | Huidallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.2.1.2. | Als er wel voldoende gegevens zijn, worden huidallergenen aan de hand van een verfijnde beoordeling overeenkomstig punt 3.4.2.2.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige huidallergenen).
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-ai-act-regulation-2024-1689 p-b900341a13885d6cf72fabab (context by lk-a33e45bd-bd6d-44dd-9267-750e607f9105)

```text
Artikel 25
Verantwoordelijkheden in de AI-waardeketen
1.
In de volgende omstandigheden wordt een distributeur, importeur, gebruiksverantwoordelijke of derde voor de toepassing van deze verordening beschouwd als een aanbieder van een AI-systeem met een hoog risico en is hij onderworpen aan de verplichtingen van de aanbieder uit hoofde van artikel 16:
a)
hij zet zijn naam of merk op een AI-systeem met een hoog risico dat reeds in de handel is gebracht of in gebruik is gesteld, onverminderd contractuele regelingen waarin wordt bepaald dat de verplichtingen anders worden toegewezen;
b)
hij brengt een substantiële wijziging aan in een AI-systeem met een hoog risico dat reeds in de handel is gebracht of reeds in gebruik is gesteld op zodanige wijze dat het systeem een AI-systeem met een hoog risico blijft op grond van artikel 6;
c)
hij wijzigt het beoogde doel van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, dat niet als een systeem met een hoog risico is geclassificeerd en reeds in de handel is gebracht of in gebruik is gesteld, op zodanige wijze dat het betrokken AI-systeem een AI-systeem met een hoog risico overeenkomstig artikel 6 wordt.
▼M1
2.
Wanneer sprake is van de in lid 1 bedoelde omstandigheden, wordt de aanbieder die het AI-systeem voor het eerst in de handel heeft gebracht of in gebruik heeft gesteld, niet langer beschouwd als aanbieder van dat specifieke AI-systeem voor de toepassing van deze verordening.
Die oorspronkelijke aanbieder werkt nauw samen met nieuwe aanbieders, stelt de nodige informatie beschikbaar en verstrekt de redelijkerwijs verwachte technische toegang en andere bijstand die nodig zijn om te voldoen aan de verplichtingen van deze verordening, met name wat betreft de naleving van de conformiteitsbeoordeling van AI-systemen met een hoog risico.
De in de tweede alinea vastgestelde verplichting omvat met name, indien relevant voor de daarin vermelde doeleinden, het volgende:
a)
het beschikbaar stellen van technische documentatie die toereikend is om de naleving van de vereisten van artikel 16 te beoordelen;
b)
het informeren van de nieuwe aanbieders over bekende beperkingen en potentiële fouten; en
c)
```

### eu-ai-act-regulation-2024-1689 p-8c8d8f6790acb369c67243e9 (cited by lk-a33e45bd-bd6d-44dd-9267-750e607f9105)

```text
het bieden van gerichte technische toegang aan de nieuwe aanbieders, onder meer voor testen en validatie.
Dit lid is niet van toepassing in gevallen waarin de oorspronkelijke aanbieder duidelijk heeft aangegeven dat zijn AI-systeem niet mag worden gewijzigd in een AI-systeem met een hoog risico en derhalve niet onder de verplichting valt om samen te werken met de nieuwe aanbieders en om de documentatie te verstrekken.
▼B
3.
Bij AI-systemen met een hoog risico die veiligheidscomponenten van producten zijn die vallen onder de in bijlage I, afdeling A, genoemde harmonisatiewetgeving van de Unie, wordt de productfabrikant beschouwd als de aanbieder van het AI-systeem met een hoog risico en is hij onderworpen aan de verplichtingen krachtens artikel 16 in een van de volgende situaties:
a)
het AI-systeem met een hoog risico wordt samen met het product onder de naam of het merk van de productfabrikant in de handel gebracht;
b)
het AI-systeem met een hoog risico wordt onder de naam of het merk van de productfabrikant in gebruik gesteld nadat het product in de handel is gebracht.
▼M1
4.
De aanbieder van een AI-systeem met een hoog risico en de derde partij die een AI-systeem, een AI-model, instrumenten, diensten, onderdelen of processen levert die worden gebruikt of geïntegreerd in een AI-systeem met een hoog risico, preciseren in een schriftelijke overeenkomst de nodige informatie, capaciteiten, technische toegang en andere bijstand, op basis van de algemeen erkende stand van de techniek, om de aanbieder van het AI-systeem met een hoog risico in staat te stellen volledig te voldoen aan de verplichtingen van deze verordening. Dit lid is niet van toepassing op derden die andere instrumenten, diensten, processen of onderdelen dan AI-modellen voor algemene doeleinden onder een kosteloze en opensource licentie toegankelijk maken voor het publiek.
▼B
Het AI-bureau kan vrijwillige modelvoorwaarden ontwikkelen en aanbevelen voor contracten tussen aanbieders van AI-systemen met een hoog risico en derden die instrumenten, diensten, componenten of processen leveren die worden gebruikt of geïntegreerd in AI-systemen met een hoog risico. Bij de ontwikkeling van die vrijwillige modelvoorwaarden moet het AI-bureau rekening houden met de contractuele eisen die kunnen gelden in specifieke sectoren of businesscases. De vrijwillige modelvoorwaarden worden gepubliceerd en kosteloos beschikbaar gesteld in een gemakkelijk bruikbaar elektronisch formaat.
5.
De leden 2 en 3 doen geen afbreuk aan de noodzaak om intellectuele-eigendomsrechten, vertrouwelijke bedrijfsinformatie en bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
```

### eu-ai-act-regulation-2024-1689 p-ba4b2e26fc3a9074923d25ce (context by lk-a33e45bd-bd6d-44dd-9267-750e607f9105)

```text
Artikel 26
Verplichtingen van gebruiksverantwoordelijken van AI-systemen met een hoog risico
1.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico nemen passende technische en organisatorische maatregelen om te waarborgen dat zij dergelijke systemen gebruiken in overeenstemming met de gebruiksaanwijzingen die bij de systemen zijn gevoegd, op grond van de leden 3 en 6.
2.
Gebruiksverantwoordelijken dragen het menselijk toezicht op aan natuurlijke personen die over de nodige bekwaamheid, opleiding en autoriteit beschikken en de nodige ondersteuning krijgen.
3.
De verplichtingen van de leden 1 en 2 doen geen afbreuk aan andere verplichtingen van gebruiksverantwoordelijken op grond van het Unie- of nationaal recht en aan de vrijheid van gebruiksverantwoordelijken om hun eigen middelen en activiteiten te organiseren voor de uitvoering van de maatregelen inzake menselijk toezicht zoals aangegeven door de aanbieder.
4.
Onverminderd de leden 1 en 2 zorgt de gebruiksverantwoordelijke, voor zover hij controle heeft over de inputdata, ervoor dat de inputdata relevant en voldoende representatief zijn voor het beoogde doel van het AI-systeem met een hoog risico.
5.
Gebruiksverantwoordelijken monitoren de werking van het AI-systeem met een hoog risico op basis van de gebruiksaanwijzingen en stellen in voorkomend geval de aanbieders in kennis overeenkomstig artikel 72. Wanneer gebruiksverantwoordelijken redenen hebben om aan te nemen dat het gebruik overeenkomstig de gebruiksaanwijzingen ertoe kan leiden dat dat AI-systeem een risico vormt in de zin van artikel 79, lid 1, stellen zij de aanbieder of distributeur en de betreffende markttoezichtautoriteit hiervan zonder onnodige vertraging in kennis en onderbreken zij het gebruik van dat systeem. Wanneer gebruiksverantwoordelijke een ernstig incident vaststellen, stellen zij ook onmiddellijk eerst de aanbieder hiervan in kennis, en vervolgens de importeur of distributeur en de betreffende markttoezichtautoriteiten van dat incident. Wanneer de gebruiksverantwoordelijke de aanbieder niet kan bereiken, is artikel 73 mutatis mutandis van toepassing. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijke van AI-systemen die de hoedanigheid van rechtshandhavingsinstanties hebben.
Voor gebruiksverantwoordelijke die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, wordt de monitoringsverplichting overeenkomstig de eerste alinea geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen en -mechanismen uit hoofde van het desbetreffende recht inzake financiële diensten.
6.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico bewaren de logs die automatisch worden gegenereerd door dat AI-systeem met een hoog risico voor zover dergelijke logs onder hun controle vallen gedurende een periode die passend is voor het beoogde doel van het AI-systeem met een hoog risico, of ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, meer in het bijzonder het Unierecht over de bescherming van persoonsgegevens.
Gebruiksverantwoordelijken die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de logs als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
7.
Voordat een AI-systeem met een hoog risico op de werkplek in gebruik wordt gesteld of wordt gebruikt, delen gebruiksverantwoordelijken die werkgever zijn werknemersvertegenwoordigers en de betrokken werknemers mee dat zij zullen worden onderworpen aan het gebruik van het AI-systeem met een hoog risico. Deze informatie wordt, indien van toepassing, verstrekt in overeenstemming met de in het Unie- en nationaal recht vastgelegde regels en procedures en de praktijk inzake informatie van werknemers en hun vertegenwoordigers.
8.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico die de hoedanigheid van overheidsinstanties of instellingen, organen of instanties van de Unie hebben, leven de in artikel 49 bedoelde registratieverplichtingen na. Wanneer deze gebruiksverantwoordelijke vaststellen dat het AI-systeem met een hoog risico dat zij voornemens zijn te gebruiken niet in de in artikel 71 bedoelde EU-databank is geregistreerd, gebruiken zij dat systeem niet en stellen zij de aanbieder of de distributeur daarvan in kennis.
```

### eu-ai-act-regulation-2024-1689 p-f9586dd430c274c30d44e9b3 (context by lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
Artikel 71
EU-databank voor in bijlage III vermelde AI-systemen met een hoog risico
1.
De Commissie zorgt in samenwerking met de lidstaten voor het opzetten en onderhouden van een EU-databank met de in de leden 2 en 3 van dit artikel bedoelde informatie betreffende in artikel 6, lid 2, bedoelde AI-systemen met een hoog risico die overeenkomstig de artikelen 49 en 60 zijn geregistreerd en AI-systemen die niet als AI-systemen met een hoog risico worden beschouwd op grond van artikel 6, lid 3, en die zijn geregistreerd overeenkomstig artikel 6, lid 4 en artikel 49. Bij het vaststellen van de functionele specificaties van een dergelijke databank raadpleegt de Commissie de deskundigen ter zake, en bij het bijwerken van die functionele specificaties raadpleegt de Commissie de AI-board.
2.
De in afdelingen A en B van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de aanbieder of, in voorkomend geval, de gemachtigde.
3.
De in afdeling C van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de gebruiksverantwoordelijke die, overeenkomstig artikel 49, leden 3 en 4, een overheidsinstantie, agentschap of orgaan is of namens hen optreedt.
4.
Uitgezonderd voor het in artikel 49, lid 4, en artikel 60, lid 4, punt c), bedoelde deel is de informatie in de overeenkomstig artikel 49 geregistreerde EU-databank op gebruikersvriendelijke wijze openbaar toegankelijk. De informatie moet gemakkelijk te doorzoeken en machineleesbaar zijn. De overeenkomstig artikel 60 geregistreerde informatie is alleen toegankelijk voor markttoezichtautoriteiten en de Commissie, tenzij de aanbieder of potentiële aanbieder toestemming heeft gegeven om de informatie ook toegankelijk te maken voor het publiek.
5.
De EU-databank bevat alleen persoonsgegevens voor zover die nodig zijn voor het verzamelen en verwerken van informatie overeenkomstig deze verordening. Die informatie bevat de namen en contactgegevens van natuurlijke personen die verantwoordelijk zijn voor de registratie van het systeem en wettelijk gemachtigd zijn de aanbieder of de gebruiksverantwoordelijke, naargelang het geval, te vertegenwoordigen.
6.
De Commissie is voor de EU-databank de verantwoordelijke voor de verwerking. Zij stelt adequate technische en administratieve ondersteuning ter beschikking van aanbieders, potentiële aanbieders en gebruiksverantwoordelijken. De EU-databank voldoet aan de toepasselijke toegankelijkheidseisen.
HOOFDSTUK IX
MONITORING NA HET IN DE HANDEL BRENGEN, INFORMATIE-UITWISSELING EN MARKTTOEZICHT
AFDELING 1
Monitoring na het in de handel brengen
```

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (cited by lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
Artikel 72
Monitoring door aanbieders na het in de handel brengen en plan voor monitoring na het in de handel brengen voor AI-systemen met een hoog risico
1.
Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico.
2.
Het systeem voor monitoring na het in de handel brengen verzamelt, documenteert en analyseert actief en systematisch relevante data die door gebruiksverantwoordelijken kunnen zijn verstrekt of via andere bronnen kunnen zijn verzameld, over de prestaties van AI-systemen met een hoog risico gedurende hun hele levensduur, en die de aanbieder in staat stellen na te gaan of AI-systemen blijvend voldoen aan de in hoofdstuk III, afdeling 2, vermelde voorschriften. In voorkomend geval omvat de monitoring na het in de handel brengen een analyse van de interactie met andere AI-systemen. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijken die rechtshandhavingsinstanties zijn.
▼M1
3.
Het systeem voor monitoring na het in de handel brengen, is gebaseerd op een plan voor monitoring na het in de handel brengen. Het plan voor monitoring na het in de handel brengen, maakt deel uit van de in bijlage IV bedoelde technische documentatie. De Commissie stelt uiterlijk op 2 september 2027 richtsnoeren vast, met inbegrip van een model, voor het plan voor monitoring na het in de handel brengen en houdt daarbij zoveel mogelijk rekening met het advies van de AI-board.
▼B
4.
Voor AI-systemen met een hoog risico die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, hebben aanbieders, indien er krachtens die wetgeving reeds een systeem en een plan voor monitoring na het in de handel brengen zijn vastgesteld, ten behoeve van de consistentie, ter vermijding van doublures en om extra lasten tot een minimum te beperken, de keuze om de noodzakelijke in de leden 1, 2 en 3 beschreven elementen te integreren, met gebruikmaking van het in lid 3 bedoelde model, in systemen en plannen die reeds bestaan op grond van die wetgeving, mits dat een gelijkwaardig beschermingsniveau garandeert.
De eerste alinea van dit lid is ook van toepassing op in punt 5 van bijlage III bedoelde aI-systemen met een hoog risico die in de handel worden gebracht of in gebruik worden gesteld door financiële instellingen waarvoor krachtens het Unierecht inzake financiële diensten vereisten met betrekking tot hun interne governance, regelingen of processen gelden.
AFDELING 2
Delen van informatie over ernstige incidenten
```

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (context by lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
Artikel 73
Melding van ernstige incidenten
1.
Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden.
2.
De in lid 1 bedoelde melding wordt gedaan onmiddellijk nadat de aanbieder een oorzakelijk verband tussen het AI-systeem en het ernstige incident of de redelijke waarschijnlijkheid van een dergelijk verband heeft vastgesteld en in ieder geval uiterlijk 15 dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
Bij de in de eerste alinea bedoelde meldingstermijn wordt rekening gehouden met de ernst van het ernstige incident.
3.
Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident.
4.
Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
5.
Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding.
6.
Na de melding van een ernstig incident op grond van lid 1 verricht de aanbieder onverwijld het nodige onderzoek in verband met het ernstige incident en het betrokken AI-systeem. Dit omvat een risicobeoordeling van het incident en corrigerende maatregelen.
De aanbieder werkt tijdens het in de eerste alinea genoemde onderzoek samen met de bevoegde autoriteiten en, in voorkomend geval, met de betrokken aangemelde instantie, en verricht geen onderzoek waarbij het AI-systeem wordt gewijzigd op een wijze die van invloed kan zijn op de latere evaluatie van de oorzaken van het incident, zonder de bevoegde autoriteiten daarvan vooraf in kennis te stellen.
7.
Na ontvangst van een melding met betrekking tot een ernstig incident als bedoeld in artikel 3, punt 49), c), stelt de betrokken markttoezichtautoriteit de in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen in kennis. De Commissie ontwikkelt specifieke richtsnoeren om nakoming van de in lid 1 van dit artikel vermelde verplichtingen te vergemakkelijken. Die richtsnoeren worden uiterlijk op 2 augustus 2025 uitgevaardigd en worden regelmatig geëvalueerd.
8.
De markttoezichtautoriteit neemt passende maatregelen, zoals bedoeld in artikel 19 van Verordening (EU) 2019/1020, binnen zeven dagen na de datum waarop zij de in lid 1 van dit artikel bedoelde kennisgeving heeft ontvangen, en volgt de kennisgevingsprocedures waarin die verordening voorziet.
```

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F
▼M19
P380 | Evacueren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A, B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
P381 | In geval van lekkage alle ontstekingsbronnen wegnemen. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼B
P390 | Gelekte/gemorste stof opnemen om materiële schade te vermijden. | Voor metalen bijtend (afdeling 2.16) | 1
P391 | Gelekte/gemorste stof opruimen. | Gevaar voor het aquatisch milieu — acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu — ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2
▼M4
P301 + P310 | NA INSLIKKEN: Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen. | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Aspiratiegevaar (sectie 3.10) | 1
▼M19
P301 + P312 | NA INSLIKKEN: bij onwel voelen een ANTIGIFCENTRUM/arts/…raadplegen. | Acute orale toxiciteit (afdeling 3.1) | 4 | De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren
▼M12 —————
▼M12
```

### eu-clp-regulation-1272-2008 p-408b56968f0120fe50c6f5b2 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
P302 + P334 | BIJ CONTACT MET DE HUID: In koud water onderdompelen of nat verband aanbrengen. | Pyrofore vloeistoffen (afdeling 2.9) | 1
▼M4 —————
▼M4
P302 + P352 | BIJ CONTACT MET DE HUID: Met veel water/… wassen | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12 —————
▼M4
P304 + P340 | NA INADEMING: de persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M12 —————
▼B
P306 + P360 | NA MORSEN OP KLEDING: verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
```

### eu-clp-regulation-1272-2008 p-991f0a8887b48f54dadb0b59 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
▼B
P308 + P313 | NA (mogelijke) blootstelling: een arts raadplegen. | Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼M4 —————
▼M12
P332 + P313 | Bij huidirritatie: een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2 | — mag weggelaten worden als P333 + P313 op het etiket staat.
▼M2
P333 + P313 | Bij huidirritatie of uitslag: een arts raadplegen. | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P336 + P315 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12 —————
▼B
P337 + P313 | Bij aanhoudende oogirritatie: een arts raadplegen. | Oogirritatie (afdeling 3.3) | 2
▼M4
P342 + P311 | Bij ademhalingssymptomen: Een ANTIGIFCENTRUM/arts/… raadplegen. | Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
▼M4
P361 + P364 | Verontreinigde kleding onmiddellijk uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
P362 + P364 | Verontreinigde kleding uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 4
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
| EN | To avoid risks to human health and the environment, comply with the instructions for use.
| FR | Respectez les instructions d’utilisation pour éviter les risques pour la santé humaine et l’environnement.
| GA | Chun contúirtí do shláinte an duine agus don timpeallacht a sheachaint, clóigh leis na treoracha maidir le húsáid.
▼M5
| HR | Da bi se izbjegli rizici za zdravlje ljudi i okoliš, treba se pridržavati uputa za uporabu.
▼B
| IT | Per evitare rischi per la salute umana e per l'ambiente, seguire le istruzioni per l'uso.
| LT | Siekiant išvengti neigiamo poveikio žmonių sveikatai ir aplinkai, laikytis naudojimo instrukcijų.
| LV | Lai izvairītos no riska cilvēku veselībai un videi, ievērojiet lietošanas pamācību.
| HU | Az emberi egészség és a környezet veszélyeztetésének elkerülése érdekében be kell tartani a használati utasítás előírásait.
| MT | Biex jiġu evitati r-riskji għal saħħet il-bniedem u għall-ambjent, ħares l-istruzzjonijiet dwar l-użu.
| NL | Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen.
| PL | W celu uniknięcia zagrożeń dla zdrowia ludzi i środowiska, należy stosować się do instrukcji użycia.
| PT | Para evitar riscos para a saúde humana e para o ambiente, respeitar as instruções de utilização.
| RO | Pentru a evita riscurile pentru sănătatea umană și mediul înconjurător, respectați instrucțiunile de utilizare.
| SK | Dodržiavajte návod na používanie, aby ste zabránili vzniku rizík pre ľudské zdravie a životné prostredie.
| SL | Da bi se izognili tveganjem za ljudi in okolje, ravnajte v skladu z navodili za uporabo.
| FI | Noudata käyttöohjeita ihmisen terveydelle ja ympäristölle aiheutuvien vaarojen välttämiseksi.
| SV | För att undvika risker för människors hälsa och för miljön, följ bruksanvisningen.
BIJLAGE IV
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
LIJST VAN VOORZORGSMAATREGELEN
▼M19
In deze bijlage wordt een matrix uiteengezet met daarin de aanbevolen veiligheidsaanbevelingen voor elke gevarenklasse en gevarencategorie per type veiligheidsaanbeveling. De matrix dient als leidraad om passende veiligheidsaanbevelingen te kiezen en bevat elementen voor alle categorieën veiligheidsaanbeveling. Alle specifieke elementen die verband houden met een bepaalde gevarenklasse, moeten worden gebruikt. Daarnaast worden zo nodig ook algemene, niet aan een specifieke gevarenklasse of -categorie verbonden veiligheidsaanbevelingen gebruikt.
Om bij de toepassing van veiligheidsaanbevelingen voor flexibiliteit te zorgen, wordt het combineren of consolideren van veiligheidsaanbevelingen aanbevolen om op het etiket ruimte te sparen en de leesbaarheid te verhogen. De matrix en de tabellen in deel 1 van deze bijlage bevatten een aantal gecombineerde veiligheidsaanbevelingen. Dit zijn echter slechts voorbeelden; leveranciers mogen de teksten van veiligheidsaanbevelingen verder combineren en consolideren daar waar dit de helderheid en begrijpelijkheid van informatie op etiketten verhoogt, overeenkomstig artikel 22 en artikel 28, lid 3.
Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt. Hierbij zijn inbegrepen spellingsvarianten, synoniemen en andere equivalente termen die passend zijn in de regio waar het product wordt geleverd en gebruikt.
▼M4
In de veiligheidsaanbevelingen worden vierkante haakjes […] gebruikt om aan te geven dat de tekst daartussen niet altijd van toepassing is, en alleen in bepaalde omstandigheden moet worden gebruikt. In zulke gevallen worden de voorwaarden voor gebruik van de tekst in kolom 5 uiteengezet.
▼M12
Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5).
▼M4
Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5.
▼M12
Wanneer in de tekst in kolom 5 is aangegeven dat een veiligheidsaanbeveling kan worden weggelaten indien er een andere veiligheidsaanbeveling is vermeld op het etiket, kan deze informatie worden gebruikt voor de selectie van veiligheidsaanbeveling overeenkomstig de artikelen 22 en 28.
▼B
1. Deel 1: criteria voor de keuze van voorzorgsmaatregelen
Tabel 6.1
Algemene voorzorgsmaatregelen
Code | Algemene voorzorgsmaatregelen | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-dba3a405b9ff10781e7da85b (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
3.8.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij eenmalige blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (eenmalige blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.8.3 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
3.8.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling worden op passende wijze toegepast op stoffen toegepast die bij eenmalige blootstelling toxisch zijn voor specifieke doelorganen.
3.8.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
Tabel 3.8.3
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel die bepalen of het mengsel bij categorie 1 of 2 wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1:
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.8.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.8.3.4.5. Zorgvuldigheid wordt betracht bij de extrapolatie van de toxiciteit van een mengsel dat een of meer bestanddelen van categorie 3 bevat. Een algemene concentratiegrens van 20 % is passend; erkend moet echter worden dat deze concentratiegrens afhankelijk van de bestanddelen van categorie 3 hoger of lager kan zijn en dat sommige effecten, zoals irritatie van de luchtwegen, zich mogelijk niet onder een bepaalde concentratie voordoen, terwijl andere effecten, zoals een narcotische werking, zich wel onder deze grens van 20 % kunnen voordoen. Hierbij wordt gebruikgemaakt van de mening van deskundigen. ►M2 Irritatie van de luchtwegen en narcotische werking moeten afzonderlijk geëvalueerd worden aan de hand van de criteria in punt 3.8.2.2. Bij de indeling voor deze gevaren worden de bijdragen van de verschillende bestanddelen opgeteld, tenzij er aanwijzingen zijn dat de effecten niet additief zijn. ◄
▼M19
3.8.3.4.6. Indien voor ingrediënten van categorie 3 de somaanpak wordt gebruikt, zijn de „relevante bestanddelen” van een mengsel de bestanddelen die in concentraties ≥ 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij er redenen zijn om te vermoeden dat een bestanddeel dat in een concentratie < 1 % aanwezig is, toch relevant is bij indeling van het mengsel naar irritatie van de luchtwegen of narcotische werking.
▼B
3.8.4. Voorlichting over de gevaren
3.8.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.8.4., vermelde etiketteringselementen gebruikt.
▼M4
```

### eu-clp-regulation-1272-2008 p-cea07afca17f0c50500d3a31 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Tabel 3.8.4.
Etiketteringselementen voor specifieke doelorgaantoxiciteit na eenmalige blootstelling
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H370: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H371: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H335: Kan irritatie van de luchtwegen veroorzaken, of H336: Kan slaperigheid of duizeligheid veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P270 | P260 P264 P270 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
3.9. Specifieke doelorgaantoxiciteit bij herhaalde blootstelling
3.9.1. Definities en algemene bepalingen
▼M19
3.9.1.1. Onder „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” wordt verstaan specifieke toxische effecten op doelorganen die zich voordoen na herhaalde blootstelling aan een stof of mengsel. Hieronder vallen alle significante gezondheidseffecten die lichaamsfuncties kunnen aantasten, ongeacht of zij al dan niet omkeerbaar zijn en onmiddellijk en/of vertraagd optreden. Andere specifieke toxische effecten die specifiek behandeld zijn in de afdelingen 3.1 tot en met 3.8 en afdeling 3.10, vallen hier echter niet onder.
▼B
3.9.1.2. Indeling voor doelorgaantoxiciteit bij herhaalde blootstelling betekent dat een stof ►M2 of mengsel ◄ toxisch is voor specifieke doelorganen en derhalve bij blootgestelde mensen schadelijke gezondheidseffecten kan veroorzaken.
3.9.1.3. Onder deze schadelijke gezondheidseffecten vallen consistente, identificeerbare toxische effecten bij mensen, of toxicologisch significante, voor de gezondheid van de mens relevante verandering bij proefdieren die de functie of de morfologie van een weefsel of orgaan hebben aangetast of ernstige biochemische of hematologische veranderingen bij het organisme hebben veroorzaakt.
3.9.1.4. Bij de beoordeling wordt niet alleen rekening gehouden met significante veranderingen in één orgaan of biologisch systeem, maar ook met minder specifieke veranderingen van minder ernstige aard in verscheidene organen.
3.9.1.5. Specifieke doelorgaantoxiciteit kan optreden bij elke voor mensen relevante route, dat wil zeggen met name orale of dermale blootstelling of inademing.
```

### eu-clp-regulation-1272-2008 p-c1c902b8579efc06c042f9b6 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
3.9.1.6. Niet-letale toxische effecten die na eenmalige blootstelling zijn waargenomen, worden ingedeeld overeenkomstig punt 3.8 (Specifieke doelorgaantoxiciteit bij eenmalige blootstelling) en vallen niet onder punt 3.9.
3.9.2. Indelingscriteria voor stoffen
3.9.2.1. Stoffen worden voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van de bewijskracht van alle beschikbare gegevens (zie punt 1.1.1), waarbij gebruik wordt gemaakt van de mening van deskundigen en van de aanbevolen richtwaarden, die rekening houden met de blootstellingsduur en de dosis/concentratie waarbij de effecten optreden (zie punt 3.9.2.9), en worden afhankelijk van de aard en de ernst van de waargenomen effecten in een van beide categorieën ondergebracht (zie tabel 3.9.1).
Tabel 3.9.1
Categorieën voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Categorieën | Criteria
Categorie 1 | Stoffen die significante toxiciteit bij mensen hebben veroorzaakt of waarvan op grond van dierproefgegevens kan worden verondersteld dat zij significante toxiciteit bij mensen kunnen veroorzaken bij herhaalde blootstelling. Stoffen worden in categorie 1 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van: — betrouwbare gegevens van goede kwaliteit over gevallen bij mensen of afkomstig van epidemiologische studies; of — waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij lage blootstellingsconcentraties, significante en/of ernstige toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven die bij het bepalen van de bewijskracht kunnen worden gebruikt (zie punt 3.9.2.9).
categorie 2 | Stoffen waarvan op grond van dierproefgegevens kan worden verondersteld dat zij schadelijk kunnen zijn voor de gezondheid van de mens bij herhaalde blootstelling. Stoffen worden in categorie 2 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij matige blootstellingsconcentraties, significante toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven om de indeling te vergemakkelijken (zie punt 3.9.2.9). In uitzonderlijke gevallen kunnen ook gegevens bij de mens worden gebruikt om een stof in categorie 2 in te delen (zie punt 3.9.2.6).
Noot:
Geprobeerd wordt te bepalen welk doelorgaan primair wordt aangetast en de stof dienovereenkomstig in te delen, bijvoorbeeld als levertoxische of neurotoxische stof. De gegevens worden nauwgezet geëvalueerd en zo mogelijk worden neveneffecten buitengesloten (zo kan een levertoxische stof neveneffecten in het zenuwstelsel of het maagdarmstelsel veroorzaken).
3.9.2.2. Vastgesteld wordt langs welke blootstellingsroute(s) de ingedeelde stof schade veroorzaakt.
3.9.2.3. De indeling vindt plaats op basis van de bewijskracht van alle beschikbare gegevens, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en de onderstaande richtsnoeren.
3.9.2.4. Van alle gegevens, waaronder gegevens over incidenten bij mensen, epidemiologische studies en dierproeven, wordt de bewijskracht bepaald (zie punt 1.1.1) om toxische effecten op specifieke doelorganen te onderbouwen die indeling noodzakelijk maken. Deze gegevens worden ontleend aan het aanzienlijke toxicologische gegevensbestand dat de industrie in de loop der jaren heeft opgebouwd. De evaluatie wordt gebaseerd op alle bestaande gegevens, met inbegrip van collegiaal getoetste gepubliceerde studies en aanvullende aanvaardbare gegevens.
3.9.2.5. De informatie die voor de evaluatie van de specifieke doelorgaantoxiciteit nodig is, betreft herhaalde blootstelling van mensen (bv. thuis, op het werk of via het milieu) of is afkomstig van dierproeven. De standaarddierproeven bij ratten of muizen die deze informatie opleveren, zijn studies met een duur van 28 dagen, 90 dagen of de volledige levensduur (maximaal 2 jaar), die hematologisch, klinisch-chemisch en gedetailleerd macro- en microscopisch onderzoek omvatten, waarmee de toxische effecten op de doelweefsels/-organen kunnen worden vastgesteld. Indien gegevens van op andere diersoorten uitgevoerde studies met herhaalde toediening beschikbaar zijn, worden die eveneens gebruikt. Andere studies met langdurige blootstelling, bijvoorbeeld in verband met kankerverwekkendheid, neurotoxiciteit of voortplantingstoxiciteit, kunnen ook bewijzen van specifieke doelorgaantoxiciteit opleveren die bij de beoordeling van de indeling kunnen worden gebruikt.
3.9.2.6. In uitzonderlijke gevallen is het passend bepaalde stoffen waarvoor specifieke doelorgaantoxiciteit blijkt uit gegevens bij de mens, op basis van de mening van deskundigen in categorie 2 in te delen:
a) wanneer de bewijskracht van de gegevens bij de mens onvoldoende is voor indeling in categorie 1; en/of
b) op grond van de aard en ernst van de effecten.
Bij de indeling wordt geen rekening gehouden met de doses/concentraties bij mensen en de eventueel beschikbare dierproefgegevens moeten consistent zijn met de indeling in categorie 2. Met andere woorden, als tevens dierproefgegevens over de stof beschikbaar zijn die indeling in categorie 1 rechtvaardigen, wordt de stof in categorie 1 ingedeeld.
3.9.2.7. Effecten die de indeling voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling kunnen ondersteunen
3.9.2.7.1. De indeling wordt ondersteund door betrouwbare bewijzen die aantonen dat herhaalde blootstelling aan de stof een consistent en identificeerbaar toxisch effect veroorzaakt.
```

