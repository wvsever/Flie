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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-4e113d42-9c4c-4c14-a1a0-c5e275ff6d11

- inputSha256: `d2080d29b7b801c363f848ac09b8baf3bec18982785e992e73b499474ce23c8d`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5d994850cdd3bd10d1563ca8 (context), eu-ai-act-regulation-2024-1689/p-8aeb390353919a458e41100e (cited), eu-ai-act-regulation-2024-1689/p-959ea86438e7a0bd86ab1dc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4e113d42-9c4c-4c14-a1a0-c5e275ff6d11","kind":"obligation","title":"Systemic-risk general-purpose AI model evaluation and mitigation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8aeb390353919a458e41100e","quote":"een modelevaluatie uitvoeren overeenkomstig gestandaardiseerde protocollen en instrumenten die de stand van de techniek weerspiegelen, met inbegrip van het uitvoeren en documenteren van tests gericht op het ontdekken van kwetsbaarheden van het model met als doel om systeemrisico’s in kaart te brengen en te beperken;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8aeb390353919a458e41100e","quote":"mogelijke systeemrisico’s op Unieniveau beoordelen en beperken, met inbegrip van de bronnen daarvan, die kunnen voortvloeien uit de ontwikkeling, het in de handel brengen of het gebruik van AI-modellen voor algemene doeleinden met een systeemrisico;"}],"actor":{"text":"Providers of general-purpose AI models with systemic risk.","evidenceIds":["e1"]},"action":{"text":"Evaluate models using state-of-the-art standardised protocols, document vulnerability tests and assess and mitigate potential EU-level systemic risks.","evidenceIds":["e1","e2"]},"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Fable, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-5ec93463-6ec5-479b-94ad-2dff0fd30cb1

- inputSha256: `f23f76d4c98f0db6d69d8808807a210b8113fb7d1b247f32f327b92d380c35a7`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b3e2c4cd4d17aeef6c453263 (context), eu-ai-act-regulation-2024-1689/p-d7e412bc38fb3a779b6a83d2 (cited), eu-ai-act-regulation-2024-1689/p-57a5ffdfd059e423f6cc1d31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ec93463-6ec5-479b-94ad-2dff0fd30cb1","kind":"obligation","title":"AI Act Article 92(5): access for model evaluation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d7e412bc38fb3a779b6a83d2","quote":"Voor de toepassing van lid 1 kan de Commissie verzoeken om toegang tot het betrokken AI-model voor algemene doeleinden via API’s of andere passende technische middelen en instrumenten, waaronder de broncode."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d7e412bc38fb3a779b6a83d2","quote":"verlenen de personen die krachtens de wet of hun statuten gemachtigd zijn om hen te vertegenwoordigen, de gevraagde toegang namens de aanbieder van het betrokken AI-model voor algemene doeleinden."}],"actor":{"text":"Authorised representatives of relevant GPAI model providers.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the requested model access on behalf of the provider.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Commission request for an Article 92 evaluation.","evidenceIds":["e1","e2"]}],"limitations":["Access is request-specific; do not infer a public source-code disclosure duty or give anyone access without verification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-7715fa89-74a0-4b89-9d3c-3a18924edb52

- inputSha256: `799f2d22f28f2fb99e5cde25a55f3484ee8eb38fcd7d4317da3d1dd90706170c`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8ade8fdacc0fb4afd90b02e4 (context), eu-ai-act-regulation-2024-1689/p-fadc0a40596e164454f75198 (cited), eu-ai-act-regulation-2024-1689/p-d8066c5e90d83aa80b5dfa6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7715fa89-74a0-4b89-9d3c-3a18924edb52","kind":"obligation","title":"General-purpose AI model provider technical documentation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"de technische documentatie van het model opstellen en up-to-date houden, inclusief het trainings- en testproces en de resultaten van de evaluatie ervan, die ten minste de in bijlage XI vermelde informatie moet bevatten, zodat deze op verzoek aan het AI-bureau en de nationale bevoegde autoriteiten kunnen worden verstrekt;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"De in lid 1, punten a) en b) genoemde verplichtingen gelden niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt. Deze uitzondering is niet van toepassing op AI-modellen voor algemene doeleinden met systeemrisico's."}],"actor":{"text":"Providers of general-purpose AI models.","evidenceIds":["e1"]},"action":{"text":"Prepare and maintain technical documentation including training, testing and evaluation results and Annex XI minimum information; provide it to competent authorities on request.","evidenceIds":["e1"]},"exceptions":[{"text":"Article 53(2) exception for qualifying openly licensed models with public parameters, weights, architecture and use information; not for systemic-risk models.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Opus, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-7d7bd264-efdd-47bc-9f31-c55003e7d967

- inputSha256: `c1932b630944fde0f03416348e414fd5d6783391c0939575cdc358fd9d8baa16`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-512d89eb20244e97cf8fc887 (context), eu-ai-act-regulation-2024-1689/p-8ade8fdacc0fb4afd90b02e4 (cited), eu-ai-act-regulation-2024-1689/p-fadc0a40596e164454f75198 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d7bd264-efdd-47bc-9f31-c55003e7d967","kind":"deadline","title":"Systemic-risk general-purpose AI model notification to Commission","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8ade8fdacc0fb4afd90b02e4","quote":"Indien een AI-model voor algemene doeleinden voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarde, stelt de betrokken aanbieder de Commissie daarvan onverwijld in kennis, doch in ieder geval binnen twee weken nadat aan die eis is voldaan of nadat bekend is geworden dat aan die eis zal worden voldaan. Die kennisgeving bevat de informatie die nodig is om aan te tonen dat aan de desbetreffende eis is voldaan."}],"actor":{"text":"Provider of general-purpose AI model meeting article 51(1)(a) condition.","evidenceIds":["e1"]},"action":{"text":"Notify Commission with information demonstrating that condition is met.","evidenceIds":["e1"]},"timing":[{"text":"Without delay and in any case within two weeks of meeting the condition or becoming aware it will be met.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Opus, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-8bc378f2-4c54-4700-9479-363532974e5a

- inputSha256: `a20d6cb41a8e77ba95a23089f70d73c31825833eae333c12323bdce837a2df5e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8ade8fdacc0fb4afd90b02e4 (context), eu-ai-act-regulation-2024-1689/p-fadc0a40596e164454f75198 (cited), eu-ai-act-regulation-2024-1689/p-d8066c5e90d83aa80b5dfa6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8bc378f2-4c54-4700-9479-363532974e5a","kind":"obligation","title":"General-purpose AI model public training-content summary","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"een voldoende gedetailleerde samenvatting opstellen en openbaar maken over de voor het trainen van het AI-model voor algemene doeleinden gebruikte content, volgens een door het AI-bureau verstrekt sjabloon."}],"actor":{"text":"General-purpose AI model providers.","evidenceIds":["e1"]},"action":{"text":"Prepare and publish a sufficiently detailed summary of training content using the AI Office template.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Opus, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-92346f8a-494a-4f5c-b839-c852bed74310

- inputSha256: `747efcbbd61e7e248045b92280b180e25131e2720f865aa9b47b2f2b3de8f34d`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-645a0626c7abaa6d20d095c4 (context), eu-ai-act-regulation-2024-1689/p-d714be66addf8037ce7cd502 (cited), eu-ai-act-regulation-2024-1689/p-47f0e78385e71ef57f9f7f98 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92346f8a-494a-4f5c-b839-c852bed74310","kind":"obligation","title":"AI Act Annex XI section 1: GPAI model identity and acceptable use","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d714be66addf8037ce7cd502","quote":"De technische documentatie als bedoeld in artikel 53, lid 1, punt a), bevat ten minste de volgende informatie, naargelang van de omvang en het risicoprofiel van het model:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d714be66addf8037ce7cd502","quote":"de taken die het model moet uitvoeren en het type en de aard van AI-systemen waarin het kan worden geïntegreerd;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d714be66addf8037ce7cd502","quote":"de „acceptable use policies” die van toepassing zijn;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d714be66addf8037ce7cd502","quote":"de releasedatum en de wijze van verspreiding;"}],"actor":{"text":"GPAI model providers subject to Article 53(1)(a).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Document intended model tasks and integration contexts, applicable acceptable-use policies, release date and distribution method, according to model scale and risk profile.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Partial Annex XI requirements; distinguish model provider from downstream system provider and check Article 53 exceptions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a38b25f5-efc7-48ca-afc5-da93f6a9dafc

- inputSha256: `97efeb9551cc12f5840412749a7c40590aa12d256e1d26cd0e0a202f2c08cf0b`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d714be66addf8037ce7cd502 (context), eu-ai-act-regulation-2024-1689/p-47f0e78385e71ef57f9f7f98 (cited), eu-ai-act-regulation-2024-1689/p-74199e71b2caadf1a501b3ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a38b25f5-efc7-48ca-afc5-da93f6a9dafc","kind":"obligation","title":"AI Act Annex XI: GPAI model energy information","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-47f0e78385e71ef57f9f7f98","quote":"bekend of geraamd energieverbruik van het model."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-47f0e78385e71ef57f9f7f98","quote":"Met betrekking tot punt e) kan, indien het energieverbruik van het model onbekend is, het energieverbruik gebaseerd zijn op informatie over de gebruikte rekenhulpmiddelen."}],"actor":{"text":"General-purpose AI model provider under Annex XI.","evidenceIds":["e1","e2"]},"action":{"text":"Include known or estimated model energy consumption in technical documentation.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"If unknown, energy consumption can be based on information about compute resources used.","evidenceIds":["e1","e2"]}],"limitations":["Read Article 53 and Annex XI scope, including open-source exceptions.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b87a07ef-9814-4a88-bd18-a1f171080457

- inputSha256: `fe76e978e7d8b60b34b5afb656b2f9e3e9ee0566cc1bdb7dcd68fcf0733d6946`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-c42d369d75b4270dc83e11bf (context), eu-ai-act-regulation-2024-1689/p-b3e2c4cd4d17aeef6c453263 (cited), eu-ai-act-regulation-2024-1689/p-d7e412bc38fb3a779b6a83d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b87a07ef-9814-4a88-bd18-a1f171080457","kind":"obligation","title":"AI Act Article 91(5): response to Commission information request","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b3e2c4cd4d17aeef6c453263","quote":"De aanbieders van het betrokken AI-model voor algemene doeleinden of hun vertegenwoordiger verstrekken de gevraagde informatie."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b3e2c4cd4d17aeef6c453263","quote":"Het verzoek om informatie vermeldt de rechtsgrondslag en het doel van het verzoek, om wat voor informatie wordt verzocht, de termijn waarbinnen de informatie moet worden verstrekt"}],"actor":{"text":"GPAI model providers or their representatives.","evidenceIds":["e1","e2"]},"action":{"text":"Provide requested information in response to an Article 91 request.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Commission information request under Article 91.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within the period specified in the request.","evidenceIds":["e1","e2"]}],"limitations":["Not a general duty for downstream application users; check full Article 91 and confidentiality safeguards.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b9dc6208-6ab1-48cf-82e8-d328538580f0

- inputSha256: `56572f380f7b13553822073905fd1f881033a01811ce2a4d9a99d835f18f9e9e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5d994850cdd3bd10d1563ca8 (context), eu-ai-act-regulation-2024-1689/p-8aeb390353919a458e41100e (cited), eu-ai-act-regulation-2024-1689/p-959ea86438e7a0bd86ab1dc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9dc6208-6ab1-48cf-82e8-d328538580f0","kind":"obligation","title":"Systemic-risk general-purpose AI model cybersecurity protection","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8aeb390353919a458e41100e","quote":"zorgen voor een passend niveau van cyberbeveiligingsbescherming voor het AI-model voor algemene doeleinden met een systeemrisico en de fysieke infrastructuur van het model."}],"actor":{"text":"Providers of general-purpose AI models with systemic risk.","evidenceIds":["e1"]},"action":{"text":"Ensure appropriate cybersecurity protection for the model and its physical infrastructure.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Opus, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-c3ac503d-8ba1-4f60-b3bb-a74b9a318413

- inputSha256: `f36273ab0f0cbda564110f4e9b5a3914a4999312f461687b3f7299be322f98e7`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8ade8fdacc0fb4afd90b02e4 (context), eu-ai-act-regulation-2024-1689/p-fadc0a40596e164454f75198 (cited), eu-ai-act-regulation-2024-1689/p-d8066c5e90d83aa80b5dfa6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3ac503d-8ba1-4f60-b3bb-a74b9a318413","kind":"obligation","title":"General-purpose AI model copyright compliance policy","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"beleid opstellen ter naleving van het Unierecht inzake auteursrechten en naburige rechten en dan met name ter vaststelling en naleving, onder meer door middel van geavanceerde technologieën, van een op grond van artikel 4, lid 3, van Richtlijn (EU) 2019/790 tot uitdrukking gebracht voorbehoud van rechten."}],"actor":{"text":"General-purpose AI model providers.","evidenceIds":["e1"]},"action":{"text":"Establish a policy complying with EU copyright and related rights, particularly identifying and respecting rights reservations under Directive 2019/790 article 4(3).","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Opus, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-d6ba60ad-32cb-49ed-9001-e56283dc1a24

- inputSha256: `cb599d8e78e976eae45c69d9e30076cf95646f8ac38460e3fc24689997611f71`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d6ba60ad-32cb-49ed-9001-e56283dc1a24","kind":"deadline","title":"AI Act Article 111(3): existing general-purpose AI models","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Providers of general-purpose AI models.","evidenceIds":["e1"]},"action":{"text":"Take necessary steps to comply with the Regulation.","evidenceIds":["e1"]},"conditions":[{"text":"Model placed on market before 2 August 2025.","evidenceIds":["e1"]}],"timing":[{"text":"By 2 August 2027.","evidenceIds":["e1"]}],"limitations":["Downstream applications are not automatically model providers.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-df07cc06-c735-4eab-bc9f-b394345598f2

- inputSha256: `73efd99b9e120de29ac05567124b58efa096c683857751bd23d956cee32a1214`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5d994850cdd3bd10d1563ca8 (context), eu-ai-act-regulation-2024-1689/p-8aeb390353919a458e41100e (cited), eu-ai-act-regulation-2024-1689/p-959ea86438e7a0bd86ab1dc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-df07cc06-c735-4eab-bc9f-b394345598f2","kind":"obligation","title":"Systemic-risk general-purpose AI model serious incident reporting","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8aeb390353919a458e41100e","quote":"relevante informatie over ernstige incidenten en mogelijke corrigerende maatregelen bijhouden, documenteren en onverwijld rapporteren aan het AI-bureau en, in voorkomend geval, aan de nationale bevoegde autoriteiten;"}],"actor":{"text":"Providers of general-purpose AI models with systemic risk.","evidenceIds":["e1"]},"action":{"text":"Track, document and report relevant serious incident information and possible corrective measures to the AI Office and, where applicable, national competent authorities.","evidenceIds":["e1"]},"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. Integrating a third-party model is not automatically equivalent to providing that model.","Research proposition rejected by Opus, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-5d994850cdd3bd10d1563ca8 (context by lk-4e113d42-9c4c-4c14-a1a0-c5e275ff6d11, lk-b9dc6208-6ab1-48cf-82e8-d328538580f0, lk-df07cc06-c735-4eab-bc9f-b394345598f2)

```text
6.
De in dit artikel genoemde verplichting geldt niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt, tenzij de AI-modellen voor algemene doeleinden systeemrisico’s vertonen.
AFDELING 3
Verplichtingen van aanbieders van AI-modellen voor algemene doeleinden met een systeemrisico
```

### eu-ai-act-regulation-2024-1689 p-8aeb390353919a458e41100e (cited by lk-4e113d42-9c4c-4c14-a1a0-c5e275ff6d11, lk-b9dc6208-6ab1-48cf-82e8-d328538580f0, lk-df07cc06-c735-4eab-bc9f-b394345598f2)

```text
Artikel 55
Verplichtingen van aanbieders van AI-modellen voor algemene doeleinden met een systeemrisico
1.
Naast de in de artikelen 53 en 54 genoemde verplichtingen moeten aanbieders van AI-modellen voor algemene doeleinden met een systeemrisico:
a)
een modelevaluatie uitvoeren overeenkomstig gestandaardiseerde protocollen en instrumenten die de stand van de techniek weerspiegelen, met inbegrip van het uitvoeren en documenteren van tests gericht op het ontdekken van kwetsbaarheden van het model met als doel om systeemrisico’s in kaart te brengen en te beperken;
b)
mogelijke systeemrisico’s op Unieniveau beoordelen en beperken, met inbegrip van de bronnen daarvan, die kunnen voortvloeien uit de ontwikkeling, het in de handel brengen of het gebruik van AI-modellen voor algemene doeleinden met een systeemrisico;
c)
relevante informatie over ernstige incidenten en mogelijke corrigerende maatregelen bijhouden, documenteren en onverwijld rapporteren aan het AI-bureau en, in voorkomend geval, aan de nationale bevoegde autoriteiten;
d)
zorgen voor een passend niveau van cyberbeveiligingsbescherming voor het AI-model voor algemene doeleinden met een systeemrisico en de fysieke infrastructuur van het model.
2.
Aanbieders van AI-modellen voor algemene doeleinden met een systeemrisico kunnen zich baseren op praktijkcodes in de zin van artikel 56 om de naleving van de in lid 1 van dit artikel vastgestelde verplichtingen aan te tonen, totdat er een geharmoniseerde norm is gepubliceerd. Door Europese geharmoniseerde normen na te leven genieten aanbieders een vermoeden van overeenstemming, voor zover die normen ook die verplichtingen dekken. Aanbieders van AI-modellen voor algemene doeleinden met een systeemrisico die zich niet aan een goedgekeurde praktijkcode houden of niet voldoen aan een Europese geharmoniseerde norm, tonen alternatieve passende wijzen van naleving aan die door de Commissie moeten worden beoordeeld.
3.
Uit hoofde van dit artikel verkregen informatie of documentatie, met inbegrip van bedrijfsgeheimen, worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
AFDELING 4
Praktijkcodes
```

### eu-ai-act-regulation-2024-1689 p-959ea86438e7a0bd86ab1dc2 (context by lk-4e113d42-9c4c-4c14-a1a0-c5e275ff6d11, lk-b9dc6208-6ab1-48cf-82e8-d328538580f0, lk-df07cc06-c735-4eab-bc9f-b394345598f2)

```text
Artikel 56
Praktijkcodes
1.
Het AI-bureau stimuleert en faciliteert de opstelling van praktijkcodes op Unieniveau als bijdrage aan de correcte toepassing van deze verordening, rekening houdend met internationale benaderingen.
2.
Het AI-bureau en de AI-board streven ernaar ervoor te zorgen dat de praktijkcodes ten minste de verplichtingen omvatten die zijn bepaald in de artikelen 53 en 55, waaronder de volgende zaken:
a)
de middelen om ervoor te zorgen dat de in artikel 53, lid 1, punten a) en b), bedoelde informatie up-to-date wordt gehouden in het licht van markt- en technologische ontwikkelingen;
b)
de mate van gedetailleerdheid van de samenvatting over de voor het trainen van het AI-model gebruikte content;
c)
het in kaart brengen van het type en de aard van de systeemrisico’s op Unieniveau, met inbegrip van de bronnen ervan, indien van toepassing;
d)
de maatregelen, procedures en modaliteiten voor de beoordeling en het beheer van de systeemrisico’s op Unieniveau, met inbegrip van de documentatie daarvan, die in verhouding moeten staan tot de risico’s, rekening houden met de ernst en waarschijnlijkheid ervan en met de specifieke uitdagingen om die risico’s aan te pakken in het licht van de mogelijke manieren waarop dergelijke risico’s in de AI-waardeketen kunnen ontstaan en zich voordoen.
3.
Het AI-bureau kan alle aanbieders van AI-modellen voor algemene doeleinden en relevante nationale bevoegde autoriteiten uitnodigen om deel te nemen aan het opstellen van praktijkcodes. Maatschappelijke organisaties, het bedrijfsleven, de academische wereld en andere relevante belanghebbenden, zoals aanbieders verder in de AI-waardeketen en onafhankelijke deskundigen, kunnen het proces ondersteunen.
4.
Het AI-bureau en de AI-board streven ernaar ervoor te zorgen dat hun specifieke doelstellingen in de praktijkcodes duidelijk uiteen worden gezet en toezeggingen of maatregelen bevatten, met inbegrip van, waar passend, kernprestatie-indicatoren, om ervoor te zorgen dat die doelstellingen worden verwezenlijkt, en dat de praktijkcodes naar behoren rekening houden met de behoeften en belangen van alle belanghebbenden, met inbegrip van betrokken personen, op Unieniveau.
5.
Het AI-bureau streeft ernaar ervoor te zorgen dat de deelnemers aan de praktijkcodes regelmatig verslag uitbrengen aan het AI-bureau over de uitvoering van de verbintenissen en de genomen maatregelen en de resultaten daarvan, onder meer waar nodig gemeten aan de hand van de kernprestatie-indicatoren. De kernprestatie-indicatoren en rapportageverplichtingen weerspiegelen de verschillen in omvang en capaciteit tussen de verschillende deelnemers.
```

### eu-ai-act-regulation-2024-1689 p-b3e2c4cd4d17aeef6c453263 (cited by lk-5ec93463-6ec5-479b-94ad-2dff0fd30cb1, lk-b87a07ef-9814-4a88-bd18-a1f171080457)

```text
Artikel 91
Bevoegdheid om documentatie en informatie op te vragen
1.
De Commissie kan de aanbieder van het betrokken AI-model voor algemene doeleinden verzoeken de door de aanbieder overeenkomstig de artikelen 53 en 55 opgestelde documentatie of eventuele aanvullende informatie te verstrekken die nodig is om te beoordelen of hij deze verordening naleeft.
2.
Alvorens het verzoek om informatie te verzenden, kan het AI-bureau een gestructureerde dialoog met de aanbieder van het AI-model voor algemene doeleinden aangaan.
3.
Op een terdege gemotiveerd verzoek van het wetenschappelijk panel kan de Commissie een verzoek om informatie tot een aanbieder van een AI-model voor algemene doeleinden richten, indien de toegang tot informatie noodzakelijk en evenredig is voor de uitvoering van de taken van het wetenschappelijk panel op grond van artikel 68, lid 2.
4.
Het verzoek om informatie vermeldt de rechtsgrondslag en het doel van het verzoek, om wat voor informatie wordt verzocht, de termijn waarbinnen de informatie moet worden verstrekt, en de in artikel 101 bepaalde geldboeten voor het verstrekken van onjuiste, onvolledige of misleidende informatie.
5.
De aanbieders van het betrokken AI-model voor algemene doeleinden of hun vertegenwoordiger verstrekken de gevraagde informatie. In het geval van rechtspersonen, bedrijven of firma’s, of indien de aanbieder geen rechtspersoonlijkheid heeft, verstrekken de personen die krachtens de wet of hun statuten gemachtigd zijn om hen te vertegenwoordigen, de gevraagde informatie namens de aanbieder van het betrokken AI-model voor algemene doeleinden. De informatie kan door naar behoren gemachtigde advocaten namens hun cliënten worden verstrekt. De cliënten blijven niettemin volledig verantwoordelijk indien de verstrekte informatie onvolledig, onjuist of misleidend is.
```

### eu-ai-act-regulation-2024-1689 p-d7e412bc38fb3a779b6a83d2 (cited by lk-5ec93463-6ec5-479b-94ad-2dff0fd30cb1, lk-b87a07ef-9814-4a88-bd18-a1f171080457)

```text
Artikel 92
Bevoegdheid voor het verrichten van evaluaties
1.
Het AI-bureau kan na raadpleging van de AI-board evaluaties van het betrokken AI-model voor algemene doeleinden verrichten teneinde:
a)
te beoordelen of de aanbieder voldoet aan de verplichtingen van deze verordening indien de op grond van artikel 91 verzamelde informatie ontoereikend is, of
b)
onderzoek te doen naar systeemrisico’s op Unieniveau van AI-modellen voor algemene doeleinden met systeemrisico’s, met name naar aanleiding van een gekwalificeerde melding van het wetenschappelijk panel overeenkomstig artikel 90, lid 1, punt a).
2.
De Commissie kan besluiten om, onder meer uit het krachtens artikel 68 opgericht wetenschappelijk panel, onafhankelijke deskundigen aan te wijzen om namens haar evaluaties te verrichten. Voor deze taak aangewezen onafhankelijke deskundigen moeten voldoen aan de criteria van artikel 68, lid 2.
3.
Voor de toepassing van lid 1 kan de Commissie verzoeken om toegang tot het betrokken AI-model voor algemene doeleinden via API’s of andere passende technische middelen en instrumenten, waaronder de broncode.
4.
Het verzoek om informatie vermeldt de rechtsgrondslag en het doel en de redenen van het verzoek, de termijn waarbinnen de toegang moet worden verleend, en de in artikel 101 bepaalde geldboeten voor het niet bieden van toegang.
5.
De aanbieders van AI-modellen voor algemene doeleinden of hun vertegenwoordiger verstrekken de gevraagde informatie. In het geval van rechtspersonen, bedrijven of firma’s of indien de aanbieder geen rechtspersoonlijkheid heeft, verlenen de personen die krachtens de wet of hun statuten gemachtigd zijn om hen te vertegenwoordigen, de gevraagde toegang namens de aanbieder van het betrokken AI-model voor algemene doeleinden.
6.
De Commissie stelt uitvoeringshandelingen vast met de gedetailleerde regelingen en voorwaarden voor de evaluaties, met inbegrip van de gedetailleerde regelingen voor het betrekken van onafhankelijke deskundigen, en de selectieprocedure daarvoor. Die uitvoeringshandelingen worden volgens de in artikel 98, lid 2, bedoelde onderzoeksprocedure vastgesteld.
7.
Alvorens om toegang tot het betrokken AI-model voor algemene doeleinden te verzoeken, kan het AI-bureau een gestructureerde dialoog met de aanbieder van het AI-model voor algemene doeleinden aangaan om meer informatie te verzamelen over de interne tests van het model, de interne waarborgen ter voorkoming van systeemrisico’s en andere interne procedures en maatregelen die de aanbieder heeft genomen om dergelijke risico’s te beperken.
```

### eu-ai-act-regulation-2024-1689 p-57a5ffdfd059e423f6cc1d31 (context by lk-5ec93463-6ec5-479b-94ad-2dff0fd30cb1)

```text
Artikel 93
Bevoegdheid voor het verzoeken om maatregelen
1.
Indien nodig en passend kan de Commissie aanbieders erom verzoeken:
a)
passende maatregelen te nemen om te voldoen aan de verplichtingen van de artikelen 53 en 54;
b)
risicobeperkende maatregelen te nemen indien de overeenkomstig artikel 92 verrichte evaluatie aanleiding heeft gegeven tot ernstige en concrete aanwijzingen voor een systeemrisico op Unieniveau;
c)
het op de markt aanbieden van het model te beperken, dan wel het uit de handel te nemen of terug te roepen.
2.
Alvorens om een maatregel te verzoeken kan het AI-bureau een gestructureerde dialoog met de aanbieder van het AI-model voor algemene doeleinden aangaan.
3.
Indien de aanbieder van het AI-model voor algemene doeleinden dat een systeemrisico vormt, tijdens de in lid 2 bedoelde gestructureerde dialoog toezeggingen doet om risicobeperkende maatregelen uit te voeren om een systeemrisico op Unieniveau aan te pakken, kan de Commissie die toezeggingen bij besluit bindend maken en verklaren dat er geen verdere gronden voor actie zijn.
```

### eu-ai-act-regulation-2024-1689 p-8ade8fdacc0fb4afd90b02e4 (cited by lk-7715fa89-74a0-4b89-9d3c-3a18924edb52, lk-7d7bd264-efdd-47bc-9f31-c55003e7d967, lk-8bc378f2-4c54-4700-9479-363532974e5a, lk-c3ac503d-8ba1-4f60-b3bb-a74b9a318413)

```text
Artikel 52
Procedure
1.
Indien een AI-model voor algemene doeleinden voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarde, stelt de betrokken aanbieder de Commissie daarvan onverwijld in kennis, doch in ieder geval binnen twee weken nadat aan die eis is voldaan of nadat bekend is geworden dat aan die eis zal worden voldaan. Die kennisgeving bevat de informatie die nodig is om aan te tonen dat aan de desbetreffende eis is voldaan. Als de Commissie kennis krijgt van een AI-model voor algemene doeleinden dat systeemrisico’s vertoont waarvan zij niet in kennis is gesteld, kan zij besluiten dit model aan te wijzen als een model met een systeemrisico.
2.
De aanbieder van een AI-model voor algemene doeleinden dat voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarden, kan bij zijn kennisgeving voldoende onderbouwde argumenten aanvoeren om aan te tonen dat het AI-model voor algemene doeleinden, hoewel het voldoet aan die eis, bij wijze van uitzondering, vanwege zijn specifieke kenmerken geen systeemrisico’s vertoont en derhalve niet zou mogen worden geclassificeerd als een AI-model voor algemene doeleinden met een systeemrisico.
3.
Indien de Commissie concludeert dat de uit hoofde van lid 2 aangevoerde argumenten niet voldoende onderbouwd zijn en de desbetreffende aanbieder niet kan aantonen dat het AI-model voor algemene doeleinden vanwege zijn specifieke kenmerken geen systeemrisico’s vertoont, verwerpt zij deze argumenten en wordt het AI-model voor algemene doeleinden beschouwd als een AI-model voor algemene doeleinden met een systeemrisico.
4.
De Commissie kan ambtshalve of na een gekwalificeerde waarschuwing van het wetenschappelijk panel op grond van artikel 90, lid 1, punt a), op basis van de in bijlage XIII vastgestelde criteria een AI-model voor algemene doeleinden aanwijzen als een AI-model dat systeemrisico’s vertoont.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om bijlage XIII te wijzigen door de in die bijlage beschreven criteria te specificeren en te actualiseren.
5.
Als een aanbieder wiens model op grond van lid 4 is aangewezen als AI-model voor algemene doeleinden met een systeemrisico een met redenen omkleed verzoek indient, neemt de Commissie dit in overweging en kan zij besluiten om opnieuw te beoordelen of het AI-model voor algemene doeleinden op basis van de criteria van bijlage XIII nog steeds wordt beschouwd als een AI-model dat systeemrisico’s vertoont. Een dergelijk verzoek moet objectieve, gedetailleerde en nieuwe redenen bevatten die na het aanwijzingsbesluit aan het licht zijn gekomen. Aanbieders kunnen ten vroegste zes maanden na het aanwijzingsbesluit om een herbeoordeling verzoeken. Indien de Commissie na haar herbeoordeling besluit de aanwijzing als AI-model voor algemene doeleinden met een systeemrisico te handhaven, kunnen aanbieders pas na zes maanden na dat besluit opnieuw om een herbeoordeling verzoeken.
6.
De Commissie zorgt ervoor dat er een lijst met AI-modellen voor algemene doeleinden met een systeemrisico wordt gepubliceerd en houdt die lijst actueel, onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
AFDELING 2
Verplichtingen voor aanbieders van AI-modellen voor algemene doeleinden
```

### eu-ai-act-regulation-2024-1689 p-fadc0a40596e164454f75198 (cited by lk-7715fa89-74a0-4b89-9d3c-3a18924edb52, lk-7d7bd264-efdd-47bc-9f31-c55003e7d967, lk-8bc378f2-4c54-4700-9479-363532974e5a, lk-c3ac503d-8ba1-4f60-b3bb-a74b9a318413)

```text
Artikel 53
Verplichtingen voor aanbieders van AI-modellen voor algemene doeleinden
1.
Aanbieders van AI-modellen voor algemene doeleinden moeten:
a)
de technische documentatie van het model opstellen en up-to-date houden, inclusief het trainings- en testproces en de resultaten van de evaluatie ervan, die ten minste de in bijlage XI vermelde informatie moet bevatten, zodat deze op verzoek aan het AI-bureau en de nationale bevoegde autoriteiten kunnen worden verstrekt;
b)
informatie en documentatie opstellen, up-to-date houden en beschikbaar stellen voor aanbieders van AI-systemen die het AI-model voor algemene doeleinden in hun AI-systemen willen integreren. Onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen overeenkomstig het Unierecht en het nationale recht te eerbiedigen en te beschermen, moet de informatie en documentatie:
i)
aanbieders van AI-systemen inzicht geven in de capaciteiten en beperkingen van het AI-model voor algemene doeleinden en ze in staat te stellen aan hun verplichtingen uit hoofde van deze verordening te voldoen, en
ii)
ten minste de in bijlage XII uiteengezette elementen bevatten;
c)
beleid opstellen ter naleving van het Unierecht inzake auteursrechten en naburige rechten en dan met name ter vaststelling en naleving, onder meer door middel van geavanceerde technologieën, van een op grond van artikel 4, lid 3, van Richtlijn (EU) 2019/790 tot uitdrukking gebracht voorbehoud van rechten.
d)
een voldoende gedetailleerde samenvatting opstellen en openbaar maken over de voor het trainen van het AI-model voor algemene doeleinden gebruikte content, volgens een door het AI-bureau verstrekt sjabloon.
2.
De in lid 1, punten a) en b) genoemde verplichtingen gelden niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt. Deze uitzondering is niet van toepassing op AI-modellen voor algemene doeleinden met systeemrisico's.
3.
Aanbieders van AI-modellen voor algemene doeleinden werken zo nodig samen met de Commissie en de nationale bevoegde autoriteiten bij de uitoefening van hun bevoegdheden uit hoofde van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-d8066c5e90d83aa80b5dfa6f (context by lk-7715fa89-74a0-4b89-9d3c-3a18924edb52, lk-8bc378f2-4c54-4700-9479-363532974e5a, lk-c3ac503d-8ba1-4f60-b3bb-a74b9a318413)

```text
4.
Aanbieders van AI-modellen voor algemene doeleinden kunnen zich baseren op praktijkcodes in de zin van artikel 56 om de naleving van de in lid 1 van dit artikel vastgestelde verplichtingen aan te tonen, totdat er een geharmoniseerde norm is gepubliceerd. Door Europese geharmoniseerde normen na te leven genieten aanbieders een vermoeden van overeenstemming, voor zover die normen die verplichtingen dekken. Aanbieders van AI-modellen voor algemene doeleinden die zich niet aan een goedgekeurde praktijkcode houden of niet voldoen aan een Europese geharmoniseerde norm, tonen alternatieve passende wijzen van naleving aan die door de Commissie moeten worden beoordeeld.
5.
Om de naleving van bijlage XI, en met name punt 2, d) en e), te vergemakkelijken, is de Commissie bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen waarin de meet- en berekeningsmethoden worden gespecificeerd zodat de documentatie vergelijkbaar en verifieerbaar wordt.
6.
De Commissie is bevoegd overeenkomstig artikel 97, lid 2, gedelegeerde handelingen vast te stellen om bijlagen XI en XII te wijzigen in het licht van evoluerende technologische ontwikkelingen.
7.
Uit hoofde van dit artikel verkregen informatie of documentatie, met inbegrip van bedrijfsgeheimen, worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-512d89eb20244e97cf8fc887 (context by lk-7d7bd264-efdd-47bc-9f31-c55003e7d967)

```text
Artikel 51
Classificatie van AI-modellen voor algemene doeleinden als AI-modellen voor algemene doeleinden met een systeemrisico
1.
Een AI-model voor algemene doeleinden wordt geclassificeerd als een AI-model voor algemene doeleinden met een systeemrisico als het aan één van de volgende voorwaarden voldoet:
a)
het beschikt over capaciteiten met een grote impact die worden geëvalueerd op basis van passende technische instrumenten en methoden, met inbegrip van indicatoren en benchmarks;
b)
op grond van een besluit van de Commissie, ambtshalve of naar aanleiding van een gekwalificeerde waarschuwing van het wetenschappelijk panel, heeft het AI-model vergelijkbare capaciteiten of een vergelijkbare impact als beschreven in punt a), met inachtneming van de criteria in bijlage XIII.
2.
Een AI-model voor algemene doeleinden wordt geacht capaciteiten met een grote impact overeenkomstig lid 1, punt a), te hebben wanneer de cumulatieve hoeveelheid berekeningen die wordt gebruikt om het model te trainen, gemeten in zwevendekommabewerkingen, groter is dan 1025.
3.
De Commissie stelt overeenkomstig artikel 97 gedelegeerde handelingen vast om de in de leden 1 en 2 van dit artikel genoemde drempelwaarden te wijzigen en benchmarks en indicatoren zo nodig aan te vullen in het licht van veranderende technologische ontwikkelingen, zoals algoritmische verbeteringen of verhoogde efficiëntie van de hardware, zodat deze drempels de stand van de techniek weerspiegelen.
```

### eu-ai-act-regulation-2024-1689 p-645a0626c7abaa6d20d095c4 (context by lk-92346f8a-494a-4f5c-b839-c852bed74310)

```text
Verordening (EU) 2018/1860 van het Europees Parlement en de Raad van 28 november 2018 betreffende het gebruik van het Schengeninformatiesysteem voor de terugkeer van illegaal verblijvende onderdanen van derde landen (PB L 312 van 7.12.2018, blz. 1)
b)
Verordening (EU) 2018/1861 van het Europees Parlement en de Raad van 28 november 2018 betreffende de instelling, de werking en het gebruik van het Schengeninformatiesysteem (SIS) op het gebied van grenscontroles, tot wijziging van de Overeenkomst ter uitvoering van het Akkoord van Schengen en tot wijziging en intrekking van Verordening (EG) nr. 1987/2006 (PB L 312 van 7.12.2018, blz. 14)
c)
Verordening (EU) 2018/1862 van het Europees Parlement en de Raad van 28 november 2018 betreffende de instelling, de werking en het gebruik van het Schengeninformatiesysteem (SIS) op het gebied van politiële en justitiële samenwerking in strafzaken, tot wijziging en intrekking van Besluit 2007/533/JBZ van de Raad en tot intrekking van Verordening (EG) nr. 1986/2006 van het Europees Parlement en de Raad en Besluit 2010/261/EU van de Commissie (PB L 312 van 7.12.2018, blz. 56)
2. Visuminformatiesysteem
a)
Verordening (EU) 2021/1133 van het Europees Parlement en de Raad van 7 juli 2021 tot wijziging van Verordeningen (EU) nr. 603/2013, (EU) 2016/794, (EU) 2018/1862, (EU) 2019/816 en (EU) 2019/818 wat betreft de voorwaarden voor toegang tot andere EU-informatiesystemen met het oog op het Visuminformatiesysteem (PB L 248 van 13.7.2021, blz. 1)
b)
Verordening (EU) 2021/1134 van het Europees Parlement en de Raad van 7 juli 2021 tot wijziging van de Verordeningen (EG) nr. 767/2008, (EG) nr. 810/2009, (EU) 2016/399, (EU) 2017/2226, (EU) 2018/1240, (EU) 2018/1860, (EU) 2018/1861, (EU) 2019/817 en (EU) 2019/1896 van het Europees Parlement en de Raad en tot intrekking van Beschikking 2004/512/EG van de Raad en 2008/633/JBZ van de Raad, met het oog op de herziening van het Visuminformatiesysteem (PB L 248 van 13.7.2021, blz. 11).
3. Eurodac
Verordening (EU 2024/1358 van het Europees Parlement en de Raad van 14 mei 2024 betreffende de instelling van „Eurodac” voor de vergelijking van biometrische gegevens om de Verordeningen (EU) 2024/1315 en (EU) 2024/1350 van het Europees Parlement en de Raad en Richtlijn 2001/55/EG van de Raad doeltreffend toe te passen en om illegaal verblijvende onderdanen van derde landen en staatlozen te identificeren en betreffende verzoeken van rechtshandhavingsinstanties van de lidstaten en Europol om vergelijkingen van Eurodac-gegevens ten behoeve van rechtshandhaving, tot wijziging van de Verordeningen (EU) 2018/1240 en (EU) 2019/818 van het Europees Parlement en de Raad en tot intrekking van Verordening (EU) nr. 603/2013 van het Europees Parlement en de Raad (PB L, 2024/1358, 22.5.2024, ELI: http://data.europa.eu/eli/reg/2024/1358/oj).
4. Inreis-uitreissysteem
Verordening (EU) 2017/2226 van het Europees Parlement en de Raad van 30 november 2017 tot instelling van een inreis-uitreissysteem (EES) voor de registratie van inreis- en uitreisgegevens en van gegevens over weigering van toegang ten aanzien van onderdanen van derde landen die de buitengrenzen overschrijden en tot vaststelling van de voorwaarden voor toegang tot het EES voor rechtshandhavingsdoeleinden en tot wijziging van de overeenkomst ter uitvoering van het te Schengen gesloten akkoord en Verordeningen (EG) nr. 767/2008 en (EU) nr. 1077/2011 (PB L 327 van 9.12.2017, blz. 20).
5. Europees systeem voor reisinformatie en -autorisatie
a)
Verordening (EU) 2018/1240 van het Europees Parlement en de Raad van 12 september 2018 tot oprichting van een Europees reisinformatie- en -autorisatiesysteem (Etias) en tot wijziging van de Verordeningen (EU) nr. 1077/2011, (EU) nr. 515/2014, (EU) 2016/399, (EU) 2016/1624 en (EU) 2017/2226 (PB L 236 van 19.9.2018, blz. 1)
b)
Verordening (EU) 2018/1241 van het Europees Parlement en de Raad van 12 september 2018 tot wijziging van Verordening (EU) 2016/794 met het oog op de oprichting van een Europees reisinformatie- en -autorisatiesysteem (Etias) (PB L 236 van 19.9.2018, blz. 72)
6. Europees Strafregisterinformatiesysteem over onderdanen van derde landen en staatlozen
```

### eu-ai-act-regulation-2024-1689 p-d714be66addf8037ce7cd502 (cited by lk-92346f8a-494a-4f5c-b839-c852bed74310, lk-a38b25f5-efc7-48ca-afc5-da93f6a9dafc)

```text
Verordening (EU) 2019/816 van het Europees Parlement en de Raad van 17 april 2019 tot invoering van een gecentraliseerd systeem voor de vaststelling welke lidstaten over informatie beschikken inzake veroordelingen van onderdanen van derde landen en staatlozen (Ecris-TCN) ter aanvulling van het Europees Strafregisterinformatiesysteem en tot wijziging van Verordening (EU) 2018/1726 (PB L 135 van 22.5.2019, blz. 1)
7. Interoperabiliteit
a)
Verordening (EU) 2019/817 van het Europees Parlement en de Raad van 20 mei 2019 tot vaststelling van een kader voor interoperabiliteit tussen de Unie-informatiesystemen op het gebied van grenzen en visa en tot wijziging van Verordeningen (EG) nr. 767/2008, (EU) 2016/399, (EU) 2017/2226, (EU) 2018/1240, (EU) 2018/1726 en (EU) 2018/1861 van het Europees Parlement en de Raad, Beschikking 2004/512/EG van de Raad en Besluit 2008/633/JBZ van de Raad (PB L 135 van 22.5.2019, blz. 27)
b)
Verordening (EU) 2019/818 van het Europees Parlement en de Raad van 20 mei 2019 tot vaststelling van een kader voor interoperabiliteit tussen de Unie-informatiesystemen op het gebied van politiële en justitiële samenwerking, asiel en migratie en tot wijziging van Verordeningen (EU) 2018/1726, (EU) 2018/1862 en (EU) 2019/816 (PB L 135 van 22.5.2019, blz. 85)
BIJLAGE XI
Technische documentatie als bedoeld in artikel 53, lid 1, punt a) — technische documentatie voor aanbieders van AI-modellen voor algemene doeleinden
Afdeling 1
Informatie die moet worden verstrekt door alle aanbieders van AI-modellen voor algemene doeleinden
De technische documentatie als bedoeld in artikel 53, lid 1, punt a), bevat ten minste de volgende informatie, naargelang van de omvang en het risicoprofiel van het model:
1.
Een algemene beschrijving van het AI-model voor algemene doeleinden, met daarin:
a)
de taken die het model moet uitvoeren en het type en de aard van AI-systemen waarin het kan worden geïntegreerd;
b)
de „acceptable use policies” die van toepassing zijn;
c)
de releasedatum en de wijze van verspreiding;
d)
```

### eu-ai-act-regulation-2024-1689 p-47f0e78385e71ef57f9f7f98 (cited by lk-92346f8a-494a-4f5c-b839-c852bed74310, lk-a38b25f5-efc7-48ca-afc5-da93f6a9dafc)

```text
de architectuur en het aantal parameters;
e)
de modaliteit (bv. tekst, afbeelding) en het formaat van de input en output;
f)
de licentie.
2.
Een gedetailleerde beschrijving van de elementen van het in punt 1 bedoelde model en relevante informatie over het ontwikkelingsproces, met inbegrip van de volgende elementen:
a)
de technische middelen (bv. gebruiksinstructies, infrastructuur, instrumenten) die nodig zijn voor de integratie van het AI-model voor algemene doeleinden in AI-systemen;
b)
de specificaties van het ontwerp van het model en het trainingsproces, met inbegrip van trainingsmethoden en -technieken, de belangrijkste ontwerpkeuzes, met inbegrip van de motivering en de gemaakte aannames; voor welke optimalisatie het model is ontworpen en de relevantie van de verschillende parameters, naargelang van het geval;
c)
informatie over de data die zijn gebruikt voor training, tests en validatie, indien van toepassing, met inbegrip van het type en de herkomst van de data en curatiemethoden (bv. schoonmaken, filteren enz.), het aantal datapunten, hun bereik en belangrijkste kenmerken; de wijze waarop de data zijn verkregen en geselecteerd, alsmede alle andere maatregelen om de ongeschiktheid van databronnen te detecteren, en methoden voor het opsporen van identificeerbare vooroordelen, indien van toepassing;
d)
de rekenhulpmiddelen die zijn gebruikt om het model te trainen (bv. aantal zwevendekommabewerkingen), de duur en andere relevante bijzonderheden over de training;
e)
bekend of geraamd energieverbruik van het model.
Met betrekking tot punt e) kan, indien het energieverbruik van het model onbekend is, het energieverbruik gebaseerd zijn op informatie over de gebruikte rekenhulpmiddelen.
Afdeling 2
Aanvullende informatie die moet worden verstrekt door aanbieders van AI-modellen met een systeemrisico
```

### eu-ai-act-regulation-2024-1689 p-74199e71b2caadf1a501b3ea (context by lk-a38b25f5-efc7-48ca-afc5-da93f6a9dafc)

```text
1. Een gedetailleerde beschrijving van de evaluatiestrategieën, met inbegrip van evaluatieresultaten, op basis van beschikbare openbare evaluatieprotocollen en -instrumenten of andere evaluatiemethoden. De evaluatiestrategieën omvatten evaluatiecriteria, maatstaven en de methoden voor het in kaart brengen van beperkingen.
2. Indien van toepassing, een gedetailleerde beschrijving van de maatregelen die zijn genomen met het oog op het uitvoeren van interne en/of externe tests gericht op het ontdekken van kwetsbaarheden (bv. red teaming), modelaanpassingen, inclusief afstemming en verfijning.
3. Indien van toepassing, een gedetailleerde beschrijving van de systeemarchitectuur met een toelichting bij hoe softwarecomponenten op elkaar voortbouwen of elkaar informatie aanleveren en hoe de integratie in de algemene verwerking plaatsvindt.
BIJLAGE XII
Transparantie-informatie als bedoeld in artikel 53, lid 1, punt b) — technische documentatie voor aanbieders van AI-modellen voor algemene doeleinden aan aanbieders verder in de AI-waardeketen die het model in hun AI-systeem integreren
De in artikel 53, lid 1, punt b), bedoelde informatie omvat ten minste de volgende elementen:
1.
Een algemene beschrijving van het AI-model voor algemene doeleinden, met daarin:
a)
de taken die het model moet uitvoeren en het type en de aard van AI-systemen waarin het kan worden geïntegreerd;
b)
de „acceptable use policies” die van toepassing zijn;
c)
de releasedatum en de wijze van verspreiding;
d)
hoe het model interageert of kan worden gebruikt om te interageren met hardware of software die geen deel uitmaakt van het model zelf, indien van toepassing;
e)
de versies van relevante software met betrekking tot het gebruik van het AI-model voor algemene doeleinden, indien van toepassing;
f)
de architectuur en het aantal parameters;
```

### eu-ai-act-regulation-2024-1689 p-c42d369d75b4270dc83e11bf (context by lk-b87a07ef-9814-4a88-bd18-a1f171080457)

```text
Artikel 90
Waarschuwingen voor systeemrisico’s door het wetenschappelijk panel
1.
Het wetenschappelijk panel kan het AI-bureau een gekwalificeerde waarschuwing geven indien het redenen heeft om te vermoeden dat:
a)
een AI-model voor algemene doeleinden een concreet aanwijsbaar risico op Unieniveau vormt, of
b)
een AI-model voor algemene doeleinden aan de in artikel 51 bedoelde voorwaarden beantwoordt.
2.
Naar aanleiding van een dergelijke gekwalificeerde waarschuwing kan de Commissie via het AI-Bureau, na de AI-board in kennis gesteld te hebben, de in deze afdeling vastgelegde bevoegdheden uitoefenen om de aangelegenheid te beoordelen. Het AI-bureau stelt de AI-board in kennis van elke maatregel overeenkomstig de artikelen 91 tot en met 94.
3.
Gekwalificeerde waarschuwingen moeten terdege worden gemotiveerd en ten minste het volgende vermelden of bevatten:
a)
het contactpunt van de aanbieder van het betrokken AI-model voor algemene doeleinden dat een systeemrisico vormt;
b)
een beschrijving van de relevante feiten en de redenen voor de waarschuwing door het wetenschappelijk panel;
c)
alle overige informatie die het wetenschappelijk panel relevant acht, in voorkomend geval ook op eigen initiatief verzamelde informatie.
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-d6ba60ad-32cb-49ed-9001-e56283dc1a24)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-d6ba60ad-32cb-49ed-9001-e56283dc1a24)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-d6ba60ad-32cb-49ed-9001-e56283dc1a24)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

