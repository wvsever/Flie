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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-cd667035-d177-4513-9c71-46c59c7edbbd

- inputSha256: `1920636b8a629c51c9e94d6fe73bbe059c90b423f3a38ccc0834ea499628ba1d`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd667035-d177-4513-9c71-46c59c7edbbd","kind":"obligation","title":"Mandatory contents of a collective labour agreement, including entry-into-force date and amended agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"In de overeenkomst moet het volgende voorkomen :"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"7. de datum waarop de overeenkomst wordt gesloten;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>"}],"actor":{"text":"Parties concluding a collective labour agreement.","evidenceIds":["e1"]},"action":{"text":"Must state in the agreement: the organisations, the joint body, the signatories, the scope (persons, sector, undertakings, territory), duration or termination terms, the entry-into-force date if different from conclusion, the conclusion date, signatures, enterprise numbers for company agreements, and the date and registration number of agreements it amends, extends or repeals.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope need not be stated where the agreement applies to all employers and employees under the joint body that concluded it.","evidenceIds":["e2"]}],"exceptions":[{"text":"An agreement that does not meet art. 16 (or arts. 13 and 14) is refused for deposit.","evidenceIds":["e7"]}],"timing":[{"text":"If no separate date is stated, the agreement enters into force on its conclusion date.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Useful for Flie's agreement metadata (registration number, conclusion date, entry into force, duration, amended agreements). The art. 16 items are read from the agreement text itself; Gazette deposit notices (art. 25) only summarise them. Deposit is refused for non-compliance (art. 18, para. 2).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18, Art. 16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-da8edebf-af44-46a8-a617-c79fa71e159c

- inputSha256: `fcb1da8fc02f64b597777ad179a3895438a3bc89d3700930c0a0e27949e4d143`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (context), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da8edebf-af44-46a8-a617-c79fa71e159c","kind":"obligation","title":"Accession to a collective agreement requires consent of all parties and must be written","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-0515610c7e946541a576bd85","quote":"Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0515610c7e946541a576bd85","quote":"Toetreding geschiedt, op straffe van nietigheid, schriftelijk."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Organisations and employers that did not conclude the agreement.","evidenceIds":["e1"]},"action":{"text":"May accede to the agreement with the consent of all its parties; accession must be in writing on pain of nullity, and binds the acceding party from accession.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The agreement may provide otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Bound from the date of accession.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Accession is also deposited under art. 18.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 17, Art. 19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f890a0ca-8581-4808-9127-ba506aff45c4

- inputSha256: `096b53a7888aa0d66381f4b69d17e006670287ff2a482e41a88b5a568926a9bf`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (context), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (cited), collective-agreements-act-1968/p-eeac7a0af724ca73ebcc1af7 (cited), collective-agreements-act-1968/p-773bce9afb1625f27c693bdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f890a0ca-8581-4808-9127-ba506aff45c4","kind":"definition","title":"Personal scope of the collective agreements act: employees, employers, organisations, assimilated persons and exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"3. Deze wet is niet van toepassing op :"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>"}],"actor":{"text":"Employees, employers and organisations; persons working under the authority of another person other than under an employment contract are assimilated to employees, and those who employ them to employers.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to them; nullity of the employment contract cannot be invoked against its application in the cases listed in art. 2, para. 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Assimilation excludes the persons covered by the Act of 18 July 2018 (economic recovery, associative work) where art. 26 of that Act is met, and persons earning the remuneration of art. 90, first para., 1° bis Income Tax Code.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 2, para. 3 excludes, among others, staff of the State, Communities, Regions, provinces, municipalities and their public institutions (with listed exceptions), staff of foreign public authorities (with exceptions), trainees in vocational training centres, subsidised staff of free education, PWA workers and certain persons employed under art. 17 of the royal decree of 28 November 1969.","evidenceIds":["e4","e5","e6"]},{"text":"The King may extend the Act wholly or partly to excluded public-sector persons by deliberated royal decree.","evidenceIds":["e7"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","For a private construction employer the exclusions are unlikely to apply, but the employer's own category is not verified here. Footnote 7 deletions ('[7 ...]7') are not reproduced in the archived text.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-06dcbc67-54ba-4c67-bff5-e5abfce56883

- inputSha256: `a513757ace4162f6442b78910f8a7f45aedc70d2d1e3a31f09c6aa6ec36ab329`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (cited), collective-agreements-act-1968/p-25af1a0f9166f7f0d871dec5 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06dcbc67-54ba-4c67-bff5-e5abfce56883","kind":"obligation","title":"New employer on transfer of an undertaking must respect the collective agreement binding the former employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-f7af872a5b2e30a00d83a99b","quote":"Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"The new employer after a full or partial transfer of an undertaking.","evidenceIds":["e1"]},"action":{"text":"Must respect the collective agreement that bound the former employer until that agreement ceases to have effect.","evidenceIds":["e1"]},"conditions":[{"text":"The agreement bound the former employer (art. 19 lists who is bound, including all employees of a bound employer).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Until the agreement ceases to have effect.","evidenceIds":["e1"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Interaction with NAR CAO no. 32bis on transfer of undertakings is not researched here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20, Art. 19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf

- inputSha256: `62514afc00a3de2d1d517e5c60fca4e1b2add068a31f7c6ba5f34ae81b44ea66`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-e64f2b303cd1218bcf6c32ec (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (cited), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf","kind":"reference","title":"Individual contract tacitly modified by a collective agreement stays unchanged after the agreement ends","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-03e4b22bcc9d54648c854b1d","quote":"De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Employer and employee whose individual employment contract was tacitly modified by a collective agreement.","evidenceIds":["e1"]},"action":{"text":"The individual contract keeps the modified terms when the collective agreement ceases to have effect.","evidenceIds":["e1"]},"exceptions":[{"text":"The collective agreement itself may stipulate otherwise.","evidenceIds":["e1"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Which clauses are 'tacitly incorporated' is a matter of case law and doctrine not researched here. For Flie: an expired agreement's rate or condition may survive in individual contracts; do not drop it automatically when an agreement ends.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 23."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33

- inputSha256: `4589c2275e1cdbfc27c77b66196be810edf1041b3fafb0f99441c14a71dbbf7b`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33","kind":"deadline","title":"Normative clauses of a joint-committee agreement bind all employers in its scope 15 days after Gazette notice, unless a written individual clause departs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Employers and employees in the joint committee's remit and in the agreement's scope who are not bound under art. 19 (not signatories or members of signatory organisations).","evidenceIds":["e1"]},"action":{"text":"The clauses on individual employer-employee relations of a joint-body agreement bind them.","evidenceIds":["e1"]},"conditions":[{"text":"The employer belongs to the joint body's remit and falls within the agreement's scope as defined in the agreement.","evidenceIds":["e1"]}],"exceptions":[{"text":"A written clause in the individual employment contract that conflicts with the agreement prevails; in the art. 51 hierarchy the written individual agreement ranks above a non-generally-binding joint-body agreement for an unaffiliated employer.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"Applies fifteen days after publication of the notice in the Belgian Official Gazette under art. 25 (subject, date, duration, scope, place of deposit).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"15 days after the Gazette notice.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","This is the mechanism by which the Gazette deposit notices (e.g. cao-deposit-notice-2023-12-15, cao-deposit-notice-2026-04-23) matter: the 15-day period runs from the notice. Day-counting conventions are not verified. Generally binding royal decrees (arts. 28-34) are a separate mechanism and override written individual clauses in the art. 51 hierarchy.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 26, Art. 25, Art. 51."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-db28f869-44f3-4ffa-ac97-b79c43071bfc

- inputSha256: `3b0c4c9c06c9ac5d2516b00b7aa58ca76ee101dfa07cc660cc69e073fb20599b`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-7744be163d22f8d3dce2fd99 (context), dimona-royal-decree-2002/p-c9add839c3a5e69398edb453 (cited), dimona-royal-decree-2002/p-383c723c1867d3d705485d7c (context), dimona-royal-decree-2002/p-ceebf788a16547c797f1671e (context), dimona-royal-decree-2002/p-f125515e82f072faaa76d961 (cited), dimona-royal-decree-2002/p-85480e90dbf748cb10295dcc (context), dimona-royal-decree-2002/p-45118158c16774ab680d4ca8 (context), dimona-royal-decree-2002/p-afcc666280f409bcce311959 (cited), dimona-royal-decree-2002/p-059f4452a729911af3bc6887 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db28f869-44f3-4ffa-ac97-b79c43071bfc","kind":"reference","title":"The King may change the Dimona scope and the declared data by deliberated royal decree","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-f125515e82f072faaa76d961","quote":"In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"<Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"dimona-royal-decree-2002","passageId":"p-afcc666280f409bcce311959","quote":"Inwerkingtreding : 1 januari 2003"}],"actor":{"text":"The King, by royal decree deliberated in the Council of Ministers.","evidenceIds":["e1"]},"action":{"text":"May change the scope and the data referred to in arts. 4 to 9, and require additional data.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Inserted by Act of 24 December 2002, in force 1 January 2003. Any implementing decree after 31 March 2022 is not in the archive; the data set must be taken from the current official Dimona contract.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12ter, Art. 14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a

- inputSha256: `c0a0b14b8bf9a33751470424dfe1207b8f6efb73e966edbc46fa3e2643901d8d`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-cb5fed4974108b53302c68de (context), dimona-royal-decree-2002/p-e2065431f26a0d48fc7dde59 (cited), dimona-royal-decree-2002/p-d3c39f5d951b9639cf9a23fe (context), dimona-royal-decree-2002/p-98327094f52e4ba9f19b720b (context), dimona-royal-decree-2002/p-32343b9ac5a45ae8f23be148 (cited), dimona-royal-decree-2002/p-f73e2a1eea659b4830be85f8 (context), dimona-royal-decree-2002/p-df488782640fee1bf1dbb84f (context), dimona-royal-decree-2002/p-6c1e111815a9cc647d72a4f7 (cited), dimona-royal-decree-2002/p-1a7c4230f3c9646a2f203401 (context), dimona-royal-decree-2002/p-45118158c16774ab680d4ca8 (context), dimona-royal-decree-2002/p-afcc666280f409bcce311959 (cited), dimona-royal-decree-2002/p-059f4452a729911af3bc6887 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a","kind":"deadline","title":"Dimona entry declaration due at the latest when the worker starts work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-e2065431f26a0d48fc7dde59","quote":"De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-32343b9ac5a45ae8f23be148","quote":"Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-6c1e111815a9cc647d72a4f7","quote":"Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-afcc666280f409bcce311959","quote":"Inwerkingtreding : 1 januari 2003"}],"actor":{"text":"Employer declaring an entry into service.","evidenceIds":["e1"]},"action":{"text":"Must communicate the entry data at the latest at the moment the worker starts performing work; the institution then immediately gives a Dimona number.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"At the latest at the start of the worker's performance.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative arts. 8 and 10 (passages p-e2065431f26a0d48fc7dde59 and p-6c1e111815a9cc647d72a4f7, neighbouring) read with the report passage. For Flie: a check-in cannot itself be a Dimona; show missing Dimona as unknown/unconfirmed, never as filed.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 8, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f

- inputSha256: `a344b3f69df61ddd67cf2f9794f55b8fb0b033bf57a32b302e35a8ac56be1180`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f","kind":"definition","title":"Scope of the Employment Contracts Act: manual workers, white-collar employees, sales representatives and domestic workers, including non-statutory public staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"en wier toestand niet statutair geregeld is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"}],"actor":{"text":"Parties to employment contracts of manual workers, employees, sales representatives and domestic workers.","evidenceIds":["e1"]},"action":{"text":"The Act governs their employment contracts, also for public employers where the worker is not under a statutory regime.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not applicable to persons under the Act of 24 December 2020 on associative work where its art. 42 conditions are met.","evidenceIds":["e3"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Construction manual workers are 'werklieden' under this Act.","No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns the worker categories the Act covers, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dc990591-30f9-409d-8015-ea42ce9b4218

- inputSha256: `dbb3673cf8f5f8bd721868650a0efd22a5c050f32e14aa5e226d9cf5da10411e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (cited), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc990591-30f9-409d-8015-ea42ce9b4218","kind":"reference","title":"Without a written contract, witness evidence is admissible; transparency-directive documents do not prove other conditions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-f1402f477e596ee006c5045d","quote":"Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f1402f477e596ee006c5045d","quote":"kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f1402f477e596ee006c5045d","quote":"<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Parties proving the terms of an employment contract.","evidenceIds":["e1"]},"action":{"text":"May use witness evidence whatever the value of the dispute when there is no writing; documents under art. 4 of the Act of 7 October 2022 (EU Directive 2019/1152) cannot prove conditions other than those in the contract.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Evidence rules only.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f3301f6f-5024-499a-a2ca-7d4023749638

- inputSha256: `afbc0a3723c3de3f50958a10fb4110b04fe20a8adaf8f0c03aa78294ed3f3354`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-80a6efc2a312b2e2dc3efff5 (context), employment-contracts-act-1978/p-aac0d29a697e9e01706c77e5 (cited), employment-contracts-act-1978/p-68b0e3a6a809e35a3f9f86e6 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3301f6f-5024-499a-a2ca-7d4023749638","kind":"definition","title":"A contract between an employer and a student is presumed to be an employment contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-aac0d29a697e9e01706c77e5","quote":"Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer contracting with a student.","evidenceIds":["e1"]},"action":{"text":"The contract, whatever its name, is presumed to be an employment contract (blue-collar, white-collar, representative or domestic) unless the contrary is proven.","evidenceIds":["e1"]},"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 121 (title VII, student employment). Social-security treatment of students (contingent hours, solidarity contribution) is outside this source.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 121."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ff95a101-97b7-423b-ac4e-0a917e9acce0

- inputSha256: `fe7fed1bd5c153e5936c340deb058f0f2dba245c7c30e1850c4f2dd224c2e0db`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-68b0e3a6a809e35a3f9f86e6 (context), employment-contracts-act-1978/p-2f037d3b3e6ba41e0e443398 (cited), employment-contracts-act-1978/p-5ad197333388febbdcc13622 (cited), employment-contracts-act-1978/p-b5b566e37a26b625bfd37818 (cited), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff95a101-97b7-423b-ac4e-0a917e9acce0","kind":"obligation","title":"Student employment contract in writing per student by the start of work, with mandatory particulars including hours, wage and first-aid information","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2f037d3b3e6ba41e0e443398","quote":"De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"2� de datum van het begin en het einde van de uitvoering van de overeenkomst;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(5�) de arbeidsduur per dag en per week;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(7�) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(12� de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"13� de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b5b566e37a26b625bfd37818","quote":"[3 20� de duur en de nadere regels betreffende de proeftijd.]3"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b5b566e37a26b625bfd37818","quote":"Wanneer de in de nummers 12� tot 19� bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(11�) het bevoegde paritair comit�."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-b5b566e37a26b625bfd37818","quote":"<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a student under title VII.","evidenceIds":["e1"]},"action":{"text":"Records each student's contract separately in writing at the latest when the student starts, with the particulars listed in article 124.","evidenceIds":["e1"]},"conditions":[{"text":"Particulars include start and end dates, place, function, daily and weekly working time, wage, payment time, joint committee, start and end of the normal working day and breaks, first-aid contact and kit location, representatives, occupational health service, inspection address, and probation terms.","evidenceIds":["e2","e3","e4","e9","e5","e6","e7"]}],"exceptions":[{"text":"For items 12° to 19°, an express reference to the work rules suffices when they contain them.","evidenceIds":["e8"]}],"timing":[{"text":"Written at the latest when the student enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 123 and 124 (item 20° added by Act of 7 October 2022, in force 10 November 2022). Students in construction have sector rules (PC 124 agreements on Saturday work and safety training) recorded under the employment register entry; not read here.","The particulars include personal data (identity, birth date, residence) of the student; Flie templates must use only synthetic data.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 124, Art. 123. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e53ded3a-6476-4e41-b038-181dc63802c4

- inputSha256: `7a7d0c90f5f01acd1bbd9be05cb99c676b0170bfcca80a12dd1b4e6098b576f6`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (context), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e53ded3a-6476-4e41-b038-181dc63802c4","kind":"threshold","title":"Student contract: first three working days are probation; successive probation periods in the same function are prohibited","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer and student.","evidenceIds":["e1"]},"action":{"text":"Either party may end the contract without notice or indemnity during the first three working days.","evidenceIds":["e1"]},"exceptions":[{"text":"Successive probation periods are prohibited when the student is employed in the same function under successive student contracts.","evidenceIds":["e2"]}],"quantities":[{"text":"Three working days.","evidenceIds":["e1"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 127 (replaced 2013; second paragraph Act of 7 October 2022, in force 10 November 2022).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 127. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04

- inputSha256: `2d2e0204ad65ecd2cea7f3cd43f33a6e7edfdbb452562b634a2b90e392545e78`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8fe4466eb53fb568518d1c74 (context), employment-contracts-act-1978/p-b0ad2db6e5d8a0cebf925fca (cited), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04","kind":"obligation","title":"Mutual respect and decency between employer and employee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b0ad2db6e5d8a0cebf925fca","quote":"Werkgever en werknemer zijn elkander eerbied en achting verschuldigd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b0ad2db6e5d8a0cebf925fca","quote":"moeten zij de welvoeglijkheid en de goede zeden in acht nemen en doen in acht nemen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer and employee.","evidenceIds":["e1"]},"action":{"text":"Owe each other respect and must observe and enforce propriety and good morals during performance of the contract.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","General clause.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f412646f-964f-4f50-bfb7-511af6a0f6c9

- inputSha256: `3026e585818748167c0b8c5015d66fccac5215932f735003f9781228be8fc986`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b0ad2db6e5d8a0cebf925fca (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (cited), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f412646f-964f-4f50-bfb7-511af6a0f6c9","kind":"obligation","title":"Employee duties: careful work at agreed time and place, follow instructions, confidentiality, safety, return tools","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>"}],"actor":{"text":"The employee.","evidenceIds":["e1"]},"action":{"text":"Must work carefully, honestly and accurately at the agreed time, place and manner; follow the employer's instructions; refrain from misusing trade secrets and unfair competition (also after the contract); avoid harm to own and others' safety; return tools and unused materials in good condition.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: 'on time and at the agreed place' underlies attendance records, but this article gives no recording obligation.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bd45fcae-a818-4a8a-9c71-895ba921368c

- inputSha256: `6628465791145b71f4e89f5d69cefd3ffb3ba296bc70759702648455337587d4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (cited), employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd45fcae-a818-4a8a-9c71-895ba921368c","kind":"exception","title":"Employee liability limited to fraud, serious fault and habitual light fault; deductions from pay only per the Wage Protection Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Op straffe van nietigheid mag niet worden afgeweken"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>"}],"actor":{"text":"Employee causing damage to the employer or third parties in performing the contract.","evidenceIds":["e1"]},"action":{"text":"Is liable only for fraud and serious fault, and for light fault only if habitual rather than accidental.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Damages agreed after the facts or set by a court may be deducted from wages only under art. 23 of the Act of 12 April 1965.","evidenceIds":["e4"]}],"exceptions":[{"text":"No derogation on pain of nullity, except towards the employer by generally binding collective agreement; protected whistleblower reports are never such fault.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: do not automate deductions for damage (e.g. vehicle or tool damage) from time or mileage data.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-02","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a5bb68c1-4028-4e89-96b0-b049cb98868c

- inputSha256: `881c3295bfa4415d2221028fb12a592871caaf99f1617b5cc85d3925f4f25b90`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), employment-contracts-act-1978/p-3c34db15efbda775644131ac (cited), employment-contracts-act-1978/p-cfbcf3cb7046b79a69839825 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5bb68c1-4028-4e89-96b0-b049cb98868c","kind":"obligation","title":"Employer duties: provide work, tools and materials; safe conditions with a first-aid kit; pay wages as agreed; time for civic duties; welcome","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Must have the employee work as agreed, providing needed help, tools and materials; ensure safe and healthy conditions with first aid and a first-aid kit permanently available; pay wages as agreed; give time for religious and civic duties; welcome new and young workers; care for the worker's own tools and deposited belongings and return them.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The first-aid-kit duty is general; detailed site first-aid rules are in the well-being code (not read).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `0f5d20a7f1864d93ef69d89c3fe16cde3c1a4ba790ea6c00ab4116bce3f8cd93`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-038e741e60ed092ad4665868 (context), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (cited), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-94cb15ee6fa1a523e8d43bef","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10"]}],"timing":[{"text":"Clause term at most three years.","evidenceIds":["e1"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The § 4 wage threshold (EUR 16,100 base) appears only through indexation notes, the last shown being EUR 33,221 from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","§ 4 (the wage threshold above which the clause is allowed) starts in a passage outside this package; the current indexed threshold is not shown in the archive. § 8 disapplies some § 4 conditions for regional shortage occupations.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (restructuring). No claim text changed. § 4 is archived in neighbouring passage p-038e741e60ed092ad4665868: the clause is deemed non-existent when annual pay does not exceed EUR 16,100 (base amount), when the training is not specific, when it is required by law or regulation for the occupation, or when it is under 80 hours or under twice the average minimum monthly income."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 22bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6a377af1-d058-43f9-8374-2a4ef986cce7

- inputSha256: `93369f65ea3e4ae1da64b9a42b20c9ba3e624801409cb3425a33fdf6e60d4df0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-cf30d417bb184a66a5246af7 (context), employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (cited), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a377af1-d058-43f9-8374-2a4ef986cce7","kind":"reference","title":"Employment Contracts Act art. 28, 1°: the employment contract is suspended on the days the company is closed for annual holiday and on the days the worker takes annual holiday outside that period","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-082e6dc951e2d2aeb52b2e28","quote":"de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-082e6dc951e2d2aeb52b2e28","quote":"De uitvoering van de overeenkomst wordt geschorst :"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer and worker bound by an employment contract under the Act of 3 July 1978.","evidenceIds":["e1","e2"]},"action":{"text":"Legislation: the performance of the contract is suspended on the days on which the company is closed for annual holiday and on the days on which the worker takes annual holiday outside that period.","evidenceIds":["e1","e2"]},"limitations":["Art. 28, 1° is quoted from the archived Justel text of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978); later amendments were not checked. The provision states the suspension only; it imposes no duty on employer or worker and says nothing on pay or benefits.","Related: lk-8f726ad9-f7ff-4677-a286-23a6e982c3e3 states the same suspension within the full list of art. 28 grounds; the RVA benefit and declaration rules for closure days are in the sibling records lk-709d91e8-dd92-4eb5-aa84-d6578aef55ad, lk-68d5aa35-5731-4370-89f9-3b42b02fc886, lk-1699270a-7498-40c3-bcd9-64fe2b2e174f, lk-ac4063df-90f9-46cd-b9a6-b05f48668dbe.","Construction: whether joint committee 124's collective holiday dates bind a given company is open (see lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540, art. 63).","LR5 improvement 2026-12-10: split from the compound record lk-caeb1e6a-28dd-41b8-aeda-9058ed83d29a (two blind reviews, ATOMICITY); claims and quotations carried over unchanged unless stated.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-caeb1e6a-28dd-41b8-aeda-9058ed83d29a","evidenceIds":["e1"],"note":"Legislative part (art. 28, 1°) of the original record's action, quote e1 of the original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955

- inputSha256: `c455afe957ad37d595b5c075c7ccf8bf83d1798eccbaf88e54b6b7f993fa2d63`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context), employment-contracts-act-1978/p-9a274f2adab4901f1697823c (cited), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955","kind":"obligation","title":"Leave for compelling reasons (at least ten working days a year) and care leave of up to five days for serious medical reasons","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"Dit attest mag de medische reden zelf niet vermelden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"en eindigt een maand na de opname ervan"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"stelt zijn werkgever hier vooraf van in kennis."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employee.","evidenceIds":["e1"]},"action":{"text":"May be absent for compelling reasons as set by NAR agreement or royal decree; within that, up to five days a year of care leave for a household or family member with a serious medical reason, supported by a doctor's certificate that must not state the medical reason.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Care leave: prior notice and a certificate as soon as possible.","evidenceIds":["e4","e7","e8"]}],"timing":[{"text":"Dismissal protection for care leave from notice until one month after the leave.","evidenceIds":["e6"]}],"quantities":[{"text":"At least 10 working days per year for compelling reasons; care leave max 5 days, counted against them.","evidenceIds":["e2","e3","e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Pay during compelling-reason leave is set elsewhere (NAR CAO no. 45, not read). For Flie: store only the fact of a certificate, never a medical reason.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (prior notice, certificate as soon as possible). No claim text changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (context by lk-cd667035-d177-4513-9c71-46c59c7edbbd)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c)

```text
Art. 16.In de overeenkomst moet het volgende voorkomen :
1. de benaming van de organisaties die de overeenkomst aangaan;
2. de benaming van het paritair orgaan, indien de overeenkomst in zulk orgaan wordt aangegaan;
3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;
4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt, tenzij deze toepassing vindt op alle werkgevers en werknemers die ressorteren onder het paritair orgaan waarin de overeenkomst is gesloten;
5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging van de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding;
6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;
7. de datum waarop de overeenkomst wordt gesloten;
8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;
[1 9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;
de vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat.]1
[2 10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven.]2
----------
(1)<W 2010-04-28/01, art. 109, 023; Inwerkingtreding : 10-05-2010>
(2)<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-06dcbc67-54ba-4c67-bff5-e5abfce56883)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-06dcbc67-54ba-4c67-bff5-e5abfce56883)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (cited by lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-06dcbc67-54ba-4c67-bff5-e5abfce56883)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
```

### collective-agreements-act-1968 p-eeac7a0af724ca73ebcc1af7 (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
(De in het tweede lid bedoelde bevoegdheden van de Koning verstrijken de dag waarop de regeling, ingevoerd bij de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel toepasselijk wordt verklaard op de betrokken personen, die in dienst zijn van de Staat, de provincies, de gemeenten, de openbare instellingen en de instellingen van openbaar nut.) <KB 1984-09-28/30, art. 94, 002>
[2 1/1. degenen die in dienst zijn van buitenlandse openbare overheden, met uitzondering van de diplomatieke zendingen, de missies bij internationale organisaties die hun zetel hebben in België, de consulaire posten en de buitenlandse diplomatieke of consulaire ambtenaren, wat betreft hun personeel dat niet geniet van een geprivilegieerd statuut krachtens de Verdragen van Wenen van 18 april 1961 inzake diplomatiek verkeer en van 24 april 1963 inzake consulair verkeer of ieder ander toepasselijk internationaal instrument.]2
2. (Degenen die tewerkgesteld zijn in centra voor beroepsopleiding met toepassing van de wetgeving betreffende de arbeidsbemiddeling of beroepsopleiding van werkzoekenden;) <W 1989-12-22/31, art. 235, 003; Inwerkingtreding : 01-08-1990> <Volgens het art. 238, " De Koning bepaalt de datum van inwerkingtreding van dit hoofdstuk. " cfr. CN : 1990-03-26/32>
3. (de door het Rijk gesubsidieerde personeelsleden die in dienst zijn van de gesubsidieerde inrichtingen van het vrij onderwijs.) <W 11-7-1973, art. 18>
(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)
[7 5° de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, in zoverre het overeenkomsten betreft die het recht op opleiding regelen of loontoeslagen voorzien voor avond-, nacht- en zondagsarbeid.]7 <W 1999-04-07/32, art. 24, 012; Inwerkingtreding : 01-01-2000>
----------
(1)<W 2012-03-29/01, art. 54, 025; Inwerkingtreding : 09-04-2012>
(2)<W 2018-01-15/02, art. 2, 028; Inwerkingtreding : 15-02-2018>
(3)<W 2018-07-18/03, art. 32, 029; Inwerkingtreding : 20-02-2018>
(4)<KB 37 2020-06-24/10, art. 1, 030; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-24/08, art. 48, 031; Inwerkingtreding : 01-01-2021>
(6)<W 2022-02-21/06, art. 4, 032; Inwerkingtreding : 31-03-2022>
(7)<W 2022-03-17/11, art. 8, 033; Inwerkingtreding : 01-01-2022>
(8)<W 2022-12-26/27, art. 2, 034; Inwerkingtreding : 06-02-2023>
(9)<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### collective-agreements-act-1968 p-25af1a0f9166f7f0d871dec5 (context by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883)

```text
Art. 21. De werkgever, wiens lidmaatschap van een door een overeenkomst gebonden organisatie een einde neemt, blijft door die overeenkomst gebonden totdat een wijziging erin wordt aangebracht die een aanmerkelijke verandering in de daaruit voortspruitende verplichtingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-e64f2b303cd1218bcf6c32ec (context by lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf)

```text
Art. 22. Wanneer een door een overeenkomst gebonden organisatie ontbonden wordt, blijven de ingevolge die overeenkomst geregelde individuele betrekkingen tussen werkgever en werknemer van toepassing op de leden van die organisatie, totdat een wijziging in de overeenkomst wordt aangebracht die een aanmerkelijke verandering in die betrekkingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (cited by lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### dimona-royal-decree-2002 p-7744be163d22f8d3dce2fd99 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 51�, 009; Inwerkingtreding : 01-07-2011>
HOOFDSTUK V. - Slotbepalingen.
```

### dimona-royal-decree-2002 p-c9add839c3a5e69398edb453 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12ter. <Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003> De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen.
```

### dimona-royal-decree-2002 p-383c723c1867d3d705485d7c (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002 p-ceebf788a16547c797f1671e (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initi�le toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002 p-f125515e82f072faaa76d961 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de priv�-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn ge�nt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren v��r 1 januari 2004.
```

### dimona-royal-decree-2002 p-85480e90dbf748cb10295dcc (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002 p-45118158c16774ab680d4ca8 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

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
Dossiernummer : 2002110542
Naar boven
Naar boven
```

### dimona-royal-decree-2002 p-afcc666280f409bcce311959 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Titel
2002022901
5 NOVEMBER 2002. - Koninklijk besluit tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels (NOTA : Raadpleging van vroegere versies vanaf 20-11-2002 en tekstbijwerking tot 31-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 20 november 2002
Nummer: 2002022901
bladzijde: 51778
Dossiernummer: 2002-11-05/42
Inwerkingtreding : 1 januari 2003
Opheffing : 1 januari 2005 (ART. 3,�1,3$
22 gearchiveerde versies
13 uitvoeringbesluiten
```

### dimona-royal-decree-2002 p-059f4452a729911af3bc6887 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002 p-cb5fed4974108b53302c68de (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, � 1, eerste lid, 1� en 3� tot en met 7�, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1� ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, � 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2� de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3� de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, � 1, eerste lid, 2�, of in het derde lid, 1� en 2�, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002 p-e2065431f26a0d48fc7dde59 (cited by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002 p-d3c39f5d951b9639cf9a23fe (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de be�indiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1� het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2� de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2� niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6�, artikel 6, 2�, artikel 5bis, � 2, 2� en � 3, eerste lid, 1�, artikel 7, 3�, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### dimona-royal-decree-2002 p-98327094f52e4ba9f19b720b (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002 p-32343b9ac5a45ae8f23be148 (cited by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002 p-f73e2a1eea659b4830be85f8 (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt. De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding.
De Dimona-aangifte moet verricht worden langs elektronische weg.
```

### dimona-royal-decree-2002 p-df488782640fee1bf1dbb84f (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 9octies.
<Opgeheven bij KB 2013-11-12/06, art. 7, 013; Inwerkingtreding : 01-10-2013>
```

### dimona-royal-decree-2002 p-6c1e111815a9cc647d72a4f7 (cited by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 10. Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever.
```

### dimona-royal-decree-2002 p-1a7c4230f3c9646a2f203401 (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 11. Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens.
Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materi�le vergissing, en gelden zij als bewijs van de aangifte.
De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling.
HOOFDSTUK IV. - Toezicht.
```

### employment-contracts-act-1978 p-48eab8d35c32d2956da2dc21 (context by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-13de1ec00a8c82ac093a302b (cited by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978 p-1d0dee33366a42aeb74f36e9 (context by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978 p-39e2e9df92a433190e7978c6 (context by lk-dc990591-30f9-409d-8015-ea42ce9b4218)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van ��n of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en ��n of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (cited by lk-dc990591-30f9-409d-8015-ea42ce9b4218)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (context by lk-dc990591-30f9-409d-8015-ea42ce9b4218)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-80a6efc2a312b2e2dc3efff5 (context by lk-f3301f6f-5024-499a-a2ca-7d4023749638)

```text
Art. 120. Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever.
```

### employment-contracts-act-1978 p-aac0d29a697e9e01706c77e5 (cited by lk-f3301f6f-5024-499a-a2ca-7d4023749638)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### employment-contracts-act-1978 p-68b0e3a6a809e35a3f9f86e6 (context by lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comit�s en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comit�s, op voorstel van de Nationale Arbeidsraad, sommige categorie�n studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0, lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-6a377af1-d058-43f9-8374-2a4ef986cce7)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0, lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-6a377af1-d058-43f9-8374-2a4ef986cce7)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0, lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-6a377af1-d058-43f9-8374-2a4ef986cce7)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-2f037d3b3e6ba41e0e443398 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978 p-5ad197333388febbdcc13622 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1� de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2� de datum van het begin en het einde van de uitvoering van de overeenkomst;
3� de plaats van de uitvoering van de overeenkomst;
(4� een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5�) de arbeidsduur per dag en per week;
(6�) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7�) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8�) het tijdstip waarop het loon wordt uitbetaald;
(9�) [2 ...]2
(10�) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11�) het bevoegde paritair comit�.
(12� de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13� de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14� de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15� in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16� in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comit� [1 voor preventie en bescherming op het werk]1;
17� in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18� het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19� het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
```

### employment-contracts-act-1978 p-b5b566e37a26b625bfd37818 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
[3 20� de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12� tot 19� bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-07d92cd5d30ad2ceba99e8f4 (context by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comit� kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978 p-de9dc74577365114457ab1a0 (context by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978 p-c275dc6a28bdc368696469ea (cited by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-c86ff20ac22c38d41a6b4147 (context by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978 p-8fe4466eb53fb568518d1c74 (context by lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04)

```text
Art. 15ter. [1 De schuldvorderingen van de aan boord van een schip tewerkgestelde werknemer die voortvloeien uit de arbeidsovereenkomst zijn op het schip bevoorrecht onder de voorwaarden bepaald in hoofdstuk 5 van titel 2 van boek 2 van het Belgisch Scheepvaartwetboek.]1
----------
(1)<Ingevoegd bij W 2019-05-08/14, art. 76, 097; Inwerkingtreding : 01-09-2020>
HOOFDSTUK II. _ Verplichtingen der partijen.
```

### employment-contracts-act-1978 p-b0ad2db6e5d8a0cebf925fca (cited by lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 16. Werkgever en werknemer zijn elkander eerbied en achting verschuldigd.
Gedurende de uitvoering van de overeenkomst moeten zij de welvoeglijkheid en de goede zeden in acht nemen en doen in acht nemen.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (cited by lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f412646f-964f-4f50-bfb7-511af6a0f6c9, lk-bd45fcae-a818-4a8a-9c71-895ba921368c)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (cited by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9, lk-bd45fcae-a818-4a8a-9c71-895ba921368c)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-bd45fcae-a818-4a8a-9c71-895ba921368c, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### employment-contracts-act-1978 p-3c34db15efbda775644131ac (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20. De werkgever is verplicht :
1� de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen, inzonderheid, zo de omstandigheden dit vereisen en behoudens strijdige bepaling, door de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2� als een goed huisvader te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden met betrekking tot de veiligheid en de gezondheid van de werknemer en dat hem bij een ongeval de eerste hulpmiddelen verstrekt kunnen worden. Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;
3� het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;
4� de werknemer behoorlijk te huisvesten en gezond en voldoende voedsel te verstrekken, ingeval hij de verbintenis heeft aangegaan om hem kost en inwoning te verschaffen;
5� de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;
6� de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;
7� als een goed huisvader te zorgen voor het arbeidsgereedschap dat aan de werknemer toebehoort alsmede voor de persoonlijke voorwerpen welke door deze laatste in bewaring moeten worden gegeven; in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven.
```

### employment-contracts-act-1978 p-cfbcf3cb7046b79a69839825 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20bis.
<Opgeheven bij W 2022-10-07/09, art. 18, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### employment-contracts-act-1978 p-cf30d417bb184a66a5246af7 (context by lk-6a377af1-d058-43f9-8374-2a4ef986cce7)

```text
Art. 27.[1 � 1.]1 Recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, heeft de werknemer die (op het ogenblik dat hij zich naar het werk begeeft), geschikt is om te werken en : <W 1978-07-18/33, art. 4, 011>
1� die, zich normaal naar zijn werk begevend, met vertraging of niet op de plaats van het werk aankomt, op voorwaarde dat die vertraging of die afwezigheid te wijten is aan een oorzaak die overkomen is op de weg naar het werk en die onafhankelijk is van zijn wil;
2� die, buiten het geval van staking, wegens een oorzaak die onafhankelijk is van zijn wil, hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten.
(3� die, zo hij niet voldoet aan de voorwaarden om bij volmacht te stemmen, afwezig is van het werk gedurende de tijd die noodzakelijk is om zijn plicht als kiezer op het Belgische grondgebied te vervullen.) <W 1985-07-18/33, art. 4, 011>
De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken.
[1 � 2. In geval van toepassing van een glijdend rooster zoals bepaald bij artikel 20ter van de arbeidswet van 16 maart 1971, zal het loon dat verschuldigd is op basis van � 1 worden berekend op basis van de gemiddelde dagelijkse arbeidsduur.]1
----------
(1)<W 2017-03-05/03, art. 71, 085; Inwerkingtreding : 01-02-2017>
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (cited by lk-6a377af1-d058-43f9-8374-2a4ef986cce7)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (context by lk-6a377af1-d058-43f9-8374-2a4ef986cce7)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (context by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (cited by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (context by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

