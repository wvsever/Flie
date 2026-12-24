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
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7

- inputSha256: `b65b6d3b5861edddd746e103cac588d3382f7eaef339cd9486b77ae6b4ac6500`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-f35aa7198109dd0fb6092f82 (context), flemish-energy-decree-2010/p-a41a8213268cb83adc13ffbd (cited), flemish-energy-decree-2010/p-df8cbde6c67b63fa63f0f8b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7","kind":"financial","title":"Sector federation agreement call subsidy ceiling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a41a8213268cb83adc13ffbd","versionId":"1454269","versionStart":"2022-09-10","quote":"§ 1. De steun voor een sectorfederatieovereenkomst wordt toegekend in de vorm van een subsidie. De subsidie wordt toegewezen via een call-systeem. De minister bepaalt per call het maximale steunbedrag waarvoor projecten geselecteerd kunnen worden. De subsidie bedraagt per sectorfederatieovereenkomst maximaal 100.000 euro op jaarbasis."}],"actor":{"text":"Applicant under sector federation agreement support","evidenceIds":["e1"]},"action":{"text":"Obtain support through a call subject to ministerial selection envelope","evidenceIds":["e1"]},"quantities":[{"text":"Maximum EUR 100,000 annually per sector federation agreement.","evidenceIds":["e1"]}],"limitations":["Archived article 7.18.2., publisher version 1454269; start metadata 2022-09-10T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Not direct entitlement for individual construction firms; eligibility and call availability need confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-09-10","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.18.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98b4b963-e73a-4fdb-a07f-3194d4e5f6a7

- inputSha256: `3ab809c544a50082f7905b3b6c602dad1fc5290e028783ac82fbe4b136ceb9d4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-842b7e7a3df3776c9e4b351b (context), flemish-energy-decree-2010/p-98b4b963e73aafdb607f3194 (cited), flemish-energy-decree-2010/p-26a90008bcfcdb4e9469ff67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b4b963-e73a-4fdb-a07f-3194d4e5f6a7","kind":"financial","title":"Sector federation subsidy application after published call","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-98b4b963e73aafdb607f3194","versionId":"1454270","versionStart":"2022-09-10","quote":"§ 1. De niet-commerciële instellingen dienen een aanvraag voor een subsidie als vermeld in artikel 7.18.2, in na een oproep die de minister bekend maakt in het Belgisch Staatsblad."}],"actor":{"text":"Non-commercial institution","evidenceIds":["e1"]},"action":{"text":"Submit subsidy application following ministerial call published in Belgian Official Gazette","evidenceIds":["e1"]},"limitations":["Archived article 7.18.3., publisher version 1454270; start metadata 2022-09-10T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Does not establish a current open call."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-09-10","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.18.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7

- inputSha256: `3ecc05b15c4e610bf458b078d97ee82e45e0efdd481542da2d23a1d5ae254574`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-5e9230ee04e8bd89dc10eb54 (context), flemish-energy-decree-2010/p-779ec0b8e3d6de956d654909 (cited), flemish-energy-decree-2010/p-a2c06016ff5024e194b3bc63 (cited), flemish-energy-decree-2010/p-e8872ea437b2e3a1ee71805b (context), flemish-energy-decree-2010/p-6eed60f68041d999976f50be (cited), flemish-energy-decree-2010/p-ea8d953ecc00d92e328f10f2 (context), flemish-energy-decree-2010/p-33460f576ff6e66dae59d238 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7","kind":"financial","title":"Flemish Energiebesluit art. 7.2.16: a subsidy for an energy-consultant project (title VII, chapter II, section III, arts. 7.2.14 to 7.2.20; only non-commercial institutions and public-law legal persons, or partnerships of them) can be applied for only after a call published in the Belgian Official Gazette, using the documents made available on the agency's website","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-779ec0b8e3d6de956d654909","versionId":"1414482","versionStart":"2021-01-01","quote":"De subsidieaanvraag wordt ingediend na een oproep die bekend wordt gemaakt in het Belgisch Staatsblad."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-779ec0b8e3d6de956d654909","versionId":"1414482","versionStart":"2021-01-01","quote":"De oproep bevat minstens de volgende elementen :"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-779ec0b8e3d6de956d654909","versionId":"1414482","versionStart":"2021-01-01","quote":"5° de uiterste indieningsdatum;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-779ec0b8e3d6de956d654909","versionId":"1414482","versionStart":"2021-01-01","quote":"De promotoren dienen de aanvraag tot het verkrijgen van de subsidie in met de documenten die daarvoor ter beschikking worden gesteld op de website van het VEA."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-6eed60f68041d999976f50be","versionId":"1407446","versionStart":"2020-11-07","quote":"Binnen de perken van de beschikbare begrotingsmiddelen of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, kan overeenkomstig deze afdeling aan niet-commerciële instellingen en publiekrechtelijke rechtspersonen steun worden verleend voor energieconsulentenprojecten in het Vlaamse Gewest."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-6eed60f68041d999976f50be","versionId":"1407446","versionStart":"2020-11-07","quote":"Ook samenwerkingsverbanden van verschillende niet-commerciële instellingen en/of publiekrechtelijke rechtspersonen komen in aanmerking voor steun."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a2c06016ff5024e194b3bc63","versionId":"1414483","versionStart":"2021-01-01","quote":"1° de promotor is een niet-commerciële instelling of publiekrechtelijke rechtspersoon;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-a2c06016ff5024e194b3bc63","versionId":"1414483","versionStart":"2021-01-01","quote":"4° de aanvraag werd tijdig ingediend."}],"actor":{"text":"Promoter applying for an energy-consultant project subsidy under Energiebesluit arts. 7.2.14 to 7.2.20: only non-commercial institutions and public-law legal persons, or partnerships of such bodies, are eligible (art. 7.2.14), and being such a promoter is an admissibility criterion (art. 7.2.17, 1°). A commercial company, such as a construction company, is not an eligible promoter.","evidenceIds":["e4","e5","e6","e7"]},"action":{"text":"Submit the subsidy application only after a call has been published in the Belgian Official Gazette (Belgisch Staatsblad), using the documents made available for that purpose on the agency's website.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Support is granted only within the limits of the available budget or of the means reserved for this purpose in the Energy Fund by the minister after a decision of the Flemish Government (art. 7.2.14, first paragraph).","evidenceIds":["e5"]}],"timing":[{"text":"Each call must at least state, among other elements, the final submission date (art. 7.2.16, second paragraph, 5°); VEKA assesses admissibility on whether the application was submitted in time (art. 7.2.17, 4°). The minimum contents of the call (target groups, budget envelope, activities, reporting, deadline, assessment criteria and weighting, procedure, minimum score) are addressed to the authority issuing the call, not to the applicant.","evidenceIds":["e2","e3","e8"]}],"limitations":["Archived article 7.2.16., publisher version 1414482; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","The calls themselves (ministerial, published in the Belgian Official Gazette) are not archived: whether any call is open now, its deadline, budget, target groups and criteria are UNKNOWN. No current call is asserted.","Art. 7.2.16, third paragraph refers to documents on 'de website van het VEA' (the neighbouring art. 7.2.17 names the agency VEKA). The forms and documents on the agency website are the submission channel, not law, and are not archived.","Related rules of the same section are separate records: admissibility (art. 7.2.17), assessment and the conclusion of subsidy agreements (art. 7.2.19; see lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7) and payment in instalments (art. 7.2.20). The decree of 29 May 2026 does not amend arts. 7.2.14 to 7.2.20.","LR5 improvement 2026-12-17: after two blind reviews (package lp-f65c673498c75165d3e5b062), the scheme (energy-consultant projects, arts. 7.2.14 to 7.2.20) and its eligible promoters were named in the title and actor, the budget condition, the call deadline and the timeliness admissibility criterion were added, the call-content quote was moved from the actor and action to timing, and the unarchived calls and website forms were marked as unknown and not law.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Does not establish availability or scope of a current call."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e2","e3","e4","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.2.16, Art. 7.2.17, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7

- inputSha256: `f96cf342675595af147f24d334389e22dd74baf99165c9d0856077022e57cd51`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-0ddf0b9d17197e42a15662d1 (cited), flemish-energy-decree-2010/p-58c5a28a9e04c462da7acd8f (cited), flemish-energy-decree-2010/p-5e4b11f079c961864f058007 (context), flemish-energy-decree-2010/p-e8872ea437b2e3a1ee71805b (context), flemish-energy-decree-2010/p-6eed60f68041d999976f50be (cited), flemish-energy-decree-2010/p-ea8d953ecc00d92e328f10f2 (context), flemish-energy-decree-2010/p-5e9230ee04e8bd89dc10eb54 (context), flemish-energy-decree-2010/p-779ec0b8e3d6de956d654909 (cited), flemish-energy-decree-2010/p-a2c06016ff5024e194b3bc63 (cited), flemish-energy-decree-2010/p-33460f576ff6e66dae59d238 (context), flemish-energy-decree-2010/p-d9918032022e0ee0390bddea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7","kind":"financial","title":"Energiebesluit art. 7.2.19, § 3, first paragraph (energy-consultant projects support, arts. 7.2.14 to 7.2.20): until the call budget is used up, the minister concludes subsidy agreements with the best-ranked promoters (non-commercial institutions or public-law legal persons) whose applications reached at least the minimum score, after submitting the agreements to the Flemish Government before signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-58c5a28a9e04c462da7acd8f","versionId":"1414485","versionStart":"2021-01-01","quote":"§ 3. Tot de budgettaire enveloppe voor de oproep opgebruikt is, sluit de minister met de best gerangschikte promotoren van wie de subsidieaanvraag minstens de minimumscore behaalde een subsidieovereenkomst. Vooraleer de subsidieovereenkomsten worden ondertekend, worden ze per mededeling voorgelegd aan de Vlaamse Regering."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-6eed60f68041d999976f50be","versionId":"1407446","versionStart":"2020-11-07","quote":"Binnen de perken van de beschikbare begrotingsmiddelen of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, kan overeenkomstig deze afdeling aan niet-commerciële instellingen en publiekrechtelijke rechtspersonen steun worden verleend voor energieconsulentenprojecten in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-779ec0b8e3d6de956d654909","versionId":"1414482","versionStart":"2021-01-01","quote":"De subsidieaanvraag wordt ingediend na een oproep die bekend wordt gemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-a2c06016ff5024e194b3bc63","versionId":"1414483","versionStart":"2021-01-01","quote":"1° de promotor is een niet-commerciële instelling of publiekrechtelijke rechtspersoon;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-0ddf0b9d17197e42a15662d1","versionId":"1414485","versionStart":"2021-01-01","quote":"§ 2. Het VEKA maakt een rangschikking op van alle aanvragen met per aanvraag een gemotiveerd advies."}],"actor":{"text":"The Flemish minister (competent for energy). The promoters are the counterparties and beneficiaries: only non-commercial institutions and public-law legal persons, or partnerships of them, are eligible for this scheme.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Conclude a subsidy agreement with the best-ranked promoters whose subsidy application reached at least the minimum score, until the budget envelope of the call is used up; before signature, submit the agreements to the Flemish Government by communication (mededeling).","evidenceIds":["e1"]},"conditions":[{"text":"Scheme: support for energy-consultant projects in the Flemish Region (Energiebesluit title VII, arts. 7.2.14 to 7.2.20), within the available budget or Energy Fund resources reserved for it.","evidenceIds":["e2"]},{"text":"The application was submitted after a call published in the Belgian Official Gazette, was found admissible (promoter is a non-commercial institution or public-law legal person, among other criteria) and was ranked by VEKA.","evidenceIds":["e3","e4","e5"]},{"text":"The application achieved at least the minimum score set in the call.","evidenceIds":["e1"]}],"timing":[{"text":"Agreements are submitted to the Flemish Government before they are signed.","evidenceIds":["e1"]}],"limitations":["Archived article 7.2.19., publisher version 1414485; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","A construction company is not an eligible promoter unless it is a non-commercial institution or public-law legal person; the record has no direct relevance to ordinary construction companies. Whether calls are currently open is not established by the archived text.","The minimum content of the subsidy agreement and the duty to give a reasoned decision to promoters not selected (rest of § 3) are not restated here.","LR5 improvement 2026-12-16: after two blind reviews (package lp-9de90fb9f22b37816cf4abcd), the title and conditions now name the energy-consultant projects scheme (arts. 7.2.14 to 7.2.20), its eligible promoters and the call procedure; the minister is the sole actor, and the submission to the Flemish Government before signature moved from the conditions to the action and timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.2.19, Art. 7.2.16, Art. 7.2.17, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-10f2d89c-e244-4685-9ea2-f9e727bb246d

- inputSha256: `7c8b4c2e1eb584cee8196cc2ab724ca78c6074b78e313079f8d8ec94fcb88a0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-ca31f72702d7161b10d5afbf (context), flemish-energy-decree-2010/p-effa814110725614d92b5dd0 (cited), flemish-energy-decree-2010/p-f5faf1b1a1eec585fed2892b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10f2d89c-e244-4685-9ea2-f9e727bb246d","kind":"financial","title":"Flemish Energiebesluit: Direct payment to contractors under the noodkoopwoning project credit line","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-effa814110725614d92b5dd0","versionId":"1482940","versionStart":"2023-07-01","quote":"De leningsbedragen worden niet aan de eigenaars van de noodkoopwoningen overgemaakt. In functie van de opgeleverde renovatiewerken in de respectievelijke woningen worden, na controle van de facturen, de verschuldigde bedragen op de rekening van de aannemers gestort."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-effa814110725614d92b5dd0","versionId":"1482940","versionStart":"2023-07-01","quote":"De subsidie wordt verleend onder de vorm van een renteloze kredietlijn die aan het project wordt toegekend, met het oog op het verstrekken van renteloze leningen voor de renovatie van noodkoopwoningen aan de eigenaars van deze noodkoopwoningen."}],"actor":{"text":"Payment administration of a subsidized interest-free credit-line project for renovation of noodkoopwoningen; the contractor is the payee","evidenceIds":["e1","e2"]},"action":{"text":"Transfer amounts due for completed renovation works directly to the contractors' bank accounts after checking invoices, rather than transferring the loan amounts to the dwelling owners","evidenceIds":["e1"]},"conditions":[{"text":"The payment concerns the specified project credit line for renovation loans for noodkoopwoning owners, not ordinary private renovation contracts","evidenceIds":["e2"]},{"text":"Renovation works delivered and invoices checked","evidenceIds":["e1"]}],"limitations":["Archived article 7.2.26., publisher version 1482940, recorded start 2023-07-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","The passive wording of article 7.2.26 does not itself assign a named payer; article 7.2.22 governs the OCMW or OCMW-lastnemer credit line and energy-house loan management. Do not infer a contractor subsidy entitlement or conflate the separate operating-fee payment mechanism with the contractor payment."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.2.26, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6bf812a0-6a51-4e09-bd32-8f72e5a301c6

- inputSha256: `c1b43cd8c2b2fa4b6f98b51e30a63f7c2198e64446da6424656494ceea75bbdc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-748597dc7674d9b6163404bf (context), flemish-energy-decree-2010/p-6a5a16e389fe7b594c8ac006 (cited), flemish-energy-decree-2010/p-6f1b1d603a117b093d02823d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bf812a0-6a51-4e09-bd32-8f72e5a301c6","kind":"financial","title":"Biomethane support: permanent production and injection metering","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-6a5a16e389fe7b594c8ac006","versionId":"1430277","versionStart":"2021-08-13","quote":"§ 2. De aanvrager die van de steun wil genieten, voorziet zijn installatie van de nodige meetapparatuur om permanent de biomethaanproductie en -injectie te meten, tenzij anders bepaald door het VEKA."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-6a5a16e389fe7b594c8ac006","versionId":"1430277","versionStart":"2021-08-13","quote":"De meetapparatuur, vermeld in het eerste lid, de meetopstelling en de toegepaste meetprocedures voldoen aan de terzake geldende internationale en nationale normen. Voor alle meetinstrumenten kan een geldig ijkcertificaat worden voorgelegd, uitgereikt door een bevoegde instantie."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-6a5a16e389fe7b594c8ac006","versionId":"1430277","versionStart":"2021-08-13","quote":"Het VEKA kan nadere regels vastleggen betreffende de manier waarop deze metingen uitgevoerd moeten worden."}],"actor":{"text":"Applicant seeking biomethane support","evidenceIds":["e1","e2","e3"]},"action":{"text":"Equip installation for permanent measurement; use compliant equipment, setup and methods and be able to produce valid calibration certificates","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"VEKA may determine otherwise regarding permanent measurement and may specify measurement rules.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 7.6.2., publisher version 1430277; start metadata 2021-08-13T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-08-13","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.6.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7

- inputSha256: `c95e78c4580567af1b5a7a86f1cf1f64343d561761ece978f9c408fcfe27cd2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-6a5a16e389fe7b594c8ac006 (context), flemish-energy-decree-2010/p-6f1b1d603a117b093d02823d (cited), flemish-energy-decree-2010/p-9527490786ed7c1d1e5804b6 (context), flemish-energy-decree-2010/p-df53b8c1acd97f139a5681ba (cited), flemish-energy-decree-2010/p-03ce4666a49d29792e47c1ce (cited), flemish-energy-decree-2010/p-ce9a54e24c1be932952c65ee (context), flemish-energy-decree-2010/p-7ca86064c1f1894df95b0f9f (context), flemish-energy-decree-2010/p-bcf7a13431b684978a53163f (context), flemish-energy-decree-2010/p-3c1fb54c628cdb674adb4f28 (cited), flemish-energy-decree-2010/p-759878b865dc8db7c23eb41e (cited), flemish-energy-decree-2010/p-3ab20cb64e178140d6501f0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7","kind":"financial","title":"Energiebesluit art. 7.6.2 § 3 (from 13 August 2021): where the applicant for Flemish biomethane investment support is an enterprise, its size under the SME definition is determined from its declaration on honour and its annual turnover, balance-sheet total and headcount, taken from the last annual accounts filed with the National Bank before the application date, or, for enterprises not required to draw up annual accounts, from the last direct-tax return (turnover) and the RSZ-attested employees of the last four quarters (headcount), or, for newly founded enterprises, from a financial plan for the first production year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-6f1b1d603a117b093d02823d","versionId":"1430277","versionStart":"2021-08-13","quote":"§ 3. In het geval de aanvrager een onderneming is, wordt de grootte van de onderneming, bepaald in de definitie van kleine en middelgrote ondernemingen, vastgesteld op basis van een verklaring op erewoord van de onderneming en op basis van de gegevens van de jaaromzet, het balanstotaal en het aantal werkzame personen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-6f1b1d603a117b093d02823d","versionId":"1430277","versionStart":"2021-08-13","quote":"De gegevens voor de berekening van de jaaromzet, het balanstotaal en het aantal werkzame personen worden vastgesteld op basis van de laatste jaarrekening die bij de Nationale Bank van België is neergelegd voor de indieningsdatum van de steunaanvraag, en die beschikbaar is via een centrale databank."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-6f1b1d603a117b093d02823d","versionId":"1430277","versionStart":"2021-08-13","quote":"Om de omzet te berekenen, wordt een boekjaar van meer of minder dan twaalf maanden herberekend tot een periode van twaalf maanden."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-6f1b1d603a117b093d02823d","versionId":"1430277","versionStart":"2021-08-13","quote":"Voor ondernemingen die geen jaarrekening moeten opmaken, worden de gegevens voor de berekening van de jaaromzet vastgesteld op basis van de laatste aangifte bij de directe belastingen voor de indieningsdatum van de steunaanvraag."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-6f1b1d603a117b093d02823d","versionId":"1430277","versionStart":"2021-08-13","quote":"De gegevens voor de berekening van het aantal werkzame personen worden in dat geval vastgesteld aan de hand van het aantal werknemers die in de onderneming waren tewerkgesteld gedurende de laatste vier kwartalen die de Rijksdienst voor Sociale Zekerheid kan attesteren voor de indieningsdatum van de steunaanvraag."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-6f1b1d603a117b093d02823d","versionId":"1430277","versionStart":"2021-08-13","quote":"Bij recent opgerichte ondernemingen, waarvan de eerste jaarrekening nog niet is neergelegd en de eerste fiscale aangifte nog niet is uitgevoerd, worden de gegevens vastgesteld op basis van een financieel plan van het eerste productiejaar."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-03ce4666a49d29792e47c1ce","versionId":"1404125","versionStart":"2020-08-31","quote":"De steun wordt toegekend in de vorm van een investeringssubsidie en toegewezen via een call-systeem."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-df53b8c1acd97f139a5681ba","versionId":"1404125","versionStart":"2020-08-31","quote":"Onder de voorwaarden, vermeld in artikelen 1 tot en met 12 en artikel 41 van de Algemene Groepsvrijstellingsverordening en in dit besluit kan steun toegekend worden aan"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-3c1fb54c628cdb674adb4f28","versionId":"1430278","versionStart":"2021-08-13","quote":"Het VEKA onderzoekt of de projecten waarop de ontvankelijke principe-aanvragen betrekking hebben voldoen aan de voorwaarden, vermeld in artikel 7.6.2."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-759878b865dc8db7c23eb41e","versionId":"1430278","versionStart":"2021-08-13","quote":"Het totaal van de uit te betalen steun voor een installatie, inclusief andere financiële ondersteuningsmaatregelen, zal niet hoger zijn dan"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-759878b865dc8db7c23eb41e","versionId":"1430278","versionStart":"2021-08-13","quote":"1° 65 % van de in aanmerking komende kosten voor kleine ondernemingen;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-759878b865dc8db7c23eb41e","versionId":"1430278","versionStart":"2021-08-13","quote":"2° 55 % van de in aanmerking komende kosten voor middelgrote ondernemingen;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-759878b865dc8db7c23eb41e","versionId":"1430278","versionStart":"2021-08-13","quote":"3° 45 % van de in aanmerking komende kosten voor grote ondernemingen;"}],"actor":{"text":"An enterprise that applies for investment support for a biomethane installation in the Flemish Region (art. 7.6.1); it supplies the declaration on honour. The text is a determination rule worded passively (\"wordt ... vastgesteld\"); VEKA examines whether projects meet the conditions of art. 7.6.2 (art. 7.6.3 § 2).","evidenceIds":["e1","e8","e9"]},"action":{"text":"The enterprise's size, as defined in the definition of small and medium-sized enterprises, is determined from a declaration on honour by the enterprise and from its annual turnover, balance-sheet total and headcount, on the basis set out in the conditions.","evidenceIds":["e1"]},"conditions":[{"text":"General basis: turnover, balance-sheet total and headcount are taken from the last annual accounts filed with the National Bank of Belgium before the date the support application is submitted and available through a central database.","evidenceIds":["e2"]},{"text":"Enterprises not required to draw up annual accounts: turnover is taken from the last direct-tax return before the application date, and headcount from the number of employees employed during the last four quarters that the National Social Security Office (RSZ) can attest before the application date. The text sets no separate basis for the balance-sheet total of these enterprises.","evidenceIds":["e4","e5"]},{"text":"Recently founded enterprises whose first annual accounts have not yet been filed and whose first tax return has not yet been made: the data are determined on the basis of a financial plan for the first production year.","evidenceIds":["e6"]}],"timing":[{"text":"The data are those available before the submission date of the support application (last accounts filed, last tax return, last four RSZ quarters before that date). Support is allocated only through calls (art. 7.6.1 § 2); the ministerial calls are not archived, so whether a call is open now is unknown.","evidenceIds":["e2","e4","e5","e7"]}],"quantities":[{"text":"Turnover for a financial year longer or shorter than twelve months is recalculated to a period of twelve months.","evidenceIds":["e3"]},{"text":"The size determines the ceiling of the total support including other financial support: 65% of eligible costs for small enterprises, 55% for medium-sized enterprises and 45% for large enterprises (art. 7.6.3 § 3).","evidenceIds":["e10","e11","e12","e13"]}],"limitations":["Archived article 7.6.2., publisher version 1430277; start metadata 2021-08-13T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The SME definition itself (including the treatment of partner and linked enterprises) is not stated in art. 7.6.2 § 3; support is granted under the conditions of arts. 1 to 12 and 41 of the General Block Exemption Regulation (Regulation (EU) No 651/2014, art. 7.6.1 § 1), which is not archived, so the definition stays unknown.","Arts. 7.6.1 (version 1404125, from 31 August 2020), 7.6.2 (1430277) and 7.6.3 (1430278, both from 13 August 2021) are the only archived versions; the Government decree of 29 May 2026 does not amend them. The ministerial calls and budgets under art. 7.6.1 § 2 are not archived.","LR5 improvement 2026-12-17: after blind reviews run-lr5-opus-w23-19cd-a and -b, added the alternative bases of § 3, fourth and fifth paragraphs, recast the rule as a determination from the enterprise's declaration (not a duty of the applicant to determine its own size), and added the call-based allocation, the unarchived SME definition and the size-dependent support ceilings."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-08-13","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e10","e11","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.6.2, Art. 7.6.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f

- inputSha256: `019fd0ba204fd32ab749ad916c7e9a64c24e39b0cebff2fe7ed476febf4fd395`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3ab20cb64e178140d6501f0e (context), flemish-energy-decree-2010/p-fe5d4c2cb27a1f6bc739f5f5 (cited), flemish-energy-decree-2010/p-e4a0eebbad5680fa5ac7dd23 (context), flemish-energy-decree-2010/p-df53b8c1acd97f139a5681ba (context), flemish-energy-decree-2010/p-03ce4666a49d29792e47c1ce (cited), flemish-energy-decree-2010/p-ce9a54e24c1be932952c65ee (context), flemish-energy-decree-2010/p-3c1fb54c628cdb674adb4f28 (context), flemish-energy-decree-2010/p-759878b865dc8db7c23eb41e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f","kind":"obligation","title":"Flemish Energiebesluit art. 7.6.3, § 5: after the complete inspection report of art. 7.6.4, § 1 has been drawn up, the applicant holding a principebeslissing in a biomethane investment-support call files a definitive support application with VEKA via the electronic form on VEKA's website, containing at least the five items of § 5 (inspection report, as-built technical description, as-built energy-flow diagram, description of the energy sources and reference to the permits granted)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"§ 5. Nadat een volledig keuringsverslag zoals vermeld in artikel 7.6.4, § 1 werd opgesteld, dient de aanvrager een definitieve steunaanvraag in bij het VEKA. De definitieve steunaanvraag wordt ingediend aan de hand van een op de website van het VEKA ter beschikking gesteld elektronisch formulier en omvat minstens volgende informatie :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"1° het volledige keuringsverslag, vermeld in artikel 7.6.4, § 1;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"2° een technische beschrijving van de installatie as built;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"3° een energiestroomschema van de installatie as built, met minstens de aanduiding van alle meetinstrumenten en eventuele aanwezige warmtekracht- of groenestroominstallaties;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"4° een beschrijving van de energiebronnen die aangewend zullen worden;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"5° een verwijzing naar de verleende milieuvergunningen, stedenbouwkundige vergunningen en omgevingsvergunningen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-03ce4666a49d29792e47c1ce","versionId":"1404125","versionStart":"2020-08-31","quote":"De steun wordt toegekend in de vorm van een investeringssubsidie en toegewezen via een call-systeem."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-759878b865dc8db7c23eb41e","versionId":"1430278","versionStart":"2021-08-13","quote":"Het VEKA betekent aan de aanvrager zijn principebeslissing betreffende de al dan niet toekenning van de steun."}],"actor":{"text":"Applicant for biomethane investment support (art. 7.6.1) to whom VEKA notified a principebeslissing granting support (art. 7.6.3, § 3).","evidenceIds":["e1","e7","e8"]},"action":{"text":"Submit definitive support application to VEKA electronically after full inspection report","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The application contains at least: 1° the complete inspection report of art. 7.6.4, § 1; 2° a technical description of the installation as built; 3° an energy-flow diagram of the installation as built showing at least all measuring instruments and any CHP or green-power installations; 4° a description of the energy sources to be used; 5° a reference to the environmental, planning and omgevingsvergunningen granted.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"The support is an investment subsidy awarded through a call system, and the applicant holds a principebeslissing from that call.","evidenceIds":["e7","e8"]}],"limitations":["Archived article 7.6.3., publisher version 1430278; start metadata 2021-08-13T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The five items are a minimum ('minstens'); the electronic form may ask for more. The applicant must deliver the inspection report to VEKA within the month (art. 7.6.4, § 1, not quoted here). Where the as-built installation deviates from the principebeslissing dossier, VEKA may deviate in its definitive decision except for the maximum support amount (§ 5, second paragraph, not part of this record).","LR5 improvement 2026-12-16: items 4° and 5° of § 5 added so the minimum content is complete, and the scope (call-based biomethane investment support, holder of a principebeslissing) bound in actor and conditions (initial reviews chatgpt-p1012-20261214-1952 f1, run-lr5-opus-w22-c0bb-a f1, run-lr5-opus-w22-c0bb-b f1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-08-13","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.6.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a881bc3-2435-42e8-9771-b639af403985

- inputSha256: `046b27fd8f91038b22dc67d29ea721eeb784703a8dd249ee5012a28ac704becf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c0c51eff8096def971976610 (cited), flemish-energy-decree-2010/p-d2f452e1c888b94acbdb2224 (cited), flemish-energy-decree-2010/p-55e2b270ae257b11b6ec3ad3 (context), flemish-energy-decree-2010/p-a1e38a6833b1061944e51a1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a881bc3-2435-42e8-9771-b639af403985","kind":"deadline","title":"Flemish Energiebesluit: Annual energy-house request for regional loan forgiveness","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d2f452e1c888b94acbdb2224","versionId":"1483045","versionStart":"2023-09-07","quote":"Het energiehuis dient eenmaal per jaar een aanvraag voor kwijtschelding in bij het VEKA. Daarbij worden alle dossiers van de vorige twaalf maanden gegroepeerd."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c0c51eff8096def971976610","versionId":"1483045","versionStart":"2023-09-07","quote":"Onder de voorwaarden, vermeld in dit artikel, kunnen leningen kwijtgescholden worden die het Vlaamse Gewest toegekend heeft aan energiehuizen waarmee een samenwerkingsovereenkomst, als vermeld in artikel 7.9.1, § 1, eerste lid, werd afgesloten."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-d2f452e1c888b94acbdb2224","versionId":"1483045","versionStart":"2023-09-07","quote":"De aanvraag wordt gemotiveerd en is voorzien van alle bewijsstukken die aantonen dat aan alle voorwaarden voor de kwijtschelding is voldaan."}],"actor":{"text":"Energy house with the specified cooperation agreement, seeking forgiveness of loans granted to it by the Flemish Region","evidenceIds":["e1","e2"]},"action":{"text":"Submit a reasoned annual request for loan forgiveness to VEKA, grouping the preceding twelve months' dossiers and supplying supporting documents demonstrating that all forgiveness conditions are met","evidenceIds":["e1","e3"]},"conditions":[{"text":"The request concerns the regional loans and cooperation agreement specified in article 7.9.4 §1 and is subject to that article's forgiveness conditions","evidenceIds":["e2","e3"]}],"timing":[{"text":"Once per year; group all dossiers from the preceding twelve months","evidenceIds":["e1"]}],"limitations":["Archived article 7.9.4., publisher version 1483045, recorded start 2023-09-07T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","This is an energy-house application procedure, not a direct borrower or contractor entitlement. Article 7.9.4 §1 governs default, unpaid principal, franchise, termination and securities; §3 gives the minister a 31 March decision deadline, not a 31 March filing deadline. Check §4 for the inherited federal fund loan extension."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-07","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.9.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f4c20e9-9d37-4f15-a0e6-5a32c7b9d814

- inputSha256: `d5b838d8524193d221664403f756f2626559982f9eb6739b7d1c3375e05480c5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-bba8ab5eababfd8a5afd3766 (context), flemish-energy-decree-2010/p-2b42cae62140f68cc8e49dea (cited), flemish-energy-decree-2010/p-76ef5d20c98565943a15292d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f4c20e9-9d37-4f15-a0e6-5a32c7b9d814","kind":"obligation","title":"Energy expert recognition: training and exam","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2b42cae62140f68cc8e49dea","versionId":"1431002","versionStart":"2025-01-01","quote":"Om door het Vlaamse Gewest erkend te kunnen worden als respectievelijk energiedeskundige type A of type D, voldoet de kandidaat-energiedeskundige aan de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2b42cae62140f68cc8e49dea","versionId":"1431002","versionStart":"2025-01-01","quote":"1° wat type A betreft houder zijn van een door het VEKA erkend getuigschrift betreffende een opleiding tot energiedeskundige type A, dat niet ouder is dan twaalf maanden;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2b42cae62140f68cc8e49dea","versionId":"1431002","versionStart":"2025-01-01","quote":"2° zich ertoe verbinden de verklaring op erewoord voor energiedeskundige type A of type D na te leven;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2b42cae62140f68cc8e49dea","versionId":"1431002","versionStart":"2025-01-01","quote":"3° geslaagd zijn voor het centraal examen, vermeld in artikel 8.3.1."}],"actor":{"text":"Candidate energy expert type A or D","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Meet listed recognition conditions, commit to honour declaration and pass central examination","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Type A specifically requires a VEKA-recognised training certificate not older than twelve months.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 8.1.1., publisher version 1431002; start metadata 2025-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Other recognition conditions and type D requirements must be checked in the complete provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76ef5d20-c985-4594-aa15-292dd4e5f6a7

- inputSha256: `895ad7696edae56bfbe3cfda2fce33c066b9372ac5ae7483a2ea55b67148dc9c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2b42cae62140f68cc8e49dea (context), flemish-energy-decree-2010/p-76ef5d20c98565943a15292d (cited), flemish-energy-decree-2010/p-04af815b567f45e46e48a01b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76ef5d20-c985-4594-aa15-292dd4e5f6a7","kind":"obligation","title":"Legal-person energy expert recognition qualifying person","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-76ef5d20c98565943a15292d","versionId":"1431003","versionStart":"2025-01-01","quote":"Om als rechtspersoon te worden erkend als energiedeskundige type A of type D, moet aan een van de volgende bijzondere erkenningsvoorwaarden zijn voldaan:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-76ef5d20c98565943a15292d","versionId":"1431003","versionStart":"2025-01-01","quote":"1° de zaakvoerder of een bestuurder van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.1.1;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-76ef5d20c98565943a15292d","versionId":"1431003","versionStart":"2025-01-01","quote":"2° minstens een natuurlijke persoon in dienst van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.1.1."}],"actor":{"text":"Legal person seeking type A or D energy expert recognition","evidenceIds":["e1","e2","e3"]},"action":{"text":"Have a manager/director or at least one natural person employee satisfying article 8.1.1","evidenceIds":["e1","e2","e3"]},"limitations":["Archived article 8.1.1/1., publisher version 1431003; start metadata 2025-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Verify other recognition conditions and successor provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.1.1/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6

- inputSha256: `2e18d38dac41152bb4aa4234f49c7d57d5f0fe0700d1959e5e53a0e9ed45960c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-76ef5d20c98565943a15292d (cited), flemish-energy-decree-2010/p-04af815b567f45e46e48a01b (cited), flemish-energy-decree-2010/p-741e8971c18f0ddc6742e10d (context), flemish-energy-decree-2010/p-2b42cae62140f68cc8e49dea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6","kind":"obligation","title":"Type A and D energy experts annual training","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-04af815b567f45e46e48a01b","versionId":"1431004","versionStart":"2025-01-01","quote":"Om door het Vlaamse Gewest erkend te blijven als energiedeskundige type A of type D in het kader van de energieprestatiecertificatenregelgeving, volgt de energiedeskundige type A of type D jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Als de energiedeskundige type A of type D een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.1.1/1, die vorming. De minister legt de voorwaarden vast waaraan de energiedeskundige type A of type D moet voldoen, zoals het aantal uren en de toegestane vormingsactiviteit."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-04af815b567f45e46e48a01b","versionId":"1431004","versionStart":"2025-01-01","quote":"De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.1.1/2, eerste lid, voor energiedeskundigen type A en type D die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als energiedeskundige type A of type D."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-04af815b567f45e46e48a01b","versionId":"1431004","versionStart":"2025-01-01","quote":"De minister kan bepalen dat de energiedeskundige type A of type D een test moet afleggen over de kennis die hij heeft opgedaan tijdens de permanente vorming."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-04af815b567f45e46e48a01b","versionId":"1431004","versionStart":"2025-01-01","quote":"De minister legt de voorwaarden vast waaraan de jaarlijkse vorming moet voldoen om in aanmerking te komen voor het behoud van de erkenning als energiedeskundige type A of type D."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-76ef5d20c98565943a15292d","versionId":"1431003","versionStart":"2025-01-01","quote":"Om als rechtspersoon te worden erkend als energiedeskundige type A of type D, moet aan een van de volgende bijzondere erkenningsvoorwaarden zijn voldaan:"}],"actor":{"text":"Recognised type A or D energy expert","evidenceIds":["e1"]},"action":{"text":"Attend annual training at an institution recognised by the minister to retain recognition","evidenceIds":["e1"]},"conditions":[{"text":"Where the expert is a legal person, every person referred to in article 8.1.1/1 attends, i.e. the manager or director, or the natural person employed by it, through whom the legal person meets the art. 8.1.1 recognition conditions.","evidenceIds":["e1","e5"]},{"text":"The training counts only if it meets the conditions the minister lays down (such as number of hours, permitted activities, form, content and duration); the minister may also require a test on the knowledge gained, with a possible fee. This discretionary test is distinct from the separate five-year central examination of art. 8.1.1/3.","evidenceIds":["e1","e3","e4"]}],"exceptions":[{"text":"The minister may provide derogations for type A or D energy experts unable to practise for several months because of prolonged illness (at least three consecutive months) or maternity rest; not an automatic exemption.","evidenceIds":["e2"]}],"timing":[{"text":"Annually.","evidenceIds":["e1"]}],"limitations":["Archived article 8.1.1/2., publisher version 1431004; start metadata 2025-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The current Codex also contains a separate five-year central-examination requirement in article 8.1.1/3, effective 20 July 2026; this proposition addresses annual training only and does not establish full recognition requirements.","LR5 improvement 2026-12-16: bound the ministerial power to set the conditions of the annual training and to require a knowledge test, and the art. 8.1.1/1 persons (versions 1431004 and 1431003), after a GPT-6.2 review (chatgpt-p1012-20261214-1952) found them unbound. The implementing ministerial conditions (hours, activities, any test) were not read and stay unknown; no hours or automatic exemption are stated.","The art. 8.1.1/1 rule is stated in lk-76ef5d20-c985-4594-aa15-292dd4e5f6a7."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.1.1/2, Art. 8.1.1/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b

- inputSha256: `187d2764ba3477ffa5724b0a8214bbee434ee5280d3a634afebe014cc2ff7db2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-08869216514b6c99a32c8ff8 (context), flemish-energy-decree-2010/p-54e87fd1211c56b3e417f63d (cited), flemish-energy-decree-2010/p-66f868e1908a9c0c3965d05c (context), flemish-energy-decree-2010/p-3b24b70f7226aef219e3418f (context), flemish-energy-decree-2010/p-632a6211d8bd1f3e00a9dd76 (cited), flemish-energy-decree-2010/p-4b41a2fe0285c0a7eb6926e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b","kind":"obligation","title":"Energiebesluit art. 8.6.3: to remain recognised, an EPB reporter (verslaggever) follows training every year at a training institution recognised by the minister; for a legal-person reporter, each person referred to in art. 8.6.2 does so","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-54e87fd1211c56b3e417f63d","versionId":"1414522","versionStart":"2021-01-01","quote":"Om door het Vlaamse Gewest erkend te blijven als verslaggever in het kader van de energieprestatieregelgeving, volgt de verslaggever jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Wanneer de verslaggever een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.6.2, deze vorming. De minister legt de voorwaarden vast waaraan de verslaggever moet voldoen, zoals het minimumaantal te volgen uren en de toegestane vormingsactiviteiten."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-54e87fd1211c56b3e417f63d","versionId":"1414522","versionStart":"2021-01-01","quote":"De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.6.3, § 1, voor verslaggevers die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als verslaggever."},{"sourceId":"flemish-energy-decree-2010","id":"e3","passageId":"p-632a6211d8bd1f3e00a9dd76","versionId":"1239615","versionStart":"2014-05-18","quote":"1° de zaakvoerder of een bestuurder van de rechtspersoon voldoet aan de voorwaarden vermeld in artikel 8.6.1, of;"},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-632a6211d8bd1f3e00a9dd76","versionId":"1239615","versionStart":"2014-05-18","quote":"2° minstens een natuurlijke persoon in dienst van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.6.1."},{"sourceId":"flemish-energy-decree-2010","id":"e5","passageId":"p-54e87fd1211c56b3e417f63d","versionId":"1414522","versionStart":"2021-01-01","quote":"Bij ingrijpende wijzigingen kan de minister bepalen dat de verslaggever een test moet afleggen over de kennis opgedaan tijdens de permanente vorming."}],"actor":{"text":"Recognised EPB reporter","evidenceIds":["e1"]},"action":{"text":"Attend annual training at an institution recognised by the minister","evidenceIds":["e1"]},"conditions":[{"text":"For a legal-person reporter every person referred to in art. 8.6.2 attends: the manager or a director, or the natural person employed by the legal person, who meets the art. 8.6.1 conditions (art. 8.6.2, 1° and 2°).","evidenceIds":["e1","e3","e4"]},{"text":"The minister sets the conditions (such as the minimum number of hours and the permitted training activities); in case of substantial changes the minister may require a test on the knowledge gained in the continuing training. The test is a ministerial option, not an automatic requirement; the ministerial conditions are not stated here.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"The minister may provide derogations for reporters unable to practise for several months because of prolonged illness (at least three consecutive months) or maternity rest; not an automatic exemption.","evidenceIds":["e2"]}],"timing":[{"text":"Annually.","evidenceIds":["e1"]}],"limitations":["Archived article 8.6.3., publisher version 1414522; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Check applicable ministerial training requirements and derogation procedure before determining recognition status.","LR5 improvement 2026-12-16: linked the art. 8.6.2 persons for a legal-person reporter and the discretionary test after substantial changes; the annual training alone does not determine recognition status, which also depends on the recognition conditions of arts. 8.6.1 and 8.6.2 and the ministerial rules (ministerial decree of 28 December 2018, chapter on permanent training, not verified here). Art. 8.6.3 version 1414522 and art. 8.6.2 version 1239615 are the only archived versions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e2","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.6.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3accb803-2c25-4585-9613-93754518e593

- inputSha256: `18915cabae44aed807b34b6e354dcce0cb3d42d4c0d300f13a0b9861d5fd2fc5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-6eed60f68041d999976f50be (context), flemish-energy-decree-2010/p-ea8d953ecc00d92e328f10f2 (cited), flemish-energy-decree-2010/p-000628d5763d81a744aba026 (cited), flemish-energy-decree-2010/p-b6510ac1d79bfd4a053b6b23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3accb803-2c25-4585-9613-93754518e593","kind":"obligation","title":"Energiebesluit art. 8.8.1, § 2, first paragraph: the organiser of a quality framework for airtightness tests or ventilation reports has a qualification procedure for airtightness testers or ventilation reporters consisting of at least an optional training, a compulsory theoretical examination and a compulsory practical examination","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-ea8d953ecc00d92e328f10f2","versionId":"1407452","versionStart":"2020-11-07","quote":"§ 1. Een organisator van een kwaliteitskader voor de uitvoering van luchtdichtheidstesten, zoals vastgelegd door de minister, of de opmaak van ventilatieverslagen, zoals vastgelegd door de minister, moet minstens aan de in paragraaf 2 vermelde voorwaarden voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"§ 2. De organisator van een kwaliteitskader beschikt over een kwalificatieprocedure voor luchtdichtheidsmeters, respectievelijk ventilatieverslaggevers. Deze bestaat minstens uit een facultatieve opleiding, een verplicht theoretisch examen en een verplicht praktisch examen."}],"actor":{"text":"Organiser of a quality framework for carrying out airtightness tests or drawing up ventilation reports, as laid down by the minister (art. 8.8.1, § 1).","evidenceIds":["e1"]},"action":{"text":"Has a qualification procedure for airtightness testers or ventilation reporters respectively, consisting at least of an optional training (to be offered; attendance not compulsory), a compulsory theoretical examination and a compulsory practical examination.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to an organiser of a quality framework for airtightness tests or ventilation reports as laid down by the minister; § 2 sets minimum conditions ('minstens').","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen Energiebesluit of 19 November 2010 (flemish-energy-decree-2010), art. 8.8.1, publisher version 1407452, start 2020-11-07, no end date and no later or future version archived. Force on 16 December 2026 was not verified against the Belgian Official Gazette.","Recognition of the organiser is applied for at VEKA with a description showing the art. 8.8.1, § 2 conditions are met, and VEKA may suspend or withdraw it when they are no longer met (Energiebesluit art. 8.8.2, archived version from 2026-07-20); not bound as evidence here. The ministerial quality frameworks referred to in § 1 were not read and stay unknown.","Relevance to Flie: binds the organiser of a ministerially laid-down quality framework for airtightness tests or ventilation reports, not a construction company or an individual tester as such.","LR5 improvement 2026-12-16: split from the compound record lk-000628d5-763d-41a7-a4ab-a026d4e5f6a7, which two blind Opus initial reviews (run-lr5-opus-w22-790f-a and -b, package lp-790f33943abfa32e34a13af7) found joined the qualification procedure and the control regime of art. 8.8.1, § 2. This record states the qualification procedure only; the 'optional training' is part of the minimum content of the procedure, not an exception. Added the § 1 scope. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-000628d5-763d-41a7-a4ab-a026d4e5f6a7","evidenceIds":["e2"],"note":"Atomic successor: art. 8.8.1, § 2, first paragraph (qualification procedure)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.8.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5dc1476a-cc7d-48c5-b9f1-672a7428f16e

- inputSha256: `0006ec124df6d5d2aa62c3941f3b84f6d871057d023ba2de163dc20699072196`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-6eed60f68041d999976f50be (context), flemish-energy-decree-2010/p-ea8d953ecc00d92e328f10f2 (cited), flemish-energy-decree-2010/p-000628d5763d81a744aba026 (cited), flemish-energy-decree-2010/p-b6510ac1d79bfd4a053b6b23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dc1476a-cc7d-48c5-b9f1-672a7428f16e","kind":"obligation","title":"Energiebesluit art. 8.8.1, § 2, second to fourth paragraphs: the organiser of a quality framework for airtightness tests or ventilation reports guarantees quality by desk and on-site controls with enforcement: at least 10% of each control type a year, mainly by random sample, topped up by targeted controls so that 90% of active testers or reporters get both a desk and an on-site control at least once a year, and at least half of on-site controls on the reported flow rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-ea8d953ecc00d92e328f10f2","versionId":"1407452","versionStart":"2020-11-07","quote":"§ 1. Een organisator van een kwaliteitskader voor de uitvoering van luchtdichtheidstesten, zoals vastgelegd door de minister, of de opmaak van ventilatieverslagen, zoals vastgelegd door de minister, moet minstens aan de in paragraaf 2 vermelde voorwaarden voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"De organisator van een kwaliteitskader garandeert de kwaliteit van de luchtdichtheidsmetingen en ventilatieverslaggeving door het uitvoeren van bureaucontroles en controles ter plaatse in combinatie met een efficiënte handhaving. Het minimum aantal jaarlijkse bureaucontroles en het minimum aantal jaarlijkse controles ter plaatse, voornamelijk op basis van een willekeurige steekproef, bedraagt elk 10%."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"De steekproefsgewijze controles worden aangevuld met gerichte controles, zodat 90% van de actieve luchtdichtheidsmeters en ventilatieverslaggevers minstens 1 keer per jaar een bureaucontrole en een controle ter plaatse krijgt."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"Minstens de helft van de controles ter plaatse heeft betrekking op de correctheid van de gerapporteerde lekdebieten (bij luchtdichtheid) of mechanische debieten (bij ventilatiesystemen)."}],"actor":{"text":"Organiser of a quality framework for carrying out airtightness tests or drawing up ventilation reports, as laid down by the minister (art. 8.8.1, § 1).","evidenceIds":["e1"]},"action":{"text":"Guarantees the quality of airtightness measurements and ventilation reporting by carrying out desk controls and on-site controls combined with efficient enforcement.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to an organiser of a quality framework for airtightness tests or ventilation reports as laid down by the minister; § 2 sets minimum conditions ('minstens').","evidenceIds":["e1"]}],"timing":[{"text":"Yearly: the minimum percentages are annual and the 90% coverage is at least once a year.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Minimum annual desk controls and minimum annual on-site controls are each 10%, mainly on the basis of a random sample.","evidenceIds":["e2"]},{"text":"Random-sample controls are supplemented by targeted controls so that 90% of active airtightness testers and ventilation reporters receive at least one desk control and one on-site control a year.","evidenceIds":["e3"]},{"text":"At least half of the on-site controls concern the correctness of the reported leakage flow rates (airtightness) or mechanical flow rates (ventilation systems); this is a share of the on-site controls, not of the practitioners.","evidenceIds":["e4"]}],"limitations":["Text read in the archived Codex Vlaanderen Energiebesluit of 19 November 2010 (flemish-energy-decree-2010), art. 8.8.1, publisher version 1407452, start 2020-11-07, no end date and no later or future version archived. Force on 16 December 2026 was not verified against the Belgian Official Gazette.","Recognition of the organiser is applied for at VEKA with a description showing the art. 8.8.1, § 2 conditions are met, and VEKA may suspend or withdraw it when they are no longer met (Energiebesluit art. 8.8.2, archived version from 2026-07-20); not bound as evidence here. The ministerial quality frameworks referred to in § 1 were not read and stay unknown.","Relevance to Flie: binds the organiser of a ministerially laid-down quality framework for airtightness tests or ventilation reports, not a construction company or an individual tester as such.","LR5 improvement 2026-12-16: split from the compound record lk-000628d5-763d-41a7-a4ab-a026d4e5f6a7, which two blind Opus initial reviews (run-lr5-opus-w22-790f-a and -b, package lp-790f33943abfa32e34a13af7) found joined the qualification procedure and the control regime of art. 8.8.1, § 2. This record states the control regime; added the at-least-half on-site flow-rate share that a GPT-6.2 review (chatgpt-p1012-20261214-1952) found missing, and the § 1 scope. Quotations re-checked against the archived text.","Not covered here: the other separate § 2 duties of the organiser (unpredictability of controls when a result is submitted, a consultable database of conformity declarations with data security and privacy compliance, a confidentiality policy, and impartiality with no members or directors who themselves perform the measurements or reports). They have no record yet.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-000628d5-763d-41a7-a4ab-a026d4e5f6a7","evidenceIds":["e2"],"note":"Atomic successor: art. 8.8.1, § 2, second to fourth paragraphs (control regime and quotas)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 8.8.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69297d33-c7b2-4397-a554-7641c3d4e5f6

- inputSha256: `400ee3b9fe20eac9c4cb4ee6e01a24c9f05170abb02c5f73e7808b2969a92ce9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-423535d35efda6188f7b01cc (cited), flemish-energy-decree-2010/p-69297d33c7b22397b5547641 (cited), flemish-energy-decree-2010/p-4ec5adbee88f494fa282b8ec (context), flemish-energy-decree-2010/p-53f324a0dac107b847d713ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69297d33-c7b2-4397-a554-7641c3d4e5f6","kind":"exception","title":"Archived public office and school renewable energy early trigger","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-69297d33c7b22397b5547641","versionId":"1454275","versionStart":"2023-01-01","quote":"§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2."}],"actor":{"text":"Public organisation constructing a new office or school building","evidenceIds":["e1"]},"action":{"text":"Apply the legacy paragraph 1 renewable-energy requirement at the earlier public-office/school application trigger.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Newly erected office or school building of a public organisation; notification made or planning/environmental planning permit applied for.","evidenceIds":["e1"]}],"timing":[{"text":"Special public-office/school trigger from 1 January 2013, rather than the ordinary office/school trigger from 1 January 2014.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Legacy paragraph 1 requirement is at least 10 kWh/year per m² usable floor area from renewable sources through referenced systems.","evidenceIds":["e2"]}],"limitations":["Archived article 9.1.12/3., publisher version 1454275; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical early applicability provision only; read paragraph 1 and successor versions.","The 2013/2014 dates are notification or application triggers, not construction commencement dates. Later EPN regimes must be assessed separately; authentic historical amendment and transition remain unresolved. Historical context only, no current compliance determination."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Energiebesluit art. 9.1.12/3 §1 first paragraph and art. 9.1.12/2 eligible systems","sourceId":"flemish-energy-decree-2010","evidenceIds":["e2"],"note":"Legacy office/school requirement; do not substitute the later EPN cohort record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.1.12/3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33906a1a-0bb3-4e59-944f-fdba85b7f304

- inputSha256: `c880345959c3cf1ffe5f6f55355a258f1b6948cf083caf19b4c50fb8e6a0d348`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-7baaf2b6af4214a392e95e10 (context), flemish-energy-decree-2010/p-861e5094a466b0dcb66f7439 (cited), flemish-energy-decree-2010/p-50c960768fc6ef558498d9b7 (context), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-9c0a48dea3c8b4e60ca5f684 (cited), flemish-energy-decree-2010/p-590cd4b6ab19db68d5fd00f2 (context), flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33906a1a-0bb3-4e59-944f-fdba85b7f304","kind":"exception","title":"Energiebesluit art. 9.1.22/1: buildings of agricultural businesses with a low energy need, or used by a sector under an energy-performance policy agreement (not EPW or EPN units), may be exempted from one or more EPB requirements; a general exemption is set by the minister after VEKA advice (art. 9.1.30, § 4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-861e5094a466b0dcb66f7439","versionId":"1483052","versionStart":"2023-09-07","quote":"Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"sourceId":"flemish-energy-decree-2010","id":"e2","passageId":"p-9c0a48dea3c8b4e60ca5f684","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 4. In afwijking van § 2 en § 3 kan de minister, na advies van het VEKA, algemene vrijstellingen en afwijkingen, vermeld in artikel 9.1.22/1, artikel 9.1.23, tweede lid, en artikel 9.1.26 tot en met 9.1.29/1, bepalen."},{"sourceId":"flemish-energy-decree-2009","id":"e3","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"sourceId":"flemish-energy-decree-2009","id":"e4","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;"}],"actor":{"text":"The minister, after advice of VEKA, who may set general exemptions under art. 9.1.22/1 (art. 9.1.30, § 4); the buildings concerned are those of agricultural businesses described in art. 9.1.22/1.","evidenceIds":["e1","e2"]},"action":{"text":"Buildings of agricultural businesses with a low energy need, and buildings of agricultural businesses used by a sector covered by an energy policy agreement on energy performance, may be exempted from one or more EPB requirements of this chapter; EPW and EPN units are excluded. The exemption is not automatic.","evidenceIds":["e1"]},"conditions":[{"text":"Statutory basis: the Energy Decree of 8 May 2009, art. 11.1.4, 8°, allows the Flemish Government to grant exemptions or derogations from the EPB requirements only for agricultural buildings not intended for habitation (niet voor bewoning bestemde gebouwen) with a low energy need or used by a sector under an energy-performance policy agreement.","evidenceIds":["e3","e4"]}],"limitations":["Publisher version 1483052, recorded period 2023-09-07T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","LR5 improvement 2026-12-16: named the authority (minister after VEKA advice, art. 9.1.30, § 4, version from 20 July 2026, the only archived version) and the statutory limit to agricultural buildings not intended for habitation (Energy Decree art. 11.1.4, 8°, version from 9 April 2022). The ministerial exemption actually set for low-energy agricultural buildings (ministerial decree of 28 December 2018, art. 54) is held separately in lk-0cf09d12-dd58-4d4d-a426-fa0d67248010; it is an implementing rule, not a duplicate of this enabling provision. No general exemption for agricultural buildings under a sector energy policy agreement was found in the archive, so for those buildings the exemption stays UNKNOWN."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.1.30, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-306f98a9-b89c-489a-af38-de43d4e5f6a7

- inputSha256: `1367351688f30f198bd410b0fb937a7b8efb86de218c3a46fdf6c4323d6716f2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b6510ac1d79bfd4a053b6b23 (context), flemish-energy-decree-2010/p-306f98a9b89c289a9f38de43 (cited), flemish-energy-decree-2010/p-30d8f2b778771b519108a6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306f98a9-b89c-489a-af38-de43d4e5f6a7","kind":"reference","title":"Energiebesluit art. 9.1.32/2: the minister may impose quality requirements on EPB reporters (verslaggevers) when applying the calculation method of annexes V to XIII, set rules on their implementation and on the controls and the requirements for the control bodies (enabling power, not self-executing)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-306f98a9b89c289a9f38de43","versionId":"1407461","versionStart":"2020-11-07","quote":"De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May specify quality requirements for reporters, implementation and control procedures, and requirements for inspectors","evidenceIds":["e1"]},"conditions":[{"text":"In the context of applying the calculation method referred to in Annexes V through XIII of the Energiebesluit.","evidenceIds":["e1"]}],"limitations":["Archived article 9.1.32/2., publisher version 1407461; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Enabling provision, not itself a mandatory certification scheme.","This concerns EPB reporters as such; the contractor-specific power (quality requirements and controls for contractors) is in art. 9.1.32/1 and held in lk-d3b6a51c-72e1-4ad0-9d83-a126c5f8e974. No implementing scheme or mandatory certification is inferred.","LR5 improvement 2026-12-16: the ministerial decree of 28 December 2018 (flemish-energy-ministerial-decision) is archived and contains reporter training, recognition and quality-assurance chapters, but no provision of it was found that states it implements art. 9.1.32/2; whether and how quality requirements and controls under this power apply to a given reporter stays UNKNOWN until such a provision is identified. Art. 9.1.32/2 version 1407461 is the only archived version; a contractor that is not acting as reporter is not addressed by this power."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.1.32/2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5

- inputSha256: `bef8680645684f08d7b5b3769e13c533d1b34f5762efec2e8b3f756b30d89d55`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e172165596d972044ecf078b (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5","kind":"exception","title":"Flemish Energiebesluit: Non-residential EPC exception for declaratory deeds","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."}],"actor":{"text":"Parties subject to cited non-residential EPC duties","evidenceIds":["e1"]},"action":{"text":"The cited EPC obligations do not apply to authentic deeds of declaratory effect","evidenceIds":["e1"]},"limitations":["Archived article 9.2.10/0., publisher version 1483088, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-07","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.2.10/0, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92db15a6-c9e6-4ad2-8b10-a3f976e41d25

- inputSha256: `e8a19e31fd61d599a44e4e7d5362237a80d293afdf245f664091389d4889514c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-931d380e7e54a100c7b454ad (context), flemish-energy-decree-2010/p-87a2253a8cda9ee0c41eafd3 (cited), flemish-energy-decree-2010/p-31a8057ae51bfcd332c3f31e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92db15a6-c9e6-4ad2-8b10-a3f976e41d25","kind":"obligation","title":"EPC database access for type A experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-87a2253a8cda9ee0c41eafd3","versionId":"1431009","versionStart":"2021-08-20","quote":"§ 1. Een energiedeskundige type A heeft alleen toegang tot de energieprestatiecertificatendatabank voor de gebouwen die hij zelf heeft gecertificeerd. Als de energiedeskundige type A een werknemer is van een rechtspersoon, heeft hij toegang tot alle gebouwen waarvoor de rechtspersoon als energiedeskundige optreedt. De minister kan nadere regels vaststellen voor die toegang."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-87a2253a8cda9ee0c41eafd3","versionId":"1431009","versionStart":"2021-08-20","quote":"In afwijking van het eerste lid heeft elke energiedeskundige type A toegang tot de energieprestatiecertificatendatabank voor de gegevens van het energieprestatiecertificaat gemeenschappelijke delen, vermeld in artikel 9.2.5/1."}],"actor":{"text":"Type A energy expert","evidenceIds":["e1","e2"]},"action":{"text":"Access only buildings the expert certified, subject to statutory exceptions","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Employee of a legal person may access buildings certified by that legal person; all type A experts may access common-parts EPC data.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 9.2.2., publisher version 1431009; start metadata 2021-08-20T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-08-20","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.2.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-f35aa7198109dd0fb6092f82 (context by lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7)

```text
Binnen de perken van de beschikbare begrotingsmiddelen of de middelen die de minister daarvoor, na beslissing van de Vlaamse Regering, in het Energiefonds reserveert, kan conform dit hoofdstuk aan niet-commerciële instellingen steun worden verleend voor sectorfederatieovereenkomsten in het Vlaamse Gewest.
```

### flemish-energy-decree-2010 p-a41a8213268cb83adc13ffbd (cited by lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7)

```text
§ 1. De steun voor een sectorfederatieovereenkomst wordt toegekend in de vorm van een subsidie. De subsidie wordt toegewezen via een call-systeem. De minister bepaalt per call het maximale steunbedrag waarvoor projecten geselecteerd kunnen worden. De subsidie bedraagt per sectorfederatieovereenkomst maximaal 100.000 euro op jaarbasis.
Een sectorfederatieovereenkomst heeft tot doel om de niet energie-intensieve ondernemingen die lid zijn van de niet-commerciële instelling, aan te zetten om investeringen voor de verbetering van de energie-efficiëntie uit te voeren die niet verplicht zijn door de regelgeving die van toepassing is op de leden van die niet-commerciële instelling. Hierbij kan onder andere ontzorging door de niet-commerciële instelling aangeboden worden aan haar leden om te voldoen aan de wettelijke verplichtingen, zoals bijvoorbeeld het opstellen van een energieaudit onderneming, of een energiebalans onderneming, en ook het ontzorgen van de uitvoering van de verplichte maatregelen, of no-regret maatregelen. Het doel is om door die ontzorging de leden ook aan te zetten om verder te gaan dan de verplichtingen en ook om de realisatie van niet-verplichte maatregelen te bewerkstelligen.
```

### flemish-energy-decree-2010 p-df8cbde6c67b63fa63f0f8b9 (context by lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7)

```text
§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten.
```

### flemish-energy-decree-2010 p-842b7e7a3df3776c9e4b351b (context by lk-98b4b963-e73a-4fdb-a07f-3194d4e5f6a7)

```text
§ 3. Een sectorfederatieovereenkomst heeft een duur van maximaal vier jaar.
```

### flemish-energy-decree-2010 p-98b4b963e73aafdb607f3194 (cited by lk-98b4b963-e73a-4fdb-a07f-3194d4e5f6a7)

```text
§ 1. De niet-commerciële instellingen dienen een aanvraag voor een subsidie als vermeld in artikel 7.18.2, in na een oproep die de minister bekend maakt in het Belgisch Staatsblad.
De oproep wordt voor de minister opgesteld door het VEKA en bevat minstens de volgende elementen:
1° de te bereiken doelgroepen;
2° de budgettaire enveloppe;
3° de activiteiten waarvoor minimaal resultaatsverbintenissen moeten worden behaald;
4° de minimale rapporteringsvereisten;
5° de uiterste indieningsdatum;
6° de beoordelingscriteria en de weging ervan;
7° de beoordelingsprocedure en de wijze van jurering;
8° de minimumscore die behaald moet worden.
De niet-commerciële instellingen dienen de aanvraag voor een subsidie als vermeld in artikel 7.18.2 in met de documenten die het VEKA daarvoor ter beschikking stelt op haar website.
```

### flemish-energy-decree-2010 p-26a90008bcfcdb4e9469ff67 (context by lk-98b4b963-e73a-4fdb-a07f-3194d4e5f6a7)

```text
§ 2. Het VEKA beoordeelt de ontvankelijkheid van de aanvragen aan de hand van volgende criteria:
1° de aanvrager is een niet-commerciële instelling;
2° de aanvraag is ingediend op de formulieren die daarvoor zijn voorzien;
3° de aanvraag is volledig en correct ingevuld;
4° de aanvraag is tijdig ingediend.
Het VEKA brengt de aanvrager van wie het aanvraagdossier ontvankelijk is, daarvan binnen een maand nadat het VEKA de aanvraag heeft gekregen, op de hoogte van zijn beslissing over de ontvankelijkheid.
Het VEKA brengt de aanvrager van wie het aanvraagdossier niet ontvankelijk is, binnen een maand nadat het VEKA de aanvraag heeft gekregen, op de hoogte van zijn beslissing over de onontvankelijkheid . Die kennisgeving bevat al de volgende elementen:
1° de motivering conform artikel 2 van de wet van 29 juli 1991 betreffende de uitdrukkelijke motivering van de bestuurshandelingen;
2° de mogelijkheid om alsnog binnen tien dagen vanaf de datum van de kennisgeving de aanvraag te vervolledigen.
```

### flemish-energy-decree-2010 p-5e9230ee04e8bd89dc10eb54 (context by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
De subsidieaanvraag wordt ingediend bij het VEKA door middel van een op de website van het VEKA ter beschikking gesteld aanvraagformulier. De projectkosten worden aangetoond door middel van facturen. Alleen facturen die dateren van na de subsidieaanvraag komen in aanmerking.
Het VEKA rangschikt de aanvragen in volgorde van indienen.
De projecten die het eerst gerangschikt staan, worden gesubsidieerd tot het maximumsteunbedrag van 200.000 euro voor het betreffende kalenderjaar bereikt is. De resterende aanvragen worden doorgeschoven naar de volgende indieningsronde en daar opnieuw gerangschikt, samen met de nieuwe aanvragen.
```

### flemish-energy-decree-2010 p-779ec0b8e3d6de956d654909 (cited by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
De subsidieaanvraag wordt ingediend na een oproep die bekend wordt gemaakt in het Belgisch Staatsblad.
De oproep bevat minstens de volgende elementen :
1° de te bereiken doelgroepen;
2° de budgettaire enveloppe;
3° de activiteiten waarvoor minimaal resultaatsverbintenissen moeten worden behaald;
4° de minimale rapporteringsvereisten;
5° de uiterste indieningsdatum;
6° de beoordelingscriteria en de weging ervan;
7° de beoordelingsprocedure en de wijze van jurering;
8° de minimumscore die behaald moet worden.
De promotoren dienen de aanvraag tot het verkrijgen van de subsidie in met de documenten die daarvoor ter beschikking worden gesteld op de website van het VEA.
```

### flemish-energy-decree-2010 p-a2c06016ff5024e194b3bc63 (cited by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
Het VEKA beoordeelt de ontvankelijkheid van de aanvragen aan de hand van volgende criteria :
1° de promotor is een niet-commerciële instelling of publiekrechtelijke rechtspersoon;
2° de aanvraag werd ingediend op de daarvoor voorziene formulieren;
3° de aanvraag is volledig en correct ingevuld;
4° de aanvraag werd tijdig ingediend.
De promotor van wie het aanvraagdossier ontvankelijk is, wordt daarvan binnen een week na ontvangst schriftelijk op de hoogte gebracht.
De promotor van wie het aanvraagdossier niet ontvankelijk is, wordt daarvan binnen een week na ontvangst schriftelijk op de hoogte gebracht. Die kennisgeving vermeldt de motivering en de mogelijkheid om alsnog binnen een termijn van tien dagen vanaf de datum van de kennisgeving de aanvraag te vervolledigen.
```

### flemish-energy-decree-2010 p-e8872ea437b2e3a1ee71805b (context by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
§ 7. Het resultaat van de verdeling van de kosten van het thermische of warmwaterverbruik wordt minstens jaarlijks op een duidelijke manier aan de eindgebruikers van thermische energie bezorgd, rekening houdend met de bepalingen uit artikel 3/1.4.1, tweede lid, punt 1° en 1/1°. Daarbij worden de verbruikte eenheden aan warmte, koude en warm water en de bijbehorende eenheidsprijs vermeld. De verbruikte eenheden worden minstens weergegeven in kWh wanneer er individuele verbruiksmetingen voor het warmte-, koelings- of warmwaterverbruik beschikbaar zijn, in een dimensieloze grootheid bij warmtekostenverdelers en minstens in m3 voor metingen op basis van een warmwatermeter.
```

### flemish-energy-decree-2010 p-6eed60f68041d999976f50be (cited by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7, lk-3accb803-2c25-4585-9613-93754518e593, lk-5dc1476a-cc7d-48c5-b9f1-672a7428f16e)

```text
Binnen de perken van de beschikbare begrotingsmiddelen of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, kan overeenkomstig deze afdeling aan niet-commerciële instellingen en publiekrechtelijke rechtspersonen steun worden verleend voor energieconsulentenprojecten in het Vlaamse Gewest.
Ook samenwerkingsverbanden van verschillende niet-commerciële instellingen en/of publiekrechtelijke rechtspersonen komen in aanmerking voor steun.
```

### flemish-energy-decree-2010 p-ea8d953ecc00d92e328f10f2 (cited by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7, lk-3accb803-2c25-4585-9613-93754518e593, lk-5dc1476a-cc7d-48c5-b9f1-672a7428f16e)

```text
§ 1. Een organisator van een kwaliteitskader voor de uitvoering van luchtdichtheidstesten, zoals vastgelegd door de minister, of de opmaak van ventilatieverslagen, zoals vastgelegd door de minister, moet minstens aan de in paragraaf 2 vermelde voorwaarden voldoen.
```

### flemish-energy-decree-2010 p-33460f576ff6e66dae59d238 (context by lk-779ec0b8-e3d6-4e95-ad65-4909d4e5f6a7, lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
De ontvankelijke subsidieaanvragen worden door het VEKA individueel getoetst aan de criteria, vermeld in artikel 7.2.19.
```

### flemish-energy-decree-2010 p-0ddf0b9d17197e42a15662d1 (cited by lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
§ 2. Het VEKA maakt een rangschikking op van alle aanvragen met per aanvraag een gemotiveerd advies.
```

### flemish-energy-decree-2010 p-58c5a28a9e04c462da7acd8f (cited by lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
§ 3. Tot de budgettaire enveloppe voor de oproep opgebruikt is, sluit de minister met de best gerangschikte promotoren van wie de subsidieaanvraag minstens de minimumscore behaalde een subsidieovereenkomst. Vooraleer de subsidieovereenkomsten worden ondertekend, worden ze per mededeling voorgelegd aan de Vlaamse Regering.
De subsidieovereenkomst bevat minstens de volgende elementen :
1° begunstigde;
2° toegekend steunbedrag;
3° resultaatsverbintenis;
4° looptijd;
5° uitbetalingsvoorwaarden;
6° toezicht en controle;
7° rapporteringsvoorwaarden;
8° mogelijkheid tot het vervroegd stopzetten van het project indien uit de opvolging zou blijken dat de uitvoering ervan niet voldoet aan de bepalingen van de subsidieovereenkomst.
De minister bezorgt een gemotiveerde beslissing aan de promotoren die vanwege de rangschikking van hun aanvraag niet in aanmerking komen voor een subsidie.
```

### flemish-energy-decree-2010 p-5e4b11f079c961864f058007 (context by lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
De subsidie wordt als volgt uitbetaald :
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
3° een derde schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.2.19, § 3, 4° is verstreken en na :
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van eer van de promotor dat de ingediende kosten niet gesubsidieerd werden of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-d9918032022e0ee0390bddea (context by lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7)

```text
§ 1. De volgende criteria worden bij de beoordeling van de subsidieaanvraag gehanteerd :
1° de mate waarin het project inspeelt op de beleidsaccenten in de oproep;
2° de deskundigheid en opgedane kennis van de promotor met betrekking tot het thema van de oproep;
3° de mate waarin de promotor via zijn huidige werking één of meer van de doelgroepen, vermeld in de oproep, bereikt en activeert;
4° de gevraagde subsidie voor het energieconsulentenproject.
```

### flemish-energy-decree-2010 p-ca31f72702d7161b10d5afbf (context by lk-10f2d89c-e244-4685-9ea2-f9e727bb246d)

```text
Het VEKA beoordeelt de ontvankelijkheid van de aanvragen aan de hand van volgende criteria:
1° de aanvrager is een OCMW;
2° het OCMW werkt samen met het lokale energiehuis, dat instaat voor het beheer van de leningen;
3° de aanvraag werd ingediend op de daarvoor voorziene formulieren;
4° de aanvraag is volledig ingevuld;
5° ...;
6° de steun wordt enkel aangewend onder de vorm van renteloze leningen voor de renovatie van de noodkoopwoningen en niet voor andere kosten verbonden aan het project.
De aanvrager van wie het aanvraagdossier ontvankelijk is, wordt daarvan binnen een maand na ontvangst schriftelijk op de hoogte gebracht.
De aanvrager van wie het aanvraagdossier niet ontvankelijk is, wordt daarvan binnen een maand na ontvangst schriftelijk op de hoogte gebracht. Die kennisgeving vermeldt de motivering.
```

### flemish-energy-decree-2010 p-effa814110725614d92b5dd0 (cited by lk-10f2d89c-e244-4685-9ea2-f9e727bb246d)

```text
De subsidie wordt verleend onder de vorm van een renteloze kredietlijn die aan het project wordt toegekend, met het oog op het verstrekken van renteloze leningen voor de renovatie van noodkoopwoningen aan de eigenaars van deze noodkoopwoningen.
De leningsbedragen worden niet aan de eigenaars van de noodkoopwoningen overgemaakt. In functie van de opgeleverde renovatiewerken in de respectievelijke woningen worden, na controle van de facturen, de verschuldigde bedragen op de rekening van de aannemers gestort. Tegelijkertijd wordt de renteloze kredietlijn voor die bedragen gedebiteerd.
De terbeschikkingstelling van de werkingsvergoeding, vermeld in artikel 7.2.22, §1, vierde lid, gebeurt op de volgende wijze:
1° een voorschot van 80% wordt uitbetaald na de toekenning van de steun door het VEKA. Het OCMW dient daarvoor een schuldvordering in.
2° de overige 20% wordt uitbetaald na de beëindiging van de renovatie van alle noodkoopwoningen in het project. Deze beëindiging blijkt uit het jaarlijkse verslag, vermeld in artikel 7.2.27, derde lid, jaarlijks verslag. Het OCMW dient daarvoor een schuldvordering in.
```

### flemish-energy-decree-2010 p-f5faf1b1a1eec585fed2892b (context by lk-10f2d89c-e244-4685-9ea2-f9e727bb246d)

```text
De projecten worden opgevolgd door een stuurgroep die door het VEKA wordt samengeroepen en geleid voor opvolging van de projecten, met het oog op opvolging van de goede verwerking van gegevens, de impactevaluatie van de call en inzake kennisuitwisseling tussen de partnerschappen.
Het OCMW geeft toelichting over de voortgang van het renovatieproject en over de realisatie van de vastgelegde resultaatsverbintenissen op verzoek van de stuurgroep.
Het OCMW dient jaarlijks uiterlijk op 31 maart van het daaropvolgende jaar een werkings- en financieel verslag bij het VEKA.
```

### flemish-energy-decree-2010 p-748597dc7674d9b6163404bf (context by lk-6bf812a0-6a51-4e09-bd32-8f72e5a301c6)

```text
§ 1. In afwijking van artikel 7.6.1, § 1, eerste lid wordt de steun niet verleend aan een aanvrager die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, en die de aanvrager niet heeft ondertekend of die hij niet naleeft.
Er wordt geen steun toegekend aan projecten met een IRR die groter is dan of gelijk is aan de IRR van 15 %.
Er kan geen steun worden toegekend voor de productie van biomethaan op basis van voedingsgewassen, als het biomethaan toegepast wordt als biobrandstof. De minister kan nadere regels vastleggen om te bepalen of het biomethaan op basis van voedingsgewassen is geproduceerd.
Biomethaan toegepast als biobrandstof moet voldoen aan de voorwaarden, vermeld in het koninklijk besluit van 8 juli 2018 houdende bepaling van productnormen voor transportbrandstoffen uit hernieuwbare bronnen.
De steun wordt alleen toegekend aan installaties waarvoor de uitgaven gerelateerd aan de bouw of aan de vernieuwing van de installatie dateren van na de principebeslissing van het VEKA, met betrekking tot de toekenning van steun aan de installatie in kwestie volgens 7.6.3, § 2 of aan bestaande installaties die een nieuwe principeaanvraag indienen volgens artikel 7.6.3, § 4, tweede lid. Ook als ze dateren van voor de principebeslissing van het VEKA worden uitgaven gerelateerd aan ontwerp, engineering, of vergunningsaanvragen wel beschouwd als in aanmerking komende kosten, maar enkel voor zover ze dateren van na de principeaanvraag. De minister kan, afhankelijk van de gebruikte productietechnologie, nadere regels vastleggen om te bepalen of een installatie als vernieuwd beschouwd kan worden.
Er kan geen steun verleend worden aan installaties voor de productie van biomethaan indien het biomethaan geproduceerd wordt uit organisch-biologische stof dat op dezelfde site gebruikt wordt in een installatie waarvoor groenestroomcertificaten of warmte-krachtcertificaten zijn toegekend of kunnen worden toegekend conform titel VII van het Energiedecreet van 8 mei 2009. In afwijking hiervan kan wel steun verleend worden als de steunperiode voor de installatie waarvoor groenestroomcertificaten of warmte-krachtcertificaten zijn toegekend of kunnen worden toegekend, al dan niet na verlenging, is afgelopen en de installatie enkel nog in aanmerking komt voor een ingrijpende wijziging.
De minister kan nadere regels vastleggen om te bepalen of een aanvraag aan deze criteria voldoet.
```

### flemish-energy-decree-2010 p-6a5a16e389fe7b594c8ac006 (cited by lk-6bf812a0-6a51-4e09-bd32-8f72e5a301c6, lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7)

```text
§ 2. De aanvrager die van de steun wil genieten, voorziet zijn installatie van de nodige meetapparatuur om permanent de biomethaanproductie en -injectie te meten, tenzij anders bepaald door het VEKA.
De meetapparatuur, vermeld in het eerste lid, de meetopstelling en de toegepaste meetprocedures voldoen aan de terzake geldende internationale en nationale normen. Voor alle meetinstrumenten kan een geldig ijkcertificaat worden voorgelegd, uitgereikt door een bevoegde instantie.
Het VEKA kan nadere regels vastleggen betreffende de manier waarop deze metingen uitgevoerd moeten worden.
```

### flemish-energy-decree-2010 p-6f1b1d603a117b093d02823d (cited by lk-6bf812a0-6a51-4e09-bd32-8f72e5a301c6, lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7)

```text
§ 3. In het geval de aanvrager een onderneming is, wordt de grootte van de onderneming, bepaald in de definitie van kleine en middelgrote ondernemingen, vastgesteld op basis van een verklaring op erewoord van de onderneming en op basis van de gegevens van de jaaromzet, het balanstotaal en het aantal werkzame personen.
De gegevens voor de berekening van de jaaromzet, het balanstotaal en het aantal werkzame personen worden vastgesteld op basis van de laatste jaarrekening die bij de Nationale Bank van België is neergelegd voor de indieningsdatum van de steunaanvraag, en die beschikbaar is via een centrale databank.
Om de omzet te berekenen, wordt een boekjaar van meer of minder dan twaalf maanden herberekend tot een periode van twaalf maanden.
Voor ondernemingen die geen jaarrekening moeten opmaken, worden de gegevens voor de berekening van de jaaromzet vastgesteld op basis van de laatste aangifte bij de directe belastingen voor de indieningsdatum van de steunaanvraag. De gegevens voor de berekening van het aantal werkzame personen worden in dat geval vastgesteld aan de hand van het aantal werknemers die in de onderneming waren tewerkgesteld gedurende de laatste vier kwartalen die de Rijksdienst voor Sociale Zekerheid kan attesteren voor de indieningsdatum van de steunaanvraag.
Bij recent opgerichte ondernemingen, waarvan de eerste jaarrekening nog niet is neergelegd en de eerste fiscale aangifte nog niet is uitgevoerd, worden de gegevens vastgesteld op basis van een financieel plan van het eerste productiejaar.
```

### flemish-energy-decree-2010 p-9527490786ed7c1d1e5804b6 (context by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7)

```text
§ 4. De aanvrager mag op de indieningsdatum van de steunaanvraag geen achterstallige schulden hebben bij de Rijksdienst voor Sociale Zekerheid en geen procedure op basis van Europees of nationaal recht hebben lopen waarbij een toegekende steun wordt teruggevorderd.
```

### flemish-energy-decree-2010 p-df53b8c1acd97f139a5681ba (cited by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7, lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 1. Onder de voorwaarden, vermeld in artikelen 1 tot en met 12 en artikel 41 van de Algemene Groepsvrijstellingsverordening en in dit besluit kan steun toegekend worden aan
1° installaties gelegen in het Vlaamse Gewest voor de productie en de injectie van biomethaan in het aardgasdistributienet of het vervoernet;
2° installaties gelegen in het Vlaamse Gewest voor de productie van biomethaan voor de toepassing als biobrandstof.
Aan de installatie mogen geen groenestroomcertificaten of warmte-krachtcertificaten zijn toegekend of kunnen worden toegekend.
De steun bedraagt maximaal 1 miljoen EUR per investeringsproject. De Vlaamse Regering kan van het maximale steunbedrag afwijken en beslissen over een steuntoekenning als het gevraagde steunbedrag hoger is dan 1 miljoen EUR.
De minister bepaalt het maximale bedrag van de totale steun op basis van de daarvoor op de algemene uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds.
```

### flemish-energy-decree-2010 p-03ce4666a49d29792e47c1ce (cited by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7, lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 2. De steun wordt toegekend in de vorm van een investeringssubsidie en toegewezen via een call-systeem.
De minister bepaalt per call het maximale steunbedrag waarvoor projecten kunnen geselecteerd worden.
```

### flemish-energy-decree-2010 p-ce9a54e24c1be932952c65ee (context by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7, lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 3. Per call kan hoogstens één steunaanvraag per installatie worden ingediend.
```

### flemish-energy-decree-2010 p-7ca86064c1f1894df95b0f9f (context by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7)

```text
§ 4. De aanvrager leeft de voorwaarden, vermeld in de Algemene Groepsvrijstellingsverordening, na.
```

### flemish-energy-decree-2010 p-bcf7a13431b684978a53163f (context by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7)

```text
§ 1. Binnen de opengestelde termijn van de call dient de aanvrager een principeaanvraag in. De principeaanvraag wordt ingediend aan de hand van een op de website van het VEKA ter beschikking gesteld elektronisch formulier.
De principeaanvraag bevat minstens de volgende gegevens:
1° investeringskost van de installatie;
2° financiële steun waarop beroep kan worden gedaan in het kader van andere ondersteuningsmaatregelen;
3° aangevraagde steun, uitgedrukt in euro en als percentage van de in aanmerking komende kosten;
4° berekening van de extra investeringskosten van de installatie ten opzichte van de investeringskosten van een referentie-installatie en een beschrijving van de referentie-installatie.
5° berekening van de IRR van het project met en zonder de aangevraagde steun, vermeld in punt 3°;
6° het vermogen;
7° het rendement;
8° de minimale hoeveelheid te produceren biomethaan tijdens de eerste vijftien jaar na de ingebruikname van de installatie;
9° de te realiseren CO2-besparing op basis van de minimale hoeveelheid te produceren biomethaan, vermeld in punt 8°.
In het tweede lid wordt verstaan onder de te realiseren CO2-besparing: de minimale hoeveelheid te produceren biomethaan tijdens de eerste vijftien jaar na de ingebruikname, vermeld in het tweede lid, 8° vermenigvuldigd met de conversiefactor. De CO2-emissie wordt berekend met een conversiefactor van 182,37 ton CO2/GWh.
Het VEKA beoordeelt de ontvankelijkheid van de principeaanvragen aan de hand van volgende criteria :
1° de principeaanvraag werd ingediend op de daarvoor voorziene formulieren;
2° de principeaanvraag is volledig en correct ingevuld.
De aanvrager van wie de principe-aanvraag niet ontvankelijk is, wordt daarvan binnen twee maanden na ontvangst schriftelijk op de hoogte gebracht. Die kennisgeving vermeldt de motivering en de mogelijkheid om een nieuwe principe-aanvraag in te dienen bij een volgende call.
```

### flemish-energy-decree-2010 p-3c1fb54c628cdb674adb4f28 (cited by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7, lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 2. Het VEKA onderzoekt of de projecten waarop de ontvankelijke principe-aanvragen betrekking hebben voldoen aan de voorwaarden, vermeld in artikel 7.6.2.
```

### flemish-energy-decree-2010 p-759878b865dc8db7c23eb41e (cited by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7, lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 3. Het VEKA rangschikt de ingediende projecten. Elk project krijgt een score op 100 punten, waarvan 50 punten afhankelijk zijn van de kostenefficiëntie en 50 punten van de CO2-efficiëntie. De punten voor kostenefficiëntie worden berekend naargelang het gevraagde steunpercentage. Voor die berekening wordt de aangevraagde steun, vermeld in paragraaf 1, tweede lid, 3°, samen met andere financiële steun als vermeld in paragraaf 1, tweede lid, 2°, uitgedrukt in een totaal steunpercentage van de in aanmerking komende kosten. Daarbij wordt ervan uitgegaan dat andere ondersteuningsmaatregelen volledig benut worden. De punten voor kostenefficiëntie worden berekend als 50 keer het laagste berekende steunpercentage van alle projecten, gedeeld door het berekende steunpercentage voor het project. De CO2-efficiëntie wordt berekend op basis van de te realiseren CO2-besparing uit de besparing, vermeld in paragraaf 1, tweede lid, 9° gedeeld door de in aanmerking komende kosten. De punten voor CO2-efficiëntie worden berekend als 50 keer de berekende CO2-efficiëntie voor het project, gedeeld door de hoogste CO2-efficiëntie van alle projecten. Projecten met eenzelfde puntentotaal worden gerangschikt op indientijdstip, waarbij een vroeger indientijdstip beter gerangschikt wordt. Als er meer dan één ontvankelijk project is ingediend, komen van alle ontvankelijke projecten de 10% projecten met het laagste puntentotaal en in ieder geval het project met het laagste puntentotaal niet in aanmerking voor steun. De projecten die wel in aanmerking komen voor steun met het hoogste puntentotaal, worden gesteund tot het budget, vermeld in artikel 7.6.1, § 2, tweede lid, is opgebruikt.
De minister kan op voorstel van het VEKA nadere regels vastleggen om het totale steunpercentage en de te realiseren CO2-besparing te berekenen.
Het totaal van de uit te betalen steun voor een installatie, inclusief andere financiële ondersteuningsmaatregelen, zal niet hoger zijn dan
1° 65 % van de in aanmerking komende kosten voor kleine ondernemingen;
2° 55 % van de in aanmerking komende kosten voor middelgrote ondernemingen;
3° 45 % van de in aanmerking komende kosten voor grote ondernemingen;
4° 65 % van de in aanmerking komende kosten voor andere aanvragers.
Projecten waarbij de aangevraagde steun hoger ligt, komen echter niet in aanmerking voor ondersteuning.
De in aanmerking komende kosten zijn de extra investeringskosten van de installatie ten opzichte van de investeringskosten van een referentieinstallatie zonder de exploitatiekosten en -baten in rekening te nemen. De minister kan op voorstel van het VEKA nadere regels vastleggen om deze extra investeringskosten te berekenen en kan op voorstel van het VEKA vastleggen wat de referentieinstallatie is. De minister kan op voorstel van het VEKA ook verder verduidelijken voor welke delen van een installatie of van projecten conform het Energiebesluit geen groenestroomcertificaten of warmtekrachtcertificaten werden toegekend of kunnen worden toegekend, en die dus kunnen beschouwd worden voor het bepalen van de in aanmerking komende kosten.
Investeringen die in aanmerking komen voor ondersteuning in het kader van het besluit van de Vlaamse Regering van 17 december 2010 tot toekenning van steun aan ondernemingen voor ecologie-investeringen in het Vlaamse Gewest, of het besluit van de Vlaamse Regering van 16 november 2012 tot toekenning van steun aan ondernemingen voor strategische ecologie-investeringen in het Vlaamse Gewest, eveneens rekening houdend met de verdere uitvoeringsbepalingen bij deze besluiten, komen niet in aanmerking voor de steun volgens artikel 7.6.1, § 1.
Het VEKA betekent aan de aanvrager zijn principebeslissing betreffende de al dan niet toekenning van de steun.
Het VEKA houdt een databank bij van alle voor ondersteuning goedgekeurde projecten met de maximaal toe te kennen steun.
Het uit te betalen steunbedrag wordt bepaald door toepassing van het steunpercentage, aangevraagd in het kader van dit besluit, zoals vermeld in § 1, tweede lid, 3°, op de werkelijke in aanmerking komende kosten gestaafd door facturen. Indien de werkelijk bekomen steun uit andere ondersteuningsmaatregelen hoger ligt dan opgegeven in de aanvraag volgens § 1, tweede lid, 2°, wordt de uit te betalen steun in dezelfde mate verminderd, of wordt de reeds uitbetaalde steun in dezelfde mate teruggevorderd. De aanvrager deelt elk verschil tussen de financiële steun waarop beroep wordt gedaan zoals opgegeven in de aanvraag volgens § 1, tweede lid, 2°, en de werkelijk bekomen steun onmiddellijk mee aan het VEKA.
Voor alle geselecteerde projecten wordt een bankwaarborg gesteld ten gunste van het Vlaamse Gewest. De bankwaarborg bedraagt 7,5% van het steunbedrag dat is opgenomen in de beslissing, vermeld in het zevende lid, en bedraagt minstens 2000 euro. Uiterlijk negentig dagen na de betekening van de beslissing, vermeld in het zevende lid, bezorgt de begunstigde de bankwaarborg aan het VEKA. Als de aanvrager het gevraagde bewijs niet bezorgt binnen de voormelde termijn, wordt het bedrag van de bankwaarborg verhoogd tot 15% van het steunbedrag dat is opgenomen in de beslissing, vermeld in het zevende lid, en bedraagt de bankwaarborg minstens 4000 euro. Uiterlijk honderdvijftig dagen na de betekening van de beslissing, vermeld in het zevende lid, bezorgt de begunstigde een bewijs van de verhoogd bankwaarborg aan het VEKA. Als de aanvrager het gevraagde bewijs van de verhoogde bankwaarborg niet bezorgt binnen de voormelde termijn wordt hij uitgesloten van deelname aan de volgende vijf calls voor de ondersteuning van biomethaan.
```

### flemish-energy-decree-2010 p-3ab20cb64e178140d6501f0e (context by lk-6f1b1d60-3a11-4b09-ad02-823dd4e5f6a7, lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 4. Projecten die na het toekennen van de principebeslissing, vermeld in § 3, achtste lid, niet aan de volgende voorwaarden voldoen verliezen hun recht op steun :
1° uiterlijk binnen een jaar na de datum van de principebeslissing een bewijs van de start van de procedure tot het bekomen van een milieueffectrapport, als vermeld in titel IV van het DABM, of een aanvraag tot het bekomen van een milieuvergunning, een stedenbouwkundige vergunning of een omgevingsvergunning kunnen voorleggen;
2° uiterlijk binnen twee jaar na de datum van de principebeslissingen gedurende 10 jaar na de datum van ingebruikname beschikken over de vereiste milieuvergunningen, stedenbouwkundige vergunningen of omgevingsvergunningen;
3° uiterlijk binnen de vier jaar na de datum van de principebeslissing in gebruik genomen zijn. Een beroep bij een administratief rechtscollege schorst de termijnen, vermeld in het eerste lid, 1°, 2° en 3°.
De minister kan de termijn, vermeld in 1°, op gemotiveerd verzoek verlengen. Projecten die later dan de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° verliezen hun recht op steun volledig. In afwijking daarvan, geldt voor steunaanvragen die vanaf 1 september 2022 worden ingediend, dat als het project later dan de termijn in 3° in gebruik is genomen, het steunbedrag dat is opgenomen in de beslissing vermeld in paragraaf 3, zevende lid, met 1% per maand wordt verminderd. Bij steunaanvragen die vanaf 1 september 2022 worden ingediend, verliezen projecten die later dan drie jaar na de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° hun recht op steun volledig.
Indien aan bovenstaande voorwaarden niet wordt voldaan, zal reeds toegekende steun worden teruggevorderd en kan steeds een nieuwe principe-aanvraag, vermeld in paragraaf 1, ingediend worden.
```

### flemish-energy-decree-2010 p-fe5d4c2cb27a1f6bc739f5f5 (cited by lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 5. Nadat een volledig keuringsverslag zoals vermeld in artikel 7.6.4, § 1 werd opgesteld, dient de aanvrager een definitieve steunaanvraag in bij het VEKA. De definitieve steunaanvraag wordt ingediend aan de hand van een op de website van het VEKA ter beschikking gesteld elektronisch formulier en omvat minstens volgende informatie :
1° het volledige keuringsverslag, vermeld in artikel 7.6.4, § 1;
2° een technische beschrijving van de installatie as built;
3° een energiestroomschema van de installatie as built, met minstens de aanduiding van alle meetinstrumenten en eventuele aanwezige warmtekracht- of groenestroominstallaties;
4° een beschrijving van de energiebronnen die aangewend zullen worden;
5° een verwijzing naar de verleende milieuvergunningen, stedenbouwkundige vergunningen en omgevingsvergunningen.
Als uit de definitieve steunaanvraag blijkt dat de installatie as built afwijkt ten opzichte van het door de principebeslissing gevatte dossier, kan het VEKA in zijn definitieve beslissing tot toekenning van steun afwijken van de principebeslissing met uitzondering van het maximaal toegekende steunbedrag uit de principebeslissing.
Het VEKA betekent zijn definitieve beslissing tot toekenning van de steun aan de aanvrager.
Het VEKA houdt in een databank de definitieve beslissing tot toekenning van de steun bij.
```

### flemish-energy-decree-2010 p-e4a0eebbad5680fa5ac7dd23 (context by lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f)

```text
§ 1. De geaccrediteerde keuringsinstantie bevestigt in het volledige keuringsverslag dat de metingen die met behulp van de meetapparatuur, vermeld in artikel 7.6.2, § 2, zijn verricht, voldoen aan de voorwaarden, vermeld in artikel 7.6.2, § 2. Het keuringsverslag vermeldt ook alle meterstanden, de datum van ingebruikname en de gebruikte energiebron. Het keuringsverslag wordt door de aanvrager binnen de maand bezorgd aan het VEKA.
De aanvrager deelt vanaf de ingebruikname jaarlijks de de geproduceerde en geïnjecteerde hoeveelheid biomethaangas mee aan het VEKA. Het VEKA bepaalt op welke wijze deze gegevens worden overgemaakt.
De aanvrager houdt vanaf de ingebruikname een register bij met betrekking tot de voor productie van biomethaan gebruikte brandstof. Dit register wordt ten minste de werkdag na nieuwe aanvoer aangevuld met de meest recente gegevens. Indien het uitsluitend afvalstoffen betreft, wordt het afvalstoffenregister aanvaard dat bijgehouden moet worden overeenkomstig artikel 7.2.1.4. van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het VEKA bepaalt de vorm van het register, evenals welke gegevens erin opgenomen moeten worden en de wijze waarop het register aan het VEKA wordt overgemaakt. Het register wordt jaarlijks in digitale vorm overgemaakt aan het VEKA.
```

### flemish-energy-decree-2010 p-c0c51eff8096def971976610 (cited by lk-9a881bc3-2435-42e8-9771-b639af403985)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen leningen kwijtgescholden worden die het Vlaamse Gewest toegekend heeft aan energiehuizen waarmee een samenwerkingsovereenkomst, als vermeld in artikel 7.9.1, § 1, eerste lid, werd afgesloten.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de corresponderende lening waarvoor een particulier, een niet-commerciële instelling of een coöperatieve vennootschap in gebreke blijft, verminderd met een franchise van 250 euro per individuele lening die ten laste blijft van het energiehuis.
Indien de kredietnemer zijn verplichtingen niet nakomt, kan het energiehuis een termijn van drie maanden hanteren teneinde tot een minnelijke regeling te komen die minstens een maandelijkse aanzuivering van de betalingsachterstand inhoudt. Deze termijn gaat in de dag na het versturen van de in de kredietovereenkomst voorziene aangetekende aanmaning, die tijdig dient te gebeuren. Indien na het verstrijken van voormelde termijn van drie maanden geen minnelijke regeling werd getroffen met de in gebreke blijvende kredietnemer of indien de kredietnemer zijn verplichtingen onder de minnelijke regeling niet nakomt, is het energiehuis ertoe gehouden zijn recht tot opzegging van de kredietovereenkomst binnen de maand uit te oefenen in overeenstemming met de bepalingen en gebruik makend van de termijnen die zijn opgenomen in de kredietovereenkomst.
De kwijtschelding kan alleen worden ingeroepen nadat het energiehuis de lening aan de particulier, de niet-commerciële instelling of de coöperatieve vennootschappen formeel heeft opgezegd in overeenstemming met de bepalingen en gebruik makend van de termijnen die zijn opgenomen in de kredietovereenkomst.
Als een particulier die tot de prioritaire doelgroep van de energieleningen en van de verbouwlening behoort budgetbegeleiding of -beheer aanvaardt van het OCMW van de gemeente waar de kredietnemer zijn woonplaats heeft of van een erkende schuldbemiddelingsdienst, wordt de opzegging geacht gebeurd te zijn als die particulier in een formele schuldbemiddeling is opgenomen.
Na opzegging van de kredietovereenkomst maakt het energiehuis aanspraak op de realisatie van alle zakelijke en persoonlijke zekerheden.
Als een kwijtschelding werd verleend, worden alle bedragen die het energiehuis ontvangt van de in gebreke blijvende particulier, de niet-commerciële instellingen of de coöperatieve vennootschappen onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele met de verdere invordering gepaard gaande gerechtskosten in mindering worden gebracht.
Als de kwijtschelding geheel of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het energiehuis, ongeacht enig opzet daartoe, zal de uitstaande schuld ten aanzien van het Vlaamse Gewest en ten belope waarvan de kwijtschelding niet gebeurt, door het energiehuis verder worden afgelost op basis van het resterende aflossingsgedeelte van de mensualiteiten, vermeld in artikel 7.9.2, § 1, 7.9.2/0, § 1, of 7.9.2/0/7, zoals oorspronkelijk vastgelegd.
```

### flemish-energy-decree-2010 p-d2f452e1c888b94acbdb2224 (cited by lk-9a881bc3-2435-42e8-9771-b639af403985)

```text
§ 2. Het energiehuis dient eenmaal per jaar een aanvraag voor kwijtschelding in bij het VEKA. Daarbij worden alle dossiers van de vorige twaalf maanden gegroepeerd.
De aanvraag wordt gemotiveerd en is voorzien van alle bewijsstukken die aantonen dat aan alle voorwaarden voor de kwijtschelding is voldaan.
Het VEKA onderzoekt de aanvraag en vraagt eventueel aanvullende stukken of inlichtingen op bij het energiehuis.
Het VEKA bezorgt het aanvraagdossier, samen met zijn gemotiveerd advies, aan de minister.
```

### flemish-energy-decree-2010 p-55e2b270ae257b11b6ec3ad3 (context by lk-9a881bc3-2435-42e8-9771-b639af403985)

```text
§ 3. De minister neemt uiterlijk op 31 maart van elk jaar een beslissing over de aanvragen tot kwijtschelding.
```

### flemish-energy-decree-2010 p-a1e38a6833b1061944e51a1e (context by lk-9a881bc3-2435-42e8-9771-b639af403985)

```text
Binnen de beschikbare begrotingskredieten stelt het Vlaamse Gewest met een kredietlijn renteloze leningen ter beschikking van een energiehuis waarmee een samenwerkingsovereenkomst als vermeld in artikel 7.9.1, § 1, eerste lid, is gesloten.
De renteloze leningen, vermeld in het eerste lid, zijn terugbetaalbaar op basis van het aflossingsgedeelte van de mensualiteiten, die de leners, vermeld in artikel 7.9.2/0/8, aan het energiehuis verschuldigd zijn, met behoud van de toepassing van afdeling IV.
```

### flemish-energy-decree-2010 p-bba8ab5eababfd8a5afd3766 (context by lk-8f4c20e9-9d37-4f15-a0e6-5a32c7b9d814)

```text
...
```

### flemish-energy-decree-2010 p-2b42cae62140f68cc8e49dea (cited by lk-8f4c20e9-9d37-4f15-a0e6-5a32c7b9d814, lk-76ef5d20-c985-4594-aa15-292dd4e5f6a7, lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6)

```text
Om door het Vlaamse Gewest erkend te kunnen worden als respectievelijk energiedeskundige type A of type D, voldoet de kandidaat-energiedeskundige aan de volgende voorwaarden :
1° wat type A betreft houder zijn van een door het VEKA erkend getuigschrift betreffende een opleiding tot energiedeskundige type A, dat niet ouder is dan twaalf maanden;
2° zich ertoe verbinden de verklaring op erewoord voor energiedeskundige type A of type D na te leven;
3° geslaagd zijn voor het centraal examen, vermeld in artikel 8.3.1.
De minister legt de voorwaarden vast waaraan de opleidingen, vermeld in het eerste lid, 1°, voldoen om voor erkenning in aanmerking te komen. Die voorwaarden hebben voor type A minstens betrekking op de toepassing van de certificatiesoftware en het inspectieprotocol. Voor energiedeskundigen die al erkend zijn als type A of die al een erkenning hebben behaald in een van de andere gewesten of in een andere Europese lidstaat, kan de minister voorzien in een vrijstelling voor bepaalde opleidingsonderdelen van een ander type van opleiding tot energiedeskundige. De minister kan nadere voorwaarden bepalen waaraan de opleidingsinstellingen moeten voldoen, en kan specificeren hoe de opleidingsinstellingen de gegevens van de deelnemers en de lesgevers aan het VEKA moeten bezorgen. De minister kan de termijnen bepalen waaraan het VEKA moet voldoen om een erkenningsaanvraag te behandelen.
De erkenningsaanvraag wordt door de opleidingsinstelling ingediend met het aanvraagformulier dat het VEKA ter beschikking stelt. De minister kan nadere regels bepalen met betrekking tot de inhoud van het aanvraagdossier.
De minister kan voorwaarden bepalen waaraan de opleidingsinstellingen moeten voldoen als de erkenning is verkregen. Daaronder valt minstens de verplichte melding van elke wijziging in de gegevens van het aanvraagdossier van de erkende opleidingsinstelling. De minister kan de termijn bepalen waarin het VEKA op basis van de gemelde wijzigingen kan beslissen of de erkenning wordt opgeschort. De erkenning van de opleidingsinstelling voor de opleiding tot energiedeskundige type A kan door het VEKA worden opgeschort als zonder voorafgaande melding wordt afgeweken van de gegevens uit het aanvraagdossier, of als de opleidingsinstelling de instructies van het VEKA voor de opleiding tot energiedeskundige type A niet opvolgt.
De minister kan nadere regels vastleggen voor de inhoud van de verklaring op erewoord, vermeld in het eerste lid, 2°. Die verklaring op erewoord heeft minstens betrekking op het respecteren van de fiscale en sociale wetgeving, het beschikken over een beroepsaansprakelijkheidsverzekering, en de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers, het vermijden van commerciële belangenvermenging en het naleven van een discretieplicht.
```

### flemish-energy-decree-2010 p-76ef5d20c98565943a15292d (cited by lk-8f4c20e9-9d37-4f15-a0e6-5a32c7b9d814, lk-76ef5d20-c985-4594-aa15-292dd4e5f6a7, lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6)

```text
Om als rechtspersoon te worden erkend als energiedeskundige type A of type D, moet aan een van de volgende bijzondere erkenningsvoorwaarden zijn voldaan:
1° de zaakvoerder of een bestuurder van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.1.1;
2° minstens een natuurlijke persoon in dienst van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.1.1.
```

### flemish-energy-decree-2010 p-04af815b567f45e46e48a01b (cited by lk-76ef5d20-c985-4594-aa15-292dd4e5f6a7, lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6)

```text
Om door het Vlaamse Gewest erkend te blijven als energiedeskundige type A of type D in het kader van de energieprestatiecertificatenregelgeving, volgt de energiedeskundige type A of type D jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Als de energiedeskundige type A of type D een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.1.1/1, die vorming. De minister legt de voorwaarden vast waaraan de energiedeskundige type A of type D moet voldoen, zoals het aantal uren en de toegestane vormingsactiviteit.
De minister legt de voorwaarden vast waaraan een vormingsinstelling moet voldoen om voor erkenning in aanmerking te komen, en kan specificeren hoe de vormingsinstellingen de gegevens van de deelnemers en de lesgevers aan het VEKA moeten bezorgen. De minister kan de termijn bepalen waarin het VEKA een erkenningsaanvraag moet behandelen.
De minister legt de voorwaarden vast waaraan de jaarlijkse vorming moet voldoen om in aanmerking te komen voor het behoud van de erkenning als energiedeskundige type A of type D. Die voorwaarden kunnen de nadere regels bevatten met betrekking tot de vorm, de inhoud en de duur van de vorming. De minister kan bepalen dat de energiedeskundige type A of type D een test moet afleggen over de kennis die hij heeft opgedaan tijdens de permanente vorming. De minister kan nadere regels bepalen voor de inhoud en de organisatie van die test en kan de betaling van een retributie vragen voor de deelname aan de test.
De erkenningsaanvraag wordt ingediend met het aanvraagformulier dat het VEKA ter beschikking stelt. De minister kan nadere regels bepalen met betrekking tot de inhoud van het aanvraagdossier.
De minister kan nadere voorwaarden bepalen waaraan de vormingsinstelling moet voldoen als de erkenning is verkregen. Daaronder valt minstens de verplichte melding van elke wijziging in de gegevens van het aanvraagdossier van de erkende opleidingsinstelling voor permanente vorming. De minister kan ook termijnen bepalen waarin het VEKA de gemelde wijzigingen moet behandelen en waarin het VEKA kan beslissen of de erkenning wordt opgeschort. De erkenning van de opleidingsinstelling voor de permanente vorming kan door het VEKA worden opgeschort als zonder voorafgaande melding wordt afgeweken van de gegevens uit het aanvraagdossier of als de opleidingsinstelling de instructies van het VEKA met betrekking tot de permanente vorming niet opvolgt.
De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.1.1/2, eerste lid, voor energiedeskundigen type A en type D die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als energiedeskundige type A of type D.
Lesgevers van erkende opleidings- en vormingsinstellingen voor energiedeskundigen type A die opleidingsonderdelen gerelateerd aan het inspectieprotocol voor energiedeskundigen type A, de certificatiesoftware en de energieprestatiecertificatendatabank doceren, moeten erkend zijn als energiedeskundige type A.
```

### flemish-energy-decree-2010 p-741e8971c18f0ddc6742e10d (context by lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6)

```text
§ 1. De kandidaat-energiedeskundige type A en type D registreert zich online op de door het VEKA aangewezen website. Voor kandidaat-energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen. Het VEKA kent de kandidaat-energiedeskundige die voldoet aan de voorwaarden van artikel 8.1.1, een erkenningsnummer toe. De kandidaat-energiedeskundige type A ontvangt ook de meest recente versie van de certificatiesoftware residentieel en het bijbehorende inspectieprotocol residentieel.
De kandidaat-energiedeskundige type D ontvangt de meest recente versie van de certificatiesoftware niet-residentieel en het bijbehorende inspectieprotocol niet-residentieel.
```

### flemish-energy-decree-2010 p-08869216514b6c99a32c8ff8 (context by lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b)

```text
§ 5. De minister kan voorzien in vrijstellingen van de voorwaarde in artikel 8.6.1, § 2, 1°, voor kandidaat-verslaggevers die reeds een erkenning hebben behaald in een van de andere gewesten of in een andere Europese lidstaat.
```

### flemish-energy-decree-2010 p-54e87fd1211c56b3e417f63d (cited by lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b)

```text
Om door het Vlaamse Gewest erkend te blijven als verslaggever in het kader van de energieprestatieregelgeving, volgt de verslaggever jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Wanneer de verslaggever een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.6.2, deze vorming. De minister legt de voorwaarden vast waaraan de verslaggever moet voldoen, zoals het minimumaantal te volgen uren en de toegestane vormingsactiviteiten.
De minister legt de voorwaarden vast waaraan een vormingsinstelling moet voldoen om voor erkenning in aanmerking te komen en kan specificeren hoe de vormingsinstellingen de gegevens van deelnemers en lesgevers aan het VEKA moeten bezorgen. De minister kan de termijn bepalen waarin het VEKA een erkenningsaanvraag moet behandelen.
De minister legt de voorwaarden vast waaraan de jaarlijkse vorming moet voldoen om voor behoud van erkenning van verslaggevers in aanmerking te komen. Die voorwaarden kunnen de nadere regels bevatten met betrekking tot de vorm, de inhoud en de duur van de vorming. Bij ingrijpende wijzigingen kan de minister bepalen dat de verslaggever een test moet afleggen over de kennis opgedaan tijdens de permanente vorming. De minister kan nadere regels bepalen betreffende de inhoud en de organisatie van deze test en kan de deelname aan de test afhankelijk stellen van de betaling van een retributie.
De erkenningsaanvraag wordt ingediend met het aanvraagformulier dat het VEKA ter beschikking stelt. De minister kan nadere regels bepalen met betrekking tot de inhoud van het aanvraagdossier.
De minister kan nadere voorwaarden bepalen waaraan de vormingsinstelling moet voldoen als de erkenning is verkregen. Daaronder valt minstens de verplichte melding van elke wijziging in de gegevens van het aanvraagdossier van de erkende vormingsinstelling voor permanente vorming. De minister kan ook termijnen bepalen waarin het VEKA de gemelde wijzigingen moet behandelen en waarin het VEKA kan beslissen of de erkenning wordt opgeschort. De erkenning van de vormingsinstelling voor de permanente vorming kan door het VEKA worden opgeschort als zonder voorafgaande melding wordt afgeweken van de gegevens uit het aanvraagdossier of als de vormingsinstelling de instructies van het VEKA met betrekking tot de permanente vorming niet opvolgt.
De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.6.3, § 1, voor verslaggevers die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als verslaggever.
```

### flemish-energy-decree-2010 p-66f868e1908a9c0c3965d05c (context by lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b)

```text
Bij nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte van meer dan 1000 m2, dient de bouwheer uiterlijk één maand na de indiening van de aanvraag voor een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen of na de melding een EPB-haalbaarheidsstudie in bij het VEKA.
Voor nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte kleiner dan 1000 m2 geldt de algemene haalbaarheidsstudie die voor het hele Vlaamse Gewest wordt opgesteld. De minister legt die algemene haalbaarheidsstudie vast.
```

### flemish-energy-decree-2010 p-3b24b70f7226aef219e3418f (context by lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b)

```text
Nieuw op te richten EPN-eenheden en industriële gebouwen beschikken over ventilatievoorzieningen als vermeld in bijlage X, die bij dit besluit is gevoegd.
```

### flemish-energy-decree-2010 p-632a6211d8bd1f3e00a9dd76 (cited by lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b)

```text
Om als rechtspersoon te worden erkend als verslaggever, gelden de hierna vermelde bijzondere erkenningsvoorwaarden:
1° de zaakvoerder of een bestuurder van de rechtspersoon voldoet aan de voorwaarden vermeld in artikel 8.6.1, of;
2° minstens een natuurlijke persoon in dienst van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.6.1.
```

### flemish-energy-decree-2010 p-4b41a2fe0285c0a7eb6926e1 (context by lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b)

```text
§ 1. Voor dossiers waarvan de stedenbouwkundige vergunning is aangevraagd voor 1 januari 2014 en waar de EPB-aangifte nog moet worden ingediend, wordt op de volgende punten afgeweken van de versie van bijlage V die op elk van die dossiers geldt :
1° er wordt een punt 5.3.4 toegevoegd, dat luidt als volgt :
"5.3.4 Afwezigheid van een verwarmingssysteem
Als het `EPW-volume' niet verwarmd wordt, dat wil zeggen dat in het hele `EPW-volume' geen enkele ruimte van een warmteafgiftesysteem is voorzien, moet bij conventie het volgende als verwarmingssysteem beschouwd worden :
- plaatselijke elektrische convectoren met elektronische regeling in elke ruimte";
2° in punt 6 wordt de formule voor de referentiewaarde voor het karakteristiek jaarlijks primair energieverbruik in MJ vervangen door volgende formule :
Echar amn prim en cons, ref = a1 x AT, E + a2 x max (VEPW ; VEPW + 192 / 2) + a3 x V dedic, ref
3° in punt 7.9.2 wordt de formule voor de interne winsten in MJ vervangen door de volgende formules :
Qi, seci, m = (1.41.VEPW + 78) Vseci / VEPW .tm indien VEPW ≤ 192 m3 [MJ]
Qi, seci, m = (0.67.VEPW + 220) Vseci / VEPW .tm indien VEPW ≤ 192 m3 [MJ]
met
VEPW het volume van het `EPW-volume', in m®;
4° in punt 10.2.1 worden de volgende woorden toegevoegd : "Dit principe is ook geldig voor warmtepompen met een ingebouwde elektrische weerstandsverwarming, waarbij de warmtepomp en de elektrische weerstandsverwarming als parallel geschakelde toestellen worden beschouwd. De minister kan bijkomende en/of afwijkende specificaties vastleggen voor de berekening van warmtepompen met een ingebouwde elektrische weerstandsverwarming.";
5° aan punt 10.3.1 worden de volgende zinnen toegevoegd : "Dit principe is ook geldig voor warmtepompen met een ingebouwde elektrische weerstandsverwarming, waarbij de warmtepomp en de elektrische weerstandsverwarming als parallel geschakelde toestellen worden beschouwd. De minister kan bijkomende en/of afwijkende specificaties vastleggen voor de berekening van warmtepompen met een ingebouwde elektrische weerstandsverwarming.";
6° aan Bijlage G worden na de woorden "Er wordt verwezen naar NBN EN308 voor de definities van de categorieën van warmteterugwinapparaten en voor de conventies voor de nummering van de posities." volgende woorden toegevoegd: "De minister kan bijkomende en/of afwijkende specificaties voor de bepaling van het thermisch rendement vastleggen.".
```

### flemish-energy-decree-2010 p-000628d5763d81a744aba026 (cited by lk-3accb803-2c25-4585-9613-93754518e593, lk-5dc1476a-cc7d-48c5-b9f1-672a7428f16e)

```text
§ 2. De organisator van een kwaliteitskader beschikt over een kwalificatieprocedure voor luchtdichtheidsmeters, respectievelijk ventilatieverslaggevers. Deze bestaat minstens uit een facultatieve opleiding, een verplicht theoretisch examen en een verplicht praktisch examen.
De organisator van een kwaliteitskader garandeert de kwaliteit van de luchtdichtheidsmetingen en ventilatieverslaggeving door het uitvoeren van bureaucontroles en controles ter plaatse in combinatie met een efficiënte handhaving. Het minimum aantal jaarlijkse bureaucontroles en het minimum aantal jaarlijkse controles ter plaatse, voornamelijk op basis van een willekeurige steekproef, bedraagt elk 10%.
De steekproefsgewijze controles worden aangevuld met gerichte controles, zodat 90% van de actieve luchtdichtheidsmeters en ventilatieverslaggevers minstens 1 keer per jaar een bureaucontrole en een controle ter plaatse krijgt.
Minstens de helft van de controles ter plaatse heeft betrekking op de correctheid van de gerapporteerde lekdebieten (bij luchtdichtheid) of mechanische debieten (bij ventilatiesystemen).
De organisator van een kwaliteitskader garandeert dat een luchtdichtheidsmeter respectievelijk ventilatieverslaggever op het ogenblik waarop deze het resultaat van de meting doorstuurt, niet kan weten of dat resultaat gecontroleerd zal worden of niet.
De organisator van een kwaliteitskader beschikt over een door de betrokken partijen alsook door de overheid te consulteren databank van de afgeleverde conformiteitsverklaringen waarvan de dataveiligheid is gegarandeerd en het beheer ervan voldoet aan de privacywetgeving. De organisator van een kwaliteitskader heeft een beleid met bijhorende procedures om de vertrouwelijkheid van gevoelige informatie te waarborgen.
De organisator van een kwaliteitskader is onpartijdig. Om als onpartijdig te worden beschouwd, mag de organisator van een kwaliteitskader geen leden of bestuurders hebben die zelf ook luchtdichtheidsmetingen uitvoeren of ventilatieverslagen opmaken in het kader van deze wetgeving.
```

### flemish-energy-decree-2010 p-b6510ac1d79bfd4a053b6b23 (context by lk-3accb803-2c25-4585-9613-93754518e593, lk-5dc1476a-cc7d-48c5-b9f1-672a7428f16e, lk-306f98a9-b89c-489a-af38-de43d4e5f6a7)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-423535d35efda6188f7b01cc (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a.
Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° 
[... 4657 characters after]
```

### flemish-energy-decree-2010 p-69297d33c7b22397b5547641 (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-4ec5adbee88f494fa282b8ec (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 1. De minister bepaalt minstens welke gegevens van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en welke gegevens over de startdatum of -data of einddatum of -data van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of van de melding, door de gemeente in de energieprestatiedatabank moeten worden opgenomen. De minister bepaalt de minimale voorwaarden waaraan de energieprestatiedatabank moet voldoen. De minister legt ook vast in welke vorm die gegevens uitgewisseld worden en bepaalt de nadere regels voor de toekenning van het energieprestatiedossiernummer.
```

### flemish-energy-decree-2010 p-53f324a0dac107b847d713ad (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
De subsidie wordt op de volgende wijze uitbetaald:
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
3° een derde schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.18.4 § 4, tweede lid, 4° is verstreken en na:
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van de promotor dat de ingediende kosten niet gesubsidieerd zijn of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-7baaf2b6af4214a392e95e10 (context by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
§ 7. De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de procedure tot het aanvragen van de uitbetaling.
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (cited by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (context by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-5c337a17ec2744acc2a870ba (context by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
§ 3. De administrateur-generaal van het VEKA kan de individuele vrijstellingen, vermeld in artikel 9.1.26 en 9.1.27, en de individuele afwijkingen, vermeld in artikel 9.1.23, tweede lid, en artikel 9.1.28, toestaan.
```

### flemish-energy-decree-2010 p-9c0a48dea3c8b4e60ca5f684 (cited by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
§ 4. In afwijking van § 2 en § 3 kan de minister, na advies van het VEKA, algemene vrijstellingen en afwijkingen, vermeld in artikel 9.1.22/1, artikel 9.1.23, tweede lid, en artikel 9.1.26 tot en met 9.1.29/1, bepalen. De minister kan in het kader van de vaststelling van de algemene afwijkingen en vrijstellingen, vermeld in artikel 9.1.29, daarbij ook afwijken van de indieningstermijn van de EPB-aangifte, vermeld in artikel 11.1.8, § 1 van het Energiedecreet van 8 mei 2009.
```

### flemish-energy-decree-2010 p-590cd4b6ab19db68d5fd00f2 (context by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
§ 1. In de gevallen waarin aan het gebouw of gebouweenheid eisen worden opgelegd betreffende het E-peil, verstrekt de verslaggever de aangifteplichtige gelijktijdig met de EPB-aangifte een energieprestatiecertificaat bouw dat, overeenkomstig artikel 11.2.1, § 1, tweede en derde lid, van het Energiedecreet van 8 mei 2009, de volgende onderdelen bevat :
1° de datum van ingebruikname van het gebouw of de gebouweenheid, de datum van beëindiging van de vergunnings- of meldingsplichtige werken of handelingen, de datum van verlening van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of neerlegging van de melding of de datum waarom de EPB-aangifte is ingediend, afhankelijk van welke voorwaarde, vermeld in paragraaf 4, het eerst vervuld is;
2° het resultaat van de berekening van de energieprestatie van het gebouw of de gebouweenheid, vermeld in de EPB-aangifte;
3° referentiewaarden met betrekking tot geldende minimumeisen en benchmarks, of een verwijzing ernaar;
4° eventuele aanbevelingen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of de gebouweenheid.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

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

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-33906a1a-0bb3-4e59-944f-fdba85b7f304)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2010 p-306f98a9b89c289a9f38de43 (cited by lk-306f98a9-b89c-489a-af38-de43d4e5f6a7)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-30d8f2b778771b519108a6e3 (context by lk-306f98a9-b89c-489a-af38-de43d4e5f6a7)

```text
Telkens wanneer een energieprestatiecertificaat gemeenschappelijke delen wordt opgemaakt, bezorgt de aanvrager van het energieprestatiecertificaat een kopie van dit energieprestatiecertificaat gemeenschappelijke delen aan de eigenaars van elke gebouweenheid binnen het appartementsgebouw waarop het voormelde energieprestatiecertificaat betrekking heeft.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (context by lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited by lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-931d380e7e54a100c7b454ad (context by lk-92db15a6-c9e6-4ad2-8b10-a3f976e41d25)

```text
...
```

### flemish-energy-decree-2010 p-87a2253a8cda9ee0c41eafd3 (cited by lk-92db15a6-c9e6-4ad2-8b10-a3f976e41d25)

```text
§ 1. Een energiedeskundige type A heeft alleen toegang tot de energieprestatiecertificatendatabank voor de gebouwen die hij zelf heeft gecertificeerd. Als de energiedeskundige type A een werknemer is van een rechtspersoon, heeft hij toegang tot alle gebouwen waarvoor de rechtspersoon als energiedeskundige optreedt. De minister kan nadere regels vaststellen voor die toegang.
In afwijking van het eerste lid heeft elke energiedeskundige type A toegang tot de energieprestatiecertificatendatabank voor de gegevens van het energieprestatiecertificaat gemeenschappelijke delen, vermeld in artikel 9.2.5/1.
```

### flemish-energy-decree-2010 p-31a8057ae51bfcd332c3f31e (context by lk-92db15a6-c9e6-4ad2-8b10-a3f976e41d25)

```text
§ 2. Het energieprestatiecertificaat residentiële gebouwen, dat uit de energieprestatiecertificatendatabank kan worden afgedrukt, wordt door de energiedeskundige type A ondertekend en ter beschikking gesteld van de aanvrager van het energieprestatiecertificaat residentiële gebouwen.
```

