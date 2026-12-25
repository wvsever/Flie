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
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0

- inputSha256: `813ddb1c91bbc51c77f7211d5007f6f75f97eb9f0192fdcfbc87aa9396759c66`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (context), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (cited), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0","kind":"financial","title":"Energy Decree art. 13.2.1, 1°: obstructing verifications or investigations of the Vlaamse Nutsregulator or the Flemish Government, refusing information one must provide under the decree, or knowingly giving incorrect or incomplete information is a criminal offence (fine 1 to 500 euro and/or one month to one year imprisonment; for facts from 1 September 2026 fine 8 to 4,000 euro under Criminal Code art. 78, level unresolved)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;"},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Anyone who obstructs verifications or investigations carried out under the decree by the Vlaamse Nutsregulator or the Flemish Government, or who is bound under the decree to provide information.","evidenceIds":["e2"]},"action":{"text":"Punishable: obstructing verifications or investigations carried out under the Energy Decree by the Vlaamse Nutsregulator or the Flemish Government, refusing to provide information one is bound to communicate under the decree, or knowingly providing incorrect or incomplete information.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Penalty stated in art. 13.2.1 of the Energy Decree (version from 1 January 2025): a fine of 1 to 500 euro and/or imprisonment of one month to one year.","evidenceIds":["e1"]},{"text":"Facts from 1 September 2026: art. 13.2.1 sets no penalty level, so the penalty is read under Criminal Code Book I art. 78, § 1 (Book I applies to offences under special laws and regulations, art. 77). The minimum and maximum fine are the decree amounts multiplied by 8, giving 8 to 4,000 euro (arithmetic on the quoted rule, not an amount stated in a saved text). The judge imposes no heavier penalty than the decree sets (art. 78, § 6).","evidenceIds":["e1","e3","e4","e7","e9","e11"]},{"text":"Penalty level: UNKNOWN. The maximum of one year imprisonment falls under both art. 78, § 1, first paragraph, 7° ('een jaar gevangenisstraf tot ten hoogste drie jaar', level 2) and 8° ('acht dagen gevangenisstraf tot ten hoogste twaalf maanden', level 1); no saved text settles which applies. Under either point, mitigating circumstances cannot be admitted unless the special law declares art. 85 of the Criminal Code of 8 June 1867 applicable (art. 78, § 5); the archived Energy Decree articles 13.2.1 and 13.2.2 contain no such provision.","evidenceIds":["e1","e5","e6","e10"]},{"text":"Facts before 1 September 2026: the decree amounts are increased by the surcharges (opdeciemen) of art. 1 of the Act of 5 March 1952 applicable at the time of the facts (art. 78, § 1, second paragraph); the increased amount was not computed.","evidenceIds":["e1","e8"]}],"limitations":["Art. 13.2.1, opening words and 1°, of the Energy Decree (archived Codex version 1507411 from 1 January 2025; no later version archived). Which information duties of the decree bind a given company depends on the provision that imposes them; none is identified here. Point 3° of art. 13.2.1 is repealed ('...').","Penalty conversion read in arts. 77, 78 and 38 of the Act of 29 February 2024 introducing Book I of the Criminal Code (criminal-code-book-1-introduction-act-2024-02-29). Open question 49 (closed 10 December 2026) records that the legal instruments multiply by 8; a multiplication by 10 is a parliamentary reading, not law. Not analysed: other level 1 or level 2 penalties the judge may choose instead of the fine, the milder later law for facts straddling 1 September 2026, and any amendment to art. 78 not in the archived text.","LR5 improvement 2026-12-24: split from lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, which blind Opus initial reviews claude-w25-rev-a and -b (package lp-8f4f1fef5343767309b4d048) found joined two offences of art. 13.2.1 with different actors and gave only the nominal penalty; this record keeps art. 13.2.1, opening words and 1° (obstruction and information offences) and states the reading under Criminal Code Book I art. 78.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 13.2.1, opening words and 1° (obstruction and information offences)."}]}
```

## lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87

- inputSha256: `abd700afa3756daabdb3a633de7bde3acadcd9b21ff7f3f0cca177695726c0dd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (cited), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (cited), flemish-energy-decree-2009/p-4adea19bbfc2e205a94e84b4 (context), flemish-energy-decree-2009/p-e87e8275531ddfa07544884c (cited), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87","kind":"deadline","title":"Network user files the prolonged-outage compensation claim with the distribution network operator within 30 days, on pain of inadmissibility (Flemish Energy Decree art. 4.1.11/5 § 3, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87e8275531ddfa07544884c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-bcac16dd30d64c7b461160b9","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-aa72138201df27a64d741adc","versionId":"1540832","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding."}],"actor":{"text":"Network user (netgebruiker) connected to the distribution network that claims compensation for a prolonged interruption.","evidenceIds":["e1","e2"]},"action":{"text":"Submit the compensation claim to the distribution network operator within thirty days following the prolonged interruption; a claim filed later is inadmissible.","evidenceIds":["e1"]},"conditions":[{"text":"The claim concerns the compensation of art. 4.1.11/5 § 1: it is owed to a network user connected to the distribution network for an unplanned power interruption with a technical cause of at least four hours.","evidenceIds":["e2"]},{"text":"The claim follows the conditions and procedure for filing that the Flemish Government sets after advice of the Vlaamse Nutsregulator (art. 4.1.11/5 § 4, second paragraph); those implementing rules were not checked, so they are UNKNOWN.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 4.1.11/5 § 2: no compensation is owed for an interruption caused by an emergency or force majeure as defined in the technical regulations. The technical regulations were not read, so what counts as an emergency or force majeure there is UNKNOWN.","evidenceIds":["e3"]}],"timing":[{"text":"Within 30 days following the prolonged interruption.","evidenceIds":["e1"]}],"limitations":["The compensation amounts of § 1, second and third paragraphs, are not part of this record.","LR5 improvement 2026-12-24: created as the claimant-side successor of lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1 after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that record joined the network user's 30-day filing deadline and the operator's 60-day payment duty; § 1 condition and § 2 exclusion now quoted from the same article.","Archived Codex wording only (version 1540832 from 21 March 2026, no end date). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.11/5 § 3, first sentence (network user's claim within 30 days, on pain of inadmissibility)."}]}
```

## lk-980fbcef-94d1-415d-b74d-63853d1810e8

- inputSha256: `934278760298c53823c47e41021ecae8cda346d8a53f0ed3635cb2db622f7237`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (cited), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (cited), flemish-energy-decree-2009/p-4adea19bbfc2e205a94e84b4 (context), flemish-energy-decree-2009/p-e87e8275531ddfa07544884c (cited), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980fbcef-94d1-415d-b74d-63853d1810e8","kind":"deadline","title":"Distribution network operator pays a well-founded prolonged-outage compensation claim within 60 days after it was filed (Flemish Energy Decree art. 4.1.11/5 § 3, second sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87e8275531ddfa07544884c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-bcac16dd30d64c7b461160b9","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-aa72138201df27a64d741adc","versionId":"1540832","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding."}],"actor":{"text":"Distribution network operator (distributienetbeheerder) that received the claim.","evidenceIds":["e1"]},"action":{"text":"Pay the compensation within sixty days following the filing of the claim if the claim is well founded.","evidenceIds":["e1"]},"conditions":[{"text":"The claim concerns the compensation of art. 4.1.11/5 § 1: it is owed to a network user connected to the distribution network for an unplanned power interruption with a technical cause of at least four hours.","evidenceIds":["e2"]},{"text":"The claim follows the conditions and procedure for filing that the Flemish Government sets after advice of the Vlaamse Nutsregulator (art. 4.1.11/5 § 4, second paragraph); those implementing rules were not checked, so they are UNKNOWN.","evidenceIds":["e4"]},{"text":"The claim is well founded.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 4.1.11/5 § 2: no compensation is owed for an interruption caused by an emergency or force majeure as defined in the technical regulations. The technical regulations were not read, so what counts as an emergency or force majeure there is UNKNOWN.","evidenceIds":["e3"]}],"timing":[{"text":"Within 60 days following the filing of the claim.","evidenceIds":["e1"]}],"limitations":["The compensation amounts of § 1 and the operator's subrogation under § 4, first paragraph, are not part of this record.","A construction company is the beneficiary of this duty, not its addressee, when it is a network user connected to the distribution network.","LR5 improvement 2026-12-24: created as the operator-side successor of lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1 after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that record joined the network user's 30-day filing deadline and the operator's 60-day payment duty.","Archived Codex wording only (version 1540832 from 21 March 2026, no end date). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.11/5 § 3, second sentence (operator pays a well-founded claim within 60 days)."}]}
```

## lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1

- inputSha256: `86d64731192058b2ea64c575ddbb5da8bbc509aec6e70da29cb379433feecde0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (context), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","kind":"deadline","title":"Claim and payment deadlines for prolonged outage compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking. Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is."}],"actor":{"text":"Network user and distribution network operator","evidenceIds":["e1"]},"action":{"text":"Submit compensation claim to the distribution network operator within statutory period; operator pays within stated period if claim is well founded.","evidenceIds":["e1"]},"conditions":[{"text":"Qualifying prolonged interruption under article 4.1.11/5; qualification and exemptions require separate verification.","evidenceIds":["e1"]}],"exceptions":[{"text":"Late claim is inadmissible.","evidenceIds":["e1"]}],"timing":[{"text":"Claim within 30 days following prolonged interruption; payment within 60 days following claim submission if well founded.","evidenceIds":["e1"]}],"limitations":["Article 4.1.11/5 §3. Only this assigned passage is cited; verify paragraphs 1–2, applicable amount, indexation and technical-regulation exceptions.","LR5 improvement 2026-12-24: split into lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87 (art. 4.1.11/5 § 3, first sentence: network user's claim within 30 days, on pain of inadmissibility) and lk-980fbcef-94d1-415d-b74d-63853d1810e8 (§ 3, second sentence: operator pays a well-founded claim within 60 days) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that this record joined two rules with different actors. This record keeps its text and history and should not be used on its own.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two rules of art. 4.1.11/5 § 3 with different actors (network user's 30-day claim, operator's 60-day payment); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b), rev-a SPLIT finding f1. Original meaning and history are kept unchanged.","successorIds":["lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87","lk-980fbcef-94d1-415d-b74d-63853d1810e8"]}}
```

## lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a

- inputSha256: `06ca8bd621567e128a9cce4763cb36ef853363e28c6bebb8c750f005c109eadf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (context), flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (cited), flemish-energy-decree-2009/p-74bb3e2d66fbee3a79abea19 (context), flemish-energy-decree-2009/p-aad2c1df57432837384dfe55 (context), flemish-energy-decree-2009/p-cb757de971148096687e75a3 (cited), flemish-energy-decree-2009/p-b3549412069ae78f9b9f39a3 (context), flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context), flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (cited), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a","kind":"financial","title":"Combined regional and municipal EPB sanctions (art. 13.4.6 § 2), whose referenced municipal provisions have no current text in the archive","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a5dd6497585204cfd8687e7","versionId":"1490038","versionStart":"2023-12-17","quote":"§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cb757de971148096687e75a3","versionId":"1312313","versionStart":"2017-03-30","quote":"..."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b711e41ae1517a940d4c4f17","versionId":"1312295","versionStart":"2017-03-30","quote":"§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend."}],"actor":{"text":"VEKA and municipality","evidenceIds":["e1"]},"action":{"text":"Art. 13.4.6 § 2 provides that, where the EPB declaration shows that both the EPB requirements of art. 11.1.1 § 1 and the requirements of § 1/1 are not met, VEKA imposes the specified sanctions only if the municipality has not sanctioned the declarant under art. 13.6.1 § 1 within one year, and adds the sanction of art. 13.6.1 § 1, first paragraph. On the archived text in force this mechanism cannot be applied: see the condition below. Do not present a municipal EPB sanction or this derogation as current law.","evidenceIds":["e1"]},"conditions":[{"text":"Both sets of EPB requirements not met according to EPB declaration; specified sanctions under article 13.4.6 §2.","evidenceIds":["e1"]},{"text":"In the archived Codex text in force, art. 11.1.1 (version 1312295, from 30 March 2017) contains only §§ 1 and 2 and no § 1/1, and art. 13.6.1 (version 1312313, from 30 March 2017) reads only \"...\". The stricter municipal requirements and the municipal sanction that § 2 presupposes therefore have no identifiable current basis on the archived text, and whether § 2 still has any field of application is UNKNOWN.","evidenceIds":["e2","e3"]}],"timing":[{"text":"One year after EPB declaration for municipal sanction condition.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum fine EUR 25 per cubic metre of newly created protected volume.","evidenceIds":["e1"]}],"limitations":["Article 13.4.6 §2. Verify all referenced sanction categories and calculation; not a universal EPB fine cap.","The amending act that removed art. 11.1.1 § 1/1 and the text of art. 13.6.1 is not archived, and no earlier version of either article is archived; art. 11.1.14 § 2 still refers to art. 11.1.1 § 1/1. The status of stricter municipal EPB requirements and sanctions stays UNKNOWN until that history is archived.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) (finding f1, MAJOR CURRENCY in both) found the record presented § 2 as operative although the provisions it depends on have no current text; added the dependency on arts. 11.1.1 and 13.6.1 with evidence and marked the operative effect UNKNOWN.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729

- inputSha256: `a3aa4b373a06639f801afa89e4f06ec3e73eac82fc4d1e461ab23289ba2c9f0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (context), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (cited), flemish-energy-decree-2009/p-da7b2b1d538e7eaf6bd0d364 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729","kind":"obligation","title":"Promoter-builder (and Housing Construction Act contract) EPB declaration responsibility and transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°."}],"actor":{"text":"Promoter-builder in a contract with a natural or legal person to sell, build or renovate a building; under art. 11.1.9 § 2, second paragraph, the same rule also applies to every contract to which the Woningbouwwet (Housing Construction Act) applies or has been made applicable by contract.","evidenceIds":["e1","e5"]},"action":{"text":"Remains EPB declarant unless all three transfer conditions are satisfied; this also applies to every contract governed by, or contractually made subject to, the Woningbouwwet.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"All three conditions: authentic deed identifies transfer and transferee; interim report drawn up by appointed reporter is transferred with the deed and signed by reporter, promoter-builder and new declarant; after completion promoter-builder provides data for the final EPB declaration.","evidenceIds":["e1","e2","e3","e4","e6"]}],"limitations":["Article 11.1.9 §2; interim report must also enumerate completed/required EPB measures and responsible parties. The Flemish Government may set further rules on the form and content of the interim report (§ 2, third paragraph); those implementing rules were not checked.","Art. 11.1.9 § 2, second paragraph, does not name which party of a Woningbouwwet contract takes the promoter-builder's place; the Woningbouwwet itself was not analysed for this record, so that allocation is UNKNOWN. A contractor under such a contract must not read itself as outside the rule merely because it is not a promoter-builder.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) (rev-a f1 MAJOR SCOPE, rev-b f1 MINOR) found the record limited the actor to promoter-builders and left the Woningbouwwet extension to verification; quoted § 2, second paragraph, and stated the extension.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c2aa8b65-c10e-4897-920d-812c06035795

- inputSha256: `219641931acf317d9ea0c1228b3ecae824734ec30d9199769c70e435e73f6b3d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f8e4841e26f61d692e7076e2 (context), flemish-energy-decree-2009/p-8d7f090abb031386d317df53 (cited), flemish-energy-decree-2009/p-e15c65576398bd03640e220e (context), flemish-energy-decree-2009/p-73366566bce9764024d6cd44 (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (cited), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2aa8b65-c10e-4897-920d-812c06035795","kind":"financial","title":"VEKA notice and EUR 100/day coercive fine for a network operator that does not make the art. 11.2.1 § 4 notifications (Flemish Energy Decree art. 13.4.18)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8d7f090abb031386d317df53","versionId":"1540887","versionStart":"2026-03-21","quote":"Als het VEKA vaststelt dat de meldingen, vermeld in artikel 11.2.1, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn die meldingsplicht na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8d7f090abb031386d317df53","versionId":"1540887","versionStart":"2026-03-21","quote":"Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8d7f090abb031386d317df53","versionId":"1540887","versionStart":"2026-03-21","quote":"De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d1c469c6587af2b12a81e5a4","versionId":"1540860","versionStart":"2026-03-21","quote":"§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d1c469c6587af2b12a81e5a4","versionId":"1540860","versionStart":"2026-03-21","quote":"Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen."}],"actor":{"text":"Legal person that has the notification duty of art. 11.2.1: in the archived text the only notification duty (meldingsplicht) in art. 11.2.1 is the one of § 4, which the Flemish Government may impose on the legal persons listed there (distribution network operators, local electricity transport and transmission network operators, closed distribution network operators, the network operators referred to in the federal Electricity and Gas Acts, heat or cold network operators, the gas transport network operator, and hydrogen pipeline, network and small storage operators). Construction companies, EPC holders and building owners are not addressees.","evidenceIds":["e1","e4"]},"action":{"text":"Article 13.4.18 requires VEKA notice to comply within a set period; continued default after that period results in EUR 100/day coercive payment, derogating from the specified article 13.4.11 provision. Article 13.4.8 procedure applies by analogy.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The art. 11.2.1 § 4 notification duty (annual energy consumption per EAN code of buildings of enterprises, non-commercial institutions and public-law legal persons, including identification of the customers) exists only once the Flemish Government has imposed it on the legal person concerned; whether and on whom it has been imposed was not established (UNKNOWN).","evidenceIds":["e4","e5"]},{"text":"VEKA finds that the notifications were not made and gives notice to comply within a period it sets.","evidenceIds":["e1"]},{"text":"The legal person stays in default and the period set by VEKA has expired.","evidenceIds":["e2"]}],"timing":[{"text":"The coercive fine runs per day by which the period set by VEKA is exceeded.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 100 per day of exceeding the period set by VEKA.","evidenceIds":["e2"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","The implementing decision imposing the art. 11.2.1 § 4 duty was not identified: a search of the archived Energiebesluit (flemish-energy-decree-2010) for EAN-code reporting and for references to art. 11.2.1 § 4 found none. Do not infer this applies to every EPC holder or enterprise.","LR5 improvement 2026-12-24: GPT-6.2 review chatgpt-p1-011-20261214-review (f1 ACTOR, f2 CONDITIONS, both MAJOR) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) (f1 MINOR in both) found the liable entity and the conditional nature of the underlying duty missing; named the art. 11.2.1 § 4 operators with quotes, stated that the duty depends on a Government decision, and listed the notice, default and amount.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524

- inputSha256: `f547ca7d2e679c94cbc26bc79bb1fc645cb5af20417f4059ed5fa9ef1fbf69b0`
- dependencyDigests: `{"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f": "f8cd39eb86d75ddf6a070f84fa227b3f18abc12490f97a31ae4a0b8e54f5cf63"}`
- passages: flemish-energy-decree-2009/p-151e38afd70b887a2ec0ad18 (context), flemish-energy-decree-2009/p-25ab17a2d359ba8d5e4db6b8 (cited), flemish-energy-decree-2009/p-6d4d4f834712c3396b00b5e8 (context), flemish-energy-decree-2009/p-3084e3419ea2cb18623c37c2 (context), flemish-energy-decree-2009/p-9d3fc8f968acf69ff3990a5d (cited), flemish-energy-decree-2009/p-0c8acf75d03b48670a47760c (cited), flemish-energy-decree-2009/p-e48599abf57e0ea9ceae1a1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524","kind":"financial","title":"Flemish network reconnection deadline fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-25ab17a2d359ba8d5e4db6b8","versionId":"1540869","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen,"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0c8acf75d03b48670a47760c","versionId":"1540867","versionStart":"2026-03-21","quote":"Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn, de hoogte van de administratieve boete en in voorkomend geval de berekening ervan, en de beroepsmogelijkheid."}],"actor":{"text":"Network operator or heat/cold network operator.","evidenceIds":["e1"]},"action":{"text":"Article 13.3.4 imposes EUR 1,000 per day exceeding specified reconnection, thermal supply or budget-meter current limiter restoration deadlines in articles 6.1.2(3) or 6.2.2(3), unless the operator proves the delay was not attributable to it.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 13.3.1, § 2, first paragraph (version from 21 March 2026) allows the Vlaamse Nutsregulator to impose the art. 13.3.4 fine only on a person that was first given written notice of default under § 1 and was heard or duly summoned to be heard. Art. 13.3.4 itself says the regulator 'legt ... op' (imposes) the fine, while art. 13.3.1, § 2 says it 'kan' (may) impose it; this record does not resolve that difference.","evidenceIds":["e1","e2","e3"]},{"text":"The regulator must ensure that there is no manifest disproportion between the facts and the fine imposed (art. 13.3.1, § 2, first paragraph).","evidenceIds":["e3","e4"]},{"text":"The imposition is notified to the person concerned by a reasoned registered letter stating the applicable provisions, the amount and, where relevant, its calculation, and the means of appeal (art. 13.3.1, § 3). The payment period of § 5 (sixty days after receipt of that notification, with possible deferral) is stated in lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f.","evidenceIds":["e5"]}],"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved (art. 13.3.4 version 1540869 and art. 13.3.1 version 1540867, both from 21 March 2026); verify authentic current text and commencement.","The underlying deadlines are in referenced provisions, not this article. Operator-specific; no penalty inferred for ordinary contractors.","LR5 improvement 2026-12-24: blind Opus initial reviews claude-w25-rev-a and -b and review chatgpt-p1-011-20261214-review found that the record presented the fine as imposed directly on any overrun; it now states the art. 13.3.1, §§ 2 and 3 preconditions (prior written notice of default, hearing or due summons, no manifest disproportion, reasoned registered notification) with quotes, and links the § 1 notice and § 5 payment record. The unrelated reference to commencement of article 11.2/2.1 was removed from the first limitation. The reconnection deadlines themselves are set under arts. 6.1.2, § 3 and 6.2.2, § 3 and were not read.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"DEPENDS_ON","target":"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f","evidenceIds":["e2","e5"],"note":"The art. 13.3.4 fine may be imposed only on a person given written notice of default under art. 13.3.1, § 1, and is paid within the § 5 period; both are stated in the target record."}]}
```

## lk-f1993458-f6e7-4a14-9f63-a95dbebde12d

- inputSha256: `551932288cce6053be5e6301cc38e7a5a33bbdbd49a2f8f158be6c9441d2f85d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bb745408580e498276a93947 (context), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","kind":"deadline","title":"Flemish energy fine remission, reduction and payment deferral requests","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."}],"actor":{"text":"Recipient of an administrative fine listed in article 13.4.4(2).","evidenceIds":["e1"]},"action":{"text":"A reasoned request for remission, reduction or deferral of payment, sent by registered letter to the officials designated by the Flemish Government, suspends the contested decision and must be sent within 15 days from posting of the registered notification under paragraph 1. The officials communicate their decision to the applicant within 30 days from posting of the request; by a reasoned registered letter addressed to the applicant, the competent official may extend that period once by 30 days. If the decision is not sent within the prescribed period, the request is deemed granted.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Only the listed sanctions; verify notification, posting evidence, service, and computation of periods. Not a general appeal period.","Separate remedies not stated here: the ten-day registered-letter notice of material errors and calculation errors for fines calculated under arts. 13.4.1, § 2, 13.4.2, § 2 and 13.4.3, § 2 (art. 13.4.4, § 3), and the payment period and deferral of § 5 (lk-0b7217f0-81d4-4656-8ca6-4361c905c44c).","LR5 improvement 2026-12-24: review chatgpt-p1-011-20261214-review found that the action omitted that the one-time 30-day extension must be made by a reasoned registered letter addressed to the applicant (art. 13.4.4, § 2, third paragraph); the action now says so, and the separate § 3 and § 5 remedies are named in the limitations.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e

- inputSha256: `6b96c9ae5e98b3f66c78ef69a305f50798dd43eaa9d96c03064e1746ff53108e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (context), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (cited), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e","kind":"financial","title":"Criminal penalties for investigation obstruction and unlicensed supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;"}],"actor":{"text":"Persons committing specified offences","evidenceIds":["e1","e2","e3"]},"action":{"text":"Subject to stated criminal penalties for obstructing statutory regulator or Government investigations, refusing legally required information, knowingly providing incorrect or incomplete information, or supplying electricity or gas to specified connected customers without supply licence.","evidenceIds":["e1","e2","e3"]},"quantities":[{"text":"Archived statutory fine EUR 1 to 500 and/or imprisonment one month to one year.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.2.1. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","LR5 improvement 2026-12-24: split into lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0 (art. 13.2.1, 1°: obstruction and information offences) and lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c (art. 13.2.1, 2°: supply without a supply licence), each with the penalty read under Criminal Code Book I art. 78 for facts from 1 September 2026. Its text is kept for history and must not be used."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the two offences of Energy Decree art. 13.2.1, 1° and 2°, with different actors, and giving only the nominal penalty; blind Opus initial reviews claude-w25-rev-a (CORRECT) and claude-w25-rev-b (SPLIT), package lp-8f4f1fef5343767309b4d048. Original meaning and history are kept.","successorIds":["lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0","lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c"]}}
```

## lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c

- inputSha256: `3841bd82523c56cb07bdfb6a47155dcc6d1928b7065e1231dd1e78cf4b45d608`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (context), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (cited), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c","kind":"financial","title":"Energy Decree art. 13.2.1, 2°: supplying electricity or natural gas to customers connected to a distribution network or local electricity transmission network without a supply licence is a criminal offence (fine 1 to 500 euro and/or one month to one year imprisonment; for facts from 1 September 2026 fine 8 to 4,000 euro under Criminal Code art. 78, level unresolved)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;"},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Anyone who supplies electricity or natural gas to customers connected to a distribution network or a local electricity transmission network without holding a supply licence.","evidenceIds":["e2"]},"action":{"text":"Punishable: supplying electricity or natural gas to customers connected to a distribution network or a local electricity transmission network without holding a supply licence.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Penalty stated in art. 13.2.1 of the Energy Decree (version from 1 January 2025): a fine of 1 to 500 euro and/or imprisonment of one month to one year.","evidenceIds":["e1"]},{"text":"Facts from 1 September 2026: art. 13.2.1 sets no penalty level, so the penalty is read under Criminal Code Book I art. 78, § 1 (Book I applies to offences under special laws and regulations, art. 77). The minimum and maximum fine are the decree amounts multiplied by 8, giving 8 to 4,000 euro (arithmetic on the quoted rule, not an amount stated in a saved text). The judge imposes no heavier penalty than the decree sets (art. 78, § 6).","evidenceIds":["e1","e3","e4","e7","e9","e11"]},{"text":"Penalty level: UNKNOWN. The maximum of one year imprisonment falls under both art. 78, § 1, first paragraph, 7° ('een jaar gevangenisstraf tot ten hoogste drie jaar', level 2) and 8° ('acht dagen gevangenisstraf tot ten hoogste twaalf maanden', level 1); no saved text settles which applies. Under either point, mitigating circumstances cannot be admitted unless the special law declares art. 85 of the Criminal Code of 8 June 1867 applicable (art. 78, § 5); the archived Energy Decree articles 13.2.1 and 13.2.2 contain no such provision.","evidenceIds":["e1","e5","e6","e10"]},{"text":"Facts before 1 September 2026: the decree amounts are increased by the surcharges (opdeciemen) of art. 1 of the Act of 5 March 1952 applicable at the time of the facts (art. 78, § 1, second paragraph); the increased amount was not computed.","evidenceIds":["e1","e8"]}],"limitations":["Art. 13.2.1, opening words and 2°, of the Energy Decree (archived Codex version 1507411 from 1 January 2025; no later version archived). The licence requirement itself and its exemptions are in other provisions of the decree, not read here. Supply concerns energy suppliers, not ordinary construction work. Point 3° of art. 13.2.1 is repealed ('...').","Penalty conversion read in arts. 77, 78 and 38 of the Act of 29 February 2024 introducing Book I of the Criminal Code (criminal-code-book-1-introduction-act-2024-02-29). Open question 49 (closed 10 December 2026) records that the legal instruments multiply by 8; a multiplication by 10 is a parliamentary reading, not law. Not analysed: other level 1 or level 2 penalties the judge may choose instead of the fine, the milder later law for facts straddling 1 September 2026, and any amendment to art. 78 not in the archived text.","LR5 improvement 2026-12-24: split from lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, which blind Opus initial reviews claude-w25-rev-a and -b (package lp-8f4f1fef5343767309b4d048) found joined two offences of art. 13.2.1 with different actors and gave only the nominal penalty; this record keeps art. 13.2.1, opening words and 2° (supply without a supply licence) and states the reading under Criminal Code Book I art. 78.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 13.2.1, opening words and 2° (supply without a supply licence)."}]}
```

## lk-f8309631-9650-4389-a7f3-c58ea029d981

- inputSha256: `a9404773c1397eb71d71e048be5fde09cd46d30f3aabd97edea269f1bb8835e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-f087d6bd40bd71aa217d0238 (cited), flemish-energy-decree-2009/p-1127c4881fdb0f307cc248d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8309631-9650-4389-a7f3-c58ea029d981","kind":"prohibition","title":"Flemish Energy Decree private distribution network prohibition and exceptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"laadpunten voor voertuigen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f087d6bd40bd71aa217d0238","versionId":"1547365","versionStart":"2026-08-13","quote":"101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;"}],"actor":{"text":"Operator proposing to construct or operate a private electricity or gas distribution network.","evidenceIds":["e1"]},"action":{"text":"Article 4.7.1 prohibits private distribution network construction and operation in principle; exceptions cover networks where distribution is inherent and subordinate to the operator's total services, and vehicle charging points.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The prohibition and its exceptions concern only a 'privédistributienet' as defined in art. 1.1.3, 101°/2 (version from 13 August 2026): an electricity line, gas pipe or network for distributing electricity or gas that is not operated by a distribution network operator designated by the Vlaamse Nutsregulator or by the local transmission network operator, and that is not a closed distribution network, direct line or direct pipe.","evidenceIds":["e6"]},{"text":"Separate rule, not part of the exceptions: a permitted private distribution network may cross a public road, waterway, railway or other public domain only with the distribution network operator's consent, and the procedure of arts. 4.1.27 and 4.1.28 for crossing the public domain or a municipal road may start only after that consent (art. 4.7.1, § 2, second and third paragraphs). The crossing rule, including the operator's decision period, is stated in lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Art. 4.7.1, § 2, first paragraph permits, by way of derogation from § 1, the construction and operation of private distribution networks where the distribution of electricity or gas is inherent and subordinate to the whole of the services the operator provides to the downstream customer, and of vehicle charging points.","evidenceIds":["e2","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Do not equate every shared temporary construction-site supply with a permitted private distribution network. Establish network classification and check current implementing requirements.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-24: review chatgpt-p1-011-20261214-review (INCOMPLETE, scope) and blind Opus reviews claude-w25-rev-a and -b (atomicity, crossing decision period) led to adding the art. 1.1.3, 101°/2 definition of a private distribution network as a condition, and to stating the public-domain crossing consent as a separate rule held in lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f instead of part of the exception. Whether a given installation is such a network still depends on the facts; arts. 4.1.27 and 4.1.28 and their versions were not assessed.","Scope: a construction or electrical-installation company only where it actually undertakes construction or operation of a legally classified private distribution network. A temporary site connection, direct line, closed distribution network or ordinary customer installation is not classified by this proposition. The crossing consent record lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f remains rejected as a standalone construction-relevance claim; this amendment states the prerequisite of the permitted-network exception, not an independent authorization procedure. Check network classification, related articles 4.7.2–4.7.3 and the full applicable crossing procedures before relying on the exception. No general contractor duty inferred."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-5eecf350562805ad30a86e1b (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten.
In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:
1° de identificatie- en contactgegevens van afnemers;
2° de EAN-code;
3° de categorie van afnemer.
```

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0, lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### flemish-energy-decree-2009 p-bcac16dd30d64c7b461160b9 (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8, lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1)

```text
§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen.
```

### flemish-energy-decree-2009 p-e76a59148df89d5c3826137c (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8, lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1)

```text
§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking. Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is.
```

### flemish-energy-decree-2009 p-aa72138201df27a64d741adc (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8, lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1)

```text
§ 4. De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding.
```

### flemish-energy-decree-2009 p-4adea19bbfc2e205a94e84b4 (context by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 3. De Vlaamse Regering beschikt over de kredieten van het Energiefonds, inclusief de machtiging om hiermee subsidies toe te kennen, voor de uitvoering van haar energiebeleid, in het bijzonder voor de financiering van de openbaredienstverplichtingen inzake energie, voor haar sociaal energiebeleid, haar beleid inzake het rationeel energiegebruik, haar beleid inzake warmte-krachtkoppeling, haar beleid inzake de hernieuwbare energiebronnen alsmede voor de financiering van energiegerelateerde kosten van de Vlaamse overheid.
```

### flemish-energy-decree-2009 p-e87e8275531ddfa07544884c (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur.
De vergoeding bedraagt 35 euro voor de netgebruiker gesitueerd in een wooneenheid, vermeerderd met 20 euro voor elke bijkomende periode van vier uur. Deze bedragen worden verdubbeld als de onderbreking plaatsvindt in de periode vermeld in artikel 6.1.2, § 1, derde lid.
In alle andere gevallen dan het geval, vermeld in het tweede lid, bedraagt de vergoeding 20% van het bedrag overeenkomstig de distributiekosten voor de maand die voorafgaat aan de maand waarin de onderbreking zich heeft voorgedaan, met een minimum van 35 euro. Dat bedrag wordt vermeerderd met de helft van het bedrag, met een minimum van 20 euro, voor elke bijkomende periode van vier uur.
```

### flemish-energy-decree-2009 p-ef313a77c9eba4eba35507b0 (context by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen.
De bepalingen van onderafdeling III tot en met V, VII en VIII sluiten de toepassing van andere wettelijke bepalingen niet uit. De gezamenlijke toepassing van verschillende aansprakelijkheidsgronden kan nooit leiden tot een hogere vergoeding dan de integrale herstelling van de geleden schade. De vergoeding is beperkt tot 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen.
De bedragen, vermeld in artikel 4.1.11/3 tot en met 4.1.11/5, worden vanaf 1 januari 2015 jaarlijks van rechtswege geïndexeerd door vermenigvuldiging met het gezondheidsindexcijfer voor de maand juni van het jaar n-1 en die te delen door het gezondheidsindexcijfer voor de maand juni 2013.
De bedragen, vermeld in artikel 4.1.11/7 tot en met 4.1.11/7/1, worden vanaf 1 januari 2027 jaarlijks van rechtswege geïndexeerd door de vermenigvuldiging van die bedragen met het gezondheidsindexcijfer van de maand december van het jaar n-1, gedeeld door het gezondheidsindexcijfer van de maand december 2025.
Onder gezondheidsindexcijfers als vermeld in het derde en vierde lid, wordt verstaan : het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, eerste lid, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij wet van 30 maart 1994.
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-74bb3e2d66fbee3a79abea19 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding.
```

### flemish-energy-decree-2009 p-aad2c1df57432837384dfe55 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De Vlaamse Regering bepaalt de nadere regels tot vaststelling van de vorm en de inhoud van het technisch EPB-dossier, de EPB-conceptnota, de voorafberekening, de startverklaring, de haalbaarheidsstudie de EPB-aangifte, de bijbehorende plannen en bijlagen. De Vlaamse Regering bepaalt de nadere regels voor het indienen van het technisch EPB-dossier, de EPB-conceptnota, de voorafberekening, de startverklaring, de haalbaarheidsstudie en de EPB-aangifte.
```

### flemish-energy-decree-2009 p-cb757de971148096687e75a3 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
...
```

### flemish-energy-decree-2009 p-b3549412069ae78f9b9f39a3 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De inkomsten die voortvloeien uit de opbrengst van de administratieve geldboetes, vermeld in dit decreet, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (context by lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (cited by lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-da7b2b1d538e7eaf6bd0d364 (context by lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729)

```text
§ 1. De Vlaamse Regering kan de de personen, vermeld in artikel 11.2.1, § 1, eerste lid, verplichten om bij de notariële overdracht in volle eigendom van het gebouw een geldig energieprestatiecertificaat aan de nieuwe eigenaar over te dragen.
```

### flemish-energy-decree-2009 p-f8e4841e26f61d692e7076e2 (context by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
§2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-8d7f090abb031386d317df53 (cited by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
Als het VEKA vaststelt dat de meldingen, vermeld in artikel 11.2.1, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn die meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-e15c65576398bd03640e220e (context by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
§ 1. Bij niet-naleving van de door de Vlaamse Regering in toepassing van artikel 14.2.2 opgelegde eisen inzake de consistentie, volledigheid en accuraatheid van de te rapporteren gegevens, kan de Vlaamse Belastingdienst de toegangshouder een administratieve geldboete opleggen die niet lager is dan 150 euro, en niet hoger dan 20.000 euro.
```

### flemish-energy-decree-2009 p-73366566bce9764024d6cd44 (context by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
§3. Elke verkoper, verhuurder, erfpachtgever, opstalgever, houder van een zakelijk recht, en ook de opdrachthouder, lasthebber of gevolmachtigde, vermeldt de volgende gegevens in alle commerciële advertenties die hij plaatst of laat plaatsen voor de verkoop of verhuur van een gebouw of de vestiging van een zakelijk recht erop, dat conform paragraaf 1 over een energieprestatiecertificaat beschikt:
1° de energiescore of het label, bepaald op basis van de energiescore, zoals vermeld op het energieprestatiecertificaat;
2° het aandeel hernieuwbare energie of het label, bepaald op basis van het aandeel hernieuwbare energie, zoals vermeld op het energieprestatiecertificaat;
3° de unieke code van het energieprestatiecertificaat of het adres van het gebouw.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (cited by lk-c2aa8b65-c10e-4897-920d-812c06035795)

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

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (context by lk-c2aa8b65-c10e-4897-920d-812c06035795)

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

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-6d4d4f834712c3396b00b5e8 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 1. De Vlaamse Nutsregulator legt aan een certificaatplichtige de volgende administratieve boete op :
1° een boete van :
a) 125 euro per groenestroomcertificaat dat de certificaatplichtige tot en met 31 maart 2012 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
b) 118 euro per groenestroomcertificaat dat de certificaatplichtige op 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
c) 100 euro per groenestroomcertificaat dat de certificaatplichtige na 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
2° een boete van :
a) 41 euro per warmtekrachtcertificaat dat de certificaatplichtige tot en met 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11;
b) 38 euro per warmtekrachtcertificaat dat de certificaatplichtige na 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11.
3° een boete van 125 euro per groenewarmtecertificaat dat de certificaatplichtige te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.2.3.
§ 1/1. [... vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013].
```

### flemish-energy-decree-2009 p-3084e3419ea2cb18623c37c2 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 1. Tenzij dit decreet in een specifieke procedure voorziet, kan de Vlaamse Nutsregulator elke natuurlijke persoon of rechtspersoon schriftelijk in gebreke stellen bij niet-naleving van de bepalingen van titel IV, IV/1, V, VI hoofdstuk I tot en met IV van titel VII en artikel 13.1.2, van dit decreet en de bijbehorende uitvoeringsbesluiten, met inbegrip van de tariefmethodologie, vermeld in artikel 4.1.30, de technische reglementen en het technisch reglement warmte- of koudenetten.
```

### flemish-energy-decree-2009 p-9d3fc8f968acf69ff3990a5d (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 2. De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen, een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen. De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd.
De Vlaamse Nutsregulator legt de persoon die in gebreke werd gesteld wegens niet-naleving van de artikelen 7.1.10, 7.1.11 of 7.2.3, en werd gehoord of daartoe naar behoren werd opgeroepen, de administratieve boete op, voorzien in artikel 13.3.5.
```

### flemish-energy-decree-2009 p-0c8acf75d03b48670a47760c (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 3. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn, de hoogte van de administratieve boete en in voorkomend geval de berekening ervan, en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-e48599abf57e0ea9ceae1a1a (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 4. ...
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context by lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited by lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context by lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (cited by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-f087d6bd40bd71aa217d0238 (cited by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
b) de entiteiten die zowel rechtstreeks door de publieke organisaties, vermeld in punt a), worden gefinancierd en beheerd, maar die niet van industriële of commerciële aard zijn;
97° /0/1 peer-to-peerhandel in hernieuwbare energie: de verkoop van hernieuwbare energie tussen actieve afnemers door een overeenkomst met vooraf bepaalde voorwaarden voor de automatische uitvoering en afwikkeling van de transactie, rechtstreeks tussen deelnemers of indirect via een derde marktdeelnemer, zoals een aggregator;
97° /1 peil van de energetische prestatie van de schil (of S-peil): peil dat de energetische prestatie van de schil van de EPB-eenheid weergeeft zoals vastgelegd door de Vlaamse Regering;
98° peil van globale warmte-isolatie (of K-peil) : peil van de globale warmte-isolatie zoals dat gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
99° peil van primair energieverbruik (of E-peil) : peil dat de globale energetische prestatie weergeeft en uitgedrukt wordt door de verhouding van het karakteristiek jaarlijks primair energieverbruik tot een referentiewaarde;
99° /1 persoonsgegevens: persoonsgegevens, vermeld in artikel 4, 1), van de algemene verordening gegevensbescherming;
100° plaatselijk vervoernet van elektriciteit : het geheel van elektrische leidingen met een nominale spanning tot en met 70 kilovolt en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest, dat voornamelijk gebruikt wordt om het vervoer van elektriciteit naar distributienetten mogelijk te maken en dat wordt vastgesteld overeenkomstig artikel 4.1.2;
100°/0 planningsbeslissing: strategische keuzes op hoog niveau met betrekking tot energiesystemen en niet-energiesectoren, met de nadruk op trends, haalbaarheid en de beoordeling van energieoplossingen;
100/0/1° PMV/z-Leningen: de naamloze vennootschap PMV/z-Leningen, meer bepaald de dochtervennootschap van PMV met ondernemingsnummer 0553.802.890, vermeld in de beslissing van de Vlaamse Regering van 20 juni 2014 betreffende de overdracht van aandelen Participatiefonds (PF) Vlaanderen aan PMV en beheervergoeding 2014;
100/1° primaire energie: energie uit hernieuwbare en niet-hernieuwbare bronnen die geen omzetting of transformatie heeft ondergaan;
101° primair energieverbruik : de totale hoeveelheid energie die Vlaanderen nodig heeft om aan de energiebehoefte te voldoen;
101/1° ...
101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;
102° producent : iedere natuurlijke persoon of rechtspersoon die elektriciteit opwekt, biogas produceert en/of aardgas wint, met uitsluiting van prosumenten;
103° promotor-bouwheer : een natuurlijke persoon of rechtspersoon die als geregelde werkzaamheid heeft om gebouwen op te richten, te laten oprichten of te verbouwen om ze onder bezwarende titel te vervreemden;
104° prosument: elektriciteitsdistributienetgebruiker met toegangspunt voor afname, al dan niet rechtstreeks op een transformator aangesloten, en met een decentrale productie-eenheid met een maximaal AC-vermogen kleiner dan of gelijk aan 10 kVA die hem in staat stelt elektriciteit te injecteren op het elektriciteitsdistributienet;
104°/1 publieke organisatie:
a) de federale overheid, inclusief de parastatalen;
b) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;
c) de provinciale overheden;
```

### flemish-energy-decree-2009 p-1127c4881fdb0f307cc248d5 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;
e) de intergemeentelijke samenwerkingsverbanden;
f) de politiezones;
g) de hulpverleningszones;
h) de overheidsbedrijven;
i) de onderwijsinstellingen;
j) de welzijnsvoorzieningen;
k) de gezondheidsvoorzieningen;
l) de polders en wateringen;
m) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat
werd gesloten tussen:
1) de federale overheid en een of meer gewesten of gemeenschappen;
2) meerdere gewesten of gemeenschappen onderling;
105° rationeel energiebeheer : het geheel van handelingen die ondernomen worden om het energiegebruik te meten, te analyseren, te verminderen en te volgen met het oog op het verkrijgen van een rationeel energiegebruik, met inbegrip van het volgen van vormingsactiviteiten rond rationeel energiegebruik en het ondernemen van haalbaarheidsstudies voor de installatie van een energiezuinig product, systeem of een energiezuinige techniek;
106° rationeel energiegebruik : het zo efficiënt mogelijke gebruik van energie;
107° reconciliatie : onderlinge verrekening tussen marktpartijen op basis van het verschil tussen gealloceerde en werkelijk gemeten energiehoeveelheden;
108° ...
109° referentieproject : project voor het installeren en monitoren bij een eerste gebruiker, die niet de ontwikkelaar, fabrikant of distributeur is, van voor het Vlaamse Gewest nieuwe energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën of van voor het Vlaamse Gewest nieuwe toepassingen van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën door de ontwikkelaar, fabrikant of distributeur ervan;
110° REG-actieplan : actieplan voor de bevordering van het rationeel energiegebruik, waarbij de acties minstens bestaan uit het geven van een financiële stimulans aan de afnemers voor het uitvoeren van maatregelen en uit het verlenen van informatie, waardoor de aandacht op de actie wordt gevestigd en de doelgroep de nodige informatie krijgt over de besparingsmogelijkheden ervan;
110° /1 relationele gegevens: gegevens die betrekking hebben op de verhouding tussen de netgebruiker en een marktpartij of tussen marktpartijen onderling;
```

