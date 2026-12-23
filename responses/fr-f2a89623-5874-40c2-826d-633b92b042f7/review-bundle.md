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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 }
]
```

## lk-0658a512-647b-4368-87f5-accc26d837b7

- inputSha256: `abf554a120a0bd63b91e13036105a4161320cc6ee16241b17747fcbd16720db8`
- dependencyDigests: `{"lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494": "5a258120dfaacfab55e7daee892d42f7efa099ea3425dfb053eea17df3092483"}`
- passages: flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (cited), flemish-heritage-government-decree-2014/p-00f9810c74fc1742a3ef2d40 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (cited), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0658a512-647b-4368-87f5-accc26d837b7","kind":"financial","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): rate of at least 60% and at most 100% of the total acceptable project costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ab3c055b908df02664e0955","versionId":"1542462","versionStart":"2026-04-15","quote":"2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;"}],"actor":{"text":"The minister responsible for immovable heritage, who grants a project subsidy under article 10.3.19","evidenceIds":["e1","e2"]},"action":{"text":"Sets the project subsidy at no less than 60% and no more than 100% of the total acceptable project costs.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e2"]},{"text":"The ministerial decision that grants the subsidy states the percentage.","evidenceIds":["e3"]}],"quantities":[{"text":"At least 60% and at most 100% of the total acceptable project costs, both limits included.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 2, second paragraph, and § 4, 2° (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13. The range for the ordinary call subsidy is 60% to 90% (article 10.3.4, § 1).","Funding by other public bodies limits the part of the costs that can be subsidised and can lower the subsidy: see lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a. Which costs qualify is in lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494. Negative scenario: a rate of 100% does not entitle a project to 100% if another public body already finances part of the costs.","LR5 improvement 2026-12-23: split from lk-1d084f8d-0c1c-401b-9422-ae404da07d51 after the Opus review claude-20261223-fr4. This record states only the rate (article 10.3.19, § 2, second paragraph).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1d084f8d-0c1c-401b-9422-ae404da07d51","evidenceIds":["e1"],"note":"One-rule successor: the rate; e1 repeats its e1."},{"type":"DEPENDS_ON","target":"lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494","evidenceIds":["e1"],"note":"Only costs that qualify under that record can count as acceptable project costs."}]}
```

## lk-145306cb-57a9-4b86-91df-048c49515639

- inputSha256: `3255bae4fca6181dc14d7ec9110d6ab956006e9908339926978657a48002e628`
- dependencyDigests: `{"lk-fe8546b7-f787-439d-8ec8-772d3e421692": "c85df8f9abb4f9482a1bb7231627bb56be5e31280085cc25397d031375b73528"}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-145306cb-57a9-4b86-91df-048c49515639","kind":"prohibition","title":"Flemish heritage management-agreement payment (Government decree Article 11.1.2, fourth paragraph): no cumulation with the thirteen premiums, subsidies and tax benefits listed in the third paragraph","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"1° een erfgoedpremie volgens de standaardprocedure:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"2° een erfgoedpremie via oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"3° een onderzoekspremie;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"5° een premie voor buitensporige opgravingskosten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"6° een projectsubsidie als vermeld in artikel 10.3.2;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"9° een erfgoedpremie volgens de bijzondere procedure;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken"},{"id":"e15","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e16","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The beneficiary of a payment under a management agreement as meant in Article 10.2.1. The article is written without naming an addressee.","evidenceIds":["e1"]},"action":{"text":"Does not combine a payment under a management agreement (beheersvergoeding, Article 10.2.1) with any of the benefits listed in the third paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Listed premiums and subsidies: (1) heritage premium under the standard procedure; (2) heritage premium via call; (3) research premium; (4) premium for archaeological pre-investigation with ground disturbance; (5) premium for excessive excavation costs; (6) project subsidy under Article 10.3.2; (9) heritage premium under the special procedure; (10) restoration premium under the Flemish Government decree of 14 December 2001; (11) premium for archaeological investigation of human inhumation remains; (12) premium under a multi-year premium agreement (Article 11.4.1); (13) management subsidy under Article 9 of the Flemish Government decree of 2 February 2024 on Flemish heritage networks.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13","e14"]},{"text":"Listed tax benefits: (7) reduction of gift tax under Article 2.8.4.4.1 and (8) reduction of sales duties under Article 2.9.4.2.10 of the Flemish Tax Code of 13 December 2013.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"For project calls for the project subsidy of point 6 that were launched before 15 April 2026, the rules that applied before that date apply. This record does not establish that the project subsidy of such a call falls under the exclusion.","evidenceIds":["e7","e15","e16"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Point 6 (project subsidy) was put back in the list by Article 17 of the Flemish Government decree of 3 April 2026. Whether the rules in force before 15 April 2026 already excluded this combination is UNKNOWN, because the earlier versions of Article 11.1.2 and the decrees of 11 December 2020, 2 February 2024 and 20 December 2024 that amended it are not archived.","The fourth paragraph does not repeat the words \"for the same work or service\" of the third paragraph. Whether that limit also applies here is not settled by the text.","Article 10.2.4, second paragraph (version 1413700, publisher start 2020-12-15, p-de585ffaa1fb4b78139d7d20) has its own list for the management payment. That list overlaps with this one and also names the tax reduction of Article 145/36 of the Income Tax Code 1992 and any other payment for the same or a similar performance. That rule is not stated here; how the two lists relate is not settled by the text.","The ban among the listed benefits themselves is in lk-35d9dac0-a78b-4b38-964f-68ee93314674. The cited tax-code articles, the decree of 14 December 2001 and the decree of 2 February 2024 were not read for this record.","Negative scenario: a management payment and a heritage premium cannot be assumed to be combinable because they concern different works.","LR5 improvement 2026-12-23: split from lk-d1286179-757d-409c-9e0a-ff230dd1732e after the Opus review claude-20261223-fr6. This record states only the ban on cumulation with a management payment (fourth paragraph); the transitional rule for older project calls was added.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d1286179-757d-409c-9e0a-ff230dd1732e","evidenceIds":["e1"],"note":"Fourth paragraph of Article 11.1.2; e1 repeats its e15 and e2 to e14 repeat its e2 to e14."},{"type":"EXCEPTION_TO","target":"lk-fe8546b7-f787-439d-8ec8-772d3e421692","evidenceIds":["e1"],"note":"Excludes combinations with a management payment that the permission to co-finance up to the cap would otherwise allow."}]}
```

## lk-2b1b9f42-439c-41db-a833-f971c3e329b2

- inputSha256: `a462dbc47cf855c36673ffe719a8a9362dce36622b67490eb26d8d8f2055dee8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (cited), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","kind":"obligation","title":"Flemish research premium (Government decree Article 11.3.12, first paragraph): the beneficiary files the management plan or the final research report, requests payment and proves that the eligible works or services are fully paid","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn."}],"actor":{"text":"The beneficiary (premienemer) of a research premium.","evidenceIds":["e1"]},"action":{"text":"Files the management plan or the final report of the prior research with the agency, requests payment of the premium in writing or through the designated digital platform, and adds the proof of payment showing that the works or services eligible for the premium are fully paid.","evidenceIds":["e1"]},"conditions":[{"text":"The assignment has been delivered (completed).","evidenceIds":["e1"]}],"timing":[{"text":"After delivery of the assignment.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.12, version 1456020 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The management plan alternative still stands in Article 11.3.12, but Article 11.3.1 covers only necessary prior research, and category 1° of Article 11.3.5 is deleted in the version with publisher start 1 January 2025. The deleted text and its transitional rules are not archived, so whether new research premiums for a management plan are still possible is UNKNOWN; the alternative may matter only for earlier premiums.","The payment is in lk-e7be0308-f2fe-4804-9439-681f481e2220 and the request for missing documents in lk-7e3920f6-021e-4191-ba28-47ac69251e36.","A beneficiary who does not request payment within two years is deemed to waive the premium: see lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59 (Article 11.3.15). If other public contributions are requested, a complete overview of them is added to the request for payment of the balance: see lk-aac37896-935b-47f2-91d8-ebbe6003658a (Article 11.1.2, second paragraph).","Negative scenario: a request with invoices that are not yet fully paid does not meet this paragraph.","LR5 improvement 2026-12-23: split from lk-f9149052-00b4-425c-b648-9fc8858ee43c after the Opus review claude-20261223-fr5. This record states only the filing duty (Article 11.3.12, first paragraph).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f9149052-00b4-425c-b648-9fc8858ee43c","evidenceIds":["e1"],"note":"Filing duty of the beneficiary; e1 repeats its e1."}]}
```

## lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6

- inputSha256: `4c5e526578529b26c44ce5d0e316f040d243e5b4aae4438c8b8c7621fc99e450`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (cited), flemish-heritage-government-decree-2014/p-8fb9997e0e0af8f4e4428df2 (cited), flemish-heritage-government-decree-2014/p-6e303573950ab09ff9096e27 (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6","kind":"obligation","title":"Flemish heritage municipality subsidy under a cooperation agreement (Government decree Article 10.1.33, first paragraph): the application contains at least a current heritage policy plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8fb9997e0e0af8f4e4428df2","versionId":"1456001","versionStart":"2023-01-01","quote":"De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0fd1508f81da67b19dbf755f","versionId":"1456000","versionStart":"2023-01-01","quote":"De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2."}],"actor":{"text":"A recognised heritage municipality that applies for the subsidy, or a municipality that applies for recognition at the same time.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Includes at least a current heritage policy plan in the subsidy application.","evidenceIds":["e1"]},"conditions":[{"text":"The application concerns a subsidy under a cooperation agreement, for which the municipality must be recognised.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.33, version 1456001 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The application deadline is in lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8 and the model form in lk-d36a9547-13c6-4e5e-8baa-94fea956173f. The article does not say when a plan counts as current (\"actueel\").","Admissibility and the completion of an incomplete application are in lk-77520889-1953-48e6-847d-a4d6db8d96d3 (Article 10.1.34). Negative scenario: an application without the plan is not inadmissible at once; the agency first notifies the applicant of the missing elements.","LR5 improvement 2026-12-23: split from lk-d68d0f49-8903-45c6-a06e-ea2a2a08bb27 after the Opus review claude-20261223-fr5. This record states only what the application contains (Article 10.1.33, first paragraph).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d68d0f49-8903-45c6-a06e-ea2a2a08bb27","evidenceIds":["e1"],"note":"Content duty of the applicant; e1 to e3 repeat its e1 to e3."}]}
```

## lk-35d9dac0-a78b-4b38-964f-68ee93314674

- inputSha256: `194e6fa5253b8e785f297fe8aba2c496c6c3f01d4e939331268d9e6a88315aff`
- dependencyDigests: `{"lk-fe8546b7-f787-439d-8ec8-772d3e421692": "c85df8f9abb4f9482a1bb7231627bb56be5e31280085cc25397d031375b73528"}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35d9dac0-a78b-4b38-964f-68ee93314674","kind":"prohibition","title":"Flemish heritage premiums (Government decree Article 11.1.2, third paragraph): no cumulation, for the same work or service, of thirteen listed premiums, subsidies and tax benefits","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"1° een erfgoedpremie volgens de standaardprocedure:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"2° een erfgoedpremie via oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"3° een onderzoekspremie;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"5° een premie voor buitensporige opgravingskosten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"6° een projectsubsidie als vermeld in artikel 10.3.2;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"9° een erfgoedpremie volgens de bijzondere procedure;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken"},{"id":"e15","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e16","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The applicant for or beneficiary of the listed premiums, subsidies and tax benefits. The article is written without naming an addressee.","evidenceIds":["e1"]},"action":{"text":"Does not combine, for the same work or the same service, two or more of the benefits listed in the third paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Listed premiums and subsidies: (1) heritage premium under the standard procedure; (2) heritage premium via call; (3) research premium; (4) premium for archaeological pre-investigation with ground disturbance; (5) premium for excessive excavation costs; (6) project subsidy under Article 10.3.2; (9) heritage premium under the special procedure; (10) restoration premium under the Flemish Government decree of 14 December 2001; (11) premium for archaeological investigation of human inhumation remains; (12) premium under a multi-year premium agreement (Article 11.4.1); (13) management subsidy under Article 9 of the Flemish Government decree of 2 February 2024 on Flemish heritage networks.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13","e14"]},{"text":"Listed tax benefits: (7) reduction of gift tax under Article 2.8.4.4.1 and (8) reduction of sales duties under Article 2.9.4.2.10 of the Flemish Tax Code of 13 December 2013.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"For project calls for the project subsidy of point 6 that were launched before 15 April 2026, the rules that applied before that date apply. This record does not establish that the project subsidy of such a call falls under the exclusion.","evidenceIds":["e7","e15","e16"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Point 6 (project subsidy) was put back in the list by Article 17 of the Flemish Government decree of 3 April 2026. Whether the rules in force before 15 April 2026 already excluded this combination is UNKNOWN, because the earlier versions of Article 11.1.2 and the decrees of 11 December 2020, 2 February 2024 and 20 December 2024 that amended it are not archived.","A payment under a management agreement has its own ban: see lk-145306cb-57a9-4b86-91df-048c49515639 (fourth paragraph).","Public contributions outside the list stay possible up to the cap in lk-fe8546b7-f787-439d-8ec8-772d3e421692. The cited tax-code articles, the decree of 14 December 2001 and the decree of 2 February 2024 were not read for this record. The separate cumulation rule for operating subsidies (Article 10.1.50) is in lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d.","Whether the exclusion as amended from 15 April 2026 reaches a project subsidy combined with a premium granted earlier was not determined.","Negative scenario: a heritage premium for roof works and a research premium for a separate study are not excluded by the third paragraph, because they do not concern the same work or service.","LR5 improvement 2026-12-23: split from lk-d1286179-757d-409c-9e0a-ff230dd1732e after the Opus review claude-20261223-fr6. This record states only the ban among the thirteen listed benefits (third paragraph); the transitional rule for older project calls was added.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d1286179-757d-409c-9e0a-ff230dd1732e","evidenceIds":["e1"],"note":"Third paragraph of Article 11.1.2; e1 to e14 repeat its e1 to e14."},{"type":"EXCEPTION_TO","target":"lk-fe8546b7-f787-439d-8ec8-772d3e421692","evidenceIds":["e1"],"note":"Excludes combinations of listed benefits that the permission to co-finance up to the cap would otherwise allow."}]}
```

## lk-43ecb145-1b1b-447f-9643-c0bf252631c8

- inputSha256: `ab8ad508e6d0ea5121a87590de8b11a0000807292369ce8f3a1f34df44a77be5`
- dependencyDigests: `{"lk-e6478aad-e570-43d9-933f-c5af3f683152": "08e59ac6eb110a4758257cb34ea184f59df41e1fcbd8bd8c1ba50d8dec6981c1"}`
- passages: flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (context), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (cited), flemish-heritage-government-decree-2014/p-0271f1cea554d337fc53ddc4 (context), flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43ecb145-1b1b-447f-9643-c0bf252631c8","kind":"financial","title":"Flemish heritage premium via call (Government decree Article 11.2.35): the head of the heritage agency confirms the premium, or recalculates it when the works are awarded on a quotation lower than the approved cost estimate","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-88dd710a28962393d0a5e720","versionId":"1413747","versionStart":"2020-12-15","quote":"De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap"}],"actor":{"text":"The head of the heritage agency (leidend ambtenaar van het agentschap).","evidenceIds":["e1"]},"action":{"text":"Confirms the amount of the heritage premium, or adjusts it if the quotation on the basis of which the works are awarded is lower than the approved cost estimate. In that case the premium is recalculated on the basis of the selected quotations.","evidenceIds":["e1"]},"conditions":[{"text":"The premium is a heritage premium via call. After the grant, the beneficiary awards the works and files the quotations with the agency.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.35, version 1413747 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Article 11.2.35 does not name the call itself. It stands in the subsection on the grant of the heritage premium via call (subsection 10/3 of the publisher's table of contents), after the duty to file the award file (Article 11.2.34).","The article mentions only an adjustment when the quotation is lower. It does not provide for an increase when the quotation is higher, and it sets no term for the decision. The total payment cannot exceed the final premium amount that was notified (Article 11.2.38, p-bdf9a33f4a7128579a1a079a).","The duty to award the works and file the quotations is in lk-552195ba-d973-4a06-8f8c-0af2932981d2.","Negative scenario: this article does not lower the premium if the works are awarded at the approved cost estimate.","LR5 improvement 2026-12-23: split from lk-75f18a62-d87d-4513-937d-243bfb16e78b after the Opus review claude-20261223-fr5. This record states only the adjustment after the award (Article 11.2.35).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-75f18a62-d87d-4513-937d-243bfb16e78b","evidenceIds":["e1"],"note":"Adjustment after the award; e1 repeats its e5."},{"type":"EXCEPTION_TO","target":"lk-e6478aad-e570-43d9-933f-c5af3f683152","evidenceIds":["e1"],"note":"Replaces the accepted cost estimate by the selected quotations as calculation base when the award quotation is lower."}]}
```

## lk-77520889-1953-48e6-847d-a4d6db8d96d3

- inputSha256: `c5d3367b36b61d258edf6293378a2a4b4c0a3a9ca679a21878b504c933f3ecd3`
- dependencyDigests: `{"lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6": "4c5e526578529b26c44ce5d0e316f040d243e5b4aae4438c8b8c7621fc99e450"}`
- passages: flemish-heritage-government-decree-2014/p-8fb9997e0e0af8f4e4428df2 (context), flemish-heritage-government-decree-2014/p-6e303573950ab09ff9096e27 (cited), flemish-heritage-government-decree-2014/p-8b83b95e7963ac2c938c4ffa (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77520889-1953-48e6-847d-a4d6db8d96d3","kind":"deadline","title":"Flemish heritage municipality subsidy under a cooperation agreement (Government decree Article 10.1.34): the application is admissible if it is timely and complete; the agency reports missing elements within thirty days and the applicant has fourteen days to complete the file","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6e303573950ab09ff9096e27","versionId":"1456002","versionStart":"2023-01-01","quote":"De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6e303573950ab09ff9096e27","versionId":"1456002","versionStart":"2023-01-01","quote":"Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.33 eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6e303573950ab09ff9096e27","versionId":"1456002","versionStart":"2023-01-01","quote":"Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6e303573950ab09ff9096e27","versionId":"1456002","versionStart":"2023-01-01","quote":"Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."}],"actor":{"text":"The heritage agency, and the municipality that applies for the subsidy.","evidenceIds":["e2","e3","e5"]},"action":{"text":"The agency notifies the applicant in writing of the missing elements. The applicant then completes the file; if it does not do so in time, the application is declared inadmissible and the agency notifies it of that decision in writing.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The application concerns a municipality's subsidy under a cooperation agreement.","evidenceIds":["e5"]},{"text":"The application is admissible if it is filed in time and complete.","evidenceIds":["e1"]},{"text":"The agency finds that the application does not contain all the elements required by Article 10.1.33, first paragraph.","evidenceIds":["e2"]}],"timing":[{"text":"Notice of the missing elements by the agency: within thirty days, starting on the day after the application was received.","evidenceIds":["e2"]},{"text":"Completion by the applicant: within fourteen days, starting on the day after the notice of the request to complete the file.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.34, version 1456002 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The notice, the term to complete the file and the inadmissibility are kept in one record because they are successive steps of one admissibility check.","The article does not say what follows if the agency gives its notice after the thirty days, and does not say who declares the application inadmissible. It provides for completion of missing elements, not for repair of a late filing.","The required content is in lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6 and the filing deadline in lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8. The decision on an admissible application is in lk-055dccd8-5b74-462d-8a48-962287120239.","Negative scenario: an incomplete application that is completed within the fourteen days is not declared inadmissible under this paragraph for missing elements.","LR5 improvement 2026-12-23: split from lk-d68d0f49-8903-45c6-a06e-ea2a2a08bb27 after the Opus review claude-20261223-fr5. This record states only the admissibility check (Article 10.1.34); the thirty-day notice and the written notice of the decision were added.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d68d0f49-8903-45c6-a06e-ea2a2a08bb27","evidenceIds":["e1","e3"],"note":"Admissibility part of the compound record; e1 and e3 repeat its e4 and e5."},{"type":"DEPENDS_ON","target":"lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6","evidenceIds":["e2"],"note":"The missing elements are those of the content duty in that record."}]}
```

## lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59

- inputSha256: `6c0cdeff1bb1dd03fde83d202f32a77b0c9df17107bb75fceaa5c5940310a8d9`
- dependencyDigests: `{"lk-2b1b9f42-439c-41db-a833-f971c3e329b2": "a462dbc47cf855c36673ffe719a8a9362dce36622b67490eb26d8d8f2055dee8"}`
- passages: flemish-heritage-government-decree-2014/p-16a66fbf8fb65b92670da869 (context), flemish-heritage-government-decree-2014/p-6b22a87927cd505a937a3d86 (cited), flemish-heritage-government-decree-2014/p-29cd8e834dfc71c7e1a90ca3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59","kind":"deadline","title":"Flemish research premium (Government decree Article 11.3.15): a beneficiary who does not request payment within two years is deemed to waive the premium; one extension is possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6b22a87927cd505a937a3d86","versionId":"1413757","versionStart":"2020-12-15","quote":"Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6b22a87927cd505a937a3d86","versionId":"1413757","versionStart":"2020-12-15","quote":"In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap."}],"actor":{"text":"The beneficiary (premienemer) of a research premium.","evidenceIds":["e1"]},"action":{"text":"Is deemed to waive the research premium if they do not request its payment, in accordance with Article 11.3.12, within two years.","evidenceIds":["e1"]},"conditions":[{"text":"The agency has given notice of the decision by which it approves the carrying out of the prior research.","evidenceIds":["e1"]}],"exceptions":[{"text":"In exceptional circumstances and with the explicit consent of the agency, the two-year term can be extended once. The beneficiary sends the agency a reasoned request, in writing or through the designated digital platform, before the term has expired.","evidenceIds":["e2"]}],"timing":[{"text":"Within two years from the day after the notice of the decision by which the agency approves the carrying out of the prior research.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.15, version 1413757 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The term starts from the decision that approves the carrying out of the research, not from the later finding that the research was correctly carried out (Article 11.3.12, second paragraph). For a premium for a management plan the article names no starting point.","The article states no length for the extension and does not define exceptional circumstances.","How payment is requested is in lk-2b1b9f42-439c-41db-a833-f971c3e329b2.","Negative scenario: a request for extension sent after the two years have expired does not meet this article.","LR5 improvement 2026-12-23: split from lk-f9149052-00b4-425c-b648-9fc8858ee43c after the Opus review claude-20261223-fr5. This record states only the deemed waiver and its extension (Article 11.3.15); the starting point was made precise.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f9149052-00b4-425c-b648-9fc8858ee43c","evidenceIds":["e1","e2"],"note":"Deemed waiver after two years; e1 and e2 repeat its e2 and e3."},{"type":"DEPENDS_ON","target":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","evidenceIds":["e1"],"note":"The payment request that prevents the waiver is the one of Article 11.3.12."}]}
```

## lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a

- inputSha256: `beeab09c0091a343c690e7bb076a79100118be542f63c5874ae4332b0db402ab`
- dependencyDigests: `{"lk-0658a512-647b-4368-87f5-accc26d837b7": "abf554a120a0bd63b91e13036105a4161320cc6ee16241b17747fcbd16720db8"}`
- passages: flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (cited), flemish-heritage-government-decree-2014/p-00f9810c74fc1742a3ef2d40 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a","kind":"financial","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): only for costs that no other public body finances, and reduced until joint public funding equals 100% of the proven project costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."}],"actor":{"text":"The minister responsible for immovable heritage, who grants a project subsidy under article 10.3.19. The article uses the passive for the reduction and names no body for it.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grants the project subsidy only for the part of the project costs that is not and will not be financed by a Flemish authority other than the heritage agency, or by another national or international public-law body. Where applicable, the subsidy is reduced until the joint public contribution equals 100% of the total proven project costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e3"]}],"quantities":[{"text":"Limit of the joint public contribution: 100% of the total proven project costs.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 2, third paragraph (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13.","The limit and the reduction are kept in one record because the reduction only enforces the same limit on joint public funding. The article does not say when or by whom the reduction is decided, and does not say how it combines with the minimum rate of 60%.","Negative scenario: financing by a private sponsor is not financing by a public body under this paragraph.","LR5 improvement 2026-12-23: split from lk-1d084f8d-0c1c-401b-9422-ae404da07d51 after the Opus review claude-20261223-fr4. This record states only the limit on joint public funding (article 10.3.19, § 2, third paragraph).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1d084f8d-0c1c-401b-9422-ae404da07d51","evidenceIds":["e1","e2"],"note":"One-rule successor: the limit on joint public funding; e1 and e2 repeat its e2 and e3."},{"type":"EXCEPTION_TO","target":"lk-0658a512-647b-4368-87f5-accc26d837b7","evidenceIds":["e1","e2"],"note":"Limits the subsidy when other public bodies finance part of the project costs."}]}
```

## lk-e6478aad-e570-43d9-933f-c5af3f683152

- inputSha256: `08e59ac6eb110a4758257cb34ea184f59df41e1fcbd8bd8c1ba50d8dec6981c1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (context), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-2177b6017a1ad215767bc56c (context), flemish-heritage-government-decree-2014/p-32fd83054b57e561b74ae892 (cited), flemish-heritage-government-decree-2014/p-2a3cdafc49a635ea3b7de903 (context), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-b9ff0c2fda25ee176a8890ea (cited), flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (context), flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-642c44062755c9113d630f8b (context), flemish-heritage-government-decree-2014/p-7325e8e5d016e5634481ffb2 (cited), flemish-heritage-government-decree-2014/p-01d03c028596980b0e05e7b0 (cited), flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (cited), flemish-heritage-government-decree-2014/p-c365593bfe7aae58948ea4f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6478aad-e570-43d9-933f-c5af3f683152","kind":"financial","title":"Flemish heritage premium via call (Government decree Articles 11.2.5, 2°, and 11.2.27, third paragraph): calculated on the actual accepted cost estimate, excluding VAT, with the premium percentages of subsection 5, unless the call sets other percentages","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-32fd83054b57e561b74ae892","versionId":"1413734","versionStart":"2020-12-15","quote":"4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b9ff0c2fda25ee176a8890ea","versionId":"1255606","versionStart":"2015-01-01","quote":"De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-7325e8e5d016e5634481ffb2","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-01d03c028596980b0e05e7b0","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24554707c56825446098b599","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"}],"actor":{"text":"The authority that calculates the heritage premium via call. The articles use the passive and name no calculating body for the first calculation.","evidenceIds":["e1","e2"]},"action":{"text":"Calculates the premium on the actual accepted cost estimate (\"aanvaardbare kostenraming\", acceptable cost estimate, in Article 11.2.27), with the premium percentages of subsection 5. Those percentages apply to the accepted cost estimate excluding VAT.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The premium is a heritage premium via call.","evidenceIds":["e1","e2"]},{"text":"The acceptable cost estimate is equal to or higher than the minimum amount set in the call. Where applicable, the call also sets a maximum amount for it.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The call can set premium percentages that differ from subsection 5.","evidenceIds":["e3"]}],"quantities":[{"text":"Base of the percentages of subsection 5: the accepted cost estimate, excluding VAT. This is stated for the ordinary premium (40%), the increased premium (60%), the two additional premiums of 10% and the premium of 20% for opening up open heritage.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.5, version 1413718 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27/2, version 1553531 (publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Articles 11.2.27/3 (version 1413734), 11.2.9 (version 1255606), 11.2.10 (version 1497983) and 11.2.12 (version 1413709) were read in the same consolidation. The conditions for each percentage are not stated here; those of the 60% premium are in lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71.","The Flemish Government decree that gave Article 11.2.27/2 its version with publisher start 3 December 2026 is not archived. Its transitional rules, and the earlier text for calls launched before that date, are UNKNOWN.","If a call sets its own percentages, whether they apply to an amount with or without VAT depends on the call.","Article 11.2.27/2 only says that the call states a maximum for the acceptable cost estimate where applicable; it does not say what happens to an estimate above it.","Article 11.2.5 speaks of the accepted (\"aanvaarde\") and Article 11.2.27 of the acceptable (\"aanvaardbare\") cost estimate. They are read here as the same base; the text does not say so.","The standard-procedure maximum is in lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f and does not apply to a call. Which works count is in lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10 and Article 11.2.1.","The premium can be adjusted when the works are awarded for less than the approved cost estimate: see lk-43ecb145-1b1b-447f-9643-c0bf252631c8 (Article 11.2.35).","Negative scenario: the percentages of subsection 5 may not be used without reading the call, because the call can set other percentages. An estimate including VAT is not the base for the percentages of subsection 5.","LR5 improvement 2026-12-23: split from lk-75f18a62-d87d-4513-937d-243bfb16e78b after the Opus review claude-20261223-fr5. This record states only the calculation base and the percentages; the VAT basis was added.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-75f18a62-d87d-4513-937d-243bfb16e78b","evidenceIds":["e1","e2"],"note":"Calculation rule of the compound record; e1 to e4 repeat its e1 to e4."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (cited by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-00f9810c74fc1742a3ef2d40 (context by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
§3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
...
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (cited by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (context by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-145306cb-57a9-4b86-91df-048c49515639, lk-35d9dac0-a78b-4b38-964f-68ee93314674)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-2b1b9f42-439c-41db-a833-f971c3e329b2, lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (cited by lk-2b1b9f42-439c-41db-a833-f971c3e329b2)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (context by lk-2b1b9f42-439c-41db-a833-f971c3e329b2)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (cited by lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6, lk-77520889-1953-48e6-847d-a4d6db8d96d3)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-8fb9997e0e0af8f4e4428df2 (cited by lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6, lk-77520889-1953-48e6-847d-a4d6db8d96d3)

```text
De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan.
Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen.
```

### flemish-heritage-government-decree-2014 p-6e303573950ab09ff9096e27 (cited by lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6, lk-77520889-1953-48e6-847d-a4d6db8d96d3)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.33 eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6, lk-77520889-1953-48e6-847d-a4d6db8d96d3)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (cited by lk-31685b6b-ea47-4fa3-8c0a-a694e336b3d6, lk-77520889-1953-48e6-847d-a4d6db8d96d3)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-897e00855ef8e063928ba92d (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8)

```text
Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:
1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;
2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (cited by lk-43ecb145-1b1b-447f-9643-c0bf252631c8)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-0271f1cea554d337fc53ddc4 (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8)

```text
De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen. Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap. Die aanvraag bevat, als dat van toepassing is:
1° de bestelling van de werken of diensten;
2° een afschrift van het aanvangsbevel;
3° het borgstellingbewijs;
4° het rekeningnummer waarop de premie moet worden gestort;
5° de data van de werfvergaderingen.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
...
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-43ecb145-1b1b-447f-9643-c0bf252631c8, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-8b83b95e7963ac2c938c4ffa (context by lk-77520889-1953-48e6-847d-a4d6db8d96d3)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende onroerenderfgoedgemeente en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-16a66fbf8fb65b92670da869 (context by lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59)

```text
Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag.
In geval van akkoord wordt de onderzoekspremie vastgelegd, waarna een kopie van dit besluit schriftelijk of via het daarvoor voorziene digitale platform aan de aanvrager wordt bezorgd, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het dossier niet in aanmerking komt voor een onderzoekspremie of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan.
```

### flemish-heritage-government-decree-2014 p-6b22a87927cd505a937a3d86 (cited by lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59)

```text
Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-29cd8e834dfc71c7e1a90ca3 (context by lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59)

```text
Het agentschap kan de eindverslagen van een onderzoek als vermeld in artikel 11.3.5, ontsluiten.
De minister kan met het oog op de ontsluiting nadere regels bepalen voor de vorm van de eindverslagen, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-2a3cdafc49a635ea3b7de903 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De preselectiedossiers, vermeld in artikel 11.2.27/5, die voldoen aan de deelnemingsvoorwaarden worden voor advies voorgelegd aan een jury.
In de oproep bepaalt de minister de nadere regels over de selectieprocedure, de samenstelling, de werking en de organisatie van de jury. De jury bestaat uit erfgoedspecialisten of specialisten over niet-erfgoedgerelateerde aspecten. Minstens de helft van de leden van de jury behoort niet tot het agentschap.
Het advies bevat minstens een evaluatie per preselectiedossier op basis van de beoordelingscriteria en een rangschikking van de projecten.
De jury beoordeelt de preselectiedossiers op basis van minstens de volgende beoordelingscriteria:
1° de kwaliteit van het concept en de visie die aan de basis liggen van het project algemeen en binnen het thema van de oproep;
2° de kwaliteit van de uitvoering;
3° de maatschappelijke meerwaarde die de uitvoering van het project genereert;
4° het duurzame karakter;
5° de voorbeeldfunctie van het project algemeen en binnen het thema van de oproep;
6° de mate waarin het project bijdraagt tot innovatie binnen de onroerenderfgoedzorg;
7° de financiële en organisatorische haalbaarheid van het project.
In de oproep bepaalt de minister het gewicht van de criteria en kan hij criteria verduidelijken of bijkomende criteria opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling in de oproep, vermeld in 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-b9ff0c2fda25ee176a8890ea (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-642c44062755c9113d630f8b (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden. De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen.
```

### flemish-heritage-government-decree-2014 p-7325e8e5d016e5634481ffb2 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend als het goed, waarvoor de premie wordt aangevraagd, gedurende de periode van zes jaar voor de aanvraag en de periode tussen de aanvraag en de toekenning van de premie, aantoonbaar consequent en kwaliteitsvol is onderhouden.
De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag.
```

### flemish-heritage-government-decree-2014 p-01d03c028596980b0e05e7b0 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten aan beschermde goederen of erfgoedlandschappen:
1° die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;
2° waarvan minstens de helft van de gebouwde onroerende goederen in het beheer van die stichting of vereniging met rechtspersoonlijkheid beschermd is;
3° en waarbij het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk is toegewezen aan die stichting of vereniging met rechtspersoonlijkheid .
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

