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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-aac767c2-7875-4d8d-8fc2-8a50166202c5

- inputSha256: `3c0bd480cce5752216e88c215a8b2ff7be1c2d6b68e05fb61db4fabc71519baf`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ea27eb23e5f559702cf5732b (context), wellbeing-at-work-code-2017/p-a529772133db06f0e25e2f3f (cited), wellbeing-at-work-code-2017/p-cdc27900721e58b7c59b49d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aac767c2-7875-4d8d-8fc2-8a50166202c5","kind":"obligation","title":"Before an agency worker is made available, the user gives the agency all information on the required qualification and the workstation; for a post or function with compulsory health surveillance the user draws up a workstation sheet (model annex X.2-1) with its prevention adviser and occupational physician, stating at least identification and date, the post, maternity-protection measures, health-surveillance duty and risk type, required work clothing or PPE and required training, asks the Committee's advice and sends it to the agency (Codex art. X.2-3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"aan het uitzendbureau alle inlichtingen verstrekken betreffende de vereiste beroepskwalificatie en de specifieke kenmerken van de werkpost."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"stelt de gebruiker een werkpostfiche op, waarvan een model als bijlage X.2-1 is toegevoegd, voor elke uitzendkracht die tewerkgesteld wordt op een werkpost of functie waarvoor gezondheidstoezicht verplicht is."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"De werkpostfiches worden opgesteld in samenwerking met de bevoegde preventieadviseur van de interne dienst en de [1 preventieadviseur-arbeidsarts]1."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"de unieke identificatie van de werkpostfiche evenals de datum waarop deze is ingevuld"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"de onmiddellijke toepassing van de maatregelen verbonden aan de moederschapsbescherming"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"de aanduiding van de verplichting van gezondheidstoezicht"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"de aard van de werkkledij of PBM die moeten gedragen worden"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"in voorkomend geval, de aanduiding van de aard van de vereiste opleiding"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"De gebruiker vraagt het advies van het Comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"zijn gegevens, zoals bedoeld in rubriek B van bijlage X.2-1;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"de precieze beschrijving van de eigenschappen van de werkpost of de functie, zoals bedoeld in rubriek E van bijlage X.2-1;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"wanneer het gezondheidstoezicht verplicht is, de aanduiding van de aard van de werkpost of activiteit, door in voorkomend geval de aard van het specifieke risico aan te duiden"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"over de werkpostfiche en bezorgt deze vervolgens aan het uitzendbureau."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"De gebruiker vermeldt op de werkpostfiche tenminste de volgende inlichtingen die gebaseerd zijn op de risicoanalyse, bedoeld in artikel I.2-6 :"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"User undertaking that hires agency workers.","evidenceIds":["e1","e2"]},"action":{"text":"Before the agency worker is made available, give the agency all information on the required professional qualification and the specific features of the post; for each agency worker on a post or function with compulsory health surveillance, draw up a workstation sheet based on the risk analysis, with the competent prevention adviser and the occupational physician, with at least: unique ID and date, user data, precise description of the post, maternity-protection measures, health-surveillance duty and specific risk type, work clothing or PPE to be worn and, where applicable, required training; ask the Committee's advice and then send the sheet to the agency.","evidenceIds":["e1","e2","e3","e14","e4","e10","e11","e5","e6","e12","e7","e8","e9","e13"]},"timing":[{"text":"Information is given before the agency worker is made available.","evidenceIds":["e1"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-a529772133db06f0e25e2f3f.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex X.2-1 (the model sheet) and art. 17 of the Act of 24 July 1987 were not read. Several existing propositions cover PC 124 collective agreements on agency workers (for example lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6); this one records the Codex rule.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.2-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a79ae3d9-d2ed-4009-b682-a990f053fb90

- inputSha256: `dab01bce6278c9a5c5ff636ecd2eff182549322f82e83279c492d0be82744feb`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-37ff8f7873ca92000621fc48 (context), wellbeing-at-work-code-2017/p-9be85ce04e55ec099a8d791e (cited), wellbeing-at-work-code-2017/p-579f54dc2c108198c38953e2 (cited), wellbeing-at-work-code-2017/p-2b8997898c0febc1627f19c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a79ae3d9-d2ed-4009-b682-a990f053fb90","kind":"obligation","title":"The temporary-work agency checks, before every assignment, through the central database whether the agency worker was declared fit for the post and how long the fitness is valid; where an assessment is needed or validity has expired, it sends the worker a request form for its external service's occupational physician with a copy of the workstation sheet; the assessment may instead be done by the user's occupational physician; the physician must have the workstation sheet (Codex arts. X.2-7 and X.2-8)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"Het uitzendbureau gaat na of de uitzendkracht arbeidsgeschikt werd verklaard voor de betrokken werkpost of functie en vergewist zich van de geldigheidsduur van de arbeidsgeschiktheid van de uitzendkracht v"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"via raadpleging van de centrale gegevensbank, bedoeld in artikel X.2-13."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"Bij deze aanvraag wordt een kopie van de werkpostfiche gevoegd die aan het gezondheidsdossier van de uitzendkracht wordt gevoegd."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"kan de gezondheidsbeoordeling worden uitgevoerd door de [1 preventieadviseur-arbeidsarts]1 van de interne dienst van de gebruiker of van de externe dienst bij wie hij is aangesloten"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-579f54dc2c108198c38953e2","quote":"in het bezit zijn van alle nuttige inlichtingen, inzonderheid van de werkpostfiche"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"worden ingevoegd in de centrale gegevensbank"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"bezorgt het uitzendbureau aan de uitzendkracht een formulier \"verzoek om gezondheidstoezicht over de werknemers\" bestemd voor de [1 preventieadviseur-arbeidsarts]1 van de externe dienst van het uitzendbureau, overeenkomstig de procedure vastgelegd in artikel I.4-10."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9be85ce04e55ec099a8d791e","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Temporary-work agency; as an alternative assessor, the user's occupational physician.","evidenceIds":["e1","e4"]},"action":{"text":"Before each assignment, check via the central database (art. X.2-13) that the agency worker is declared fit for the post and that the fitness is still valid; where an assessment is needed, send the worker a health-surveillance request form for the agency's external service physician, with a copy of the workstation sheet; the fitness declaration and its duration are entered in the central database.","evidenceIds":["e1","e2","e7","e3","e6"]},"conditions":[{"text":"The occupational physician performing the assessment must have all useful information, in particular the workstation sheet.","evidenceIds":["e5"]}],"exceptions":[{"text":"The assessment may be carried out by the occupational physician of the user's internal service or external service.","evidenceIds":["e4"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-9be85ce04e55ec099a8d791e. Package rq-e3e825f55ceb9b19d50b069430a659ed: p-579f54dc2c108198c38953e2.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. X.2-13 (central database), art. I.4-10 and art. I.4-46 were not read. Flie does not access the central database.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.2-7, Art. X.2-8. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5

- inputSha256: `6fe862aaab0a09026e7cc517351a8ad97a699207e128d66161454a22b73cfc30`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-579f54dc2c108198c38953e2 (context), wellbeing-at-work-code-2017/p-2b8997898c0febc1627f19c4 (cited), wellbeing-at-work-code-2017/p-04fca2c22aca0347d32e240c (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5","kind":"obligation","title":"The temporary-work agency is responsible for compliance with the rules on vaccinations and on maternity protection, except for the measures the user must take under art. 42 § 1 first paragraph 1° and 3° and § 2 of the Labour Act of 16 March 1971 (Codex art. X.2-9)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b8997898c0febc1627f19c4","quote":"Het uitzendbureau is verantwoordelijk voor de naleving van de reglementaire bepalingen inzake de inentingen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b8997898c0febc1627f19c4","quote":"Het uitzendbureau is verantwoordelijk voor de naleving van de bepalingen betreffende de moederschapsbescherming, met uitzondering van de maatregelen die de gebruiker moet nemen in toepassing van artikel 42,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Temporary-work agency (and, for the excepted measures, the user).","evidenceIds":["e1","e2"]},"action":{"text":"The agency ensures compliance with the vaccination rules and the maternity-protection rules for its agency workers.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The maternity-protection measures the user must take under art. 42 of the Labour Act of 16 March 1971 (§ 1 first paragraph 1° and 3°, and § 2) remain the user's.","evidenceIds":["e2"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-2b8997898c0febc1627f19c4.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. 42 of the Labour Act is archived as labour-act-1971 (Justel consolidated text updated to 1 June 2026; see the follow-up below); the paragraph numbers in the exception are taken from the Codex passage, whose section signs are replaced characters.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: the Labour Act is archived as labour-act-1971 and art. 42 (p-18982cf9c145b3edc33bfa04) was read. It confirms that the provisions named in the exception exist and fit the reading: where the art. 41 assessment finds a risk, § 1, first paragraph has the employer take one of three measures, 1° a temporary adaptation of the working conditions or risk-related working hours, 2° other work the worker may do in her condition, 3° suspension of the employment contract; § 2 has the measures proposed by the occupational physician at the employer's cost. The Codex exception names 1° and 3° and § 2, not 2° (other work); art. 42 is written for 'de werkgever' and does not itself mention users or agencies, so the split between agency and user rests on Codex art. X.2-9 alone. Current force not certified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. X.2-9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a

- inputSha256: `0cf1cf57e41e93536c02707d7aca3b3c7598046c765dbe5e7e87253cd294ecd6`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (context), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (cited), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a","kind":"prohibition","title":"Student workers may not operate motorised equipment for moving, lifting, stacking or storing loads or loading and unloading lorries, except that from 18 they may drive a platform truck or pallet truck (max. 6 km/h pedestrian-controlled, 16 km/h rider-controlled) and from 16 a pedestrian-controlled pallet truck (max. 6 km/h), with dead-man controls, responsible and trained operators, supervision and prior advice of the Committee and prevention adviser (Codex art. X.3-11/1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"is verboden voor de personen bedoeld in artikel X.3-2,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10,"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>"}],"actor":{"text":"Employer of student workers (art. X.3-2, 1°, e).","evidenceIds":["e2"]},"action":{"text":"Do not let student workers operate motorised equipment for moving, lifting, stacking, storing or de-storing loads or loading and unloading lorries in undertakings, warehouses or event sites.","evidenceIds":["e1","e11","e2"]},"exceptions":[{"text":"From 18: a platform truck or pallet truck, unladen travel speed on flat ground limited to 6 km/h (pedestrian-controlled) or 16 km/h (rider-controlled), hold-to-run controls returning to neutral and braking, operators with sufficient responsibility and adequate training, the supervision measures of art. X.3-10 and prior advice of the Committee and prevention adviser.","evidenceIds":["e3","e4","e8","e7","e10","e9"]},{"text":"From 16: a pedestrian-controlled pallet truck limited to 6 km/h under the same conditions.","evidenceIds":["e5","e6","e8","e7","e10","e9"]}],"quantities":[{"text":"Speed limits 6 km/h and 16 km/h; minimum ages 16 and 18.","evidenceIds":["e4","e6"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-016aa41f3613553dd0a09e31.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The article names undertakings, warehouses and event sites; whether a construction site counts as an undertaking under this article was not checked. Telehandlers and forklifts on sites are not covered by the exceptions.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ebfe48db-89f9-4599-bfdc-b71b168c6271

- inputSha256: `57ef3ed73554ee66ff09dec487d085a82347212f1c5f57568eaa58bd5bd15b90`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fa4e8f1464556d357cdbae32 (context), wellbeing-at-work-code-2017/p-756750023d19028d94712db4 (cited), wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (cited), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebfe48db-89f9-4599-bfdc-b71b168c6271","kind":"exception","title":"The ban on dangerous work for young workers does not apply to 15-18-year-olds of at least 16 who received specific or vocational training, with prevention measures checked by the employer or a line member and work only in the presence of an experienced worker; nor to apprentices, trainees and pupils when the work is indispensable for their training under the same supervision; and to student workers only from 18, in a matching study field, with supervision and the prior advice of the Committee and prevention adviser (Codex arts. X.3-10 and X.3-11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"deze personen zijn tenminste 16 jaar oud;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"de werkgever zorgt ervoor dat deze personen een specifieke en adequate opleiding hebben ontvangen in functie van de sector waarin de activiteit wordt uitgevoerd of ziet er op toe dat zij de nodige beroepsopleiding hebben ontvangen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"vergewist zich ervan dat deze preventiemaatregelen effectief zijn en door een lid van de hi"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"tweede lid enkel kunnen plaats vinden in het bijzijn van een ervaren werknemer."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"tweede lid zijn onontbeerlijk voor hun beroepsopleiding;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen zijn tenminste 18 jaar oud;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2,"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"de werkgever treft de maatregelen bedoeld in"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10,"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of young workers, apprentices, trainees, pupils or student workers.","evidenceIds":["e9"]},"action":{"text":"May let them do work otherwise banned by art. X.3-8 only within these exceptions.","evidenceIds":["e9"]},"conditions":[{"text":"Young workers aged 15-18 (category a): at least 16, specific and adequate sector training or the necessary vocational training, prevention measures whose effectiveness is ensured and checked by the employer or a designated line member, and the banned activities and places only in the presence of an experienced worker.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Apprentices, trainees in a training pathway and pupils/students (categories b, c, d): the activities or places are indispensable for their vocational training, plus the supervision and experienced-worker conditions.","evidenceIds":["e5","e10"]},{"text":"Student workers (category e): at least 18, a study field matching the banned work, the supervision and experienced-worker conditions and the prior advice of the Committee and the competent prevention adviser.","evidenceIds":["e6","e7","e11","e8"]}],"quantities":[{"text":"Minimum age 16 (category a) or 18 (student workers).","evidenceIds":["e1","e6"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-756750023d19028d94712db4, p-62176f84d4d93e814357c1a1.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Category letters follow art. X.3-2 (read as context, p-71df9f8316b0b7b1d33e37b7). Art. X.3-4 (prevention measures) was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.3-11, Art. X.3-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-012f3666-1a8b-4ede-b652-bfac6ad3360c

- inputSha256: `3dd6163c1e847161a4192aee9016e9c040dcf447c05dacabd3e30dc902a9ea45`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-71df9f8316b0b7b1d33e37b7 (cited), wellbeing-at-work-code-2017/p-876db8aa10d23150e6182680 (cited), wellbeing-at-work-code-2017/p-59c8faa4c09cdbb4685653e3 (context), wellbeing-at-work-code-2017/p-f83c51610148bbdf1f32407a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-012f3666-1a8b-4ede-b652-bfac6ad3360c","kind":"obligation","title":"Before young workers start, the employer analyses the risks they face from inexperience, unawareness of danger or immaturity, covering the agents, processes and places in annex X.3-1 and the workplace, exposures, equipment, work organisation and their training level; the analysis is renewed at least yearly and at every important change of the post (Codex art. X.3-3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"moet de werkgever een analyse uitvoeren van de risico's waaraan jongeren bij hun arbeid blootgesteld zijn"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"ten gevolge van een gebrek aan ervaring, doordat zij zich van het gevaar niet bewust zijn of doordat hun ontwikkeling nog niet is voltooid."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"De analyse vindt plaats voordat de jongeren met hun arbeid beginnen; zij moet ten minste eens per jaar worden hernieuwd of gewijzigd, alsook bij elke belangrijke wijziging van de werkpost."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"niveau van opleiding en voorlichting van de jongeren op het werk."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"uitrusting en inrichting van de arbeidsplaats en de werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"en de plaatsen waar ze aanwezig kunnen zijn, bedoeld in de bijlage X.3-1."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"aard, intensiteit en duur van de blootstelling aan chemische, fysische en biologische agentia;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-876db8aa10d23150e6182680","quote":"organisatie van de arbeid, dat wil zeggen regeling van arbeidsmethoden en"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of young workers (persons of 15 to 18 no longer in full-time compulsory education, apprentices, trainees in a training pathway, pupils or students working in their school, and student workers under a student employment contract).","evidenceIds":["e6","e7","e11","e12","e13"]},"action":{"text":"Analyse the risks to young workers' safety, health and development from lack of experience, unawareness of danger or incomplete development, identifying the agents, processes and places of annex X.3-1 and evaluating the workplace and equipment, exposures, work organisation and the young people's training and information.","evidenceIds":["e1","e2","e4","e5","e8","e9","e10"]},"timing":[{"text":"Before the young workers start; renewed or amended at least once a year and at every important change of the post.","evidenceIds":["e3"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-876db8aa10d23150e6182680. Context: art. X.3-2 definitions (p-71df9f8316b0b7b1d33e37b7, outside the package).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex X.3-1 and art. X.3-4 were not read. Student workers in construction (holiday jobs) are within the definition (category e).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e14"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. X.3-3, Art. X.3-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-24408323-d8ea-4863-bf50-2b201af34679

- inputSha256: `09fc3829eb336024ae92b368dddd56ff7cfe75e254d85ed3bc99b05e43e600fc`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c802d3517209b09f3bb7fae9 (context), wellbeing-at-work-code-2017/p-99eee061294d1ca3cbfbc025 (cited), wellbeing-at-work-code-2017/p-fa4e8f1464556d357cdbae32 (context), wellbeing-at-work-code-2017/p-756750023d19028d94712db4 (cited), wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (cited), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (context), wellbeing-at-work-code-2017/p-f83c51610148bbdf1f32407a (context), wellbeing-at-work-code-2017/p-71df9f8316b0b7b1d33e37b7 (cited), wellbeing-at-work-code-2017/p-876db8aa10d23150e6182680 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24408323-d8ea-4863-bf50-2b201af34679","kind":"prohibition","title":"Young workers (persons aged 15 to 18 no longer in full-time compulsory schooling, and at any age apprentices, persons in a training pathway, pupils or students whose programme includes work, and student workers) may not do work considered dangerous, such as work beyond their physical or psychological capacity, exposure to toxic, carcinogenic, mutagenic or reprotoxic substances, ionising radiation, accident risks they cannot recognise or avoid, or extreme cold, heat, noise or vibration, and in any case the agents, processes and places in annex X.3-1 points A, B and C (Codex arts. X.3-2 and X.3-8)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"de proc"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke blootstelling aan ioniserende straling meebrengen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"en werkzaamheden bedoeld in punt B van de bijlage X.3-1;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"deze personen zijn tenminste 16 jaar oud;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"zijn onontbeerlijk voor hun beroepsopleiding;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen zijn tenminste 18 jaar oud;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"Voor de toepassing van deze titel wordt verstaan onder :"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een arbeidsovereenkomst of die, anders dan krachtens een arbeidsovereenkomst, arbeid verricht onder het gezag van een ander persoon;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of young workers within the meaning of art. X.3-2, 1°.","evidenceIds":["e1","e17"]},"action":{"text":"Do not let young workers perform dangerous work, such as work beyond their capacity, exposure to toxic or carcinogenic substances, substances causing hereditary genetic changes, harming the foetus or with other chronic harmful effects, ionising radiation, accident risks they are unlikely to recognise or avoid, or extreme cold, heat, noise or vibration; the ban applies in any case to the agents (annex X.3-1 point A), processes and activities (point B) and places (point C) of annex X.3-1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"'Young workers' (jongeren op het werk) means, for Title X.3 (art. X.3-2, 1°): a) any person aged 15 to 18 no longer subject to full-time compulsory schooling who works under an employment contract or otherwise under another person's authority; b) any person no longer subject to full-time compulsory schooling employed under an apprenticeship contract (leerovereenkomst); c) any person no longer subject to full-time compulsory schooling who works under an agreement within a training pathway; d) a pupil or student whose programme of study includes a form of work performed in the educational institution; e) a student worker employed under a student employment contract (title VII of the Act of 3 July 1978 on employment contracts). Only category a) has an age bound in the definition; categories b) to e) are covered whatever the person's age.","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"exceptions":[{"text":"Under conditions, the ban does not apply to young workers of category a) who are at least 16, to apprentices, persons in a training pathway and pupils or students (categories b, c and d) for whom the activity is indispensable for their vocational training (art. X.3-10), or to student workers of at least 18 (art. X.3-11); the full conditions are in those articles (separate proposition).","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-99eee061294d1ca3cbfbc025 (Art. X.3-8), p-756750023d19028d94712db4 (Art. X.3-10), p-62176f84d4d93e814357c1a1 (Art. X.3-11), p-71df9f8316b0b7b1d33e37b7 (Art. X.3-2, definitions).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex X.3-1 (the lists that cover many construction activities) was not read; Flie must not guess which tasks are listed. A warning when a worker the company has marked as a young worker in one of the categories of art. X.3-2, 1° (not by age alone) is planned on a task the company marks as dangerous is possible; it must not be presented as a legal check.","LR5 improvement 2026-12-10: added the definition of young workers from art. X.3-2, 1° (categories a to e; only a) is age-bound), which an independent review found missing so that the ban read as an under-18 test; the title now reads the first-paragraph list as examples ('such as'), as the text's 'zoals' does.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e23","e24","e25"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.3-8, Art. X.3-11, Art. X.3-10, Art. X.3-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49

- inputSha256: `fb5333169f550fd2b3040a1b8e96ab3e5c9e8c180a281455ad8ac725a6602945`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-94235bf4282dcf0d15e378cb (context), wellbeing-at-work-code-2017/p-b93863a4c6610e11b24b0bfb (cited), wellbeing-at-work-code-2017/p-e53b2216b60bd7b29b66a89a (context), wellbeing-at-work-code-2017/p-bd4276514c0e53ab906bef52 (cited), wellbeing-at-work-code-2017/p-9280169f87544978bea6bd0a (cited), wellbeing-at-work-code-2017/p-93b29b1ac408c019e32cf90d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49","kind":"obligation","title":"Where a risk is found for a pregnant or breastfeeding worker, the employer takes one of the measures of Labour Act art. 42 § 1 suited to her case, immediately where the risk analysis shows exposure to the agents or conditions of annex X.5-2 section A (pregnancy) or B (breastfeeding); the worker is placed under health surveillance, a request to stop night work leads to an immediate examination, and the assessment form justifies suspension or exemption from work (Codex arts. X.5-7, X.5-9 and X.5-10)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de risicoanalyse"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"n van die maatregelen moet onmiddellijk worden toegepast indien :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"de zwangere werkneemster een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling A bedoelde agentia of arbeidsomstandigheden"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"de werkneemster die borstvoeding geeft een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling B bedoelde agentia"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9280169f87544978bea6bd0a","quote":"vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"van de werkneemster of haar kind in gevaar brengt"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of a pregnant or breastfeeding worker; the occupational physician.","evidenceIds":["e1","e6"]},"action":{"text":"Take one of the measures of art. 42 § 1 of the Labour Act adapted to the worker, considering the risk analysis; put a worker to whom arts. 42 to 43bis apply under health surveillance; a worker asking not to do night work is examined without delay and the physician states on the assessment form her (un)fitness for night or day work or sick leave; the assessment form is the justification for suspending the contract or exempting her from work.","evidenceIds":["e1","e5","e6","e7","e8"]},"conditions":[{"text":"A measure must be applied immediately when the risk analysis shows exposure to agents or working conditions of annex X.5-2 section A (pregnant worker) or section B (breastfeeding worker) that endanger the well-being of the worker or her child.","evidenceIds":["e2","e3","e4","e9"]}],"timing":[{"text":"Immediately in the annex X.5-2 cases; the night-work examination without delay.","evidenceIds":["e2","e6"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-b93863a4c6610e11b24b0bfb, p-bd4276514c0e53ab906bef52, p-9280169f87544978bea6bd0a.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Labour Act arts. 41 to 43bis and annex X.5-2 (which lists, among others, agents common on construction sites) were not read. The assessment form is the justification for suspension or exemption; Flie should store at most a reference and dates, not medical content.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.5-7, Art. X.5-9, Art. X.5-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e8be9cca-d83c-4476-98b8-65ad54e11fde

- inputSha256: `a0f9b59579e95cfe0b0731329f889d3810a1e4c258386d48f7743a10f5f1e561`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), work-rules-act-1965/p-6a7a4f978232dbe7be3e3bc8 (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (cited), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited), work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (cited), work-rules-act-1965/p-8ad2e9a4d83318daac06f839 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8be9cca-d83c-4476-98b8-65ad54e11fde","kind":"definition","title":"Work Rules Act arts. 1 to 3: the Act applies to employers and workers, including persons working under another's authority without a contract, with listed exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"met werkgevers: de personen die onder 1"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"De Koning kan, op voorstel van de bevoegde paritaire comit"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"<W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"}],"actor":{"text":"Employers and workers; assimilated to workers are persons who work under another person's authority other than under an employment contract, and assimilated to employers are those who employ them.","evidenceIds":["e3","e4","e5"]},"action":{"text":"The Act (and so the duty to have work rules) applies to them.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Excluded from the assimilation: persons performing services under chapters 1 and 2 of title 2 of the Act of 18 July 2018 (economic recovery) when the conditions of its art. 26 are met, persons performing services for the income referred to in art. 90, first paragraph, 1°bis of the Income Tax Code 1992, and persons doing association work under the Act of 24 December 2020 when the conditions of its art. 42 are met.","evidenceIds":["e12","e6"]}],"exceptions":[{"text":"The Act does not apply to, among others, defence and police staff, domestic-service contracts, family undertakings where only relatives work under the sole authority of the father, mother or guardian, sea-fishing and air-transport crews, doctors, dentists, pharmacists and their trainee students, and PWA (local employment agency) workers.","evidenceIds":["e7","e8","e9","e10","e14","e15","e16"]},{"text":"The King may, on the proposal of the competent joint committees and after the National Labour Council's advice (or on the Council's proposal where no joint committee is competent), declare the Act applicable to the persons excluded by art. 2 or exclude persons from it; this is a power, and no such decree was checked.","evidenceIds":["e13","e11","e17"]}],"timing":[{"text":"Act of 8 April 1965, in force 1 June 1965 per the Justel header.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-3544c67f2f558086927ae262, p-6ff3396d430c1d2b7d62871b, p-86bb215dad2be0dd37caae26, p-d1bcc3a4e4236332f1665a9b.","For Flie: a construction company employing workers under employment contracts falls within the Act's general scope; no royal decree under art. 3 for joint committee 124 was checked.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1, Art. 2, Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-adfcfe59-cdef-4122-a768-9e101f422f08

- inputSha256: `9aae565ca36dcd20ee589226c84774835da0bbb714c7f76836b4e56654fc7015`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-6f3e9fbde22c39b71a4c6862 (cited), work-rules-act-1965/p-b7666f49430ee2ba2d624a82 (cited), work-rules-act-1965/p-2b5a10c4824fcdd6bcf8c73b (context), work-rules-act-1965/p-87a39baf9545433d47210edc (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adfcfe59-cdef-4122-a768-9e101f422f08","kind":"obligation","title":"Disciplinary penalties notified at the latest on the first working day after the breach is established, on pain of nullity, and entered in a penalty register before the next pay date (Work Rules Act art. 17)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-b7666f49430ee2ba2d624a82","quote":"De straffen moeten, op straffe van nietigheid, uiterlijk de eerste werkdag na die waarop de tekortkoming is vastgesteld, door de werkgever of door zijn aangestelde ter kennis worden gebracht van degenen die ze hebben opgelopen."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-b7666f49430ee2ba2d624a82","quote":"de datum van de eerstvolgende uitbetaling van het loon moet de werkgever de opgelegde straf inschrijven in een register waarin tegenover de namen van de betrokken werknemers de datum, de reden, alsmede de aard van de straf en indien het een boete betreft, het bedrag ervan worden vermeld."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-b7666f49430ee2ba2d624a82","quote":"Het register moet worden voorgelegd telkens wanneer de bevoegde ambtenaren en beambten daarom verzoeken."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-6f3e9fbde22c39b71a4c6862","quote":"Alleen de bij het arbeidsreglement gestelde straffen mogen worden opgelegd."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"}],"actor":{"text":"Employer or its appointee imposing a penalty under the work rules.","evidenceIds":["e1"]},"action":{"text":"Notifies the penalty to the worker concerned and enters it in a register with the worker's name, the date, the reason, the nature of the penalty and, for a fine, its amount.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only penalties laid down in the work rules may be imposed (art. 16).","evidenceIds":["e4"]}],"timing":[{"text":"Notification at the latest on the first working day after the day on which the breach was established, on pain of nullity.","evidenceIds":["e1"]},{"text":"Entry in the register before the date of the next wage payment.","evidenceIds":["e2"]},{"text":"The register is produced whenever the competent officials ask for it.","evidenceIds":["e3"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-b7666f49430ee2ba2d624a82). Art. 16 (p-6f3e9fbde22c39b71a4c6862, outside the package) is cited as context.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","The Act does not state here how the notification must be made or how long the register is kept; the penalty register holds personal data about workers, and its retention and access must be settled under the GDPR and the Privacy Act, which were not analysed for this register.","For Flie: Flie has no disciplinary feature. If one were added, the first-working-day and next-pay-date deadlines could be shown as reminders; Flie must not decide whether a penalty is valid.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1965-06-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 17, Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d

- inputSha256: `65ddc970ea566453a4d38b75e8c8efe8390da1647ab06ab2dbed515b70ef0c25`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b7666f49430ee2ba2d624a82 (context), work-rules-act-1965/p-2b5a10c4824fcdd6bcf8c73b (cited), work-rules-act-1965/p-6ae8df0f967e47c7af5eac72 (cited), work-rules-act-1965/p-d4815a8e7abd01dc64bde7ef (cited), work-rules-act-1965/p-31e57246bfbaa2fb6c9b5461 (context), wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d","kind":"threshold","title":"Fines under the work rules: total per day at most one fifth of the daily wage, and the proceeds used for the benefit of the workers, after consulting the works council where one exists (Work Rules Act arts. 18, 19 and 19bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-2b5a10c4824fcdd6bcf8c73b","quote":"Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-6ae8df0f967e47c7af5eac72","quote":"De opbrengst van de geldboeten moet worden aangewend ten voordele van de werknemers."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-6ae8df0f967e47c7af5eac72","quote":"Waar een ondernemingsraad bestaat, moet de bestemming van de opbrengst der geldboeten na overleg met deze worden vastgelegd."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-d4815a8e7abd01dc64bde7ef","quote":"De artikelen 16 tot 19 van deze wet zijn niet van toepassing op de openbare diensten die, voor de inwerkingtreding van deze bepaling, niet onder het toepassingsgebied van deze wet vielen."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-d4815a8e7abd01dc64bde7ef","quote":"<Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003>"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de krachtens het werkplaatsreglement opgelegde geldboeten;"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Op het loon van de werknemer mogen alleen in mindering worden gebracht:"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of v"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft be"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-d4815a8e7abd01dc64bde7ef","quote":"<Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003>"}],"actor":{"text":"Employer that imposes fines as penalties under its work rules.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the total of fines imposed per day within one fifth of the daily wage and uses the proceeds of fines for the benefit of the workers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where a works council exists, the use of the proceeds is decided after consulting it.","evidenceIds":["e3"]},{"text":"Fines imposed under the work rules are among the only deductions allowed from wages (art. 23, first paragraph, 2° of the Wage Protection Act), and the total of the deductions of art. 23 is capped at one fifth of the cash wage due at each payment, after tax and social-security deductions.","evidenceIds":["e8","e6","e7"]}],"exceptions":[{"text":"Arts. 16 to 19 do not apply to public services that were outside the Act before art. 19bis entered into force (inserted by the Act of 18 December 2002, in force 1 July 2003).","evidenceIds":["e4","e5"]},{"text":"The art. 23 cap of one fifth on all deductions together does not apply when the worker has committed fraud or has ended his employment voluntarily before the indemnities of art. 23, first paragraph, 3° were settled (Wage Protection Act art. 23).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"At most one fifth of the daily wage in fines per day.","evidenceIds":["e1"]},{"text":"Second cap: all art. 23 deductions together at most one fifth of the net cash wage due at each payment (Wage Protection Act art. 23).","evidenceIds":["e7"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-6ae8df0f967e47c7af5eac72, p-d4815a8e7abd01dc64bde7ef). Art. 18 (p-2b5a10c4824fcdd6bcf8c73b) lies outside the package and is cited for the cap.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: art. 23 of the Wage Protection Act (wage-protection-act-1965) was read: work-rules fines are a permitted deduction and fall under its own cap of one fifth of the cash wage per payment, after tax and social-security deductions. The two caps stand side by side (per day on the daily wage in art. 18; per payment on the net cash wage in art. 23). 'Dagloon' (daily wage) is still not defined in arts. 18 to 19bis, and how it is computed for hourly-paid PC 124 workers was not found in a saved text.","For Flie: no fine or wage-deduction feature exists; a payroll export must not compute fines automatically.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 23, Art. 18, Art. 19, Art. 19bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8

- inputSha256: `0a05bdc53cb2ed79274cebf96cf81a11b3f1d6026ebb5f70a6277d2e20b838b6`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (context), work-rules-act-1965/p-8ad2e9a4d83318daac06f839 (cited), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (cited), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8","kind":"obligation","title":"Work Rules Act art. 4: every employer must draw up work rules; they bind employer and workers but cannot be invoked against a worker who received no copy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-b849f16b65bd55ee87954a50","quote":"Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorie"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"}],"actor":{"text":"Every employer within the Act.","evidenceIds":["e1"]},"action":{"text":"Draws up work rules; their provisions bind both the employer and the workers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The work rules cannot be invoked against a worker to whom the employer gave no copy; amendments cannot be invoked if the statutory amendment procedure was not followed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Without prejudice to statutory rules, the work rules may be departed from in individual cases; the departure must be recorded in writing.","evidenceIds":["e5"]},{"text":"Context (art. 5): separate work rules may be drawn up for different categories of workers and different departments.","evidenceIds":["e7"]}],"timing":[{"text":"The copy and amendment-procedure conditions were inserted by the Act of 6 June 2010 with effect from 1 July 2011.","evidenceIds":["e6"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-8ad2e9a4d83318daac06f839, p-b849f16b65bd55ee87954a50; art. 5 (p-b849f16b65bd55ee87954a50) is context.","For Flie: the work rules are a document the company keeps outside Flie; Flie should not present itself as the work rules or claim that a worker has received a copy.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 4, Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6

- inputSha256: `dfa1db596b74d7c14fb13e3e1e12a3f88cb8b4a3df5a209cfffe0477af2cced3`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (cited), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (cited), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (context), work-rules-act-1965/p-452a68e64179b767dfbfa286 (cited), work-rules-act-1965/p-73c1225cdc4252cb356409c7 (cited), work-rules-act-1965/p-b9df20394deab7df7f705bc5 (cited), work-rules-act-1965/p-70c79e3e4807ca3e0aedd08a (context), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6","kind":"obligation","title":"Work Rules Act art. 6, § 1, 2° to 20°: further mandatory contents of the work rules (pay, termination, sanctions, first aid, holidays, representatives, inspection, CAOs, training)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de wijze, het tijdstip en de plaats van betaling van het loon;"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt be"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"b) de data van de jaarlijkse collectieve vakantie;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de namen van de leden van de ondernemingsraad;"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"het door de werkgever geboden recht op opleiding"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-73c1225cdc4252cb356409c7","quote":"Het arbeidsreglement moet bovendien bevatten:"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-73c1225cdc4252cb356409c7","quote":"de bepalingen die krachtens de wetten en besluiten in het arbeidsreglement moeten voorkomen:"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-b9df20394deab7df7f705bc5","quote":"Het arbeidsreglement behoeft niet te bevatten de in deze afdeling bedoelde vermeldingen die de werkgever moet inschrijven op de individuele rekening"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-452a68e64179b767dfbfa286","quote":"De Koning kan voor alle werkgevers of voor sommige categorie"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>"},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>"},{"id":"e23","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de namen van de leden van het comit"},{"id":"e25","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de namen van de leden van de syndicale afvaardiging;"},{"id":"e26","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;"},{"id":"e27","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de rechten en plichten van het toezichthoudend personeel;"},{"id":"e28","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;"},{"id":"e29","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden"},{"id":"e30","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk"},{"id":"e31","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd"},{"id":"e32","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Het arbeidsreglement moet vermelden:"},{"id":"e33","sourceId":"work-rules-act-1965","passageId":"p-73c1225cdc4252cb356409c7","quote":"de bepalingen, die afwijken van de bij de wetten en besluiten vastgestelde algemene arbeidsvoorwaarden, en die door de werkgever krachtens diezelfde wetten en besluiten zijn getroffen."},{"id":"e34","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken"},{"id":"e35","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;"},{"id":"e36","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;"},{"id":"e37","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>"},{"id":"e38","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"}],"actor":{"text":"The employer, through its work rules.","evidenceIds":["e32","e1"]},"action":{"text":"States: how work is measured and checked to set pay (2°); the manner, time and place of wage payment (3°); the termination procedure, including formal requirements and notice periods, and the period for appealing a dismissal, or a reference to the rules on these points (4° a), and the urgent reasons that justify termination of the contract without notice by either party, subject to the courts' power of assessment (4° b); the rights and duties of supervisory staff (5°); sanctions, the amount and destination of fines and the failings they punish (6°); the appeal open to workers who wish to complain about, comment on or contest penalties notified to them (7°); where the first-aid person (8°) and the first-aid kit (9°) are; annual holiday duration and the rules for granting it, or a reference to the statutory provisions on them (10° a), collective holiday dates (10° b) and the formalities when illness or accident occurs during holiday (10°); names of works council (11°), prevention committee (12°) and union delegation (13°) members; the names of designated doctors to whom a work-accident victim living outside the area of the medical service can turn (14°); the inspection services' address (15°); applicable collective agreements (16°); the identity of the electronic archiving provider responsible under Title III of the Act of 3 June 2007 and how workers' access to the stored documents is guaranteed (17°); the right to training offered by the employer, or a reference to the statutory or regulatory provisions or collective agreements that govern it (18°); the social security institution receiving contributions (19°); and the procedure for keeping contact with workers unfit for work (20°).","evidenceIds":["e32","e1","e2","e3","e26","e4","e34","e27","e5","e28","e6","e7","e8","e35","e9","e10","e11","e24","e25","e29","e12","e13","e30","e31","e14","e36","e15","e16"]},"conditions":[{"text":"Art. 8: the rules also contain the provisions that laws and decrees require in them and the employer's derogations from general working conditions made under those laws.","evidenceIds":["e17","e18","e33"]},{"text":"Art. 7: the King may require other entries for all or some employers or categories of workers.","evidenceIds":["e20"]}],"exceptions":[{"text":"Art. 9: entries that the employer must record on the individual account under the Act of 26 January 1951 need not be in the work rules.","evidenceIds":["e19"]}],"timing":[{"text":"Per the Justel footnotes: items 18° and 19° (marked [4) in force 10 November 2022; the illness-during-holiday item 10° c) (marked [6) from 1 January 2024; item 20° (marked [7) from 1 January 2026.","evidenceIds":["e21","e22","e23"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-452a68e64179b767dfbfa286, p-48a6757a7bf9ea857c74271e, p-73c1225cdc4252cb356409c7, p-7d86ce5d023ec0adfa04ea80, p-b02ac756b6b83d0db22bbfa4, p-b9df20394deab7df7f705bc5; p-48a6757a7bf9ea857c74271e and p-452a68e64179b767dfbfa286 are context.","Item 20° and the footnotes are in passage p-48a6757a7bf9ea857c74271e (context, outside the package); art. 7 (p-452a68e64179b767dfbfa286) is context. The amending acts themselves were not read.","For Flie: the company's site addresses for first aid and the first-aid kit, collective holiday dates and the contact procedure for workers unfit for work are work-rules content; Flie may show or link them but does not replace the work rules.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: the action now lists every item of art. 6 § 1, 2° to 20°, as the title claims; items 5°, 7°, 14°, 17° and the dismissal-appeal period of 4° a) were added with quotes from p-b02ac756b6b83d0db22bbfa4, and the opening words of art. 6 and art. 8, 2° are now quoted. Item numbers are as printed in the Justel text; the degree signs are not rendered in the extraction.","LR5 improvement 2026-12-11: the Act of 26 January 1951 named in art. 9 was repealed by royal decree no. 5 of 23 October 1978, art. 28, 1°, from 1 January 1981 (see lk-9cadcb26-d791-40e3-82c3-62f6096c0b68); the consolidated art. 9 was not updated. Whether art. 9 now reaches the individual account kept under royal decree no. 5 and the royal decree of 8 August 1980 is not stated in a saved text; treat the art. 9 exception as unvalidated.","LR5 improvement 2026-12-11: item 4° b) now reads as the urgent reasons justifying termination without notice by either party, subject to the courts' assessment, instead of 'serious reasons for dismissal'; items 10° a) and 18° now include the alternative of a reference to the statutory (or regulatory, or collective-agreement) provisions, quoted from p-b02ac756b6b83d0db22bbfa4.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e37","e38"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 6, Art. 8, Art. 9, Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-58d28642-49c5-4378-ae0b-07f8f46f1b93

- inputSha256: `ad08b810836356f38744c65f3fe8216eaf22bf93fd0809e373931a823e07f365`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-b2cb9dcfe51c353c66a04502 (context), accidents-at-work-act-1971/p-66c8c3d956ab1004f6d3f45e (cited), accidents-at-work-act-1971/p-5354d0bad1a8ab94ab92a448 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58d28642-49c5-4378-ae0b-07f8f46f1b93","kind":"obligation","title":"Accidents at Work Act art. 1/1: the Act also covers persons doing work in a training for paid work, and their employers (not trainings organised outside any legal framework); such an employer must register with the National Social Security Office and declare electronically","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"Deze wet vindt eveneens toepassing op de personen die arbeid verrichten in het kader van een opleiding tot betaalde arbeid, en op hun werkgevers."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"In afwijking van het eerste lid is de wet niet van toepassing op de opleidingen die buiten enig wettelijk kader worden ingericht."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"De werkgever moet zich bij de Rijksdienst voor Sociale Zekerheid laten inschrijven en aan deze laatste een aangifte door middel van een door deze Rijksdienst goedgekeurde elektronische techniek verrichten."},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"(1)<Ingevoegd bij W 2018-12-21/49, art. 2, 095; Inwerkingtreding : 01-01-2020>"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"die onder het toepassingsgebied van deze wet vallen."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"van personen die Hij bepaalt, de persoon aanduiden die als werkgever wordt beschouwd."},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"<W 2022-02-28/04, art. 5, 100; Inwerkingtreding : 19-03-2022>"}],"actor":{"text":"Employer of a person doing work in a training for paid work (for example an apprentice or work-based learner on a construction site).","evidenceIds":["e1"]},"action":{"text":"Treats the trainee as covered by the accident-at-work scheme, registers with the National Social Security Office (RSZ/ONSS) and makes a declaration to it using an electronic technique the Office has approved.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The King may designate, for categories of persons, who is considered the employer; Fedris publishes on its website the list of contract categories covered.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The Act does not apply to trainings organised outside any legal framework.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the law of 21 December 2018, in force 1 January 2020.","evidenceIds":["e4"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881.","The Fedris list of covered contract categories and the RSZ declaration (Dimona/DmfA) details were not read. Which training contracts a construction company uses is a fact for the company.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-19","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6fc159b4-1198-4c9f-9795-efad417462b2

- inputSha256: `be23f670dc47b6349b44854ea01b7c136c86e4d998cb90437348d1f04cb8e2a1`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-73b058cbe9f191d69c3845b8 (context), accidents-at-work-act-1971/p-7c1fbed08a351178779ef9ac (cited), accidents-at-work-act-1971/p-a828203a57dc251368efad8a (cited), accidents-at-work-act-1971/p-580946cf9499e940a5342ec2 (context), accidents-at-work-act-1971/p-5913f94b2ed9c87a0e671b3f (context), accidents-at-work-act-1971/p-54a1afb2af3d02befd526561 (cited), accidents-at-work-act-1971/p-2e3f355c676558b3b214c873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6fc159b4-1198-4c9f-9795-efad417462b2","kind":"definition","title":"Accidents at Work Act art. 8 § 2: also treated as the way to and from work are, among others, routes between work and the place of a meal, professional training, another employer's workplace, wage collection, job-seeking during notice, a former employer for social documents or tools, and, during an assignment away, between lodging and a place of recreation unless the employer expressly forbade it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Met weg naar en van het werk wordt (onder meer) gelijkgesteld het trajekt afgelegd:"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"naar de plaats waar hij zijn eetmaal neemt of het zich aanschaft, en omgekeerd;"},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"van de plaats waar hij werkt naar de plaats waar hij leergangen volgt met het oog op zijn beroepsopleiding en van die plaats naar zijn verblijfplaats;"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"naar de plaats waar hij zal werken in uitvoering van een arbeidsovereenkomst met een andere werkgever;"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"om tijdens de opzeggingstermijn, binnen de grenzen vastgesteld door de wetgeving op de arbeidsovereenkomsten en met toestemming van de werkgever een nieuwe betrekking te zoeken;"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"(van de plaats waar de werknemer wegens het uitvoeren van een opdracht is of moet verblijven , naar de plaats waar hij zijn ontspanning neemt en omgekeerd , mits de werkgever het niet uitdrukkelijk verbood.)"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"naar zijn vroegere werkgever te begeven met het oog op het afgeven of het afhalen van bescheiden opgelegd door de sociale wetgeving, klederen of werkgerief, en omgekeerd;"},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"van de woonplaats van de telewerker naar de school of opvangplaats van zijn kinderen en omgekeerd, indien het telewerk op de woonplaats wordt uitgevoerd."},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"van de plaats waar hij werkt naar de plaats waar hij zijn loon of het daarmee overeenstemmende bedrag in"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"syndicale vormingslessen volgt, van zijn verblijfplaats of van zijn arbeidsplaats naar het vormingscentrum waar hij de lessen volgt, en omgekeerd."},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"<W 1981-07-22/01, art. 1, 2"},{"id":"e12","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"(2)<W 2018-12-21/49, art. 27, 095; Inwerkingtreding : 27-01-2019>"},{"id":"e13","sourceId":"accidents-at-work-act-1971","passageId":"p-54a1afb2af3d02befd526561","quote":"Inwerkingtreding : 1 januari 1972"},{"id":"e14","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"<W 2018-12-21/49, art. 27, 095; Inwerkingtreding : 27-01-2019>"}],"actor":{"text":"Worker, and the employer, insurer and courts applying the Act.","evidenceIds":["e1"]},"action":{"text":"Treats as the way to and from work, among others, the route from the workplace (or a teleworker's home) to where the worker eats or buys a meal; from work to professional training and on to the residence; from work for one employer to work for another; from work to where wages are collected; to look for a new job during the notice period with the employer's permission; to a former employer to hand in or collect social documents, clothing or tools; to union training as a delegate; from a teleworker's home to the children's school or childcare; and from the place where the worker stays because of an assignment to a place of recreation and back, unless the employer expressly forbade it.","evidenceIds":["e1","e2","e3","e4","e9","e5","e7","e10","e8","e6"]},"conditions":[{"text":"The list is not exhaustive ('onder meer'); points 7° to 9° concern port, maritime and home workers.","evidenceIds":["e1"]}],"timing":[{"text":"The recreation route during an assignment was added by the law of 22 July 1981; the teleworker routes apply from 27 January 2019.","evidenceIds":["e11","e12"]},{"text":"The Act is in force from 1 January 1972.","evidenceIds":["e13"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","For Flie: workers on multi-day assignments away from home (for example sites far from the depot with overnight stays) remain covered on the way to recreation unless the employer expressly forbade it; Flie does not record such routes.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-27","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 8. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0168b515-024a-48a5-bad9-49993df9b7bd

- inputSha256: `f73a291380f09fac5868b57b78c765c72e7ad39e6253c6351082ac8698d49dad`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2a884dec443fa955b5c98bfb (context), constructiv-statutes-cao-2016/p-ca3e5c94aee5faaab252d0cf (cited), constructiv-statutes-cao-2016/p-82448328046340b73b44212b (context), constructiv-statutes-cao-2016/p-ca31ac57a38cf7239689a153 (context), constructiv-statutes-cao-2016/p-76b3c22be7aa27aa9a3d613d (cited), constructiv-statutes-cao-2016/p-8c1fc1ba24df1527eab8839e (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016/p-aa00074e7e0cff7ed9e1fa51 (context), constructiv-statutes-cao-2016/p-7467ca990aaca1a3720079df (cited), constructiv-statutes-cao-2016/p-893b9d2789021a34fb3265f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0168b515-024a-48a5-bad9-49993df9b7bd","kind":"definition","title":"Constructiv statutes agreement 2016: scope, entry into force and the single name \"Constructiv\" for the PC 124 subsistence-security fund","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ca3e5c94aee5faaab252d0cf","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ca3e5c94aee5faaab252d0cf","quote":"van toepassing op de werkgevers die ressorteren"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-76b3c22be7aa27aa9a3d613d","quote":"naar het \"Fonds voor Vakopleiding in de"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-76b3c22be7aa27aa9a3d613d","quote":"bouwbedrijf - fbz-fse Constructiv\" waarvan de"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-7467ca990aaca1a3720079df","quote":"§ 2. Vanaf 1 oktober 2016 draagt dit fonds voor"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-7467ca990aaca1a3720079df","quote":"bestaanszekerheid de naam \"Constructiv\"."},{"id":"e9","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"}],"actor":{"text":"Employers under the PC 124 joint committee for construction and the manual workers they employ.","evidenceIds":["e1","e2"]},"action":{"text":"In all PC 124 agreements, references to the training fund fvb-ffc Constructiv and the safety committee navb-cnac Constructiv are to be read as references to the subsistence-security fund fbz-fse Constructiv, whose statutes this agreement amends and coordinates; from 1 October 2016 the fund is named \"Constructiv\".","evidenceIds":["e3","e4","e7","e8"]},"timing":[{"text":"Agreement in force 1 October 2016 for an indefinite period (art. 5); new name from 1 October 2016 (statutes art. 1, § 2).","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Passages p-ca3e5c94aee5faaab252d0cf and p-2fdfba92833b0ebbe21c9624 (arts. 1 and 5 of the agreement) were read as neighbouring context; they are not in the package. Art. 6 allows termination only per the fund's founding decision.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 3, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0

- inputSha256: `68abf8309e7d1505d4ebe60ff216f6ccd150ebbb03f11ab0222b49fd2a90a0a8`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-ffd5b64ded0b67d5c52ca873 (context), constructiv-statutes-cao-2016/p-4b23c9f0177075da41d696ab (cited), constructiv-statutes-cao-2016/p-5294988411f1501e59beb78a (context), temporary-work-act-1987/p-323d5df780bff8dff53baf94 (context), temporary-work-act-1987/p-684fa00386efa7d123d2bdda (cited), temporary-work-act-1987/p-aca5d929bebbade52331efd4 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0","kind":"obligation","title":"Recognised temporary-work agencies pay the construction contributions for workers placed with construction firms","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"§ 2. Overeenkomstig artikel 12 van de wet van 24"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"juli 1987 betreffende de tijdelijke arbeid,"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"erkende uitzendkantoren die uitzendkrachten ter"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"beschikking stellen van bouwbedrijven ertoe"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"stellen, de bijdragen te betalen die geldig zijn voor"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"Wanneer een uitzendbureau een uitzendkracht ter beschikking stelt van een gebruiker die onderworpen is aan een fonds voor bestaanszekerheid, is het verplicht de aan dat fonds verschuldigde bijdragen te betalen"},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"voor zover een collectieve arbeidsovereenkomst van het paritair"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"waaronder de gebruiker ressorteert, het toepassingsgebied van dat fonds heeft uitgebreid tot de uitzendkrachten, tewerkgesteld door een onderworpen gebruiker."},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"Deze verplichting strekt zich evenwel niet uit tot de betaling van bijdragen die betrekking hebben op voordelen welke reeds verleend worden door het fonds voor bestaanszekerheid waaronder het uitzendbureau ressorteert."},{"id":"e10","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"actor":{"text":"Recognised temporary-work agencies placing temporary workers with construction undertakings.","evidenceIds":["e3","e4"]},"action":{"text":"Must pay, for the manual workers placed, the contributions applicable to those construction undertakings, under the rule of § 1.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Based on art. 12 of the Act of 24 July 1987 on temporary work.","evidenceIds":["e1","e2"]},{"text":"Under art. 12, first paragraph, of the Act of 24 July 1987 the agency owes the subsistence-security fund's contributions only in so far as a collective agreement of the joint committee of the user has extended the fund's scope to temporary agency workers employed by a user subject to the fund. Art. 27 § 2 of the PC 124 statutes agreement invokes art. 12 for construction users; whether that agreement was made generally binding is unverified (see limitations).","evidenceIds":["e6","e7","e8","e1","e2"]}],"exceptions":[{"text":"Art. 12, second paragraph, of the Act of 24 July 1987: the duty does not extend to contributions relating to benefits already granted by the subsistence-security fund to which the temporary-work agency itself belongs.","evidenceIds":["e9"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Superseded by the LR5 improvement of 2026-12-11 (art. 12 of the 1987 Act is now read from temporary-work-act-1987, passage p-684fa00386efa7d123d2bdda); earlier wording kept verbatim: \"The 1987 Act art. 12 is not read here. For Flie: agency workers' sector contributions are the agency's, not the user company's, per this text.\" The binding basis for the agency's duty is art. 12 of the 1987 Act; the statutes agreement's own scope (art. 1) covers PC 124 employers, not agencies. For Flie: agency workers' sector contributions are the agency's, not the user company's, subject to the art. 12 condition and exception.","LR5 improvement 2026-12-11 (package lp-f44988a9ad65d082903ae6de): art. 12 of the Act of 24 July 1987 (temporary-work-act-1987, Justel consolidation, passage p-684fa00386efa7d123d2bdda) added as evidence e6 to e9; its first-paragraph condition (a collective agreement of the user's joint committee has extended the fund to agency workers) added to conditions and its second paragraph (no contributions for benefits already granted by the agency's own fund) added as an exception. The extracted text renders 'comité' with a replacement character, so quote e7 stops before that word. Which benefits the agency-sector fund already grants, and therefore which Constructiv contributions this exception removes, is not read here and stays unknown. The earlier formal review bound only the previous digest and is re-recorded after review.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e10","e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a152829a-8c45-46fc-bb89-cc7000f202b0

- inputSha256: `1c2e6153648ca5ab5d875048acd6a4d334a54f885116f05c78bb36608c0f8506`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-f0ac010e995acf3a9139700e (context), constructiv-statutes-cao-2016/p-ffd5b64ded0b67d5c52ca873 (cited), constructiv-statutes-cao-2016/p-4b23c9f0177075da41d696ab (context), constructiv-statutes-cao-2016/p-5294988411f1501e59beb78a (cited), constructiv-statutes-cao-2016/p-f08b538c951fd7ea03bb2605 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a152829a-8c45-46fc-bb89-cc7000f202b0","kind":"obligation","title":"PC 124 employers must pay Constructiv contributions for their manual workers according to their category","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Artikel 27 § 1. De werkgevers, die conform het"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Koninklijk besluit van 4 maart 1975 houdende"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"de arbeiders die ze tewerkstellen, de bijdragen te"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"waarin ze zijn gerangschikt, volgens de aard van"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"hun activiteit en het aantal tewerkgestelde"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"Artikel 28 § 1. Het is deze werkgevers niet"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"arbeidsovereenkomst in te roepen om de"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"}],"actor":{"text":"Employers falling under PC 124 under the royal decree of 4 March 1975 establishing the joint committee, as amended.","evidenceIds":["e1","e2"]},"action":{"text":"Must pay, for the manual workers they employ, the contributions fixed for the category in which they are classified according to the nature of their activity and number of employees.","evidenceIds":["e3","e4","e5"]},"exceptions":[{"text":"They may not invoke nullity of the employment contract (e.g. through breach of labour police rules) to avoid art. 27 (art. 28, § 1).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Contribution rates are set in separate generally binding agreements (art. 29) and are not in this text. Passage p-5294988411f1501e59beb78a (art. 28) read as neighbouring context.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-debdbbd9-636a-471e-990f-5332f03f8214

- inputSha256: `2a8f8b13374228f1614e35f02ddf2fa1a4a7cd580054fa1655183134347bb8c7`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (cited), constructiv-statutes-cao-2016/p-ad198b86d5ec869709fced76 (cited), constructiv-statutes-cao-2016/p-af848962cc9e76066b951561 (context), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-debdbbd9-636a-471e-990f-5332f03f8214","kind":"deadline","title":"Constructiv contributions of art. 29, 1° (collected under art. 33) are due within the month following the quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"Artikel 34. De bij artikel 33 beoogde bijdragen"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"moeten worden gestort binnen de maand die volgt"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"op het kwartaal waarvoor ze verschuldigd zijn."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-6a63f2ab013b8268ceac5ef5","quote":"bij artikel 12 beoogde instelling verricht voor"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"}],"actor":{"text":"Employers owing the contributions referred to in art. 33 (collected by the body referred to in art. 12 for Constructiv).","evidenceIds":["e1","e4"]},"action":{"text":"Must pay the contributions within the month following the quarter for which they are due.","evidenceIds":["e2","e3"]},"timing":[{"text":"Within the month after the end of each quarter.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Art. 33 (passage p-6a63f2ab013b8268ceac5ef5) entrusts collection of the contributions of art. 29, 1° (financing the benefits of art. 4, § 1, 9°) to the art. 12 body, under a separate generally binding agreement that is not saved; the contributions of art. 29, 2° to 6° are collected by RSZ under its own rules (art. 30) and are not covered by art. 34.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 34, Art. 33."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb

- inputSha256: `729c7c768de151f1011cbe526fb0983646c0bc7b2a09677921bafcdf06910cf5`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-ad198b86d5ec869709fced76 (cited), constructiv-statutes-cao-2016/p-af848962cc9e76066b951561 (cited), constructiv-statutes-cao-2016/p-8710bd1bcf1b30a33ebc6605 (context), constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (cited), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb","kind":"financial","title":"Late payment of the Constructiv contributions of statutes art. 33 (those of art. 29, 1°): 10% surcharge and late-payment interest at the social security rate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"Artikel 35. Op de bijdragen die niet werden betaald"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"de werkgever een bijdrageverhoging van 10% van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"waarvan het percentage overeenstemt met het"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"verschuldigd vanaf het verstrijken van de bij artikel"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"bijdragen worden betaald."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"Artikel 34. De bij artikel 33 beoogde bijdragen"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"moeten worden gestort binnen de maand die volgt"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-6a63f2ab013b8268ceac5ef5","quote":"Artikel 33. De inning en de invordering van de"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"}],"actor":{"text":"Employer that does not pay contributions within the art. 34 deadline.","evidenceIds":["e1"]},"action":{"text":"Owes a contribution surcharge of 10% of the amount and late-payment interest at the rate applicable to social security contributions under the Act of 27 June 1969.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Art. 35 refers to the term of art. 34, which covers only the contributions of art. 33: those of art. 29, 1°, collected for Constructiv by the body of art. 12, to be paid within the month after the quarter for which they are due. The contributions of art. 29, 2° to 6° are collected by the National Social Security Office under its own rules (art. 30) and are not covered by this proposition.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Interest runs from expiry of the art. 34 deadline until the day of payment.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Surcharge of 10% of the amount due.","evidenceIds":["e2"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Current social-security interest rate not researched.","No executable rule; empty collections do not imply absence.","Art. 29, 1° finances the benefits of art. 4, § 1, 9° (weather stamps and fidelity stamps); arts. 29, 30 and 33 were read as context in a badly extracted two-column text and should be checked against the original PDF."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 35, Art. 34, Art. 33."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-ea27eb23e5f559702cf5732b (context by lk-aac767c2-7875-4d8d-8fc2-8a50166202c5)

```text
Art. X.2-2. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� werkpostfiche: de werkpostfiche uitzendarbeid zoals beschreven in artikel X.2-3, � 2;
2� gebruiker: de persoon bij wie een uitzendkracht ter beschikking wordt gesteld;
3� kantoor: plaatselijke vestiging van een uitzendbureau.
HOOFDSTUK II. - Werkpostfiche
```

### wellbeing-at-work-code-2017 p-a529772133db06f0e25e2f3f (cited by lk-aac767c2-7875-4d8d-8fc2-8a50166202c5)

```text
Art. X.2-3.� 1. Onder voorbehoud van de toepassing van artikel 17 van voormelde wet van 24 juli 1987, moet de gebruiker v��r de terbeschikkingstelling van de uitzendkracht, aan het uitzendbureau alle inlichtingen verstrekken betreffende de vereiste beroepskwalificatie en de specifieke kenmerken van de werkpost.
� 2. Met het oog hierop stelt de gebruiker een werkpostfiche op, waarvan een model als bijlage X.2-1 is toegevoegd, voor elke uitzendkracht die tewerkgesteld wordt op een werkpost of functie waarvoor gezondheidstoezicht verplicht is.
De werkpostfiches worden opgesteld in samenwerking met de bevoegde preventieadviseur van de interne dienst en de [1 preventieadviseur-arbeidsarts]1.
De gebruiker vermeldt op de werkpostfiche tenminste de volgende inlichtingen die gebaseerd zijn op de risicoanalyse, bedoeld in artikel I.2-6 :
1� de unieke identificatie van de werkpostfiche evenals de datum waarop deze is ingevuld, zoals bedoeld in rubriek A van bijlage X.2-1;
2� zijn gegevens, zoals bedoeld in rubriek B van bijlage X.2-1;
3� de precieze beschrijving van de eigenschappen van de werkpost of de functie, zoals bedoeld in rubriek E van bijlage X.2-1;
4� de onmiddellijke toepassing van de maatregelen verbonden aan de moederschapsbescherming, zoals bedoeld in rubriek F van bijlage X.2-1;
5� de aanduiding van de verplichting van gezondheidstoezicht, zoals bedoeld in rubriek G van bijlage X.2-1;
6� wanneer het gezondheidstoezicht verplicht is, de aanduiding van de aard van de werkpost of activiteit, door in voorkomend geval de aard van het specifieke risico aan te duiden, waarvan de lijst zich bevindt in rubriek G van bijlage X.2-1;
7� de aard van de werkkledij of PBM die moeten gedragen worden, waarvan de lijst zich bevindt in rubriek H van bijlage X.2-1;
8� in voorkomend geval, de aanduiding van de aard van de vereiste opleiding, bedoeld in rubriek I van bijlage X.2-1;
� 3. De gebruiker vraagt het advies van het Comit� over de werkpostfiche en bezorgt deze vervolgens aan het uitzendbureau.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-cdc27900721e58b7c59b49d6 (context by lk-aac767c2-7875-4d8d-8fc2-8a50166202c5)

```text
Art. X.2-4. Het uitzendbureau vermeldt de volgende inlichtingen op de werkpostfiche :
1� zijn gegevens en de datum van de afgifte van een kopie aan de uitzendkracht, zoals bedoeld in rubriek C van bijlage X.2-1;
2� de gegevens van de uitzendkracht, zoals bedoeld in rubriek D van bijlage X.2-1.
```

### wellbeing-at-work-code-2017 p-37ff8f7873ca92000621fc48 (context by lk-a79ae3d9-d2ed-4009-b682-a990f053fb90)

```text
Art. X.2-6. In afwijking van artikel II.3-2, eerste lid, kan een uitzendbureau voor zijn uitzendkrachten een beroep doen op meerdere externe diensten, voor zover er per kantoor steeds een beroep wordt gedaan op dezelfde externe dienst.
Meerdere uitzendbureaus kunnen voor hun uitzendkrachten gezamenlijk een beroep doen op dezelfde externe dienst voor ��n of meerdere kantoren.
```

### wellbeing-at-work-code-2017 p-9be85ce04e55ec099a8d791e (cited by lk-a79ae3d9-d2ed-4009-b682-a990f053fb90)

```text
Art. X.2-7.� 1. Het uitzendbureau gaat na of de uitzendkracht arbeidsgeschikt werd verklaard voor de betrokken werkpost of functie en vergewist zich van de geldigheidsduur van de arbeidsgeschiktheid van de uitzendkracht v��r elke tewerkstelling, via raadpleging van de centrale gegevensbank, bedoeld in artikel X.2-13.
Indien een gezondheidsbeoordeling nodig is v��r de tewerkstelling of wanneer de geldigheidsduur van de arbeidsgeschiktheid verstreken is, bezorgt het uitzendbureau aan de uitzendkracht een formulier "verzoek om gezondheidstoezicht over de werknemers" bestemd voor de [1 preventieadviseur-arbeidsarts]1 van de externe dienst van het uitzendbureau, overeenkomstig de procedure vastgelegd in artikel I.4-10.
Bij deze aanvraag wordt een kopie van de werkpostfiche gevoegd die aan het gezondheidsdossier van de uitzendkracht wordt gevoegd.
� 2. In afwijking van � 1, kan de gezondheidsbeoordeling worden uitgevoerd door de [1 preventieadviseur-arbeidsarts]1 van de interne dienst van de gebruiker of van de externe dienst bij wie hij is aangesloten, al naargelang het geval.
� 3. De verklaring van arbeidsgeschiktheid en de duur ervan worden vastgelegd door middel van het formulier voor de gezondheidsbeoordeling bedoeld in artikel I.4-46, en worden ingevoegd in de centrale gegevensbank, bedoeld in artikel X.2-13, � 3.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-579f54dc2c108198c38953e2 (cited by lk-a79ae3d9-d2ed-4009-b682-a990f053fb90, lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5)

```text
Art. X.2-8.Bij elke gezondheidsbeoordeling moet de betrokken [1 preventieadviseur-arbeidsarts]1 in het bezit zijn van alle nuttige inlichtingen, inzonderheid van de werkpostfiche, zodat hij een duidelijk overzicht heeft van de risico's waaraan de uitzendkracht wordt blootgesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-2b8997898c0febc1627f19c4 (cited by lk-a79ae3d9-d2ed-4009-b682-a990f053fb90, lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5)

```text
Art. X.2-9. Het uitzendbureau is verantwoordelijk voor de naleving van de reglementaire bepalingen inzake de inentingen.
Het uitzendbureau is verantwoordelijk voor de naleving van de bepalingen betreffende de moederschapsbescherming, met uitzondering van de maatregelen die de gebruiker moet nemen in toepassing van artikel 42, � 1, eerste lid, 1� en 3� en � 2 van de arbeidswet van 16 maart 1971.
```

### wellbeing-at-work-code-2017 p-04fca2c22aca0347d32e240c (context by lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5)

```text
Art. X.2-10. De gebruiker zorgt ervoor dat het werk wordt uitgevoerd in de beste omstandigheden, opdat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De gebruiker neemt, voorafgaand aan elke door een uitzendkracht nieuw uitgeoefende activiteit, de volgende maatregelen :
1� zich vergewissen van de bijzondere beroepskwalificatie van de uitzendkracht;
2� zonder kosten voor de uitzendkracht ter beschikking stellen van de werkkledij overeenkomstig de bepalingen van boek IX, titel 3;
3� zonder kosten voor de uitzendkracht ter beschikking stellen van passende PBM overeenkomstig de bepalingen van boek IX, titel 2;
4� nagaan of de uitzendkracht die onderworpen is aan gezondheidstoezicht medisch geschikt werd verklaard om de te begeven werkpost of functie te bekleden aan de hand van het formulier voor de gezondheidsbeoordeling of een afdruk uit de centrale gegevensbank, bedoeld in artikel X.2-13.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-012f3666-1a8b-4ede-b652-bfac6ad3360c, lk-24408323-d8ea-4863-bf50-2b201af34679, lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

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
Justel databank
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-012f3666-1a8b-4ede-b652-bfac6ad3360c, lk-24408323-d8ea-4863-bf50-2b201af34679, lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-012f3666-1a8b-4ede-b652-bfac6ad3360c, lk-24408323-d8ea-4863-bf50-2b201af34679, lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-62176f84d4d93e814357c1a1 (cited by lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-11.[1 Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, e), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 18 jaar oud;
2� deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
4� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.]1
----------
(1)<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-016aa41f3613553dd0a09e31 (cited by lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-11/1. [1 � 1. De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2, 1�, e).
� 2. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :
1� de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;
2� de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van deze toestellen voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 3. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :
1� het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;
2� de bedieningsorganen van het toestel zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van dit toestel voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 4. Voor de toepassing van dit artikel wordt verstaan onder :
1� platformtruck: een transportwerktuig waarbij de last op een vast platform of op een andere niet-hefbare inrichting wordt vervoerd;
2� transpallet : een pallettruck, d.w.z. een toestel dat de last op een hoogte heft die juist voldoende is om deze last vrij te kunnen vervoeren en die uitgerust is met een gesteunde vork voor het vervoer van palletten.]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK V. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a)

```text
Art. X.3-12. � 1. De werkgever zorgt voor passend gezondheidstoezicht op de jongeren op het werk, overeenkomstig de bepalingen van boek I, titel 4 en staat in voor de kosten ervan.
� 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27 :
1� de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leeftijd van 18 jaar nog niet bereikt hebben;
2� de jongeren op het werk die nachtarbeid verrichten;
3� de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de agentia en proc�d�s of tewerkgesteld worden aan de werkzaamheden of op de plaatsen waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheidsboordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
� 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studenten bedoeld in artikel X.3-2, 1�, d) betreft, in werking op de datum bepaald door de Koning.
TITEL 4. - STAGIAIRS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-fa4e8f1464556d357cdbae32 (context by lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-9.
<Opgeheven bij KB 2019-05-22/18, art. 2, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK IV. - Afwijkingen
```

### wellbeing-at-work-code-2017 p-756750023d19028d94712db4 (cited by lk-ebfe48db-89f9-4599-bfdc-b71b168c6271, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-10. � 1. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, a), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 16 jaar oud;
2� de werkgever zorgt ervoor dat deze personen een specifieke en adequate opleiding hebben ontvangen in functie van de sector waarin de activiteit wordt uitgevoerd of ziet er op toe dat zij de nodige beroepsopleiding hebben ontvangen;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-4, vergewist zich ervan dat deze preventiemaatregelen effectief zijn en door een lid van de hi�rarchische lijn, aangewezen door deze werkgever, of door de werkgever zelf, worden gecontroleerd;
4� de werkgever ziet er op toe dat de activiteiten en de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid enkel kunnen plaats vinden in het bijzijn van een ervaren werknemer.
� 2. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, b), c) en d), indien de volgende voorwaarden worden vervuld :
1� de activiteiten of de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid zijn onontbeerlijk voor hun beroepsopleiding;
2� de werkgever treft de maatregelen bedoeld in � 1, 3� en 4�.
HOOFDSTUK IV/1. [1 - Bijzondere bepalingen van toepassing op de personen bedoeld in artikel X.3-2, 1�, e)]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 3, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-71df9f8316b0b7b1d33e37b7 (cited by lk-012f3666-1a8b-4ede-b652-bfac6ad3360c, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-2. Voor de toepassing van deze titel wordt verstaan onder :
1� jongere op het werk :
a) elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een arbeidsovereenkomst of die, anders dan krachtens een arbeidsovereenkomst, arbeid verricht onder het gezag van een ander persoon;
b) elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;
c) elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;
d) een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
e) een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2� opleidingstraject : elk traject dat bestaat uit een theoretische en/of algemene vorming in een opleidingsinstelling en die aangevuld wordt met een praktische opleiding bij een werkgever.
HOOFDSTUK II. - Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-876db8aa10d23150e6182680 (cited by lk-012f3666-1a8b-4ede-b652-bfac6ad3360c, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-3. � 1. Onverminderd de bepalingen van artikel I.2-6, moet de werkgever een analyse uitvoeren van de risico's waaraan jongeren bij hun arbeid blootgesteld zijn, met het oog op het beoordelen van alle risico's voor de veiligheid, de lichamelijke en geestelijke gezondheid of de ontwikkeling, ten gevolge van een gebrek aan ervaring, doordat zij zich van het gevaar niet bewust zijn of doordat hun ontwikkeling nog niet is voltooid.
De analyse vindt plaats voordat de jongeren met hun arbeid beginnen; zij moet ten minste eens per jaar worden hernieuwd of gewijzigd, alsook bij elke belangrijke wijziging van de werkpost.
� 2. Die analyse moet het mogelijk maken in elk geval de agentia te herkennen waaraan de jongeren op het werk kunnen worden blootgesteld, de proc�d�s en werkzaamheden waarbij ze kunnen worden betrokken en de plaatsen waar ze aanwezig kunnen zijn, bedoeld in de bijlage X.3-1.
Om elke activiteit te identificeren die een specifiek risico kan inhouden, moet de werkgever daartoe de volgende punten vaststellen, nader bepalen en evalueren :
a) uitrusting en inrichting van de arbeidsplaats en de werkpost;
b) aard, intensiteit en duur van de blootstelling aan chemische, fysische en biologische agentia;
c) ordening, keuze en gebruik van agentia en arbeidsmiddelen, met name van machines, apparatuur en toestellen, en de bediening daarvan;
d) organisatie van de arbeid, dat wil zeggen regeling van arbeidsmethoden en arbeidsproc�d�s, en de wisselwerking daartussen;
e) niveau van opleiding en voorlichting van de jongeren op het werk.
```

### wellbeing-at-work-code-2017 p-59c8faa4c09cdbb4685653e3 (context by lk-012f3666-1a8b-4ede-b652-bfac6ad3360c)

```text
Art. X.3-4.� 1. De werkgever is ertoe gehouden de nodige preventiemaatregelen te treffen voor de bescherming van [1 het welzijn]1 van de jongeren op het werk, zodat zij beschermd zijn tegen elk risico dat hun veiligheid, lichamelijke of geestelijke gezondheid, of ontwikkeling kan schaden.
� 2. Wanneer op grond van de in artikel X.3-3 bedoelde risicoanalyse een risico is gebleken, past de werkgever de voor de situatie van de betrokken jongere passende maatregelen toe, waarbij hij rekening houdt met de samenvoeging of het gecombineerde effect ervan.
� 3. De in � 2 bedoelde maatregelen bestaan in :
1� de preventiemaatregelen bedoeld in artikel I.2-7;
2� de in artikel X.3-8 tot X.3-12 voorgeschreven maatregelen.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-f83c51610148bbdf1f32407a (context by lk-012f3666-1a8b-4ede-b652-bfac6ad3360c, lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-1. Deze titel is van toepassing op de in artikel I.1-2 bedoelde personen, voor zover het de jongeren op het werk betreft.
```

### wellbeing-at-work-code-2017 p-c802d3517209b09f3bb7fae9 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-7.De werkgever licht de jongeren op het werk in over mogelijke risico's en over alle maatregelen ter bescherming van [1 hun welzijn]1.
Vooraleer de jongeren op het werk te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling ervan en na advies van het Comit� de nodige maatregelen inzake onthaal en begeleiding van deze jongeren, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om er voor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK III. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-99eee061294d1ca3cbfbc025 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-8.Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :
1� welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;
2� waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen, stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;
3� welke blootstelling aan ioniserende straling meebrengen;
4� welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;
5� welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen.
Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :
1� arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia [1 bedoeld in punt A van de bijlage X.3-1]1;
2� [1 ...]1
3� de proc�d�s en werkzaamheden bedoeld in punt B van de bijlage X.3-1;
4� de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1.
----------
(1)<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-94235bf4282dcf0d15e378cb (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-6. In de betrokken onderneming of inrichting worden alle in artikel X.5-1 bedoelde werkneemsters ingelicht over de resultaten van de risicoanalyse en over al de te nemen algemene maatregelen bedoeld in artikel 41 van de arbeidswet van 16 maart 1971.
```

### wellbeing-at-work-code-2017 p-b93863a4c6610e11b24b0bfb (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-7.Wanneer er met toepassing van artikel 41 van de arbeidswet van 16 maart 1971 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de risicoanalyse, ��n van de maatregelen bedoeld in artikel 42, � 1 van dezelfde wet en aangepast aan het geval van de betrokken werkneemster.
E�n van die maatregelen moet onmiddellijk worden toegepast indien :
1� de zwangere werkneemster een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling A bedoelde agentia of arbeidsomstandigheden die [1 het welzijn]1 van de werkneemster of haar kind in gevaar brengt;
2� de werkneemster die borstvoeding geeft een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling B bedoelde agentia of arbeidsomstandigheden die [1 het welzijn]1 van de werkneemster of haar kind in gevaar brengt.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e53b2216b60bd7b29b66a89a (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-8.De werkgever brengt de [1 preventieadviseur-arbeidsarts]1 onverwijld op de hoogte van de toestand van de werkneemster, zodra hij ervan in kennis is gesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bd4276514c0e53ab906bef52 (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-9.De werkneemster op wie ��n van de bepalingen van de artikelen 42 tot 43bis van de arbeidswet van 16 maart 1971 wordt toegepast, wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4.
De werkneemster die met toepassing van artikel 43, � 1, eerste lid, 2� van de arbeidswet van 16 maart 1971 verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1 die in het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9280169f87544978bea6bd0a (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-10. Het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid bedoeld in de artikelen 42, � 1, eerste lid, 3� en 43, � 1, tweede lid, 2� van de arbeidswet van 16 maart 1971.
TITEL 6. [1 - Dienstboden en huispersoneel]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
HOOFDSTUK I [1 - Toepassingsgebied en definities]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-93b29b1ac408c019e32cf90d (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.6-1. [1 Deze titel is van toepassing op de werkgevers die dienstboden of huispersoneel tewerkstellen en op de dienstboden en dit huispersoneel.]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-adfcfe59-cdef-4122-a768-9e101f422f08, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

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
Justel databank
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-adfcfe59-cdef-4122-a768-9e101f422f08, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-adfcfe59-cdef-4122-a768-9e101f422f08, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-6a7a4f978232dbe7be3e3bc8 (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Tekst
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### work-rules-act-1965 p-6ff3396d430c1d2b7d62871b (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 3. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van een bevoegd paritair comité, op voorstel van de Nationale Arbeidsraad:
1° de bepalingen van de wet, hetzij zonder meer, hetzij met zekere aanpassingen, algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;
2° de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet.
Het paritair comité of de Nationale Arbeidsraad kunnen over het voorstel alleen dan op geldige wijze beraadslagen en beslissen, indien de helft van de leden die de werkgevers en de helft van de leden die de werknemers vertegenwoordigen, aanwezig zijn.
Het voorstel moet eenparig worden aangenomen door de aanwezige leden.
De voorzitters, ondervoorzitters, adviseurs, (...) en secretarissen zijn niet stemgerechtigd, met uitzondering van de ondervoorzitters van de Nationale Arbeidsraad. <KB 01-03-1971, art. 15>
HOOFDSTUK II. _ Arbeidsreglement.
Afdeling 1. _ Algemene bepalingen.
```

### work-rules-act-1965 p-8ad2e9a4d83318daac06f839 (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 4.De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken.
De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen.
[1 Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd. De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd.]1
Onverminderd de wettelijke en reglementaire bepalingen mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld.
[De [1 in het vierde lid]1 bedoelde afwijkingsmogelijkheid is niet van toepassing op de personen van wie de rechtspositie eenzijdig door de overheid is geregeld.] <W 2002-12-18/55, art. 3, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>
```

### work-rules-act-1965 p-6f3e9fbde22c39b71a4c6862 (cited by lk-adfcfe59-cdef-4122-a768-9e101f422f08)

```text
Art. 16. Alleen de bij het arbeidsreglement gestelde straffen mogen worden opgelegd.
```

### work-rules-act-1965 p-b7666f49430ee2ba2d624a82 (cited by lk-adfcfe59-cdef-4122-a768-9e101f422f08, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 17. De straffen moeten, op straffe van nietigheid, uiterlijk de eerste werkdag na die waarop de tekortkoming is vastgesteld, door de werkgever of door zijn aangestelde ter kennis worden gebracht van degenen die ze hebben opgelopen.
Vóór de datum van de eerstvolgende uitbetaling van het loon moet de werkgever de opgelegde straf inschrijven in een register waarin tegenover de namen van de betrokken werknemers de datum, de reden, alsmede de aard van de straf en indien het een boete betreft, het bedrag ervan worden vermeld.
Het register moet worden voorgelegd telkens wanneer de bevoegde ambtenaren en beambten daarom verzoeken.
```

### work-rules-act-1965 p-2b5a10c4824fcdd6bcf8c73b (cited by lk-adfcfe59-cdef-4122-a768-9e101f422f08, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 18. Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden.
```

### work-rules-act-1965 p-87a39baf9545433d47210edc (context by lk-adfcfe59-cdef-4122-a768-9e101f422f08)

```text
Art. 15septies. <Ingevoegd bij W 2002-12-18/55, art. 7; Inwerkingtreding : 01-07-2003> De Koning stelt, voor de overheidsdiensten die niet onder het toepassingsgebied vallen van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel en die geen ondernemingsraad hebben of die zich in dit kader niet op een wettelijk geregelde procedure kunnen beroepen, vast welke procedure in het kader van deze wet moet worden gevolgd.
HOOFDSTUK IV. _ Straffen.
```

### work-rules-act-1965 p-6ae8df0f967e47c7af5eac72 (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 19. De opbrengst van de geldboeten moet worden aangewend ten voordele van de werknemers. Waar een ondernemingsraad bestaat, moet de bestemming van de opbrengst der geldboeten na overleg met deze worden vastgelegd.
```

### work-rules-act-1965 p-d4815a8e7abd01dc64bde7ef (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 19bis. <Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003> De artikelen 16 tot 19 van deze wet zijn niet van toepassing op de openbare diensten die, voor de inwerkingtreding van deze bepaling, niet onder het toepassingsgebied van deze wet vielen.
HOOFDSTUK V. _ Toezicht.
```

### work-rules-act-1965 p-31e57246bfbaa2fb6c9b5461 (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 20. De werkgevers, met uitzondering van de in artikel 1, tweede lid, 2°, bedoelde personen, moeten zich gedragen naar de bepalingen van de besluiten genomen ter uitvoering van de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd.
De Koning kan het geheel of een deel van de bepalingen van de voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan toepasselijk verklaren op de bij artikel 1, tweede lid, 2°, bedoelde personen.
```

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 23.Op het loon van de werknemer mogen alleen in mindering worden gebracht:
1° de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;
2° de krachtens het werkplaatsreglement opgelegde geldboeten;
(3° de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en van artikel 24 van de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen en van artikel 5 van de wet van 10 februari 2003 betreffende de aansprakelijkheid van en voor personeelsleden in dienst van openbare rechtspersonen.) <W 2003-02-10/34, art. 7, 012; Inwerkingtreding : 09-03-2003>
4° de voorschotten in geld verstrekt door de werkgever;
5° de gestelde borg voor het nakomen der verplichtingen van de werknemer;
[1 6° het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster als bedoeld in artikel 20ter van de arbeidswet van 16 maart 1971, die de uren die hij minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur, niet tijdig heeft ingehaald op het einde van de referteperiode of wanneer de arbeidsovereenkomst een einde neemt.]1
[2 Op voorstel van het bevoegde paritair comité kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon. In dat geval en overeenkomstig het voorstel van het bevoegde paritair comité, bepaalt Hij de wijze waarop de waarde van het betrokken voordeel en van de bijdrage wordt geraamd.
Worden van de toepassing van het voorgaande lid uitgesloten, de seizoenarbeiders die onderdaan zijn van een derde land, in de zin van artikel 3, b), van de richtlijn 2014/36/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, en die huur betalen voor huisvesting door of via de werkgever geregeld in de zin van artikel 20, lid 2, a), van diezelfde richtlijn.]2
Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3 mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of vóór de afrekening van de in het eerste lid, 3°, bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft beëindigd.
----------
(1)<W 2017-03-05/03, art. 73, 028; Inwerkingtreding : 01-02-2017>
(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>
(3)<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>
HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (cited by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (cited by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (context by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### work-rules-act-1965 p-452a68e64179b767dfbfa286 (cited by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 7. De Koning kan voor alle werkgevers of voor sommige categorieën van werkgevers, voor afdelingen van een inrichting of voor sommige categorieën van werknemers bepalen dat andere dan de bij artikel 6 voorgeschreven vermeldingen worden opgenomen.
Hij wint het advies in van het bevoegde paritair comité of van het betrokken paritair samengesteld orgaan, dat bij of krachtens een wet is ingesteld voor bepaalde categorieën van personen, waarop de verordening van toepassing is.
Dit advies wordt echter gegeven door de Nationale Arbeidsraad, wanneer de verordening behoort tot de bevoegdheid van verschillende paritaire comités of paritair samengestelde organen, of bij ontstentenis van dergelijke organen of comités.
De geraadpleegde instellingen delen hun advies mede binnen twee maanden nadat hun het verzoek daartoe werd gedaan, zoniet wordt er geen rekening mede gehouden.
```

### work-rules-act-1965 p-73c1225cdc4252cb356409c7 (cited by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 8. Het arbeidsreglement moet bovendien bevatten:
1° de bepalingen die krachtens de wetten en besluiten in het arbeidsreglement moeten voorkomen:
2° de bepalingen, die afwijken van de bij de wetten en besluiten vastgestelde algemene arbeidsvoorwaarden, en die door de werkgever krachtens diezelfde wetten en besluiten zijn getroffen.
```

### work-rules-act-1965 p-b9df20394deab7df7f705bc5 (cited by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 9. Het arbeidsreglement behoeft niet te bevatten de in deze afdeling bedoelde vermeldingen die de werkgever moet inschrijven op de individuele rekening, welke verplicht is gesteld bij de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd.
```

### work-rules-act-1965 p-70c79e3e4807ca3e0aedd08a (context by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 10. (§ 1.) Het arbeidsreglement mag ook alle andere bepalingen bevatten, waarover de werkgever en de werknemers een akkoord gesloten hebben, onverminderd de geldende wettelijke bepalingen. <W 2006-07-20/39, art. 245, 016; Inwerkingtreding : 28-07-2006>
De bepalingen van een arbeidsreglement die de regeling van individuele geschillen aan scheidsrechters toevertrouwen zijn evenwel nietig.). <W 005-12-1968, art. 65>
(§ 2. Het arbeidsreglement kan de periodes vermelden tijdens dewelke de werknemer, op vraag van de werkgever, al dan niet telewerk mag verrichten als bedoeld in de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad of bij reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van de wet van 3 juli 1978 betreffende arbeidsovereenkomsten.) <W 2006-07-20/39, art. 245, 016; Inwerkingtreding : 28-07-2006>
Afdeling 3. - Opstellen en wijzigen van het arbeidsreglement.
```

### work-rules-act-1965 p-6570aad551552c3a6f6946f0 (context by lk-78b0ec4a-f7b8-431f-a8a5-15d539f756f6)

```text
Art. 6/2. [1 Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971, moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur;
5° de minimale en maximale wekelijkse arbeidsduur.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>
```

### accidents-at-work-act-1971 p-b2cb9dcfe51c353c66a04502 (context by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Artikel 1. Deze wet vindt toepassing op alle personen die als werkgever, werknemer of daarmee gelijkgestelde, geheel of gedeeltelijk vallen onder:
1° de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944, betreffende de maatschappelijke zekerheid der arbeiders;
2° (opgeheven) <W 2002-12-24/31, art. 162, 043; Inwerkingtreding : 01-01-2003>
3° de besluitwet van 7 februari 1945, betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
```

### accidents-at-work-act-1971 p-66c8c3d956ab1004f6d3f45e (cited by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 1/1.[1 Deze wet vindt eveneens toepassing op de personen die arbeid verrichten in het kader van een opleiding tot betaalde arbeid, en op hun werkgevers.
In afwijking van het eerste lid is de wet niet van toepassing op de opleidingen die buiten enig wettelijk kader worden ingericht.
De Koning kan, voor de categorieën van personen die Hij bepaalt, de persoon aanduiden die als werkgever wordt beschouwd.
De Koning bepaalt de categorieën van getroffenen waarvoor de bijzondere regeling van artikel 86/1 geldt.
Op advies van het beheerscomité voor de arbeidsongevallen [2 publiceert Fedris op haar website de lijst van de categorieën van contracten]2 die onder het toepassingsgebied van deze wet vallen.
De werkgever moet zich bij de Rijksdienst voor Sociale Zekerheid laten inschrijven en aan deze laatste een aangifte door middel van een door deze Rijksdienst goedgekeurde elektronische techniek verrichten.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 2, 095; Inwerkingtreding : 01-01-2020>
(2)<W 2022-02-28/04, art. 5, 100; Inwerkingtreding : 19-03-2022>
```

### accidents-at-work-act-1971 p-5354d0bad1a8ab94ab92a448 (context by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 1/2.[1 Deze wet vindt eveneens toepassing op de personen die een samenlevingsdienst uitvoeren in de zin van de wet van 15 mei 2024 tot invoering van de Samenlevingsdienst.]1
(NOTA : bij arrest nr. 135/2025 van 23-10-2025 (2025-10-23/29, B.St. 14-11-2025, p. 87860), heeft het Grondwettelijk Hof deze wijziging)
----------
(1)<Ingevoegd bij W 2024-05-15/08, art. 29, 105; Inwerkingtreding : 31-05-2024>
```

### accidents-at-work-act-1971 p-73b058cbe9f191d69c3845b8 (context by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

```text
Art. 7.Voor de toepassing van deze wet wordt als arbeidsongeval aangezien elk ongeval dat een werknemer tijdens en door het feit van de uitvoering van de arbeidsovereenkomst overkomt en dat een letsel veroorzaakt.
Het ongeval overkomen tijdens de uitvoering van de overeenkomst wordt, behoudens tegenbewijs, geacht als overkomen door het feit van de uitvoering van die overeenkomst.
[Het ongeval veroorzaakt door terrorisme, zoals bepaald in de wet van [5 ... betreffende de schadeloosstelling van slachtoffers van een daad van terrorisme en betreffende de verzekering tegen schade veroorzaakt door terrorisme]5, en overkomen tijdens de uitvoering van de arbeidsovereenkomst, wordt geacht te zijn overkomen door het feit van de uitvoering van die arbeidsovereenkomst.] <W 2007-04-01/51, art. 21, 056; Inwerkingtreding : onbepaald en uiterlijk op 01-05-2008>
[2 Wordt eveneens als arbeidsongeval aangezien, het ongeval dat een werknemer buiten de uitoefening van zijn overeenkomst is overkomen maar dat veroorzaakt is door een derde wegens de uitvoering van de overeenkomst.]2
[1 [3 Het ongeval overkomen aan de telewerker wordt, behoudens tegenbewijs, geacht overkomen te zijn tijdens de uitvoering van de arbeidsovereenkomst :
1° wanneer het ongeval gebeurt op de plaats of de plaatsen die schriftelijk zijn vermeld als de plaats om zijn werk te verrichten, in een telewerkovereenkomst of in enig ander document dat het telewerk generiek of punctueel, collectief of individueel, toelaat.
Als de plaats(en) niet werd(en) vermeld, zal het vermoeden van toepassing zijn op [4 de verblijfplaats]4 of de plaats(en) waar het telewerk gewoonlijk wordt uitgevoerd;
en
2° wanneer het ongeval gebeurt tijdens de periode van de dag die is vermeld in een document zoals bedoeld in 1° als periode waarin arbeid kan verricht worden. Bij ontstentenis van dergelijke vermelding in de schriftelijke overeenkomst zal het vermoeden van toepassing zijn tijdens de werkuren die de telewerker zou moeten presteren indien hij in de lokalen van de werkgever zou zijn tewerkgesteld.]3]1
----------
(1)<W 2009-05-06/03, art. 58, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2013-12-21/57, art. 6, 077; Inwerkingtreding : 06-02-2014>
(3)<W 2018-12-21/49, art. 26, 095; Inwerkingtreding : 27-01-2019>
(4)<W 2022-02-28/04, art. 6, 100; Inwerkingtreding : 19-03-2022>
(5)<W 2024-05-03/25, art. 41, 106; Inwerkingtreding : 15-06-2024>
```

### accidents-at-work-act-1971 p-7c1fbed08a351178779ef9ac (cited by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

```text
Art. 8.§ 1. Wordt eveneens als arbeidsongeval aangezien het ongeval dat zich voordoet op de weg naar en van het werk.
Onder de weg naar en van het werk wordt verstaan het normale trajekt dat de werknemer moet afleggen om zich van zijn verblijfplaats te begeven naar de plaats waar hij werkt, en omgekeerd. (Het traject blijft normaal indien de werknemer de nodige en redelijkerwijze te verantwoorden omwegen maakt :
1° langs de verschillende verblijfs- en arbeidsplaatsen of op- en afstapplaatsen om zich, in het kader van gemeenschappelijk woon-werkverkeer, samen met een of meer andere personen met een of meer andere personen met een voertuig te verplaatsen;
2° met het oog op het wegbrengen of ophalen van de kinderen naar of van de kinderopvangplaats of de school.) <W 1991-07-12/33, art. 1, 019; Inwerkingtreding : 06-10-1991>
De werknemer wordt geacht zich eveneens op de plaats waar hij werkt te bevinden, wanneer hij onder meer:
1° aldaar, zelfs buiten de arbeidsuren, met de uitdrukkelijke of stilzwijgende toelating van de werkgever een opdracht als vakbondsafgevaardigde of vertegenwoordiger van de werknemers vervult;
2° een vergadering van de ondernemingsraad of het veiligheidscomité bijwoont;
3° met de uitdrukkelijke of stilzwijgende toelating van de werkgever vormingslessen bijwoont welke tijdens de normale arbeidsuren plaatshebben.
Het trajekt van of naar de verblijfplaats begint zodra de werknemer de dorpel van zijn hoofd- of tweede verblijf verlaat en eindigt zodra deze weer overschreden wordt.
(4° [1 zich aanmeldt bij de [3 preventieadviseur-arbeidsarts]3
a) voor een spontane raadpleging in toepassing van de wetgeving op het gezondheidstoezicht van de werknemers;
b) voor een bezoek vóór de werkhervatting in het kader van het gezondheidstoezicht op de werknemers; dat bezoek kan plaatshebben vóór de werkelijke werkhervatting gedurende de periode van arbeidsongeschiktheid.]1 ) <W 2006-07-13/68, art. 45, 052; Inwerkingtreding : 22-06-2007>
§ 2. Met weg naar en van het werk wordt (onder meer) gelijkgesteld het trajekt afgelegd: <W 1981-07-22/01, art. 1, 1°, 003>
1° van de plaats waar hij werkt [2 of van de woonplaats van de telewerker indien het telewerk op de woonplaats wordt uitgevoerd]2 naar de plaats waar hij zijn eetmaal neemt of het zich aanschaft, en omgekeerd;
2° van de plaats waar hij werkt naar de plaats waar hij leergangen volgt met het oog op zijn beroepsopleiding en van die plaats naar zijn verblijfplaats;
3° van de plaats waar hij werkt in uitvoering van een arbeidsovereenkomst met een werkgever, naar de plaats waar hij zal werken in uitvoering van een arbeidsovereenkomst met een andere werkgever;
4° van de plaats waar hij werkt naar de plaats waar hij zijn loon of het daarmee overeenstemmende bedrag in speciën geheel of gedeeltelijk int, en omgekeerd;
5° om tijdens de opzeggingstermijn, binnen de grenzen vastgesteld door de wetgeving op de arbeidsovereenkomsten en met toestemming van de werkgever een nieuwe betrekking te zoeken;
6° om zich, zelfs buiten de werkuren, van zijn verblijfplaats of van de plaats waar hij aan het werk is naar zijn vroegere werkgever te begeven met het oog op het afgeven of het afhalen van bescheiden opgelegd door de sociale wetgeving, klederen of werkgerief, en omgekeerd;
7° van de aanwervingsplaats naar de plaats waar het werk dient te worden uitgevoerd door de werknemer in dienst van ondernemingen voor het laden, lossen en behandelen van waren in de havens, in de opslagplaatsen en de stations en van de werkgevers die zich bezighouden met scheepsherstelling, als vooraf geen arbeidsovereenkomst is gesloten;
```

### accidents-at-work-act-1971 p-a828203a57dc251368efad8a (cited by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

```text
8° door de zeelieden met het oog op hun aanmonstering van het aanwervingsbureau voor zeelieden naar het waterschoutsambt;
9° van de plaats waar de huisarbeider grondstoffen of gedeeltelijk afgewerkte produkten bewerkt die een werkgever hem heeft toevertrouwd naar de plaats waar hij die grondstoffen of produkten afhaalt of aflevert, en omgekeerd.
10° (van de plaats waar de werknemer wegens het uitvoeren van een opdracht is of moet verblijven , naar de plaats waar hij zijn ontspanning neemt en omgekeerd , mits de werkgever het niet uitdrukkelijk verbood.) <W 1981-07-22/01, art. 1, 2°, 003>
(11°) door de werknemer die, in zijn hoedanigheid van vakbondsafgevaardigde of vertegenwoordiger van de werknemers, syndicale vormingslessen volgt, van zijn verblijfplaats of van zijn arbeidsplaats naar het vormingscentrum waar hij de lessen volgt, en omgekeerd.) <W 1989-12-22/31, art. 36, 015; Inwerkingtreding : 09-01-1990>
[2 12° van de woonplaats van de telewerker naar de school of opvangplaats van zijn kinderen en omgekeerd, indien het telewerk op de woonplaats wordt uitgevoerd.]2
----------
(1)<W 2014-04-25/77, art. 13, 078; Inwerkingtreding : 16-06-2014>
(2)<W 2018-12-21/49, art. 27, 095; Inwerkingtreding : 27-01-2019>
(3)<KB 2021-11-07/05, art. 6, 098; Inwerkingtreding : 12-12-2021>
```

### accidents-at-work-act-1971 p-580946cf9499e940a5342ec2 (context by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

```text
Art. 9. Wanneer de getroffene of zijn rechthebbenden benevens het bestaan van het letsel, een plotselinge gebeurtenis aanwijzen, wordt het letsel, behoudens tegenbewijs, vermoed door een ongeval te zijn veroorzaakt.
HOOFDSTUK II. _ Schadeloosstelling.
Afdeling I. _ Dodelijk arbeidsongeval.
```

### accidents-at-work-act-1971 p-5913f94b2ed9c87a0e671b3f (context by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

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
Justel databank
Dossiernummer : 1971041001
Naar boven
Naar boven
```

### accidents-at-work-act-1971 p-54a1afb2af3d02befd526561 (cited by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

```text
Titel
1971041001
10 APRIL 1971. - Arbeidsongevallenwet. (NOTA : art. 22bis, 22ter, 23, 25, 32bis, 73, 77bis gewijzigd met ingang op een onbepaalde datum bij W 2006-07-13/68, art. 72 tot 79, 052; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 08-07-1981 en tekstbijwerking tot 05-06-2024)
Publicatie: 24 april 1971
Nummer: 1971041001
bladzijde: 5201
Dossiernummer: 1971-04-10/01
Inwerkingtreding : 1 januari 1972
105 gearchiveerde versies
264 uitvoeringbesluiten
```

### accidents-at-work-act-1971 p-2e3f355c676558b3b214c873 (context by lk-6fc159b4-1198-4c9f-9795-efad417462b2)

```text
Inhoudstafel
HOOFDSTUK I. _ Inleidende bepalingen.
Eerste Afdeling. _ Toepassingsgebied.
```

### constructiv-statutes-cao-2016 p-2a884dec443fa955b5c98bfb (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Neerlegging-Dépôt: 06/07/2016 I'
Regist.-Enregistr.: 10/08/2016 ~
N°: 134501/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 30 juni 2016 CCT du 30 juin 2016
Wijziging en coördinatie van de Modification et coordination des
statuten van het Fonds voor statuts du Fonds de sécurité
bestaanszekerheid van de d'existence des ouvriers de la
werklieden uit het bouwbedrijf - construction - fbz-fse Constructiv
fbz-fse Constructiv in het kader dans le cadre de l'intégration des
van de integratie van de fonds sectoriels
sectorfondsen
er
```

### constructiv-statutes-cao-2016 p-ca3e5c94aee5faaab252d0cf (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 • La présente convention collective de
van toepassing op de werkgevers die ressorteren travail s'applique aux employeurs ressortissant à la
onder het Paritair Comité voor het bouwbedrijf en de Commission paritaire de la construction et aux
arbeiders die zij tewerkstellen. ouvriers qu'ils occupent.
Onder arbeiders verstaat men arbeiders en On entend par ouvriers, les ouvriers et les ouvrières.
arbeidsters.
```

### constructiv-statutes-cao-2016 p-82448328046340b73b44212b (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 2 § 1. Het Fonds voor Bestaanszekerheid Article 2 § 1. Le Fonds de sécurité d'existence des
van de werklieden uit het bouwbedrijf - fbz-fse ouvriers de la construction - fbz-fse Constructiv, en
Constructiv, afgekort "fbz-fse Constructiv", opgericht abrégé « fbz-fse Constructiv», institué par décision
bij beslissing van 29 september 1960 van het Paritair du 29 septembre 1960 par la Commission paritaire de
Comité voor het Bouwbedrijf, algemeen verbindend la construction, rendue obligatoire par arrêté royal du
verklaard bij koninklijk besluit van 25 oktober 1960, 25 octobre 1960, succède dans les droits et
volgt in rechten en plichten op en neemt het volledige obligations et reprend l'actif et le passif complets (en
actief en passief (met inbegrip van latente passiva) ce compris les passifs latents) du :
over van:
1° "Fonds voor Vakopleiding in de Bouwnijverheid - 10
«Fonds de formation professionnelle de la
fvb-ffc Constructiv", afgekort "fvb-ffc Constructiv" Construction - fvb-ffc Constructiv», en abrégé
opgericht bij beslissing van 1 juli 1965 van het « fvb-ffc Constructiv» institué par décision
Paritair Comité voor het bouwbedrijf, algemeen du 1er juillet 1965 de la Commission paritaire de la
verbindend verklaard bij koninklijk besluit van 3 construction, rendue obligatoire par arrêté royal du
september 1965; 3 septembre 1965; I
2° "Nationaal Actiecomité voor Veiligheid en hygiëne 2° «Comité national d'Action pour la Sécurité et
in het Bouwbedrijf - navb-cnac Constructiv", l'Hygiène dans la construction - navb-cnac
afgekort "navb-cnac Constructiv" opgericht bij de Constructiv», en abrégé « navb-cnac
collectieve arbeidsovereenkomst van 10 maart Constructiv», institué par la convention collective
```

### constructiv-statutes-cao-2016 p-ca31ac57a38cf7239689a153 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
begunstigde zijn van eventuele andere rechten 'en de fvb-ffc Constructiv et navb-cnac Constructiv qui se
activa van fvb-ffc Constructiv en navb-cnac manifesteraient après la clôture de la liquidation de
Constructiv die na de sluiting van de vereffening van fvb-ffc Constructiv et navb-cnac Constructiv.
fvb-ffc Constructiven navb-cnac Constructiv zouden
opduiken.
```

### constructiv-statutes-cao-2016 p-76b3c22be7aa27aa9a3d613d (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 3 § In
1. alle collectieve Article 3 § 1. Dans toutes les conventions collectives
arbeidsovereenkomsten afgesloten in het Paritair de travail conclues au sein de la commission paritaire
Comité voor het bouwbedrijf dienen verwijzingen de la construction qui renvoient vers le « Fonds de
naar het "Fonds voor Vakopleiding in de formation professionnelle de la Construction - fvb-
Bouwnijverheid fvb-ffc Constructiv" en het ffc Constructiv» et vers le « Comité national d'Action
"Nationaal Actiecomité voor Veiligheid en hygiëne in pour la Sécurité et l'Hygiène dans la construction -
het Bouwbedrijf - nave-cnac Constructiv", voortaan navb-cnac Constructiv» il faut désormais lire un
gelezen te worden als verwijzingen naar het "Fonds renvoi vers le « Fonds de Sécurité d'Existence des
voor bestaanszekerheid van de werklieden uit het ouvriers de la construction - fbz-fse Constructiv»
bouwbedrijf - fbz-fse Constructiv" waarvan de dont les statuts sont modifiés et coordonnés par cette
statuten gewijzigd en gecoördineerd worden door convention collective de travail.
deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-8c1fc1ba24df1527eab8839e (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
§ 2. Een lijst van de betreffende collectieve § 2. Une liste des conventions collectives concernées
arbeidsovereenkomsten is aangehecht als bijlage 1 est jointe en annexe 1 à la présente convention
aan deze collectieve arbeidsovereenkomst. collective de travail.
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016 p-aa00074e7e0cff7ed9e1fa51 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 1 § 1. In de bouwnijverheid wordt een fonds Article 1 § 1. II est institué dans l'industrie de la
voor bestaanszekerheid opgericht door beslissing construction un fonds de sécurité d'existence, par
van 29 september 1960 van het Paritair Comité voor décision du 29 septembre 1960 de la Commission
het Bouwbedrijf (koninklijk besluit van 25 oktober paritaire de la construction (arrêté royal
1960, Belgisch Staatsblad van 5 november 1960), du 25 octobre 1960, Moniteur belge
genaamd "Fonds voor bestaanszekerheid van de du 5 novembre 1960), dénommé « Fonds de
werklieden uit het bouwbedrijf', wiens naam op 1 sécurité d'existence des ouvriers de la
januari 2011 werd vervangen door "Fonds voor construction », dont le nom a été remplacé le 1er
bestaanszekerheid van de werklieden uit het janvier 2011 par "Fonds de Sécurité d'Existence
bouwbedrijf- fbz-fse Constructiv". des Ouvriers de la Construction - fbz-fse
Constructiv".
```

### constructiv-statutes-cao-2016 p-7467ca990aaca1a3720079df (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
§ 2. Vanaf 1 oktober 2016 draagt dit fonds voor § 2. A partir du t" octobre 2016, ce fonds porte la
bestaanszekerheid de naam "Constructiv". dénomination « Constructiv».
```

### constructiv-statutes-cao-2016 p-893b9d2789021a34fb3265f5 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 2. De zetel van Constructiv is gevestigd te Article 2. Le siège de Constructiv est établi à 1000
1000 Brussel, Koningsstraat 132 bus 1. Bruxelles, Rue Royale 132, boîte 1.
Titel II - Doel Titre II - Objet
```

### constructiv-statutes-cao-2016 p-ffd5b64ded0b67d5c52ca873 (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 27 § 1. De werkgevers, die conform het Article 27 § 1. Les employeurs relevant de la
Koninklijk besluit van 4 maart 1975 houdende compétence de la Commission paritaire de la
oprichting, benaming en bevoegdheid van het construction, conformément à l'arrêté royal
Paritair Comité voor het bouwbedrijf, zoals het later du 4 mars 1975 portant institution, dénomination et
werd gewijzigd, onder het Paritair Comité voor het compétence de la Commission paritaire de la
bouwbedrijf ressorteren, zijn ertoe gehouden voor construction tel qu'il a été modifié ultérieurement,
de arbeiders die ze tewerkstellen, de bijdragen te sont tenus de payer pour les ouvriers qu'ils
betalen die zijn vastgesteld voor de categorie occupent les cotisations fixées pour la catégorie
waarin ze zijn gerangschikt, volgens de aard van dans laquelle ils sont classés, suivant la nature de
hun activiteit en het aantal tewerkgestelde leur activité et le nombre de travailleurs occupés.
werknemers.
```

### constructiv-statutes-cao-2016 p-4b23c9f0177075da41d696ab (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. Overeenkomstig artikel 12 van de wet van 24 § 2. Conformément à l'article 12 de la loi
juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail
uitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition
werknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui
erkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition
beschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les
gehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les
stellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de
die bouwbedrijven, overeenkomstig de regel construction, conformément à la règle fixée au § t",
vastgesteld onder § 1.
```

### constructiv-statutes-cao-2016 p-5294988411f1501e59beb78a (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 28 § 1. Het is deze werkgevers niet Article 28 § 1. Ces employeurs ne peuvent, en vue
toegestaan de nietigheid van de d'écarter l'application de l'article 27, se prévaloir de
arbeidsovereenkomst in te roepen om de la nullité du contrat de travail, notamment lorsque
toepassing van artikel 27 te omzeilen, meer bepaald cette nullité provient de la violation, même
wanneer deze nietigheid is ontstaan omdat ze, zelfs involontaire dans leur chef, des lois et des arrêtés
onvrijwillig, de wetten en besluiten betreffende de relatifs à la police et à la réglementation du travail.
arbeidspolitie en -reglementering hebben
overtreden.
```

### temporary-work-act-1987 p-323d5df780bff8dff53baf94 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Art. 11. Het uitzendbureau kan geheel of gedeeltelijk worden vrijgesteld van de verplichtingen inzake het behoud van het normale loon, zoals bepaald in geval van schorsing van de uitvoering der arbeidsovereenkomst, voor zover een collectieve arbeidsovereenkomst, gesloten in het paritair comit� voor de uitzendarbeid en algemeen verbindend verklaard door de Koning die verplichting ten laste heeft gelegd van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### temporary-work-act-1987 p-684fa00386efa7d123d2bdda (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Art. 12.Wanneer een uitzendbureau een uitzendkracht ter beschikking stelt van een gebruiker die onderworpen is aan een fonds voor bestaanszekerheid, is het verplicht de aan dat fonds verschuldigde bijdragen te betalen, voor zover een collectieve arbeidsovereenkomst van het paritair comit� waaronder de gebruiker ressorteert, het toepassingsgebied van dat fonds heeft uitgebreid tot de uitzendkrachten, tewerkgesteld door een onderworpen gebruiker.
Deze verplichting strekt zich evenwel niet uit tot de betaling van bijdragen die betrekking hebben op voordelen welke reeds verleend worden door het fonds voor bestaanszekerheid waaronder het uitzendbureau ressorteert.
```

### temporary-work-act-1987 p-aca5d929bebbade52331efd4 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Art. 13. Voor de toepassing van de bepalingen van de wetten en overeenkomsten die steunen op de anci�nniteit van de werknemer in de onderneming, dient rekening te worden gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau die alleen zijn onderbroken :
1� ofwel door periode van schorsing van de uitvoering der overeenkomst waarvoor de uitzendkracht onderworpen bleef aan de sociale zekerheid, voor zover hij tijdens die periodes niet bij een andere werkgever tewerkgesteld is geweest;
2� ofwel door periodes van inactiviteit van ��n week of minder.
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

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
Justel databank
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### constructiv-statutes-cao-2016 p-f0ac010e995acf3a9139700e (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 26. De raad van bestuur duidt twee Article 26. Le conseil d'administration désigne deux
directeurs-generaal aan die gelast worden met de directeurs généraux qui sont chargés de l'exécution
uitvoering van de handelingen van dagelijks bestuur des actes de gestion journalière qui concernent
die specifiek één van de twee operationele spécifiquement une des deux structures
structuren voorzien in artikel 3 aanbelangen. opérationnelles visées à l'article 3.
Deze handelingen van dagelijks bestuur worden Ces actes de gestion journalière sont décrits dans
beschreven in het huishoudelijk reglement beoogd le règlement d'ordre intérieur visé à l'article 19 § 4.
onder artikel 19 § 4.
TitellV - Financiering Titre IV - Financement
```

### constructiv-statutes-cao-2016 p-f08b538c951fd7ea03bb2605 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. Constructiv kan evenzeer voor de § 2. Constructiv peut aussi bénéficier de
verwezenlijking van zijn doelstelling voorzien in subventions et libéralités qui lui sont accordées
artikelen 14 en 15, verleende subsidies en giften pour la réalisation de son objet visé aux articles 14
aanvaarden. et 15.
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 20/23
Titel V - Bedrag en inning van de Titre V - Montant et perception
bijdragen des cotisations
```

### constructiv-statutes-cao-2016 p-6a63f2ab013b8268ceac5ef5 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 33. De inning en de invordering van de Article 33. La perception et le recouvrement des
bijdragen bedoeld in artikel 29, 1 worden door de
0
cotisations visées à l'article 29, 1 sont effectuées
0
bij artikel 12 beoogde instelling verricht voor par l'organisme visé à l'article 12 pour le compte de
rekening van Constructiv, volgens de modaliteiten Constructiv, selon les modalités fixées par une
vastgesteld bij een afzonderlijke, bij koninklijk convention collective de travail, rendue obligatoire
besluit algemeen verbindend verklaarde collectieve par arrêté royal.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-ad198b86d5ec869709fced76 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 34. De bij artikel 33 beoogde bijdragen Article 34. Les cotisations visées à l'article 33
moeten worden gestort binnen de maand die volgt doivent être versées dans le mois qui suit le
op het kwartaal waarvoor ze verschuldigd zijn. trimestre pour lequel elles sont dues.
```

### constructiv-statutes-cao-2016 p-af848962cc9e76066b951561 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 35. Op de bijdragen die niet werden betaald Article 35. Les cotisations non payées dans le délai
binnen de bij artikel 34 vastgestelde termijnen dient fixé par l'article 34 donnent lieu au paiement par
de werkgever een bijdrageverhoging van 10% van l'employeur d'une majoration de cotisation de 10%
dit bedrag te betalen, alsook een verwijlintrest du montant dû et d'un intérêt de retard dont le taux
waarvan het percentage overeenstemt met het est celui prévu pour les cotisations de sécurité
voorziene percentage voor de sociale sociale en application de la loi du 27 juin 1969
zekerheidsbijdragen in toepassing van de wet van révisant l'arrêté-loi du 28 décembre 1944,
27 juni 1969 tot herziening van de besluitwet van 28 concernant la sécurité sociale des travailleurs.
december 1944 betreffende de sociale zekerheid L'intérêt de retard est dû à partir de l'expiration des
van de werknemers. De verwijlintrest is délais fixés à l'article 34 jusqu'au jour du paiement
verschuldigd vanaf het verstrijken van de bij artikel des cotisations.
34 vastgestelde termijnen tot op de dag waarop de
bijdragen worden betaald.
Titel VI - Controle Titre VI - Contrôle
```

### constructiv-statutes-cao-2016 p-e5a147b874f611703a4082a7 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214, lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la
bedoeld in artikel 29, 6 wordt verricht volgens de
0
cotisation visée à l'article 29, 6 est effectuée selon
0
modaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective
algemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant
arbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 21/23
forfaitaire bijdrage aan het Fonds voor d'existence des ouvriers de la construction.
bestaanszekerheid van de werklieden uit het
bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-8710bd1bcf1b30a33ebc6605 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 36 § 1. Het boekjaar vangt aan op 1 januari Article 36 § 1. L'exercice social prend cours
en wordt afgesloten op 31 december. Ie 1er janvier et se clôture Ie 31 décembre.
```

