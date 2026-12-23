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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at 2f684b24de0951046b3a2df305a735d1e9e28ff9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 2f684b24de0951046b3a2df305a735d1e9e28ff9"
 }
]
```

## lk-058db9fe-0956-4c07-ac48-2d51d3fc5964

- inputSha256: `3900a1f7c629d788f55a4b467023a7467e8f978de36f01ae8ac4601d4f05c37a`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-7b5cedee616e6d70f2c66c19 (cited), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-058db9fe-0956-4c07-ac48-2d51d3fc5964","kind":"definition","title":"Basic Dimona entry data every employer communicates to the collecting institution","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"4° de datum van indiensttreding van de werknemer;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever."}],"actor":{"text":"Every employer within the decree's scope.","evidenceIds":["e1","e4"]},"action":{"text":"Must communicate to the institution collecting social security contributions the basic data: employer registration number (or identification), employee's social security identification number, social identity card number, date of entry into service, where applicable the joint committee number, where applicable the exit date, and where applicable proof of electronic reading of the social identity card.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The 2002 report notes the wording allows future identification of the employer by the unique enterprise number.","evidenceIds":["e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 4 (passage p-637d76a352a16fd09b16a8c4, neighbouring) read to resolve the Report to the King passage p-207bd2b3a680052df7190ed8. Whether the social identity card items remain current is not verified. For Flie: Dimona data are personal data; collect only what the official contract requires.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-314efe34-7305-40a1-a776-a3e3875e9034

- inputSha256: `a260dfbc124d373a948eadee70730e64ba42e0b912ad7d68ac2466f24c7e163d`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-314efe34-7305-40a1-a776-a3e3875e9034","kind":"obligation","title":"Agency employers add user-company data to the Dimona; open-ended agency contracts declared at the latest at start of work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"1° de datum van aanvang van tewerkstelling bij de gebruiker;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"3° het nummer waaronder de gebruiker is ingeschreven bij de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector."}],"actor":{"text":"Employers under the joint committee for agency work (temporary-work agencies).","evidenceIds":["e1","e5"]},"action":{"text":"Must communicate, with the art. 4 and 5 data, the start and end dates of employment with the user, the user's registration number, the agency joint committee number and, where applicable, proof of electronic reading of the social identity card.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"For an open-ended agency contract under art. 8ter of the Act of 24 July 1987: art. 4 and 5 data at the latest when the worker starts.","evidenceIds":["e4"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","For Flie: when a construction company uses agency workers, the agency (not the user) files Dimona and names the user; the user's own obligations (e.g. attendance registration) are separate.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-371f255e-45f2-42fe-afd7-792b08a1b634

- inputSha256: `299279f4a7a318cf58005166dc1d2fa8bc28d74e6a7a13e8bd84d91d863710d2`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-f48006e290af3d316467fcbf (context), dimona-royal-decree-2002-recopy-2026-12/p-c4683509efbd2f7a14b3bff5 (cited), dimona-royal-decree-2002-recopy-2026-12/p-4d4631a2ca2e563c7240151e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-371f255e-45f2-42fe-afd7-792b08a1b634","kind":"deadline","title":"Institution confirms registered Dimona data within ten working days; uncontested within five working days they become final proof","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materiële vergissing, en gelden zij als bewijs van de aangifte."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling."}],"actor":{"text":"The collecting institution (RSZ/ONSS) and the employer.","evidenceIds":["e1","e2"]},"action":{"text":"The institution issues a notice with the Dimona number and the registered data; the employer may contest it; uncontested data become final, save material error, and serve as proof of the declaration.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Notice at the latest ten working days after receipt; contest within five working days after the notice is sent.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"10 working days; 5 working days.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","For Flie: only the institution's notice is proof of a declaration; an adapter must treat a Dimona as confirmed only on positive confirmation and surface the contest window. Current delivery channel of the notices not verified.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-839c9a72-6a92-4c64-995f-db19ae4c18dd

- inputSha256: `8c01e126519cf3caa2a563a99f8a8c9edb929abbe0010abd1d5493a44c0b0a6c`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-569bc181cc893cf95c1797aa (context), dimona-royal-decree-2002-recopy-2026-12/p-c3660cddf9e2792b12c6f822 (cited), dimona-royal-decree-2002-recopy-2026-12/p-5ec629dd18f0fae0430c3462 (context), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-839c9a72-6a92-4c64-995f-db19ae4c18dd","kind":"reference","title":"Dimona royal decree of 5 November 2002: publication, entry into force and consolidation date of the archived copy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c3660cddf9e2792b12c6f822","quote":"5 NOVEMBER 2002. - Koninklijk besluit tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c3660cddf9e2792b12c6f822","quote":"Publicatie: 20 november 2002"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c3660cddf9e2792b12c6f822","quote":"tekstbijwerking tot 31-03-2022"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005)."}],"actor":{"text":"Researchers relying on this archived copy.","evidenceIds":["e1"]},"action":{"text":"Treat the source as the royal decree of 5 November 2002 introducing the immediate declaration of employment under art. 38 of the Act of 26 July 1996, published 20 November 2002, consolidated to 31 March 2022.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"In force 1 January 2003; art. 3, para. 1, 3° and 4° (temporary exclusions) applied from 1 January 2003 and ceased to have effect on 1 January 2005.","evidenceIds":["e4"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Metadata and entry-into-force article only.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-93840ebb-18f3-471a-9239-648fb316e55e

- inputSha256: `4900dda479a0062e78c04f925892c68ec20b863cd86bdb7c7feed6ed9429493b`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-ac6a5c83c6e711fb917beb0c (context), rva-infoblad-e21-construction-economic/p-dbe8f50729c751c6e899bbb3 (cited), rva-infoblad-e21-construction-economic/p-87ed820d177a7af60da274bc (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-88dc21c9f1afd68c8a069119 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), rva-infoblad-e21-construction-economic/p-49882846ac00eaedca2f03d0 (cited), rva-infoblad-e21-construction-economic/p-3019e6e016934a4af25ffb6e (cited), rva-infoblad-e21-construction-economic/p-2f273a14f3dcaf03d81b62f5 (context), rva-infoblad-e21-construction-economic/p-69425b5636551174b110db5d (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (cited), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93840ebb-18f3-471a-9239-648fb316e55e","kind":"obligation","title":"RVA guidance (E21), not law: in its paper-card section, which it limits to the transition (to 30 June 2025) and to PC 327 employers, E21 tells an employer hiring a worker who uses the electronic control card eC3.2 to state the dummy numbers 1212 (month of hiring) and 1313 (following month) in the DIMONA declaration; the practice after the transition is unknown","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-dbe8f50729c751c6e899bbb3","quote":"Opmerking: indien de werknemer gebruik maakt van een elektronische controlekaart eC3.2, dan vermeldt u in de DIMONA-aangifte voor de maand van indiensttreding en de volgende maand de volgende dummy nummers: nummer 1212 (voor de maand van indiensttreding) en nummer 1313 (voor de daaropvolgende maand)."},{"id":"e2","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ad82bdd618fcca0120e2e2fd","quote":"paragraaf 4 wordt opgeheven."},{"id":"e3","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-3019e6e016934a4af25ffb6e","quote":"Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)"},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:"},{"id":"e6","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren."},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers."},{"id":"e8","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;"}],"actor":{"text":"Construction (PC 124) employer hiring a manual worker who uses the electronic control card eC3.2, as addressed by RVA leaflet E21 within its section on monthly delivery of paper control cards C3.2A-bouw, which the leaflet limits to its two exceptions: the transition (paper cards until 30 June 2025 at the latest) and PC 327 employers (a joint committee other than PC 124). For a PC 124 employer after the transition, E21 gives no applicable instruction.","evidenceIds":["e1","e4","e5","e6","e7"]},"action":{"text":"States in the DIMONA declaration, for the month of hiring and the following month, the dummy numbers 1212 (month of hiring) and 1313 (following month).","evidenceIds":["e1"]},"conditions":[{"text":"E21 places the remark in the section headed 'monthly delivery of a control card C3.2A-bouw to the workers (only under the two above-mentioned exceptions)'; the two exceptions are the transition, under which paper cards could be delivered until 30 June 2025 at the latest, and employers under PC 327 (sheltered-work companies), which may continue indefinitely.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"The binding transition: art. 7, § 2 and § 3, of the royal decree of 9 July 2024 keeps arts. 71, 71ter, 137, 138bis and 154 of the unemployment royal decree in their earlier version, on conditions, until 30 June 2025; art. 7, § 4, lets the Minister replace that date with one no later than 31 December 2025. Whether the Minister did so is not shown by an archived text.","evidenceIds":["e8","e9"]},{"text":"The DIMONA royal decree of 5 November 2002, art. 5, 1°, still requires a PC 124 employer to state the numbers of the cards referred to in art. 137, § 4, second paragraph, of the unemployment royal decree; art. 137, § 4, was repealed by art. 3, 4°, of the royal decree of 9 July 2024, in force 1 January 2025. Whether DIMONA still requires card numbers, or these dummy numbers, after the transition is not shown by an archived binding text and is unknown.","evidenceIds":["e10","e11","e2","e3"]}],"limitations":["Split in LR5 from lk-e632ade7-0feb-42ef-800d-b927f381e9c9; passages: p-dbe8f50729c751c6e899bbb3, p-3019e6e016934a4af25ffb6e and p-49882846ac00eaedca2f03d0 (leaflet E21, guidance), p-ad82bdd618fcca0120e2e2fd and p-65314ef2051f38a3b72de3a2 (royal decree of 9 July 2024, arts. 3 and 7), p-9da2fa795c9dced0061bb348 (DIMONA royal decree 2002, art. 5).","Guidance only: RVA leaflet E21 (rva-infoblad-e21-construction-economic, archived update of 18 March 2025) is administrative guidance (INSTRUCTION), not law. The dummy numbers are an RVA/DIMONA practice; their legal basis was not found and is unknown. The DIMONA royal decree's card-number item for PC 124 employers and its link to the repealed art. 137, § 4, are recorded in lk-e4957e58-817e-4dd6-b01e-abfd13b62785, which leaves open whether the item still applies.","Currency: the archived E21 update (18 March 2025) predates the end of the transition and gives the dummy numbers only inside its paper-card section limited to the transition and PC 327; it does not show that the practice continues for PC 124 employers. The current RSZ/ONSS DIMONA instructions and technical glossary were not checked; the practice after the transition is unknown (possibly historical).","For Flie: Flie does not file DIMONA declarations; this is context for the company or its social secretariat. Never report a DIMONA as accepted without the institution's positive confirmation.","LR5 improvement 2026-12-16: split from lk-e632ade7-0feb-42ef-800d-b927f381e9c9 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) found this possibly current DIMONA practice mixed into an obsolete paper-card obligation; recorded on its own with its currency left open.","LR5 improvement 2026-12-16: after the blind final reviews (run-lr5-opus-w14-g4-fa and -fb, package lp-e0c29ee9c42f0218756415a9), limited the title, actor and conditions to E21's paper-card section (transition to 30 June 2025, at the latest 31 December 2025 under art. 7, § 4, of the royal decree of 9 July 2024, and PC 327), marked the practice after the transition as unknown, dropped the reading that the 2025 update shows currency, and cited the DIMONA royal decree of 5 November 2002, art. 5, 1°, directly.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-e632ade7-0feb-42ef-800d-b927f381e9c9","evidenceIds":["e1"],"note":"Atomic successor: the DIMONA dummy-number practice for eC3.2 users (guidance E21)."}]}
```

## lk-c488298d-5570-48e2-bc30-45b080afd54f

- inputSha256: `0f3cea36b50e967462712d6f74db304d35a68b0d060c1b5ea8f5d38715bab5bb`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-3acbd24a28a2bdcbe73d4688 (context), dimona-royal-decree-2002-recopy-2026-12/p-46ec6ae27090d7d094a5af1c (cited), dimona-royal-decree-2002-recopy-2026-12/p-ac61e8c9cd0d57003c5f7a6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c488298d-5570-48e2-bc30-45b080afd54f","kind":"deadline","title":"Dimona working-time data may be corrected until end of the calendar day if the worker stops earlier","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger beëindigt dan voorzien."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"De gegevens bedoeld in artikel 7, 4°, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969."}],"actor":{"text":"Employer that declared working-time data (arts. 5bis, 6, 6°, 7/1) in the Dimona.","evidenceIds":["e1"]},"action":{"text":"May modify those working-time data until the end of the calendar day concerned when the worker ends work earlier than planned; the King sets the deadline for extensions; art. 7, 4° data may be modified until the end of the term in art. 21 of the Act of 27 June 1969.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Until the end of the calendar day to which the data relate.","evidenceIds":["e1"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Applies only to the hour-based declarations (occasional workers, agency occasional workers, art. 7/1); not a general Dimona correction rule.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-deca7c41-a81c-4364-8a62-6d92a942a210

- inputSha256: `8af6ad194116467ce77b6e20e648a5f89169b5a00ccd0e6253bd3d414c539360`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (cited), dimona-royal-decree-2002-recopy-2026-12/p-3acbd24a28a2bdcbe73d4688 (context), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-35a907dd92427f0c86b72a36 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e02fbe7f9759104c6ca3c2a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-deca7c41-a81c-4364-8a62-6d92a942a210","kind":"deadline","title":"Dimona exit declaration due by the first working day after employment ends, unless the exit date was already declared; electronic filing","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-bc2be6fcbda8be688d4cb848","quote":"Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"De Dimona-aangifte moet verricht worden langs elektronische weg."}],"actor":{"text":"Employer whose declared employment ends.","evidenceIds":["e1"]},"action":{"text":"Must communicate the Dimona number of the entry declaration (or identification data) and the exit date to the institution; the declaration is made electronically.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"No exit declaration where the exit date does not differ from the date already declared with the entry.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest on the first working day after the end of the declared employment.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 9 (passage p-d3c39f5d951b9639cf9a23fe, neighbouring) read with the report passage. Whether 'working day' excludes Saturdays for this purpose is not verified.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-e4957e58-817e-4dd6-b01e-abfd13b62785

- inputSha256: `35c1548bf918a57cba8868e75641effdb6bf5da42482414c20f73703a3d3f987`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-7b5cedee616e6d70f2c66c19 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (cited), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (cited), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (context), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (cited), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6189440733cb90049faa1a93 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-9751d0a51633fe1f252ccadd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6022aee4de900ae6d242bb4b (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-88dc21c9f1afd68c8a069119 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4957e58-817e-4dd6-b01e-abfd13b62785","kind":"obligation","title":"PC 124 employers give additional Dimona data: card numbers under a since-repealed unemployment provision (current status unknown) and an apprentice indication","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-b1ea77811d44c9e2c62c3f86","quote":"Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"<Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006>"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"(§ 4. [11 ...]11"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e8","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-9751d0a51633fe1f252ccadd","quote":"Koninklijk besluit tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ad82bdd618fcca0120e2e2fd","quote":"paragraaf 4 wordt opgeheven."},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e11","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025"},{"id":"e12","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders."}],"actor":{"text":"The employer under the Joint Committee for construction (PC 124), as named in operative art. 5, which names no narrower group of workers. The Report to the King on the original 2002 decree describes art. 5 as concerning these employers' manual workers (arbeiders); that is explanatory guidance, not the binding scope.","evidenceIds":["e2","e1"]},"action":{"text":"Per the archived Dimona text (consolidated to 31 March 2022), must communicate, together with the art. 4 data: 1° the numbers of the cards referred to in art. 137, para. 4, second subpara. of the royal decree of 25 November 1991 on unemployment; and 2° an indication of the worker's capacity where the person is one referred to in art. 4 of the royal decree of 28 November 1969, which concerns apprentices. Art. 137, para. 4 of the 1991 decree was repealed by art. 3, 4° of the royal decree of 9 July 2024, in force 1 January 2025; whether Dimona still requires item 1° since then is unknown, and the archive shows neither that the duty ended nor that it continues.","evidenceIds":["e2","e3","e4","e6","e7","e8","e9","e10","e13"]},"conditions":[{"text":"Item 2° applies only where the worker is a person referred to in art. 4 of the royal decree of 28 November 1969: apprentices (leerlingen), for whom the social-security law applies only to the annual-holiday scheme until 31 December of the year they turn 18 (archived 1969 decree, consolidated to 17 July 2026; art. 4 as replaced from 1 July 2015).","evidenceIds":["e4","e13","e14"]}],"timing":[{"text":"Current art. 5 inserted by royal decree of 14 October 2005, in force 1 January 2006.","evidenceIds":["e5"]},{"text":"The provision item 1° refers to (art. 137, para. 4 of the royal decree of 25 November 1991) is repealed by art. 3, 4° of the royal decree of 9 July 2024, in force 1 January 2025. Under art. 7, paras. 2-3 of that decree, art. 137 as it applied before that date stays applicable for temporary unemployment until 30 June 2025 where the paper-control-card conditions are met; the Minister may replace that date with one no later than 31 December 2025. The effect on the Dimona item is unknown.","evidenceIds":["e6","e7","e9","e10","e11","e12"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The archived unemployment regulation (consolidated to 14 October 2026) shows art. 137, para. 4 repealed from 1 January 2025; its former wording, and therefore what the cards in item 1° were, is not shown in the archive. The archived Dimona text stops at 31 March 2022, so whether art. 5, 1° was amended, repealed or is still applied by RSZ/ONSS after 1 January 2025 is unknown. Art. 4 of the 1969 decree was read in its archived consolidation.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","LR5 improvement 2026-12-11: item 1° no longer stated as a current obligation; added the repeal of art. 137, para. 4 of the royal decree of 25 November 1991 by art. 3, 4° of the royal decree of 9 July 2024 (in force 1 January 2025, with the transitional rule of its art. 7) and stated that the present Dimona status of item 1° is unknown, neither ended nor continuing.","LR5 improvement 2026-12-11: item 2° now states that art. 4 of the royal decree of 28 November 1969 concerns apprentices, from the archived 1969 decree.","LR5 improvement 2026-12-11: actor aligned with operative art. 5, which names the employer under the Joint Committee for construction without restricting the data to manual workers. The Report to the King on the original 2002 art. 5 (e1: 'waar het hun arbeiders betreft') is kept as explanatory guidance only, not as the binding scope.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from unemployment-royal-decree-1991 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002-recopy-2026-12 p-13c2e4d93ac408aec5defacd (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Art. 3.§ 1. Evenwel worden uit het toepassingsgebied uitgesloten :
1° [3 ...]3
2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders; <KB 2003-03-27/54, art. 2, 002; Inwerkingtreding : 01-01-2003> <KB 2005-07-03/49 art. 2, 006 ; Inwerkingtreding : 01-07-2004>
3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
5° [1 [4 ...]4;]1
[1 6° [4 ...]4.]1
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in § 1 bedoelde toepassingsgebied wijzigen.
----------
(1)<KB 2013-01-14/05, art. 2, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2016-12-25/48, art. 23, 018; Inwerkingtreding : 01-01-2017>
(3)<KB 2018-05-15/05, art. 28, 020; Inwerkingtreding : 01-01-2018>
(4)<W 2018-12-21/49, art. 23, 021; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II. - Gegevens op de aangifte.
Afdeling I. - Aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b5cedee616e6d70f2c66c19 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen.
Deze gegevens wijzigen niet ten opzichte van wat in het huidige systeem reeds wordt gevraagd.
De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever.
```

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-4bc846c9af1845cb1018ac01 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e8ef23566071f98b5a8578c1 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f48006e290af3d316467fcbf (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 10. Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever.
```

### dimona-royal-decree-2002-recopy-2026-12 p-c4683509efbd2f7a14b3bff5 (cited by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 11. Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens.
Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materiële vergissing, en gelden zij als bewijs van de aangifte.
De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling.
HOOFDSTUK IV. - Toezicht.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d4631a2ca2e563c7240151e (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 12. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 96, 009; Inwerkingtreding : 01-07-2011>
HOOFDSTUK IVbis. - <Ingevoegd bij W 2002-12-24/31, 205art. ; Inwerkingtreding : 01-01-2003> Strafbepalingen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-569bc181cc893cf95c1797aa (context by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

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

### dimona-royal-decree-2002-recopy-2026-12 p-c3660cddf9e2792b12c6f822 (cited by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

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
Opheffing : 1 januari 2005 (ART. 3,§1,3$
22 gearchiveerde versies
13 uitvoeringbesluiten
```

### dimona-royal-decree-2002-recopy-2026-12 p-5ec629dd18f0fae0430c3462 (context by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rva-infoblad-e21-construction-economic p-ac6a5c83c6e711fb917beb0c (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Nominatieve Controlekaart C3.2A-BOUW / Constructiv
Vóór de aanvang van de maand geeft u aan de arbeider een controlekaart die u maandelijks van Constructiv ontvangt (nieuwe benaming vanaf 01.10.2016 voor FBZ-bouw). Het gaat om een nominatieve controlekaart C3.2A-bouw waarop uw identiteit en die van de arbeider en de betrokken maand vooraf zijn gedrukt.
Indien u de kaarten niet ontvangt (staking bij de post, verlies bij de post, verkeerd adres ...) of de zending onvolledig ontvangt, neem dan contact op met Constructiv zodat Constructiv u een nieuwe uitgifte van kaarten (duplicaat of heruitgifte) met dezelfde nummer kan toesturen.
Indien Constructiv u informeert dat een nieuwe kaart zal worden uitgegeven en toegestuurd, moet u zelf de kaart niet afleveren.
Constructiv levert ook genummerde controlekaarten C 3.2A af voor leerlingen die een opleiding in de bouw volgen, behalve voor IBO-contracten. Voor de maand van indiensttreding en de volgende maand levert de werkgever een niet-nominatieve kaart af (zie volgend punt), vanaf de derde maand ontvangt de werkgever nominatieve kaarten van Constructiv.
```

### rva-infoblad-e21-construction-economic p-dbe8f50729c751c6e899bbb3 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Niet-nominatieve Controlekaart C3.2A-BOUW / RVA
U ontvangt van Constructiv een beperkt aantal niet-nominatieve genummerde controlekaarten waarop uw identiteit is voorgedrukt.
Indien Constructiv u meedeelt dat ze geen nominatieve kaarten kan toesturen, levert u zelf een niet-nominatieve kaart af aan de arbeider, na de RVA hierover te hebben geïnformeerd.
U duidt vakje C aan, vermeldt de datum van afgifte van de kaart, identiteit van de werknemer en de maand en faxt of verstuurt per e-mail een fotokopie van de ingevulde kaart naar het werkloosheidsbureau van de RVA bevoegd voor de exploitatiezetel (of u deelt deze gegevens mee per fax, e-mail of aangetekende brief).
Indien u een nieuwe arbeider in dienst neemt, dan levert u een niet-nominatieve kaart af voor de maand van indiensttreding en de volgende maand. U duidt het vakje A aan, vermeldt de identiteit van de werknemer en de maand en u vermeldt de nummer van deze kaarten in de DIMONA-aangifte.
Indien de nieuwe arbeider reeds, via een vorige werkgever, in het bezit is van een kaart, dan levert u voor deze maand geen nieuwe kaart af maar dan vult u op deze kaart het vakje 'nieuwe werkgever' in en vermeldt u de nummer van deze kaart in de DIMONA-aangifte.
Opmerking: indien de werknemer gebruik maakt van een elektronische controlekaart eC3.2, dan vermeldt u in de DIMONA-aangifte voor de maand van indiensttreding en de volgende maand de volgende dummy nummers: nummer 1212 (voor de maand van indiensttreding) en nummer 1313 (voor de daaropvolgende maand).
Ingeval van verlies van de kaart door de werknemer of diefstal van de kaart, levert u eveneens aan de arbeider een niet-nominatieve kaart af, geldend als duplicaat, na de RVA hierover te hebben geïnformeerd (zie verder).
U kunt eveneens blanco controlekaarten C3.2A-BOUW / RVA bekomen bij het werkloosheidsbureau indien u (nog) niet in het bezit bent van niet-nominatieve kaarten afgeleverd door Constructiv (bijv. indien u pas gestart bent als werkgever of indien Constructiv u niet tijdig niet-nominatieve kaarten heeft kunnen bezorgen. U moet dan contact opnemem met Constructiv zodat zij u de kaarten zo snel mogelijk kunnen bezorgen.
```

### rva-infoblad-e21-construction-economic p-87ed820d177a7af60da274bc (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Wie levert de controlekaart C 3.2A-bouw af voor arbeiders uitzendkrachten?
Het uitzendkantoor erkend om activiteiten uit te voeren in de bouwsector, levert de controlekaart C3.2A-bouw af aan de arbeider uitzendkracht. Het uitzendkantoor ontvangt semi-nominatieve kaarten van het Constructiv. Deze kaarten zijn voorgedrukt, met de naam van het uitzendkantoor, maar zonder de naam van de arbeider of de maand. Het uitzendkantoor overhandigt een kaart aan de arbeider uitzendkracht die nog niet in het bezit is van een kaart, na de identiteit van de arbeider uitzendkracht en de betrokken maand te hebben ingevuld. Rekening houdend met de tewerkstellingsperspectieven, overhandigt het uitzenkantoor een kaart voor de lopende maand, of voor de lopende maand en de volgende maand.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (context by lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-88dc21c9f1afd68c8a069119 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 4. In artikel 138bis, § 1, van het hetzelfde besluit, vervangen bij het besluit van 20 januari 2017 en gewijzigd bij de koninklijke besluiten van 22 oktober 2017 en 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "artikel 137, § § 1, 2 en 4" vervangen door de woorden "artikel 137, § § 1 en 2";
2° in het tweede lid wordt de bepaling onder 1° opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-93840ebb-18f3-471a-9239-648fb316e55e, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### rva-infoblad-e21-construction-economic p-49882846ac00eaedca2f03d0 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Uitzondering
In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:
Indien u gebruik maakt van de overgangsregeling, zoals uitgelegd in het infoblad E2/T2 - Overgangsregeling, kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren.
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers. Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
```

### rva-infoblad-e21-construction-economic p-3019e6e016934a4af25ffb6e (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)
```

### rva-infoblad-e21-construction-economic p-2f273a14f3dcaf03d81b62f5 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Wanneer en hoe levert u de controlekaart C3.2A-BOUW af?
```

### rva-infoblad-e21-construction-economic p-69425b5636551174b110db5d (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Principe
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende. Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon.
Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad E74 (“De elektronische controlekaart eC3.2”).
```

### dimona-royal-decree-2002-recopy-2026-12 p-3acbd24a28a2bdcbe73d4688 (context by lk-c488298d-5570-48e2-bc30-45b080afd54f, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 9bis.<Ingevoegd bij W 2002-12-24/31, art. 204; Inwerkingtreding : 01-01-2003> [4 § 1.]4 De werkgever verricht de in dit besluit bedoelde aangiften langs elektronische weg, in de vorm en volgens de nadere regelen bepaald door de instelling.
[1 Een elektronische toepassing wordt door de instelling ter beschikking gesteld :
1° om aan de in artikel 7 bedoelde werknemers, tewerkgesteld in het statuut zoals bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, toe te staan de in artikel 7 bedoelde gegevens en de aanpassingen ervan in toepassing van artikel 9ter, derde lid, te raadplegen;
2° om aan de werkgevers bedoeld in artikel 7 toe te staan het aantal [3 uren]3 te raadplegen waarop de student nog kan worden tewerkgesteld in het statuut zoals bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969.]1
[2 Een elektronische toepassing wordt door de instelling ter beschikking gesteld :
1° om aan de in artikel 5bis, § 3, bedoelde werknemers, tewerkgesteld in het statuut zoals bedoeld in artikel 31ter van het voormelde koninklijk besluit van 28 november 1969, toe te staan de in artikel 5bis, § 3, bedoelde gegevens te consulteren;
2° om aan de werkgevers bedoeld in artikel 5bis, § 3, toe te staan het aantal dagen waarop de gelegenheidswerknemer nog kan worden tewerkgesteld in het statuut als bedoeld in artikel 31ter van het voormelde koninklijk besluit van 28 november 1969 te consulteren, evenals het aantal dagen waarop hij zelf nog gelegenheidswerknemers tewerk kan stellen overeenkomstig artikel 31ter van hetzelfde koninklijk besluit van 28 november 1969.]2
[4 § 2. Een elektronische toepassing wordt door de Rijksdienst voor Sociale Zekerheid ter beschikking gesteld:
1° om aan de werknemers bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van het voormelde koninklijk besluit van 28 november 1969 toe te staan de in artikel 7/2 van dit besluit bedoelde gegevens te raadplegen;
2° om aan de werkgevers die een werknemer tewerkstellen bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van het voormelde koninklijk besluit van 28 november 1969 toe te staan het aantal uren te raadplegen waarop hun werknemer nog kan worden tewerkgesteld.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]4
----------
(1)<W 2011-07-28/07, art. 4, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2013-11-11/01, art. 3, 012; Inwerkingtreding : 01-10-2013>
(3)<W 2016-12-01/13, art. 2,2°, 016; Inwerkingtreding : 01-12-2016>
(4)<W 2022-03-17/11, art. 2, 023; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-46ec6ae27090d7d094a5af1c (cited by lk-c488298d-5570-48e2-bc30-45b080afd54f)

```text
Art. 9ter.<ingevoegd bij W 2005-07-20/41, art. 100 ; Inwerkingtreding : 01-07-2005> De gegevens inzake arbeidstijd bedoeld in [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger beëindigt dan voorzien.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt ten opzichte van het einduur dat werd aangegeven bij het begin van de dag.
[1 De gegevens bedoeld in artikel 7, 4°, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969.]1
----------
(1)<W 2011-07-28/07, art. 5, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,3°, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-ac61e8c9cd0d57003c5f7a6f (context by lk-c488298d-5570-48e2-bc30-45b080afd54f)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (context by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-bc2be6fcbda8be688d4cb848 (cited by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1° het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2° de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2° niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6°, artikel 6, 2°, artikel 5bis, § 2, 2° en § 3, eerste lid, 1°, artikel 7, 3°, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### dimona-royal-decree-2002-recopy-2026-12 p-35a907dd92427f0c86b72a36 (cited by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt. De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding.
De Dimona-aangifte moet verricht worden langs elektronische weg.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e02fbe7f9759104c6ca3c2a8 (context by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 10 regelt de verzending van een Dimona-nummer door de Rijksdienst voor Sociale Zekerheid. Dit nummer kan later worden gebruikt om de aangifte te identificeren, wat de behandeling in geval van wijzigingen en annulaties nog eenvoudiger maakt.
```

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 137.§ 1. De werkgever overhandigt uit eigen beweging:
1° (een "werkloosheidsbewijs", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79, § 4, een einde heeft genomen, uiterlijk de laatste arbeidsdag;) <KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>
2° (aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28, 1°, 49, [3 50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
c) in de gevallen (bedoeld in artikel 133, § 1, 4°, a), b) en c) [8 ...]8 een tweede exemplaar van het " bewijs van tijdelijke werkloosheid ", vermeldend de gegevens vereist voor de uitkeringsaanvraag;) <KB 2004-06-22/31, art. 10, 1°, 134; Inwerkingtreding : 01-01-2004> <KB 2006-09-24/46, art. 3, a), 157; Inwerkingtreding : 01-10-2006>
3° (en "prestatiestaat" aan de werknemer die het in § 2, 1° vermelde "werkloosheidsbewijs voor de inactiviteitsuren" heeft gevraagd en gerichtigd is op uitkerringen na het verstrijken van iedere maand.) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993>
4° [4 aan de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, het "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen", bij de aanvang van de tewerkstelling; dit document bevat eveneens de verklaring van de werkgever bedoeld in artikel 152quater, § 7";] (Erratum, zie B.St. 30-03-2017, p. 42699);]4
5°[4 aan de werknemer bedoeld in 4°, het "activeringsvergoedingsbewijs", na het verstrijken van elke kalendermaand. Dit bewijs vervangt de controlekaart voor de toepassing van artikel 160;]4
6° [9 aan de werknemer bedoeld in artikel 71bis, § 5, een "prestatiestaat", na het verstrijken van elke kalendermaand.]9
7° (...) <KB 2004-06-22/31, art. 10, 2°, 134; Inwerkingtreding : 01-01-2004>
[5 In afwijking van het eerste lid, 1°, is de werkgever er niet toe gehouden het "werkloosheidsbewijs" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten.
Voor de toepassing van het tweede lid wordt verstaan onder "ononderbroken opeenvolgende deeltijdse tewerkstellingen", een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2°, identiek is voor elk van deze arbeidsovereenkomsten.]5
§ 2. De werkgever overhandigt op verzoek van de werknemer:
1° (een "werkloosheidsbewijs voor de inactiviteitsuren", aan (...) de deeltijdse werknemer [2 ...]2 wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt en bij iedere verlaging van de overeengekomen arbeidsduur;) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993> <KB 1995-11-22/31, art. 43, 051; Inwerkingtreding : 01-01-1996>
2° een "arbeidsbewijs" betreffende de tewerkstellingsperiode;
[6 2°bis in de situatie bedoeld in § 1, tweede lid, een "werkloosheidsbewijs" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in § 1, derde lid.]6
3° (aan de werknemer [8 ...]8 wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
```

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
c) [8 in de gevallen bedoeld in artikel 133, § 1, 4°, a), b) en c), voor de maand waarin de werkloosheid ingevolge staking of lock-out een aanvang kent, een tweede exemplaar van het "bewijs van tijdelijke werkloosheid", vermeldend de gegevens vereist voor de uitkeringsaanvraag;]8
(4° een "bewijs van jeugdvakantie" aan de jonge werknemer bedoeld (in artikel 78bis, § 1), die aanspraak maakt op de jeugdvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de jongere in het vakantiejaar voor het eerst jeugdvakantiedagen neemt;) <KB 2001-06-13/31, art. 9, 096; Inwerkingtreding : 01-01-2001> <AR 2007-01-24/32, art. 7, 160; Inwerkingtreding : 01-01-2007>
(5° een "bewijs van seniorvakantie" aan de werknemer bedoeld in artikel 78bis, § 2, die aanspraak maakt op de seniorvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de werknemer in het vakantiejaar voor het eerst seniorvakantiedagen neemt.) <AR 2007-01-24/32, art. 6, 160; Inwerkingtreding : 01-01-2007>
§ 3. [11 ...]11
[3 Voor de leerling bedoeld in artikel 27, 2°, c, dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst.]3
(§ 4. [11 ...]11
[3 § 5. Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27, 2°, c, van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer.]3
[8 § 6. De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst.
De mededeling vermeldt inzonderheid de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werknemer die werkloos is zonder loon ten gevolge van een staking of een lock-out en die overeenkomstig § 2, 3°, de werkgever verzocht heeft een controleformulier te ontvangen;
3° de eerste dag, niet gedekt door loon, waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de omschrijving en de aard van de staking of lock-out;
6° het feit of de werknemer behoort tot de stakende eenheid en tewerkgesteld is in de stakende eenheid;
7° in voorkomend geval, de omstandigheden waardoor het voor de werknemer onmogelijk is om de arbeidsovereenkomst uit te voeren.
De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomité vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling gebeurt door het invullen van een elektronisch formulier, dat beschikbaar wordt gesteld via het in het vorig lid bedoelde elektronisch adres, en waarvan de inhoud door het beheerscomité wordt vastgesteld of, vanaf het tijdstip waarop het beheerscomité deze techniek voorziet, door transmissie van de betreffende gegevens via een gegevensbestand.
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
In afwijking van het derde lid, kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
```

### unemployment-royal-decree-1991 p-57d9ed6000c604059b6d5265 (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Voor de toepassing van het vorige lid wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.]8
----------
(1)<KB 2009-05-31/05, art. 2, 183; Inwerkingtreding : 01-07-2009>
(2)<KB 2013-06-07/03, art. 12, 216; Inwerkingtreding : 01-07-2013>
(3)<KB 2014-07-01/09, art. 16, 237; Inwerkingtreding : 01-07-2015>
(4)<KB 2015-07-17/06, art. 9, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 2, 244; Inwerkingtreding : 01-01-2016>
(6)<KB 2014-08-31/13, art. 3, 244; Inwerkingtreding : 01-01-2016>
(7)<KB 2016-07-12/03, art. 3, 254; Inwerkingtreding : 01-08-2016>
(8)<KB 2017-06-14/11, art. 3, 263; Inwerkingtreding : 01-01-2018>
(9)<KB 2017-10-22/06, art. 2, 271; Inwerkingtreding : 18-04-2017>
(10)<KB 2022-12-11/03, art. 2, 308; Inwerkingtreding : 26-12-2022>
(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-6cd4076fd47c97fcff5be809 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 138. De Minister bepaalt na advies van het beheerscomité:
1° de stukken die als uitkeringsaanvraag gelden;
2° welke stukken het dossier inzonderheid moet bevatten om volledig te zijn;
3° wat moet worden verstaan onder een onderbreking van het genot van de uitkeringen bedoeld in artikel 133, § 1, 2°;
4° de wijze waarop en de termijnen waarbinnen de stukken bedoeld in de artikelen 133 tot 135 door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd.
Het beheerscomité bepaalt (...) de inhoud en het model van de stukken bedoeld in de artikelen 133 tot 137. <KB 2003-03-12/42, art. 17, 126; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van artikel 11bis van het Handvest worden de procedure en de termijnen bepaald krachtens het eerste lid, 1°, 2° en 4°, in samenlezing met de artikelen 145 en 167, §§ 3 en 4, en met de bepalingen opgenomen in of uitgevaardigd krachtens artikel 147 van onderhavig besluit, geacht minstens gelijkwaardige waarborgen te bieden voor de werkloze. De voormelde procedure en termijnen treden dus in de plaats van deze vermeld in de artikelen 10 en 11 van het Handvest.) <KB 1999-04-30/33, art. 1, 080; Inwerkingtreding : 01-01-1997>
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6189440733cb90049faa1a93 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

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
Dossiernummer : 2024070907
Naar boven
Naar boven
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-9751d0a51633fe1f252ccadd (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Titel
2024203552
9 JULI 2024. - Koninklijk besluit tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 16 juli 2024
Nummer: 2024203552
bladzijde: 85499
Dossiernummer: 2024-07-09/07
Inwerkingtreding : 1 januari 2025
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6022aee4de900ae6d242bb4b (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Inhoudstafel
```

### rsz-royal-decree-1969 p-1bb61bc59121d1554434762b (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 3bis.<KB 2003-03-26/61, art. 1, 116; Inwerkingtreding : 01-07-2003> De toepassing van de wet wordt verruimd tot de gerechtigden op een doctoraatsbeurs, die in toepassing van de fiscale wetgeving vrijgesteld is van belasting, en tot de gerechtigden op een postdoctoraatsbeurs, voor zover de doctoraats- of postdoctoraatsbeurs toegekend wordt door een door private personen ingerichte universitaire instelling, bedoeld bij artikel 1 van het decreet van de Franse Gemeenschap van 5 september 1994 tot regeling van de universitaire studies en de academische graden of bij artikel 3 van het decreet van de Vlaamse Gemeenschap van 12 juni 1991 betreffende de universiteiten in de Vlaamse Gemeenschap; deze instelling wordt beschouwd als hun werkgever.
[2 Wat betreft de doctoraatsbeurs of de postdoctoraatsbeurs, die aan bovenvermelde voorwaarden voldoet, maar die toegekend wordt aan personen die niet in aanmerking komen voor de toepassing van de Europese verordeningen betreffende de sociale zekerheid, noch voor de toepassing van de internationale overeenkomsten inzake sociale zekerheid waar België door gebonden is, wordt de toepassing van de wet beperkt tot de regeling inzake verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en uitkeringen, en tot de regeling betreffende de jaarlijkse vakantie van de werknemers.]2
----------
(1)<KB 2014-04-28/13, art. 1, 173; Inwerkingtreding : 01-01-2015>
(2)<KB 2022-10-07/12, art. 5, 234; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-5a267ed9c0bc49212df1983b (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 4.[1 De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken.]1
----------
(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-ec942b7da81af09616be6777 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 5.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-e5b4ea8013efe96c543edc68 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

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
Dossiernummer : 1969112801
Naar boven
Naar boven
```

### rsz-royal-decree-1969 p-31eb33aa4714c070f7f2c9a4 (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Titel
1969112813
28 NOVEMBER 1969. - Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. (NOTA : Raadpleging van vroegere versies vanaf 27-01-1984 en tekstbijwerking tot 17-07-2026)
Publicatie: 5 december 1969
Nummer: 1969112813
bladzijde: 11753
Dossiernummer: 1969-11-28/01
Inwerkingtreding : 1 januari 1970
Erratum :Publicatie van 22 december 1970, nummer 1969112812, ERRATUM
Deze tekst wijzigt de volgende tekst:
1969112813
259 gearchiveerde versies
268 uitvoeringbesluiten
```

### rsz-royal-decree-1969 p-eaa01d816f871706b590a854 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Inhoudstafel
```

