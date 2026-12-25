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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95

- inputSha256: `bad446d05e18560641eeb6c6a7c205fdaa3a4fa2d7f873e8e54a8d4782b17df3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95","kind":"obligation","title":"Appointment of an EPB reporter before works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan."}],"actor":{"text":"Person responsible for the EPB declaration.","evidenceIds":["e1"]},"action":{"text":"Appoint an EPB reporter.","evidenceIds":["e1"]},"conditions":[{"text":"Works and acts on buildings subject to EPB requirements under article 11.1.1 §1.","evidenceIds":["e1"]}],"timing":[{"text":"Before the start of works and acts.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §1; verify responsibility under article 11.1.9 and reporter eligibility.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-03-30","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1.6/1 of the Energy Decree. Art. 12 of the decree of 17 February 2017, in force on 30 March 2017, only added sentences to § 1, second paragraph. The duty to appoint a reporter before the works start (§ 1, first paragraph) is therefore probably older; the article was inserted by the decree of 18 November 2011, which is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6ec2968b-65c2-48f0-aae2-1219cef529b5

- inputSha256: `6564e47c5e788ef15c44447214d8cae2d486a371e84eede409df23474222ff74`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (context), flemish-energy-decree-2009/p-74bb3e2d66fbee3a79abea19 (cited), flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context), be-2023047706-gazette-article/p-3218be5ea79099d3f2baee74 (context), be-2023047706-gazette-article/p-666d38055052761c8a2a3cc3 (cited), be-2023047706-gazette-article/p-3f518556dd1a1d8a00f16636 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ec2968b-65c2-48f0-aae2-1219cef529b5","kind":"deadline","title":"Historical direct line or pipeline authorisation lapse","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-74bb3e2d66fbee3a79abea19","versionId":"1490043","versionStart":"2023-12-17","quote":"In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding."},{"id":"e2","sourceId":"be-2023047706-gazette-article","passageId":"p-666d38055052761c8a2a3cc3","quote":"vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding"}],"actor":{"text":"Holder of direct line or pipeline authorisation","evidenceIds":["e1"]},"action":{"text":"Authorisation granted under article 4.5.1 §2 before effective date of this article lapses if direct line or pipeline has not entered service within specified period.","evidenceIds":["e1"]},"conditions":[{"text":"Authorisation granted before effective date of article 15.3.5/7.","evidenceIds":["e1"]}],"timing":[{"text":"Five years after article enters into force.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/7. Verify article effective date and actual commissioning; do not calculate absolute date without verification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2"],"note":"Start of art. 15.3.5/7 of the Energy Decree in the wording quoted, as replaced by art. 43 of the decree of 10 November 2023, published on 7 December 2023. The same decree (art. 17) added the seventh paragraph of art. 4.5.1, § 2, from which it derogates, so an earlier start is not possible. The date is the one the Codex shows. If \"this article\" means the article as replaced, the five years end on 17 December 2028."},"applicationUntil":{"status":"UNKNOWN","note":"The article shows no end date in the archive, but it only covers authorisations from before its start and has no further effect once the five-year period has passed, by calculation on 17 December 2028."},"verifiedOn":"2026-12-25"}}
```

## lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31

- inputSha256: `a2ef9cc63c203ed068b0d4223beb46647bfbe5b94938c093ccd3e8bb80fad130`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8caef36f5df1841a36a278a5 (context), flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (cited), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31","kind":"financial","title":"Renewable electricity minimum support certificate transfer conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie."}],"actor":{"text":"Network operator and renewable electricity producer","evidenceIds":["e1","e2","e3"]},"action":{"text":"On producer request grant minimum support for eligible renewable production connected to operator network or coupled closed distribution network against transfer of corresponding green certificates.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Certificate transferable only once; no support for certificate not acceptable under article 7.1.10 or with less than twelve months validity at offer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.6 of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. Support on the producer's request against transfer of certificates probably existed before in an earlier wording. Art. 7.1.10, which decides whether a certificate can be accepted, is only referred to; its present version ends on 31 October 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of art. 7.1.6 shows no end date. Art. 7.1.10, to which it refers, has a new archived version from 1 November 2027; its effect on this rule was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-73373899-6b59-43b0-b146-47bf46d465cb

- inputSha256: `7f1c2ecab0e9d7435caed698fa49d024b4fdba809706c00c42bd9bfa3c26de4c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a81f547cec85b2756faee42a (context), flemish-energy-decree-2009/p-c96cd18ad70f2245bfbbbdc9 (cited), flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73373899-6b59-43b0-b146-47bf46d465cb","kind":"financial","title":"VEKA fine for inaccurate project-specific banding factor information","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c96cd18ad70f2245bfbbbdc9","versionId":"1462769","versionStart":"2023-01-08","quote":"§3. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten, niet consistent of niet in overeenstemming met de realiteit is, en die een correcte berekening van een projectspecifieke bandingfactor zoals bedoeld in artikel 7.1.4/1., § 1, tweede lid, in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c96cd18ad70f2245bfbbbdc9","versionId":"1462769","versionStart":"2023-01-08","quote":"Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend."}],"actor":{"text":"VEKA and production installation owner or designated person","evidenceIds":["e1","e2"]},"action":{"text":"VEKA may impose fine where requested inconsistent or unrealistic information prevents correct calculation of project-specific banding factor; existing factor lapses and is recalculated where appropriate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Conditions under article 13.4.2/1 §3.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Fine 100% to 130% of wrongly received support; support calculated as wrongly awarded certificate count multiplied by banding divisor.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.2/1 §3. Verify referenced calculation and enforcement provisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-08","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.2/1 of the Energy Decree, which holds the fine of § 3 and the lapse of the banding factor. The date is the one the Codex shows; the act that made this version is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-751591f6-c194-4360-91d9-d0f6760f6706

- inputSha256: `4cb178398d9c9bba147e7494196f15439bfcf0b618ed8f90f35b949f1c4553cb`
- dependencyDigests: `{"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d": "5b7f6c8c846cece78d5952a7d09aacb65fafbb1b1d2b91c7674dc43aa3a92f03"}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-751591f6-c194-4360-91d9-d0f6760f6706","kind":"exception","title":"Energiedecreet art. 11.2/2.1, § 1 (version from 1 September 2026): no obligation under the first paragraph arises on an expropriation handled by the federal committee for the purchase of immovable property or by the service competent for real-estate transactions within the Vlaamse Belastingdienst","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."}],"actor":{"text":"Parties to an expropriation handled by the federal committee for the purchase of immovable property (federaal comité tot aankoop van onroerende goederen) or by the service competent for real-estate transactions within the Vlaamse Belastingdienst.","evidenceIds":["e1"]},"action":{"text":"No obligation under § 1, first paragraph, arises from that expropriation.","evidenceIds":["e1"]},"conditions":[{"text":"The expropriation is handled by the federal committee for the purchase of immovable property or by the service competent for real-estate transactions within the Vlaamse Belastingdienst.","evidenceIds":["e1"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 1, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","The text names only these two services; an expropriation handled by another authority is not covered by this case, and whether an expropriation would otherwise trigger the first paragraph is not stated. The case is not limited to residential buildings.","LR5 improvement 2026-12-24: split from the compound record lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 11.2/2.1, § 1 with different actors, triggers and consequences; this record states the no-obligation case for expropriation by the named services (§ 1, ninth paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"Atomic successor: the no-obligation case for expropriation by the named services (§ 1, ninth paragraph)"},{"type":"EXCEPTION_TO","target":"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d","evidenceIds":["e1","e2"],"note":"States a case in which there is 'geen verplichting, vermeld in het eerste lid'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 11.2/2.1 of the Energy Decree, § 1, last paragraph on expropriation. The act that made this version is not archived, so a transitional rule for deeds signed before this date was not checked. The article itself was inserted by the decree of 30 October 2020; whether expropriation was already excluded before is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7812c760-17a2-479d-919d-3921be09d27c

- inputSha256: `e227610deeec45d34f435ea88157d64050bc3a2cb5e519dce758707c83a31c2c`
- dependencyDigests: `{"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d": "5b7f6c8c846cece78d5952a7d09aacb65fafbb1b1d2b91c7674dc43aa3a92f03"}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7812c760-17a2-479d-919d-3921be09d27c","kind":"exception","title":"Energiedecreet art. 11.2/2.1, § 1 (version from 1 September 2026): no obligation under the first paragraph arises for a sale, exchange, gift or contribution to a legal person in full ownership of part of the full ownership between natural persons who all already own the one residential building concerned, at least one of whom has and keeps the main residence there","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."}],"actor":{"text":"Natural persons who all already own the one residential building concerned.","evidenceIds":["e1"]},"action":{"text":"No obligation under § 1, first paragraph, arises from the sale, exchange, gift or contribution to a legal person in full ownership of part of the full ownership.","evidenceIds":["e1"]},"conditions":[{"text":"It concerns part of the full ownership of one residential building and takes place between natural persons who all already own that building.","evidenceIds":["e1"]},{"text":"At least one of them has the main residence (hoofdverblijfplaats) in the building and keeps it.","evidenceIds":["e1"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 1, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Residential buildings only; the text does not extend this case to non-residential buildings or units, to legal persons as co-owners, or to the creation or transfer of a building right or long lease.","LR5 improvement 2026-12-24: split from the compound record lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 11.2/2.1, § 1 with different actors, triggers and consequences; this record states the no-obligation case for transfers between existing co-owners of one residential building (§ 1, seventh paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"Atomic successor: the no-obligation case for transfers between existing co-owners of one residential building (§ 1, seventh paragraph)"},{"type":"EXCEPTION_TO","target":"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d","evidenceIds":["e1","e2"],"note":"States a case in which there is 'geen verplichting, vermeld in het eerste lid'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 11.2/2.1 of the Energy Decree, which holds the exception for transfers between people who already own the same home. The act that made this version is not archived, so a transitional rule for deeds signed before this date was not checked. Whether the exception existed before outside divorce or separation is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-789e0dd9-9b48-4409-8c6b-958874cefd6c

- inputSha256: `1a63b4a387f37fb42b916e91988295e64562817c5a9cdec34de9404dc0db6956`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fe9eb14015243bfad0b59f3 (context), flemish-energy-decree-2009/p-3a48d10a537099036346479e (cited), flemish-energy-decree-2009/p-4604fcb2b9680c3277e80445 (context), be-2023047706-gazette-article/p-c58c5847237e06471b869985 (context), be-2023047706-gazette-article/p-956818bc6db8c4f747c37df3 (cited), be-2023047706-gazette-article/p-36ba02aae65ab15322bb8e2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-789e0dd9-9b48-4409-8c6b-958874cefd6c","kind":"prohibition","title":"No gas distribution connection for new buildings with 2025 permit applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a48d10a537099036346479e","versionId":"1490001","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet."},{"id":"e2","sourceId":"be-2023047706-gazette-article","passageId":"p-956818bc6db8c4f747c37df3","quote":"Artikel 9 tot en met 12 treden in werking op 1 januari 2025."}],"actor":{"text":"Gas distribution network operators","evidenceIds":["e1"]},"action":{"text":"Do not provide a connection to the natural gas distribution network for the covered new buildings.","evidenceIds":["e1"]},"conditions":[{"text":"Residential or nonresidential building; environmental permit for urban planning acts concerning new construction applied for from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Article 4.1.16/2. Not a blanket prohibition on all existing gas connections or renovation; verify later amendments and exact permit category.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2"],"note":"Art. 4.1.16/2 of the Energy Decree covers permit applications from 1 January 2025, and its present version starts on the same day (arts. 12 and 46 of the decree of 10 November 2023). Older versions of the article, inserted by the decree of 18 March 2022, are not archived. The rule covers new construction with a permit applied for from this date, not earlier files."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621

- inputSha256: `5c98779773fa6038fa36f51ae5716959bcc29581b63c1c21c613837ee29c3639`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2bf3138f1ca153a8649ff492 (context), flemish-energy-decree-2009/p-7de04c88b2205361fa99bde7 (cited), flemish-energy-decree-2009/p-410487424e33e7e6a818f84c (context), flemish-energy-decree-2010/p-8302dd5647554deab3a18e76 (context), flemish-energy-decree-2010/p-fd302fd2e5a5eb64b350201d (cited), flemish-energy-decree-2010/p-b45b6e1d3b59789b494bab21 (context), flemish-energy-decree-2010/p-31bbefd9eb6a515c60ccf207 (cited), flemish-energy-decree-2010/p-886525db1ce0b948e017af1e (context), flemish-energy-decree-2009/p-46f27aca43fbfd18d9887c1a (context), flemish-energy-decree-2009/p-577ab7366011133eb893b27a (cited), flemish-energy-decree-2009/p-8c3b84d70d2e7b3a5a8ffce2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621","kind":"amendment","title":"Repeal of predecessor Flemish energy and EPB legislation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"De volgende regelingen worden opgeheven :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-fd302fd2e5a5eb64b350201d","versionId":"1162426","versionStart":"2011-01-01","quote":"Het Energiedecreet van 8 mei 2009, behoudens titel XIV en artikel 15.2.1, 1°, treedt in werking."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-31bbefd9eb6a515c60ccf207","versionId":"1162428","versionStart":"2011-01-01","quote":"Dit besluit, behoudens artikel 10.1.2 en artikel 10.1.6 waarvan de datum van inwerkingtreding wordt bepaald door de minister, treedt in werking op 1 januari 2011."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-577ab7366011133eb893b27a","versionId":"1136056","versionStart":"2011-01-01","quote":"De Vlaamse Regering bepaalt de datum waarop de verschillende bepalingen van dit decreet in werking treden."}],"actor":{"text":"Flemish legislature","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Repeal the listed predecessor electricity, gas, energy-efficiency, regulator and EPB enactments (points 2° to 6°). Point 1° also repeals the law of 10 March 1925 on electricity supply, limited to Flemish energy competences, but that point was excluded from commencement and its entry into force is UNKNOWN (see timing).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"timing":[{"text":"The Flemish Government sets the date on which the different provisions of the Energy Decree enter into force (Energy Decree art. 15.3.8).","evidenceIds":["e10"]},{"text":"Energiebesluit of 19 November 2010 art. 12.4.1 brings the Energy Decree of 8 May 2009 into force except title XIV and art. 15.2.1, 1°; under its art. 12.4.3 that besluit enters into force on 1 January 2011 (except its arts. 10.1.2 and 10.1.6). The repeals in points 2° to 6° therefore apply from 1 January 2011.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},{"text":"The repeal of the law of 10 March 1925 in point 1° was excluded from that commencement. No archived Flemish Government decision bringing art. 15.2.1, 1° into force was found, so whether that repeal is in force is UNKNOWN.","evidenceIds":["e2","e8","e10"]}],"limitations":["Article 15.2.1. Verify commencement and surviving transitional provisions before excluding a historical source.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","LR5 improvement 2026-12-24: commencement added from Energy Decree art. 15.3.8 and Energiebesluit 2010 arts. 12.4.1 and 12.4.3. Points 2° to 6° apply from 1 January 2011. Point 1° (law of 10 March 1925) was excluded from commencement and its entry into force is UNKNOWN; no later commencement decision is archived. The Codex note on art. 15.2.1 says the same but is a publisher note, not law."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e8","e9","e10"],"note":"Start of the repeals in points 2° to 6° of art. 15.2.1 of the Energy Decree. Art. 12.4.1 of the Energiebesluit of 19 November 2010 brings the decree into force, and art. 12.4.3 sets 1 January 2011. The date does not cover point 1° (law of 10 March 1925): art. 12.4.1 excludes it, and no decision that starts it is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"A repeal has no end date; no later act reviving the repealed decrees was checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6

- inputSha256: `3201b568ec0d4284257f94b826ee94bbfe4d66d6d074c219ef489bb774596325`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6","kind":"reference","title":"Delegated EPB exemptions for heritage and other buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"5° voor industriële gebouwen of werkplaatsen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May allow exemptions or derogations from EPB requirements for specified categories, including qualifying protected heritage, religious buildings, work not requiring architect involvement, technically/functionally/economically infeasible compliance, and industrial buildings or workshops.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Heritage category requires unacceptable alteration of character or appearance by application of particular EPB requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If the Government grants an exemption for works not requiring an architect (point 3), the EPB requirements of article 11.1.1, § 2, still apply.","evidenceIds":["e4","e7"]}],"limitations":["Article 11.1.4 points 1–5 only; other categories in the article are not addressed here. Delegated power, not automatic exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1.4 of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. A narrower or differently worded list applied before: in 2017 point 5° read \"industriegebouwen of werkplaatsen\" (art. 10 of the decree of 17 February 2017), now \"industriële gebouwen of werkplaatsen\". It is a power of the Government; the exemptions themselves start with the implementing rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-81fca9fa-cd51-47f3-8701-f517d298266f

- inputSha256: `36ab73189ab7a520099d7fc12ce33d68bbaf675b66f4462ddee611d0fe260f02`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context), flemish-energy-decree-2009/p-e87bc297833f92af433a859a (cited), flemish-energy-decree-2009/p-b5f68aff93354ee2e9f6b619 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81fca9fa-cd51-47f3-8701-f517d298266f","kind":"reference","title":"EPB declarant construction-element insulation deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"1.1.1. Afwijking op het vlak van de thermische isolatie van de constructie-elementen"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als de in de EPB-aangifte opgegeven warmtedoorgangscoëfficiënt van een constructie-element de maximaal toegestane waarde overschrijdt, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"(Uaangifte – Ueis)Aaangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Ueis de maximaal toegestande waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als de in de EPB-aangifte opgegeven warmteweerstand van een constructie-element kleiner is dan de minimaal toegestane waarde, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"(1/Raangifte – 1/Reis)Aaangifte"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Reis de minimaal toegestane waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden en gemeenschappelijke delen bevat, de boete van een constructie-element dat behoort tot een gemeenschappelijk deel gelijk verdeeld over de verschillende EPB-eenheden."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Determine thermal-insulation deviation in W/K for a construction element using excess declared U-value over permitted value multiplied by declared area, or difference of reciprocal declared and required R-values multiplied by declared area when resistance below minimum.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applicable EPB requirement and permitted exceptions; declared U exceeds allowed maximum or declared R below required minimum.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"For buildings with multiple EPB units and common parts, fine for a common-part construction element is divided equally among EPB units.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Annex part 1 section 1.1.1; deviation is not the final monetary fine.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of the annex, part 1, to the Energy Decree. The decree of 10 November 2023 (art. 45) changed other points of the annex, not point 1.1.1, so the formula and the split over EPB units are probably older. Since when they read like this is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252

- inputSha256: `400089cfd64df1aec5faa15cdc5b7767f7a9f112c99299414fc648cd3cb3b197`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context), be-2017011332-gazette-article/p-37f4d1dc68d92338228fde8f (context), be-2017011332-gazette-article/p-65c55aa0bc3a25c783154f77 (cited), be-2017011332-gazette-article/p-ef5509d984e411dc1f189218 (context), be-2017011332-gazette-article/p-0eb3db9114c1e07366b4e30d (context), be-2017011332-gazette-article/p-96fc77e19ad813c9bbc3b5af (cited), be-2017011332-gazette-article/p-35ddd9a4590840cb41da50d1 (context), be-2017011332-gazette-article/p-62092dc30607b4485fdc9a23 (context), be-2017011332-gazette-article/p-d585148ae49f7f284f987a81 (cited), be-2017011332-gazette-article/p-d4d2ef7d8d477e7d7e42c63b (context), be-2017011332-gazette-article/p-eb735dff3d0219c2414ba433 (cited), be-2017011332-gazette-article/p-b1f22e851910b1ac07d54643 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252","kind":"prohibition","title":"EPB reporter independence from contracting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten."},{"id":"e4","sourceId":"be-2017011332-gazette-article","passageId":"p-65c55aa0bc3a25c783154f77","quote":"\"De functie van verslaggever is onverenigbaar met het beroep van aannemer."},{"id":"e5","sourceId":"be-2017011332-gazette-article","passageId":"p-96fc77e19ad813c9bbc3b5af","quote":"beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen"},{"id":"e6","sourceId":"be-2017011332-gazette-article","passageId":"p-d585148ae49f7f284f987a81","quote":"Dit decreet treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e7","sourceId":"be-2017011332-gazette-article","passageId":"p-eb735dff3d0219c2414ba433","quote":"Inhoudstafel van 30 maart 2017"}],"actor":{"text":"EPB reporter.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Perform duties independently; do not combine the reporter role with contracting or a mandate, function or activity in the service of a contracting company, directly or indirectly.","evidenceIds":["e1","e2","e3"]},"limitations":["Article 11.1.6/1 §1; no determination of particular employment or ownership relationships.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-01","evidenceIds":["e2","e3","e4","e5","e6","e7"],"note":"First day on which the ban applied without exception. Art. 12 of the decree of 17 February 2017 added the ban on combining the reporter role with contracting to art. 11.1.6/1, § 1 of the Energy Decree, in force on publication, 30 March 2017 (art. 31). By art. 28 reporters had until 30 June 2017 to give up mandates, posts or activities that the ban does not allow. For reporters without such a post the ban applied from 30 March 2017. The duty to work independently is not changed by that decree and is probably older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93968a4f-9fc2-4e7f-81f5-0ab672484756

- inputSha256: `43ac2e8f31e2eac698410f816d24fcf8183a91f6ea376dfb921356ae0f47665a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-44d9a3176b968a432c400784 (context), flemish-energy-decree-2009/p-4c7d0d511f59456591a5afdf (cited), flemish-energy-decree-2009/p-293c5ad3ea4ae948ff32270f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93968a4f-9fc2-4e7f-81f5-0ab672484756","kind":"obligation","title":"Energy Decree art. 13.1.2, § 3, second paragraph: the Flemish Utilities Regulator uses data and information obtained under § 1 and § 2 only to exercise its tasks and powers under arts. 6 to 12 of the decree of 19 April 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4c7d0d511f59456591a5afdf","versionId":"1540865","versionStart":"2026-03-21","quote":"Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."}],"actor":{"text":"The Flemish Utilities Regulator (Vlaamse Nutsregulator).","evidenceIds":["e1"]},"action":{"text":"Uses data and information obtained under art. 13.1.2, § 1 (information requests) and § 2 (on-site supervision) only to exercise its tasks and powers under arts. 6 to 12 of the decree of 19 April 2024 on the operationalisation of a Flemish Utilities Regulator.","evidenceIds":["e1"]},"limitations":["Split in LR5 from lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d; passage: p-4c7d0d511f59456591a5afdf.","Text read in the archived Codex Vlaanderen consolidation of the Energy Decree (flemish-energy-decree-2009); no authentic Belgian Official Gazette publication was read. No later version of the quoted articles is archived. Art. 13.1.2 version 1540865 (from 21 March 2026). Arts. 6 to 12 of the decree of 19 April 2024 were not read; what they cover stays unknown.","Relevance to Flie: indirect; it limits the use of data a construction company in a listed energy role gives the regulator, and imposes no duty on it.","LR5 improvement 2026-12-24: split from the compound record lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d, which initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83) found joined the addressees' duties with this purpose limit on the regulator itself. Quotation re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d","evidenceIds":["e1"],"note":"Atomic successor: art. 13.1.2, § 3, second paragraph (purpose limit on the regulator)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 13.1.2 of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. The sentence refers to arts. 6 to 12 of the decree of 19 April 2024 on the Vlaamse Nutsregulator, so it cannot be older than that decree; a version between 2024 and this date may have held the same words."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93e64d05-e69e-4eab-bc84-10c85051a9be

- inputSha256: `b2a575932f2c51a10f9afe57ec626ad7c5019dc2d8082b26e5f39ef15e908fca`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (context), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (cited), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (cited), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (context), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (cited), flemish-energy-decree-2009/p-3de825b086e947dd67c7336a (context), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (cited), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (cited), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93e64d05-e69e-4eab-bc84-10c85051a9be","kind":"financial","title":"Missing valid EPC sanctions and repeated compliance deadlines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-60fe4db55083fa2bcfd7bdaf","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-60fe4db55083fa2bcfd7bdaf","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-60fe4db55083fa2bcfd7bdaf","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-11dcd52568b9b8585b8b35a9","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief."}],"actor":{"text":"Owner or user required to possess a valid EPC.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.10(2) requires a fine of EUR 500–5,000 when a required valid EPC is absent after hearing or proper summons. VEKA may set a new compliance deadline; continued default triggers renewed fines in the same range and new deadlines until compliance.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The owner or user must be required to hold an energy performance certificate under art. 11.2.1, § 1, first paragraph. That provision only empowers the Flemish Government to impose the duty on owners, holders of a real right or users; whether and for which buildings the duty exists follows from the implementing rules, which are not stated here. § 2 names only the owner or user as the person fined.","evidenceIds":["e1","e4"]},{"text":"The owner or user was heard or duly summoned before the fine is imposed.","evidenceIds":["e1"]}],"exceptions":[{"text":"Non-cumulation: the § 3 fine (no valid certificate transferred to the buyer or made available to the tenant or real-right holder) cannot be combined with the § 2 fine; the § 3/1 fine (advertising data) cannot, for the owner or user, be combined with the § 2 or § 3 fine; the § 3/1/1 fine (minimum energy label) cannot be combined with the § 2 fine or with art. 13.4.9/1. The text does not say which fine applies when both could.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Procedure (§ 4 applies art. 13.4.8 correspondingly): the fine is notified by registered mail with the reasons; the person may send counter-arguments to VEKA by registered mail within thirty days of that notification, after which the decision is final. VEKA may revoke the decision or adjust the amount if the counter-arguments are well-founded, with a new notification within thirty days of receiving them.","evidenceIds":["e8","e9"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","LR5 improvement 2026-12-24: after the GPT-6.2 review chatgpt-p1-011-20261212 (package lp-2a1eca15a3c4284dfb298763) and the Opus reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ade25fb89094ce3583c34134), the predicate duty under art. 11.2.1, § 1 and the hearing are stated as conditions, the non-cumulation rules of §§ 3, 3/1 and 3/1/1 as an exception, and the § 4 procedure (art. 13.4.8 counter-arguments) as timing. Quotations re-checked against the archived text.","Art. 13.4.8, which § 4 applies, also sets payment within sixty days of the notification with possible deferral (see lk-0b7217f0-81d4-4656-8ca6-4361c905c44c), enforcement by writ (dwangbevel) and a five-year limitation period for the claim; these are not stated as claims here.","This is an administrative fine imposed by VEKA, not a criminal fine, so Criminal Code art. 78 does not apply. The building types and certificate types for which a certificate is required (Energiebesluit) were not read for this record. The fine targets the owner or user, not a contractor or energy expert as such (the expert's fines are in § 1, lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a).","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen versions of arts. 11.2.1, 13.4.8 and 13.4.10 of the Energy Decree, which all start on this day. The date is the one the Codex shows; the act that made this version is not archived. Parts are older: art. 38 of the decree of 10 November 2023 already inserted the fine of § 3/1/1 and its ban on combined fines. Which buildings need a certificate, and from when, follows from the Energiebesluit."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144

- inputSha256: `c707e3c3cb3d118e2a00609459d1b47f52df2a08518abd55cbf352673fd82b88`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b5893fc3b2254fd03d09a5c2 (context), flemish-energy-decree-2009/p-375cd6f67c1d59845623ff15 (cited), flemish-energy-decree-2009/p-20805244c5a07ee3722284c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144","kind":"financial","title":"Network disturbance damage compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-375cd6f67c1d59845623ff15","versionId":"1230881","versionStart":"2015-01-01","quote":"De netbeheerder is de netgebruiker die aangesloten is op zijn net in overeenstemming met de wettelijke bepalingen vergoeding verschuldigd van de schade die de netgebruiker leed als gevolg van een storing, behoudens andersluidende contractuele bepalingen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-375cd6f67c1d59845623ff15","versionId":"1230881","versionStart":"2015-01-01","quote":"De vergoeding kan echter niet meer bedragen dan 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-375cd6f67c1d59845623ff15","versionId":"1230881","versionStart":"2015-01-01","quote":"De netbeheerder wordt in overeenstemming met de wettelijke bepalingen in de rechten van de netgebruiker gesteld ten opzichte van de veroorzaker van de storing, voor de door hem betaalde vergoeding met toepassing van dit artikel."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Compensate damage suffered by a legally connected network user due to a disturbance, subject to contractual derogation and the aggregate incident cap; acquire the user's rights against the party causing the disturbance for compensation paid.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Network user connected in accordance with statutory provisions; damage resulting from disturbance.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Contrary contractual provisions may apply. The stated incident cap does not apply to personal injury.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"EUR 2 million aggregate per incident; proportional reduction if aggregate claims exceed the cap.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.11/1. Read with other liability provisions; verify applicable version and contractual terms.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 4.1.11/1 of the Energy Decree, the only version in the archive. The date is the one the Codex shows; the act that made this version is not archived. The general rules of art. 4.1.11/2, with the same cap of 2,000,000 euro, are quoted in another record and have a later version."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99

- inputSha256: `bd75d64e6bccf4601a417f7e30809b31efb308355a9432bf2007dc5096b213be`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context), flemish-energy-decree-2009/p-e87bc297833f92af433a859a (cited), flemish-energy-decree-2009/p-b5f68aff93354ee2e9f6b619 (cited), flemish-energy-decree-2009/p-359f385f40dd028264388649 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99","kind":"reference","title":"EPB declarant K-level deviation and allocation between units","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"1.1.2 Afwijking op het vlak van de globale thermische isolatie (K-peil)"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het K-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"0.01(Kaangifte-Keis)AT,aangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Keis de maximaal toegestane waarde van het K-peil voor de betreffende bestemming;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"At, aangifte de in de EPB-aangifte vermelde warmteverliesoppervlakte die hoort bij het betreffende K-peil, in m2"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte van elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K-peilvolume, uitgedrukt in W/K, als volgt bepaald :"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"0.01(Kaangifte - Keis)AT, aangifte*AT,EPB-eenheid / (AT,aangifte - AT,GD)"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de maximaal toegestane waarde van het K-peil voor het betreffende K-peilvolume;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2;\";"}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},"action":{"text":"Calculate declared K-level excess in W/K using 0.01 times difference between declared and maximum K-level times declared heat-loss area; for multiple eligible units in same K-level volume allocate pro rata to heat-loss areas excluding common parts as specified.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},"conditions":[{"text":"EPB declaration indicates noncompliance with K-level requirement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"Multi-unit allocation excludes adjacent unheated rooms and common parts as specified; sum of effective individual fines equals total fine.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Annex part 1 section 1.1.2; check area definitions and original formula typography.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of the annex, part 1, to the Energy Decree. The decree of 10 November 2023 (art. 45) changed other points of the annex, not point 1.1.2 on the K-level. The K-level formula and the split over the units of one volume are probably older, but no earlier text of the annex is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95, lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95, lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95, lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (context by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-74bb3e2d66fbee3a79abea19 (cited by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding.
```

### flemish-energy-decree-2009 p-dfeb62cf8896024d4cdb35d9 (context by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5, lk-81fca9fa-cd51-47f3-8701-f517d298266f, lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.
```

### be-2023047706-gazette-article p-3218be5ea79099d3f2baee74 (context by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
Art. 42. In hetzelfde decreet wordt aan afdeling IX, toegevoegd bij artikel 41, een artikel 13.4.16 toegevoegd, dat luidt als volgt:
"Art. 13.4.16. Als het VEKA vaststelt dat in strijd met artikel 12.3.2 de daarin vermelde gegevens niet of niet waarheidsgetrouw publiek beschikbaar zijn gesteld, kan het VEKA de publieke organisatie aanmanen om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de publieke organisatie in gebreke blijft als de termijn, vermeld in het eerste lid, is verstreken, kan het VEKA de publieke organisatie een administratieve geldboete opleggen die niet lager dan 250 euro en niet hoger dan 20.000 euro is. Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd.
Als de publieke organisatie in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA de publieke organisatie een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 25 euro per kalenderdag dat de termijn, vermeld in het tweede lid, wordt overschreden.".
```

### be-2023047706-gazette-article p-666d38055052761c8a2a3cc3 (cited by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
Art. 43. Artikel 15.3.5/7 van hetzelfde decreet, ingevoegd bij het decreet van 27 november 2015 en vervangen bij het decreet van 16 november 2018, wordt vervangen door wat volgt:
"Art. 15.3.5/7. In afwijking van artikel 4.5.1, § 2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, § 2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding.".
```

### be-2023047706-gazette-article p-3f518556dd1a1d8a00f16636 (context by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
Art. 44. In hetzelfde decreet, het laatst gewijzigd bij het decreet van 14 juli 2023, wordt een artikel 15.3.5/24 ingevoegd, dat luidt als volgt:
"Art. 15.3.5/24. Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.".
```

### flemish-energy-decree-2009 p-8caef36f5df1841a36a278a5 (context by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
Groenestroomcertificaten en warmte-krachtcertificaten worden toegekend door de Vlaamse Nutsregulator op basis van de gegevens die hem daartoe worden overgemaakt door het VEKA, de netbeheerders, de transmissienetbeheerder, de eigenaar van de productie-installatie of diens gemachtigde.
De Vlaamse Regering legt de nadere toepassingsregels en procedures vast met betrekking tot de aanvraag, de toekenning, inclusief de gevallen van de schorsing en intrekking van de uitgifte ervan, van groenestroomcertificaten en warmte-krachtcertificaten, met inbegrip van de gegevensoverdracht, bedoeld in het vorig lid. De Vlaamse Regering zorgt er hierbij voor dat een onderneming in moeilijkheden geen aanvraagdossiers voor het verkrijgen van groenestroomcertificaten of warmtekracht certificaten kan indienen.
```

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (cited by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder.
Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie.
Voor installaties in gebruik genomen vóór 1 januari 2010 bedraagt de minimumsteun :
1° voor zonne-energie : 450 euro per overgedragen certificaat;
2° voor waterkracht, getijden- en golfslagenergie en aardwarmte : 95 euro per overgedragen certificaat;
3° voor windenergie op land en voor organisch-biologische stoffen waarbij al dan niet co-verbranding wordt toegepast, voor de vergisting van organisch-biologische stoffen in stortplaatsen, en voor het organisch-biologisch deel van restafval : 80 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering : 100 euro per overgedragen certificaat.
Voor installaties in gebruik genomen vanaf 1 januari 2010 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun :
1° voor waterkracht, voor getijden- en golfslagenergie, voor aardwarmte, voor windenergie op land, voor vaste of vloeibare biomassa, biomassa-afval en biogas, voor zover deze niet vermeld worden in punt 2° : 90 euro per overgedragen certificaat;
2° voor stortgas, voor biogas uit vergisting van afvalwater(zuiveringsslib) of rioolwaterzuivering(sslib) en voor verbranding van restafval : 60 euro per overgedragen certificaat;
3° voor andere technieken : 60 euro per overgedragen certificaat;
4° voor biogasinstallaties die niet vermeld zijn in punt 2° : 90 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering :
a) wanneer deze installaties in dienst zijn genomen voor 1 januari 2012 : 100 euro per overgedragen certificaat;
b) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en een ecologiepremie kregen toegekend : 100 euro per overgedragen certificaat;
c) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en geen ecologiepremie kregen toegekend : 110 euro per overgedragen certificaat;
5° voor zonne-energie bedraagt de minimumsteun per overgedragen certificaat :
a) voor installaties in gebruik genomen in het jaar 2010 : 350 euro;
b) voor installaties met een piekvermogen van maximaal 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 300 euro;
```

### flemish-energy-decree-2009 p-4b0a5c7d507d2bd49d672551 (context by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 270 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 maart 2012 : 250 euro;
5) voor installaties in gebruik genomen vanaf 1 april 2012 tot en met 30 juni 2012 : 230 euro;
6) voor installaties in gebruik genomen vanaf 1 juli 2012 tot en met 31 juli 2012 : 210 euro;
7) voor installaties in gebruik genomen vanaf 1 augustus 2012 tot en met 31 december 2012 : 90 euro;
c) voor installaties met een piekvermogen van meer dan 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 240 euro;
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 150 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 december 2012 : 90 euro.
Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 93 euro per overgedragen groenestroomcertificaat dat werd toegekend met toepassing van artikel 7.1.1, § 2. Deze minimumsteun geldt ook voor installaties met startdatum voor 1 januari 2013 die groenestroomcertificaten ontvangen met toepassing van artikel 7.1.1, § 1, vierde en vijfde lid, en die reeds minimumsteun ontvingen voor installaties met startdatum voor 1 januari 2013.
Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie.
De verplichting, vermeld in het eerste lid, begint bij de inwerkingstelling van een nieuwe productie-installatie en loopt over een periode van tien jaar. Voor nieuwe en bestaande installaties voor gft-vergisting met nacompostering loopt deze verplichting over een periode van twintig jaar vanaf de inwerkingstelling. In het geval van zonne-energie loopt de verplichting voor installaties die in dienst zijn genomen vanaf 1 januari 2006 tot en met 31 juli 2012 over een periode van twintig jaar. Voor zonne-energie-installaties die in dienst worden genomen vanaf 1 augustus 2012 tot en met 31 december 2012 loopt de verplichting over een periode van tien jaar. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin groenestroomcertificaten worden toegekend.
In afwijking van het achtste lid loopt de verplichting, vermeld in het eerste lid, in de gevallen, vermeld in artikel 7.1.1, § 1, derde lid, tot het einde van de verlenging van de steunperiode.
In afwijking van het achtste lid, kunnen nieuwe productie-installaties die over een omgevingsvergunning moeten beschikken, in aanmerking komen voor de minimumsteun die geldt op het moment dat de omgevingsvergunning of als er voor de exploitatie van de ingedeelde inrichting of activiteit van het project enerzijds en het uitvoeren van de stedenbouwkundige handelingen anderzijds een afzonderlijke omgevingsvergunning werd verleend, de laatste van die vergunningen werd verkregen, op voorwaarde dat na het verlenen van die laatste vergunning de installatie in gebruik wordt genomen binnen de volgende termijn :
1° voor zonne-energie binnen 12 maanden;
2° voor alle andere technologieën binnen 36 maanden.
De Vlaamse Regering kan voor projectcategorieën waarvoor een specifieke onrendabele top wordt bepaald, beslissen om de termijnen, vermeld in het tiende lid, te verlengen.
De Vlaamse Regering kan verdere definities voor toepassing van deze paragraaf vastleggen.
```

### flemish-energy-decree-2009 p-a81f547cec85b2756faee42a (context by lk-73373899-6b59-43b0-b146-47bf46d465cb)

```text
§2. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 7.1.1., artikel 7.1.2, 7.1.3 en 7.1/1.1 informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte toepassing van deze bepalingen van dit decreet in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-c96cd18ad70f2245bfbbbdc9 (cited by lk-73373899-6b59-43b0-b146-47bf46d465cb)

```text
§3. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten, niet consistent of niet in overeenstemming met de realiteit is, en die een correcte berekening van een projectspecifieke bandingfactor zoals bedoeld in artikel 7.1.4/1., § 1, tweede lid, in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-73373899-6b59-43b0-b146-47bf46d465cb)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-751591f6-c194-4360-91d9-d0f6760f6706, lk-7812c760-17a2-479d-919d-3921be09d27c)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-751591f6-c194-4360-91d9-d0f6760f6706, lk-7812c760-17a2-479d-919d-3921be09d27c)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-751591f6-c194-4360-91d9-d0f6760f6706, lk-7812c760-17a2-479d-919d-3921be09d27c)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-2fe9eb14015243bfad0b59f3 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming.
Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning.
De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen.
```

### flemish-energy-decree-2009 p-3a48d10a537099036346479e (cited by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet.
```

### flemish-energy-decree-2009 p-4604fcb2b9680c3277e80445 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen.
```

### be-2023047706-gazette-article p-c58c5847237e06471b869985 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
Art. 45. In de bijlage bij hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° aan punt 1.7 wordt een punt 1.7.11 toegevoegd, dat luidt als volgt:
"1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis - ηinst,aangifte). Af,gross
waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.";
2° aan punt 2.7 wordt een punt 2.7.11 toegevoegd, dat luidt als volgt:
"2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte - ηinst,vaststelling). Af,gross
waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.".
```

### be-2023047706-gazette-article p-956818bc6db8c4f747c37df3 (cited by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
Art. 46. Artikel 9 tot en met 12 treden in werking op 1 januari 2025.
```

### be-2023047706-gazette-article p-36ba02aae65ab15322bb8e2a (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
Artikel 33 treedt in werking op de eerste dag van de zesde maand die volgt op de maand van de bekendmaking van dit decreet in het Belgisch Staatsblad.
Kondigen dit decreet af, bevelen dat het in het Belgisch Staatsblad zal worden bekendgemaakt.
Brussel, 10 november 2023.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
_______
Nota
(1) Zitting 2023-2024
Documenten: - Ontwerp van decreet : 1788 - Nr. 1
- Verslag : 1788 - Nr. 2
- Tekst aangenomen door de plenaire vergadering : 1788 - Nr. 3
Handelingen - Bespreking en aanneming: Vergadering van 8 november 2023.
```

### flemish-energy-decree-2009 p-2bf3138f1ca153a8649ff492 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
In artikel 7 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° § 2 wordt vervangen door wat volgt :
« § 2. Voor wat de ononderbroken toevoer van elektriciteit en aardgas betreft, vermeld in artikel 6.1.1 van het Energiedecreet, geeft de lokale adviescommissie binnen dertig kalenderdagen na ontvangst van het verzoek en na een contradictoir onderzoek dat een antwoord geeft op de vraag of de huishoudelijke afnemer niet in een situatie verkeert waardoor afsluiting onverantwoord zou zijn, een advies over onderstaande gevallen :
a) het verzoek van de netbeheerder om de huishoudelijke afnemer af te sluiten, in de gevallen die vermeld zijn in artikel 6.1.2, § 1, eerste lid, 5°, 6°, 7° en 8°, van het Energiedecreet;
b) het verzoek tot heraansluiting van de huishoudelijke afnemer, na beëindiging van de gevallen, vermeld in artikel 6.1.2, § 1, eerste lid, van het Energiedecreet.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek van de netbeheerder, vermeld in het eerste lid, a), geacht negatief te zijn.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek tot heraansluiting van de huishoudelijke afnemer, vermeld in het eerste lid, b ), geacht positief te zijn. »;
2° in § 4 worden de woorden « of een huishoudelijke aardgasafnemer » geschrapt.
```

### flemish-energy-decree-2009 p-7de04c88b2205361fa99bde7 (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De volgende regelingen worden opgeheven :
1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;
2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;
3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;
4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;
5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;
6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet.
```

### flemish-energy-decree-2009 p-410487424e33e7e6a818f84c (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Voor distributienetbeheerders die minder dan honderd huishoudelijke afnemers hebben, kan de Vlaamse Regering voorzien in uitzonderingen, voor zover daarvoor een technische of financiële noodzaak bestaat.
```

### flemish-energy-decree-2010 p-8302dd5647554deab3a18e76 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
§ 2. De volgende regelingen worden opgeheven voor de bevoegdheden van het Vlaamse Gewest :
1° het koninklijk besluit van 27 augustus 1925 op de elektriciteitsvoorziening - verklaring van openbaar nut, gewijzigd bij het koninklijk besluit van 26 november 1973;
2° het koninklijk besluit van 4 december 1933 tot regeling van het innen der rechten wegens gebruik van het openbaar domein voor elektrische leidingen, gewijzigd bij het koninklijk besluit van 11 december 2001 en het besluit van de Vlaamse Regering van 29 maart 2002;
3° het koninklijk besluit van 15 maart 1966 tot heffing van retributies voor de bezetting van het openbaar of privaat domein van de Staat, de provinciën of de gemeenten door installaties voor gasvervoer door middel van leidingen, gewijzigd bij de koninklijke besluiten van 23 november 1984, 11 december 2001 en het besluit van de Vlaamse Regering van 29 maart 2002;
4° het koninklijk besluit van 26 oktober 1967 betreffende de inrichting en de werking van het Vast-Electrotechnisch Comité en van de vaste afdelingen van dit comité, gewijzigd bij het koninklijk besluit van 27 november 1975;
5° het koninklijk besluit van 26 november 1973 betreffende de wegvergunningen bedoeld bij de wet van 10 maart 1925 op de elektriciteitsvoorziening, gewijzigd bij het koninklijk besluit van 26 juni 1978 en het besluit van de Vlaamse Regering van 29 maart 2002;
6° het koninklijk besluit van 26 november 1973 tot vaststelling van de door de Staat, de provinciën, de gemeenten, de verenigingen van gemeenten en de houders van een concessie van elektriciteitsvoorziening te volgen regelen voor het benutten van een weg die geen deel uitmaakt, naargelang het geval, van hun eigen openbaar domein, van dat van de gemeenten aangesloten bij de vereniging van gemeenten, of dat van de concessieverlenende gemeente of van de gemeenten, aangesloten bij de concessieverlenende vereniging van gemeenten, gewijzigd bij het koninklijk besluit van 26 juni 1978 en het besluit van de Vlaamse Regering van 29 maart 2002;
7° het koninklijk besluit van 10 februari 1983 houdende aanmoedigingsmaatregelen voor het rationeel energieverbruik, gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 1992, 16 juni 1998, 16 april 2004, 15 juli 2005 en 29 mei 2009.
```

### flemish-energy-decree-2010 p-fd302fd2e5a5eb64b350201d (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Het Energiedecreet van 8 mei 2009, behoudens titel XIV en artikel 15.2.1, 1°, treedt in werking.
```

### flemish-energy-decree-2010 p-b45b6e1d3b59789b494bab21 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Dit besluit wordt aangehaald als : het Energiebesluit van 19 november 2010.
```

### flemish-energy-decree-2010 p-31bbefd9eb6a515c60ccf207 (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Dit besluit, behoudens artikel 10.1.2 en artikel 10.1.6 waarvan de datum van inwerkingtreding wordt bepaald door de minister, treedt in werking op 1 januari 2011.
```

### flemish-energy-decree-2010 p-886525db1ce0b948e017af1e (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De Vlaamse minister, bevoegd voor het energiebeleid, is belast met de uitvoering van dit besluit.
```

### flemish-energy-decree-2009 p-46f27aca43fbfd18d9887c1a (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De Vlaamse Regering kan de bepalingen van het Energiedecreet coördineren, met inachtneming van de wijzigingen die daarin uitdrukkelijk of stilzwijgend zijn aangebracht tot aan het tijdstip van de coördinatie.
Te dien einde kan de Vlaamse Regering :
1° de volgorde en de nummering van de te coördineren bepalingen veranderen en in het algemeen de teksten naar de vorm wijzigen;
2° de verwijzingen die voorkomen in de te coördineren bepalingen, met de nieuwe nummering overeenbrengen;
3° zonder afbreuk te doen aan de beginselen die in de te coördineren bepalingen vervat zijn, de redactie ervan wijzigen teneinde ze onderling te doen overeenstemmen en eenheid in de terminologie te brengen;
4° in de bepalingen die niet in de coördinatie worden opgenomen, de verwijzingen naar de gecoördineerde bepalingen aanpassen.
De coördinatie zal het volgende opschrift dragen : « Decreet houdende algemene bepalingen betreffende het energiebeleid, gecoördineerd op [...] ».
```

### flemish-energy-decree-2009 p-577ab7366011133eb893b27a (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De Vlaamse Regering bepaalt de datum waarop de verschillende bepalingen van dit decreet in werking treden.
```

### flemish-energy-decree-2009 p-8c3b84d70d2e7b3a5a8ffce2 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De netbeheerder en zijn werkmaatschappij eerbiedigen de vertrouwelijkheid van alle persoonlijke en commerciële gegevens die ze bij de uitoefening van hun taken verwerven.
De netbeheerder en zijn werkmaatschappij nemen de nodige maatregelen om de toegang tot die gegevens en de verwerking van die gegevens te beperken tot de leden van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder of zijn werkmaatschappij, en de personeelsleden die die gegevens nodig hebben voor de uitoefening van hun taken.
De netbeheerder en zijn werkmaatschappij voorkomen ook dat informatie over hun eigen activiteiten die commercieel voordeel kan opleveren, op discriminerende wijze wordt vrijgegeven.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2009 p-e87bc297833f92af433a859a (cited by lk-81fca9fa-cd51-47f3-8701-f517d298266f, lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Bepaling van de administratieve geldboeten
1. Administratieve geldboeten voor de aangifteplichtige
1.1. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van de thermische isolatie
1.1.1. Afwijking op het vlak van de thermische isolatie van de constructie-elementen
Als de in de EPB-aangifte opgegeven warmtedoorgangscoëfficiënt van een constructie-element de maximaal toegestane waarde overschrijdt, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:
(Uaangifte – Ueis)Aaangifte
Waarin:
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Ueis de maximaal toegestande waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2
Als de in de EPB-aangifte opgegeven warmteweerstand van een constructie-element kleiner is dan de minimaal toegestane waarde, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:
(1/Raangifte – 1/Reis)Aaangifte
Waarin:
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Reis de minimaal toegestane waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden en gemeenschappelijke delen bevat, de boete van een constructie-element dat behoort tot een gemeenschappelijk deel gelijk verdeeld over de verschillende EPB-eenheden.
1.1.2 Afwijking op het vlak van de globale thermische isolatie (K-peil)
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het K-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kaangifte-Keis)AT,aangifte
```

### flemish-energy-decree-2009 p-b5f68aff93354ee2e9f6b619 (cited by lk-81fca9fa-cd51-47f3-8701-f517d298266f, lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Waarin:
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
Keis de maximaal toegestane waarde van het K-peil voor de betreffende bestemming;
At, aangifte de in de EPB-aangifte vermelde warmteverliesoppervlakte die hoort bij het betreffende K-peil, in m2
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte van elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel.
Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K-peilvolume, uitgedrukt in W/K, als volgt bepaald :
0.01(Kaangifte - Keis)AT, aangifte*AT,EPB-eenheid / (AT,aangifte - AT,GD)
waarin :
Kaangifte
de in de EPB-aangifte vermelde waarde van het K-peil;
Keis
de maximaal toegestane waarde van het K-peil voor het betreffende K-peilvolume;
AT, aangifte
de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;
AT,EPB-eenheid
de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;
AT,GD
de in de EPB-aangifte vermelde warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2;";
1.2. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van de globale energetische prestatie
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan één of meerdere eisen i.v.m het E-peil, dan wordt voor elk de overeenkomstige afwijking op het vlak van de globale energetische prestatie, uitgedrukt in MJ/jaar, als volgt bepaald:
```

### be-2017011332-gazette-article p-37f4d1dc68d92338228fde8f (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 11. In artikel 11.1.5 van hetzelfde decreet, gewijzigd bij het decreet van 18 december 2011, worden de volgende wijzigingen aangebracht:
1° aan het tweede lid wordt de volgende zin toegevoegd:
"De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.";
2° tussen het tweede en derde lid wordt een lid ingevoegd, dat luidt als volgt:
"De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.".
```

### be-2017011332-gazette-article p-65c55aa0bc3a25c783154f77 (cited by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 12. Aan artikel 11.1.6/1, § 1, tweede lid, van hetzelfde decreet, ingevoegd bij het decreet van 18 november 2011, worden de volgende zinnen toegevoegd:
"De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.".
```

### be-2017011332-gazette-article p-ef5509d984e411dc1f189218 (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 13. In artikel 11.1.7 van hetzelfde decreet, vervangen bij het decreet van 18 november 2011, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt het eerste lid vervangen door wat volgt:
"De werken en handelingen mogen pas worden aangevat nadat een startverklaring met voorafberekening is ingediend. De startverklaring met voorafberekening wordt voor het aanvatten van de werken en handelingen door de verslaggever namens de aangifteplichtige ingediend bij het Vlaams Energieagentschap.";
2° in paragraaf 2 worden de woorden "een papieren afdruk" vervangen door de woorden "een exemplaar";
3° in paragraaf 2 worden de woorden "van de papieren afdruk" opgeheven;
4° in paragraaf 3 worden de woorden "meldt de nieuw aangestelde verslaggever zijn naam zo snel mogelijk elektronisch" vervangen door de woorden "wordt die wijziging door de nieuw aangestelde verslaggever of door de aangifteplichtige zo snel mogelijk elektronisch gemeld".
```

### be-2017011332-gazette-article p-0eb3db9114c1e07366b4e30d (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 27. In artikel 13.7.1 van hetzelfde decreet, ingevoegd bij het decreet van 18 november 2011 en gewijzigd bij het decreet van 14 februari 2014, wordt het tweede lid opgeheven.
```

### be-2017011332-gazette-article p-96fc77e19ad813c9bbc3b5af (cited by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 28. Aan artikel 15.3.5/6 van hetzelfde decreet, ingevoegd bij het decreet van 14 maart 2014, waarvan de bestaande tekst paragraaf 1 zal vormen, wordt een paragraaf 2 toegevoegd, die luidt als volgt:
" § 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het Vlaams Energieagentschap de erkenning intrekken.".
```

### be-2017011332-gazette-article p-35ddd9a4590840cb41da50d1 (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 29. In hoofdstuk III, titel XIII, van hetzelfde decreet wordt een artikel 15.3.5/9 ingevoegd, dat luidt als volgt:
"Art. 15.3.5/9. De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen.".
```

### be-2017011332-gazette-article p-62092dc30607b4485fdc9a23 (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Abol,vaststelling de bij controle vastgestelde waarde van de equivalente boloppervlakte van de betreffende bestemming, in m².
5° in punt 3 wordt in de tabel de volgende zin toegevoegd:
"- Het S-peil (kWh/m²) wordt afgerond tot op twee cijfers na de komma.".
HOOFDSTUK 3. - Slotbepalingen
```

### be-2017011332-gazette-article p-d585148ae49f7f284f987a81 (cited by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 31. Dit decreet treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 15, dat in werking treedt op de eerste dag van de vierde maand die volgt op de maand van de bekendmaking van dit decreet in het Belgisch Staatsblad.
```

### be-2017011332-gazette-article p-d4d2ef7d8d477e7d7e42c63b (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Art. 32. Artikel 11.1.9, § 2, van het Energiedecreet van 8 mei 2009 zoals van kracht vóór de inwerkingtreding van artikel 15, blijft van toepassing op de dossiers waarvan de authentieke akte werd verleden voor de datum van inwerkingtreding van artikel 15 van dit decreet.
Kondigen dit decreet af, bevelen dat het in het Belgisch Staatsblad zal worden bekendgemaakt.
Brussel, 17 februari 2017.
De minister-president van de Vlaamse Regering,
G. BOURGEOIS
De Vlaamse minister van Begroting, Financiën en Energie,
B. TOMMELEIN
_______
Nota
Zitting 2016-2017
Documenten - Ontwerp van decreet : 966 - Nr. 1
Verslag : 966 - Nr. 2
Tekst aangenomen door de plenaire vergadering : 966 - Nr. 3
Handelingen - Bespreking en aanneming: Vergadering van 8 februari 2017.
```

### be-2017011332-gazette-article p-eb735dff3d0219c2414ba433 (cited by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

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
Inhoudstafel van 30 maart 2017
Numac : 2017011332
2017011332
```

### be-2017011332-gazette-article p-b1f22e851910b1ac07d54643 (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
Vlaamse overheid
17 FEBRUARI 2017 - Decreet houdende wijziging van het Energiedecreet van 8 mei 2009, wat betreft de energieprestaties van gebouwen
Het VLAAMS PARLEMENT heeft aangenomen en Wij, REGERING, bekrachtigen hetgeen volgt :
Decreet houdende wijziging van het Energiedecreet van 8 mei 2009, wat betreft de energieprestaties van gebouwen
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-energy-decree-2009 p-44d9a3176b968a432c400784 (context by lk-93968a4f-9fc2-4e7f-81f5-0ab672484756)

```text
§ 2. De personeelsleden van de Vlaamse Nutsregulator zijn bevoegd om toezicht uit te oefenen op de naleving van titels IV, IV/1, V, VI en hoofdstuk II tot en met IV van titel VII van dit decreet en de uitvoeringsbepalingen ervan en de niet-naleving hiervan vast te stellen in een proces-verbaal.
Bij het uitvoeren van hun toezichttaak kunnen de genoemde personeelsleden van de Vlaamse Nutsregulator bij iedere marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen :
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter.
```

### flemish-energy-decree-2009 p-4c7d0d511f59456591a5afdf (cited by lk-93968a4f-9fc2-4e7f-81f5-0ab672484756)

```text
§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen.
Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context by lk-93968a4f-9fc2-4e7f-81f5-0ab672484756)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (cited by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (cited by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (cited by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-3de825b086e947dd67c7336a (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2.
Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen.
De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (cited by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ae189a9619895107a530e8d3 (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 1. Het VEKA legt, na de betrokkenen te hebben gehoord of daartoe naar behoren te hebben opgeroepen, aan iedere natuurlijke persoon of rechtspersoon in de volgende gevallen per inbreuk een administratieve geldboete op die niet lager is dan 150 euro, en niet hoger dan 20.000 euro:
1° bij het zonder machtiging van de betrokken netbeheerder handelingen uitvoeren op het distributienet of op het plaatselijk vervoernet voor elektriciteit;
2° bij het zonder machtiging de aansluiting op het distributienet of op het plaatselijk vervoernet voor elektriciteit manipuleren;
3° bij het niet uitvoeren van de meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement;
4° bij het bezorgen van informatie die niet consistent of in overeenstemming met de werkelijkheid is in het kader van meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (cited by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2009 p-3c97ca3c283912f4ee4719c3 (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden.
Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt.
```

### flemish-energy-decree-2009 p-b5893fc3b2254fd03d09a5c2 (context by lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van niet-commerciële instellingen, publiekrechtelijke rechtspersonen, de netbeheerders en de beheerders van het transmissienet en het vervoersnet voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën;
4° het ondernemen van haalbaarheidsstudies voor de toepassing van energiezuinige producten, technieken en systemen of voor de toepassing van hernieuwbare energietechnologieën;
5° het voeren van sensibiliserings- en communicatieacties over rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
6° de informatieverzameling en -verstrekking voor rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
7° het organiseren van vormingsprojecten voor rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
8° de kosten die verbonden zijn aan de voorbereiding, ondertekening, uitvoering en voortgangscontrole van een energiebeleidsovereenkomst.
9° kosten die verbonden zijn aan openbaredienstverplichtingen die door of krachtens dit decreet worden opgelegd.
```

### flemish-energy-decree-2009 p-375cd6f67c1d59845623ff15 (cited by lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144)

```text
De netbeheerder is de netgebruiker die aangesloten is op zijn net in overeenstemming met de wettelijke bepalingen vergoeding verschuldigd van de schade die de netgebruiker leed als gevolg van een storing, behoudens andersluidende contractuele bepalingen.
De vergoeding kan echter niet meer bedragen dan 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen.
De netbeheerder wordt in overeenstemming met de wettelijke bepalingen in de rechten van de netgebruiker gesteld ten opzichte van de veroorzaker van de storing, voor de door hem betaalde vergoeding met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-20805244c5a07ee3722284c1 (context by lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144)

```text
De Vlaamse Regering bepaalt de categorieën van energiedeskundigen. Ze legt de procedure voor de erkenning van de energiedeskundigen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vast. De Vlaamse Regering kan voorwaarden koppelen aan de opheffing van een schorsing. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
```

### flemish-energy-decree-2009 p-359f385f40dd028264388649 (context by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Ekarakteristiek jaarlijks primair energieverbruik, aangifte – Ekarakteristiek jaarlijks primair energieverbruik, eis
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, eis de maximaal toegestane waarde van het karakteristiek jaarlijks primair energieverbruik voor de betreffende bestemming, in MJ/jaar.
1.3. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het risico op oververhitting
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het risico op oververhitting, wordt voor elk de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
(Ioververhitting,aangifte – Ioververhitting,eis) Vvaststelling
waarin:
Ioververhitting,aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting,eis de maximaal toegestane waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
1.4. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van ventilatie
1.4.1. Toevoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale toevoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, min, aangifte – Vtoevoer, aangifte
Waarin:
Vtoevoer, min, aangifte het opgelegde minimale toevoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h;
Bij de bepaling van het totale toevoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte
```

