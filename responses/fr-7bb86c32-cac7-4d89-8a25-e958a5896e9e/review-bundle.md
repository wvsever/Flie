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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at e103563e8a3057a7d6b53054c7c8379127c811f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at e103563e8a3057a7d6b53054c7c8379127c811f8"
 }
]
```

## lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1

- inputSha256: `0f319a6857112384f148eaf45f89314928313fc154fcd14e27fcba77df1613ec`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-dafb0c0057fcedeaa25e0c16 (context), employment-contracts-act-1978-recopy-2026-12/p-7ea041b52c64f0db64b696be (cited), employment-contracts-act-1978-recopy-2026-12/p-a0593b89c022db1d839e79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1","kind":"reference","title":"Transition path during notice: dismissed worker placed with a user-employer via an agency or public employment service, under a written agreement","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"kan de werkgever aan de werknemer een transitietraject aanbieden"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Dit geschrift moet worden opgesteld vóór het begin van de terbeschikkingstelling."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn."}],"actor":{"text":"Employer dismissing with notice, the employee, a user-employer and an agency or regional public employment service.","evidenceIds":["e1"]},"action":{"text":"During notice the worker may be placed with another user-employer, by derogation from the ban on placing workers; conditions and duration in a writing signed by all four parties before the placement. The dismissing employer keeps paying the wage: the wage that applies at the user for the function performed there, or the worker's current wage with the dismissing employer if that is higher; the user must reimburse part of it to the dismissing employer. The user applies the workplace labour-protection rules and, once the path is completed, must hire the worker on an open-ended contract.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"exceptions":[{"text":"A user that does not hire the worker after a completed path owes the worker compensation equal to the current wage for half the duration of the path.","evidenceIds":["e8"]},{"text":"The worker and the user may end the path early by written notice to each other and to the dismissing employer, observing a notice period.","evidenceIds":["e9"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: a worker on a transition path works for the user-employer; attendance and site obligations then sit with the user (art. 19 of the 1987 Act). The minimum duration is set by royal decree (not read).","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c

- inputSha256: `944b345c99a395fbcb2b4b9164727c29abc81bc84e2cbb387e5a0138982b5519`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (context), bad-weather-wages-royal-decree-1981/p-33b326792f1b76db80fec3a9 (context), bad-weather-wages-royal-decree-1981/p-6399be20768115fc56b60dc5 (cited), bad-weather-wages-royal-decree-1981/p-5e650aede119fcc6f98fb07d (context), employment-contracts-act-1978-recopy-2026-12/p-c33380f4c2490d1594b31bcf (context), employment-contracts-act-1978-recopy-2026-12/p-06ba2f66911e030dbf9f8b2a (cited), employment-contracts-act-1978-recopy-2026-12/p-f069d740231f0176af28a1b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c","kind":"exception","title":"Unemployment royal decree art. 46 § 2: the PC 124 mobility allowance is not wage for a day on which a construction worker who cannot start work has no right to wages","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comit"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-6399be20768115fc56b60dc5","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 27, laatste lid;"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-06ba2f66911e030dbf9f8b2a","quote":"hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-06ba2f66911e030dbf9f8b2a","quote":"De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comité of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006>"}],"actor":{"text":"A blue-collar worker under Joint Committee 124 (construction) who receives the sector mobility allowance.","evidenceIds":["e1"]},"action":{"text":"The mobility allowance is not treated as wage for the 'without wage' condition of art. 44 when it relates to a day on which the worker, unable to start work, has no right to wages under the decrees implementing art. 27, second paragraph, of the Employment Contracts Act.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to days without a wage entitlement under those implementing decrees. Art. 27 of the Employment Contracts Act gives the guaranteed daily wage both to a worker who cannot start work and to one who cannot continue it, and lets the King derogate on the unanimous advice of the joint committee. For construction the royal decree of 16 December 1981 (taken under that power; art. 1bis inserted from 1 October 1999) derogates from art. 27, first paragraph, 2°: it gives the wage to the worker who, on arriving at the site, finds he can start his normal task but cannot continue it because of bad weather. It gives nothing to the worker who cannot start because of bad weather; read a contrario, that is the day without a right to wages that art. 46 § 2 means. Other days follow the general wage definition.","evidenceIds":["e2","e3","e5","e6","e7","e8"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-754a243ed6ab447205274a03, p-84f2f66f75d40a683bcd6e10).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the implementing decree is identified. The royal decree of 16 December 1981 on wages of construction workers for hours lost to bad weather (source bad-weather-wages-royal-decree-1981; amending decree source bad-weather-wages-amendment-royal-decree-1999-05-03) is taken under the derogation power of art. 27 of the Employment Contracts Act (its preamble says 'last paragraph', the paragraph art. 46 § 2 calls the second) and its art. 1bis derogates from art. 27, first paragraph, 2°. The decree does not say in so many words that the worker who cannot start has no wage; that follows a contrario from the derogation and is an interpretation, though the wording of art. 46 § 2 ('who cannot start work') points to the same case. The decree applies to the listed construction activities of its art. 1 only, and to bad weather only; no decree covering other causes was found. For Flie, a mobility allowance recorded for a trip to a site where work could not start because of bad weather does not by itself turn the day into a paid day.","Research proposition compared with the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from bad-weather-wages-royal-decree-1981 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-01","evidenceIds":["e9"],"note":"Art. 46 of the unemployment royal decree of 25 November 1991 was replaced by the royal decree of 28 July 2006 from 1 August 2006; the archived copy shows no later amendment mark in the quoted part of § 2. The construction wage rule that the record uses to explain it (royal decree of 16 December 1981, art. 1bis) is older, from 1 October 1999. An earlier wording may have applied before 1 August 2006."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac

- inputSha256: `45145cd593f4578f80a06861cdec8674db24e6d271b1c7ac892aa83c28d47561`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-901b432773c3a52aa4f4bd95 (context), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (cited), employment-contracts-act-1978-recopy-2026-12/p-4d64550fdfb3334a704e9c32 (cited), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-f9e7512ff939c03552af734f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac","kind":"financial","title":"Bereavement leave days from the fourth day count towards the guaranteed-wage period when incapacity directly follows","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d64550fdfb3334a704e9c32","quote":"De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d64550fdfb3334a704e9c32","quote":"voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt"}],"actor":{"text":"Employer of a manual worker (art. 52 § 6) or white-collar employee (art. 70, or art. 71 with art. 52 § 6 for a fixed term of less than three months or defined work that normally takes less than three months) whose incapacity follows bereavement leave.","evidenceIds":["e2","e3","e9","e10"]},"action":{"text":"Counts the bereavement leave days granted under art. 2, 5°, of the royal decree of 28 August 1963, from the fourth day onward, against the guaranteed-wage period.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Incapacity caused by an illness other than an occupational disease, or by an accident other than an accident at work or on the way to or from work, directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner. Art. 70 states this cause expressly; for manual workers it follows from art. 52 § 1, which sets the guaranteed wage concerned.","evidenceIds":["e2","e7","e8"]},{"text":"The fourth day directly follows a third day of absence allowed under art. 2, 5°, of the 1963 decree.","evidenceIds":["e1"]}],"exceptions":[{"text":"For workers outside the 1963 decree's scope the King sets the counting; it may not be less favourable.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 6, and 70, second paragraph (inserted by the Act of 27 June 2021, in force 25 July 2021 per footnotes), and article 71, second paragraph, which declares article 52, paragraph 6, applicable (footnotes: Acts of 27 June 2021 and 17 March 2022). The 1963 royal decree on short leave was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 70, Art. 52, Art. 71. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `88fb6d7b56493ac0e0dbaea89dbcef91234ac536951dee317b385286e335165b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-5ec1a0b5eefe1f42daa5e418 (cited), employment-contracts-act-1978-recopy-2026-12/p-40b36279f31fd66a70b8f8a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-935468092eba26ee8973c77b (cited), employment-contracts-act-1978-recopy-2026-12/p-d3fd3e69f84d33af01320aa9 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), unified-status-act-2013-12-26/p-47f88950b4c8709eaa6e7471 (context), unified-status-act-2013-12-26/p-3f64f6b79eb92a3933d93278 (cited), unified-status-act-2013-12-26/p-17be64f789f9aa7b9e503d9c (context), employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-5460b4850f86f3cada92aa4b (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-6f9764cc80371f7c767812fc (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-0206dbd04986d6b0f2093e0f (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e96b99a6a9c5f01cb2632fb3 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e0b889600dfee82182a9b3c7 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-25050c81814fcd11fbd2fb7b (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e7e33f61a660db31b622df1e (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-213e2bf76e10fa93ffd2f6e3 (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-1e12845a83616471d792d1b4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations; subject to exceptions, including for lorry drivers' code 95 training in joint committee 124","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-935468092eba26ee8973c77b","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e13","sourceId":"unified-status-act-2013-12-26","passageId":"p-3f64f6b79eb92a3933d93278","quote":"In artikel 22bis, § 6, eerste lid, van dezelfde wet"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Het scholingsbeding wordt geacht onbestaande te zijn :\n- wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de modaliteiten inzake toepassing van het scholingsbeding."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e20","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten"},{"id":"e21","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra-"},{"id":"e22","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"gen worden door de werkgever."},{"id":"e23","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e24","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"1 september 2019."},{"id":"e25","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-25050c81814fcd11fbd2fb7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-213e2bf76e10fa93ffd2f6e3","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e29","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e30","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e31","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e32","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"algemeen verbindend verklaard door de Koning kunnen bepaalde"}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits and subject to the exceptions below.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"The clause is deemed not to exist, so nothing can be claimed (art. 22bis, § 4), where annual pay does not exceed the indexed threshold; where the training is not a specific training giving new professional skills that can also be used outside the undertaking; where the training follows from a legal or regulatory provision for exercising the occupation for which the employee was hired; or where the training reaches neither 80 hours nor a value of twice the average minimum monthly income (reaching one of the two is enough). The first and third cases do not apply to training for an occupation or function on the regional lists of shortage occupations or hard-to-fill functions (§ 8).","evidenceIds":["e14","e15"]},{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10"]},{"text":"Joint committee 124, drivers: the training, travel, examination and administrative costs of the training and further training for the professional competence of drivers (code 95) must be borne by the employer (agreement 123026/CO/124 of 12 June 2014, art. 7bis, inserted by agreement 155211/CO/124 of 30 September 2019; generally binding by the royal decree of 6 March 2020, Gazette of 13 May 2020, from 1 September 2019). Unlike art. 7 of that agreement on the tachograph card, art. 7bis provides for no repayment when the worker leaves. Read in this way these costs cannot be claimed back under a training clause, even where driver is on a regional list of shortage occupations; art. 7bis does not itself mention art. 22bis. The exclusion of training that the employer must provide free of charge under a statutory rule or a collective agreement (art. 22bis, § 9; Act of 7 October 2022, art. 21) can lead to the same result.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29"]},{"text":"Joint committee 124, certificate of acquired competences or VCA attestation: art. 59 of agreement 181689/CO/124 of 26 June 2023 (until 31 December 2026) makes the worker repay the whole cost on leaving voluntarily or being dismissed for serious cause within one year. Whether that repayment is limited by art. 22bis is unresolved (see lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07).","evidenceIds":["e30","e31"]},{"text":"A generally binding joint-committee agreement may exclude categories of workers or training from the training clause altogether (art. 22bis, § 1, second paragraph).","evidenceIds":["e32"]}],"timing":[{"text":"Clause term at most three years.","evidenceIds":["e1"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The clause exists only where annual pay exceeds the § 4 threshold (EUR 16,100 base amount, indexed each 1 January; for shortage occupations, see the exceptions): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9","e16","e17","e18","e19"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Threshold of § 4: the FOD WASO page does not say which amount belongs to which article; that EUR 44,447 is the indexed amount of EUR 16,100 follows from the size of the amounts and from the single indexation rule of art. 131. Reported by secondary sources, not verified in the archive: payroll service providers (websites checked on 24 December 2026) state EUR 45,692 from 1 January 2027, citing the Belgian Official Gazette of 30 November 2026.","No executable rule; empty collections do not imply absence.","Last case of § 4: the text reads 'geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen'. It is read here as 'neither ... nor'. The FOD WASO page on the training clause (website checked on 24 December 2026, not archived) reads it in the same way and gives EUR 4,467.22 as twice the average minimum monthly income from 1 July 2026. The form and contents of the clause (§§ 2 and 3) are stated in lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11","e12","e13"],"note":"Start of the full wording quoted in this record; the latest change is the exclusion of mandatory training (Act of 7 October 2022, art. 22). The rule that the clause has no effect in the first six months applies only to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 13 and 112). An earlier wording applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d669b23c-e04d-46f2-95a1-aca2c01fd825

- inputSha256: `0f21e7044ecd82294b82373c6b5fa8d9fed13adc96c8ef781ba8ef7ec1243bdf`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (cited), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-898ee9d36a1d6fc809a54f91 (context), employment-contracts-act-1978-recopy-2026-12/p-84cb47c1f964c71563711595 (cited), employment-contracts-act-1978-recopy-2026-12/p-1479940fe2896f923ad29af6 (context), employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-827086bae4f59c54e076af18 (cited), employment-contracts-act-1978-recopy-2026-12/p-c6be9f3fdc99b1dfdf3f9dd6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d669b23c-e04d-46f2-95a1-aca2c01fd825","kind":"deadline","title":"Student contract notice periods: employer three days and student one day, or seven and three days for engagements over one month (not for students excluded from the student contract, such as, according to official guidance, those employed for more than 12 months without interruption by the same employer)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zonder opzegging noch vergoeding"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"zonder naleving van een opzeggingstermijn en zonder vergoeding"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Inwerkingtreding : onbepaald"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4193835a7f64c2751dff64d4","quote":"kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-84cb47c1f964c71563711595","quote":"hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-84cb47c1f964c71563711595","quote":"Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comit"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"}],"actor":{"text":"Employer or student terminating a student contract by notice.","evidenceIds":["e1"]},"action":{"text":"Observes the statutory notice period, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Articles 37, 37/1 and 37/4, first and second paragraphs, apply to these notice periods: art. 37 governs the notification of notice (stating start and duration, written form and means of notification, on pain of nullity), art. 37/1 starts the notice on the Monday after the week in which it was notified, and art. 37/4, first and second paragraphs, define seniority for calculating notice.","evidenceIds":["e3"]}],"exceptions":[{"text":"Trial period (art. 127): the first three working days are a trial period during which either party may end the contract without notice or compensation; successive trial periods in the same function under successive student contracts are prohibited (see lk-e53ded3a-6476-4e41-b038-181dc63802c4).","evidenceIds":["e4","e5"]},{"text":"Missing or incomplete writing (art. 126, second and third paragraphs): where there is no writing under art. 123, or the writing lacks the start and end dates of performance, the work schedule or the reference to the applicable schedule in the work rules, the employer is bound by the same conditions as for an open-ended employment contract, so these short notice periods do not apply to the employer; this does not apply where the employer proves that the missing schedule or reference caused the student no harm (see lk-de593022-dac8-4286-97ca-44c8d7b64efb).","evidenceIds":["e6","e7"]},{"text":"Student's termination without notice (art. 126, first paragraph): where there is no writing under arts. 123 and 124, or the required data were not communicated to the social-security collection institution, the student may end the contract at any time without notice and without compensation. The wording carries an amendment footnote with entry into force 'onbepaald'; which version is in force is UNKNOWN.","evidenceIds":["e8","e9"]},{"text":"Incapacity over seven days (art. 129): in case of incapacity for work through illness or accident lasting longer than seven days, the employer may end the contract by paying compensation equal to the wage for the notice period or its remaining part.","evidenceIds":["e10"]},{"text":"Excluded students (art. 122): the King may exclude categories of students from these rules. According to the website of the federal employment service (guidance, checked on 24 December 2026, not archived), the student contract is not open to students who have been bound to the same employer by an employment contract for more than 12 months without interruption, students in evening school or education with a limited curriculum (except in special cases) and students doing unpaid work as an internship in their curriculum. The royal decree of 14 July 1995 on these exclusions is not archived, so its exact conditions are not verified. An excluded student who has an employment contract falls under the ordinary rules: for an open-ended contract the notice periods of art. 37/2 apply (for example eight weeks for the employer from twelve months of seniority; see lk-1a8ff38e-abec-443a-af85-2af7d5816c8f) and not 3 or 7 days.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Engagement of at most one month: employer 3 days, student 1 day; over one month: employer 7 days, student 3 days; not for excluded students (see exceptions).","evidenceIds":["e1","e2","e11"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 130 read with arts. 37, 37/1, 37/4, 120-129 of the archived text.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: exceptions from arts. 126, 127 and 129 added and the condition corrected (art. 37/4, first and second paragraphs, defines seniority; form and start of notice are in arts. 37 and 37/1). The earlier limitation that arts. 37-37/4 were not read is replaced.","LR5 improvement 2026-12-11: termination for urgent reason (art. 35) is not restated here; its application to student contracts follows from art. 121 (the contract is a worker, employee or other employment contract governed by the Act) and is an inference, not a quoted rule of this record.","LR5 improvement 2026-12-11: non-triggering scenario: an employer that ends a student contract within the first three working days does so without notice under art. 127; an employer whose student contract lacks the writing required by art. 123 cannot rely on the 3- or 7-day period.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-de593022-dac8-4286-97ca-44c8d7b64efb

- inputSha256: `98bdd920038a9543670a5024af10dea32d555269f95a03bea42c1edfef1e64e9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-7797da723d6d5eb727650178 (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (cited), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","kind":"deadline","title":"Student contract copy to the designated official within seven days unless the data were declared to social security; consequences of a missing contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"<W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen,","id":"e8"}],"actor":{"text":"Employer of a student.","evidenceIds":["e1"]},"action":{"text":"Sends a copy of the contract and the receipt for the work rules to the official designated by the King within seven days after work starts.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Exempt if the employer communicated the data set by the King under art. 38 of the Act of 26 July 1996 to the social-security collecting institution.","evidenceIds":["e2"]}],"timing":[{"text":"Within seven days after the start of the contract.","evidenceIds":["e1"]}],"quantities":[{"text":"No written contract, or missing start/end dates or working schedule: the employer is bound as under an indefinite contract, unless it proves the missing schedule caused no harm.","evidenceIds":["e4","e5"]},{"text":"Version of the first paragraph of article 126 tied to the social-security declaration: where there is no writing under articles 123 and 124, or the data set by the King were not communicated to the social-security collecting institution, the student may end the contract at any time without notice or indemnity; this version's entry into force is marked 'onbepaald'.","evidenceIds":["e3","e6","e8"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 125 and 126. Which data the King set under art. 38 of the 1996 Act (Dimona) was not read; the archived first paragraph of art. 126 has an undetermined entry into force.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The duty to send the copy of the receipt for the work rules together with the contract is quoted separately (e7).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `5feb926a9699ca30acd47a73ad22829d8d02b256b64e7ff317b80560f4691c7d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), employment-contracts-act-1978-recopy-2026-12/p-af4ca1b32dee560937cf9513 (cited), employment-contracts-act-1978-recopy-2026-12/p-c306b6652645cb47a4c6b43f (cited), employment-contracts-act-1978-recopy-2026-12/p-f95308f099429ce76abbbfe9 (cited), employment-contracts-act-1978-recopy-2026-12/p-5c884887b5315d44bf1efc03 (cited), employment-contracts-act-1978-recopy-2026-12/p-4a9aa5e6674561305fbb1866 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"1° het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5c884887b5315d44bf1efc03","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e25","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e26","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;"},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). Between EUR 16,100 and EUR 32,200 (base amounts; EUR 44,447 and EUR 88,895 from 1 January 2026): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (base amount; EUR 88,895 from 1 January 2026): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. The last amounts in the archived text of the Act itself are EUR 33,221 and EUR 66,441, from 1 January 2016.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16","e25","e26","e27","e28"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity.","evidenceIds":["e6"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 65 (passages p-3658082d… and p-e7e3fe1d…). The FOD WASO page names the non-compete clause of blue-collar and white-collar workers but not the articles; that EUR 44,447 and EUR 88,895 are the indexed amounts of the EUR 16,100 and EUR 32,200 of art. 65 follows from their size and from the single indexation rule of art. 131. The Gazette notice of 13 November 2025 was not checked. Reported by secondary sources, not verified in the archive: a payroll service provider (website checked on 24 December 2026) states EUR 45,692 and EUR 91,384 from 1 January 2027.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record. The rule that the clause has no effect in the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 18 and 112). An earlier wording applied before this date. The indexed amounts have their own yearly start dates (see the first condition)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-dafb0c0057fcedeaa25e0c16 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/12. [1 Wanneer de werkgever in onderling akkoord met de werknemer deze laatste vrijstelt van het verrichten van arbeidsprestaties tijdens de opzeggingstermijn, is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst van het gewest waar hij zijn woonplaats heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-7ea041b52c64f0db64b696be (cited by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/13. [1 Wanneer de werkgever de werknemer ontslaat door middel van een opzeggingstermijn, kan de werkgever aan de werknemer een transitietraject aanbieden of kan de werknemer aan de werkgever vragen om een transitietraject aangeboden te krijgen.
Het in het eerste lid bedoelde transitietraject houdt in dat, in afwijking van het verbod op terbeschikkingstelling van werknemers als bepaald bij artikel 31 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de werknemer tijdens de opzeggingstermijn wordt ter beschikking gesteld aan een andere werkgever-gebruiker door bemiddeling van een uitzendbureau of een gewestelijke openbare dienst voor arbeidsbemiddeling.
De voorwaarden en de duur van de in dit artikel bedoelde terbeschikkingstelling moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de werknemer, de werkgever-gebruiker en het uitzendbureau of de gewestelijke openbare dienst voor arbeidsbemiddeling. Dit geschrift moet worden opgesteld vóór het begin van de terbeschikkingstelling.
Tijdens de periode van terbeschikkingstelling, waarvan de minimumduur door de Koning, bij een in Ministerraad overlegd koninklijk besluit, wordt bepaald, en die maximaal gelijk is aan de te presteren opzeggingstermijn, betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker. De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever.
De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn. Deze opzeggingstermijn wordt vastgesteld volgens artikel 37/2, § 1, van deze wet als de beëindiging uitgaat van de werkgever-gebruiker en volgens artikel 37/2, § 2, van deze wet als de beëindiging uitgaat van de werknemer, en dit op basis van een anciënniteit berekend vanaf het begin van het transitietraject. Indien de werkgever-gebruiker vervroegd een einde stelt aan het transitietraject door middel van een opzeggingstermijn, heeft de werknemer het recht om bij wijze van tegenopzegging met onmiddellijke ingang een einde te maken aan het transitietraject.
De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk, zoals bedoeld bij artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur. Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker in dienst wordt genomen op grond van een arbeidsovereenkomst, wordt voor het berekenen van de opzegtermijn conform artikel 37/2 van deze wet, ook rekening gehouden met de anciënniteit opgebouwd gedurende het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker wordt in dienst genomen op grond van een arbeidsovereenkomst, behoudt de werknemer de anciënniteit die hij heeft opgebouwd op grond van zijn vorige arbeidsovereenkomst, voor wat de toepassing betreft van de bepalingen die betrekking hebben op de loopbaanonderbreking en het tijdskrediet, met inbegrip van de thematische verloven.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-a0593b89c022db1d839e79c7 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 38.§ 1. De werknemer kan de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan, als bedoeld in (de artikelen 28, 1°, 2° en 5°) [2 , 30, § 2, 30bis, 30ter]2 [1 ...]1 en 31. <W 1983-11-29/31, art. 2, 006>
Bij opzegging door de werknemer gegeven vóór of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
§ 2. Onverminderd het bepaalde in § 3 van dit artikel en in artikel 40 van de arbeidswet van 16 maart 1971, kan ook de werkgever in de in § 1 bedoelde gevallen de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan.
Bij opzegging door de werkgever gegeven vóór of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens die schorsing.
(Bij opzegging door de werkgever gegeven vóór of tijdens de periode van acht weken, bedoeld in artikel 39, derde lid, van de arbeidswet van 16 maart 1971, gedurende dewelke de werkneemster haar verlofdagen van postnatale rust opneemt, houdt de opzeggingstermijn op te lopen tijdens de ganse periode van acht weken.) <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 132>
§ 3. [1 ...]1
----------
(1)<W 2013-12-26/08, art. 26, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 9, 104; Inwerkingtreding : 10-11-2022>
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006> § 1. Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :
1° het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt en door de wetgeving betreffende de bezoldiging door een openbare overheid;
2° het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
3° het vakantiegeld;
4° de bezoldiging voor een schoolvakantieperiode, ontvangen door de leerkracht, tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap;
5° de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, [4 met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,]4 met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;
6° [5 de voordelen die worden toegekend aan de werknemer in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, ongeacht de betalingswijze en het tijdstip waarop deze voordelen worden toegekend;]5
[3 7° de vergoeding bedoeld in artikel 19, § 1, vijfde lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]3
De Minister kan na advies van het beheerscomité bepalen :
1° het tijdstip waarop de werkloze de dagen gedekt door vakantiegeld of door de bezoldiging bedoeld in het eerste lid, 3° en 4° moet uitputten alsmede de wijze waarop het aantal dagen dat door deze bezoldiging gedekt is wordt berekend;
2° in welke gevallen en onder welke voorwaarden het voordeel bedoeld in het eerste lid, 6°, niet als loon wordt beschouwd.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding voor morele schade, de vergoeding toegekend ter compensatie van de extra-patrimoniale schade die het gevolg is van een foutief gedrag in hoofde van de gewezen werkgever, en die dus niet in de plaats kan treden van de voordelen toegekend in het kader van een normale ontslagregeling.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering, de vergoeding of het gedeelte van de vergoeding, toegekend ingevolge de uitdiensttreding van een onvrijwillig werkloze, indien de navermelde voorwaarden vervuld zijn :
- de vergoeding werd door de partijen niet als opzeggingsvergoeding aangemerkt;
- de vergoeding of het gedeelte van de vergoeding kan niet in de plaats treden van de voordelen toegekend in het kader van een normale ontslagregeling, aangezien deze laatste voordelen daadwerkelijk werden toegekend.
[4 ...]4
§ 2. Voor de toepassing van artikel 44 wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust.
De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comité van het bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten, krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon.
§ 3. Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit :
1° een mandaat van gemeenteraadslid of een mandaat van provincieraadslid;
```

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
2° een mandaat van lid van een openbaar centrum voor maatschappelijk welzijn;
3° een functie van rechter in sociale zaken;
4° [8 ...]8
5° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
[6 6° een mandaat van lid van het bijzonder comité voor de sociale dienst, krachtens het Vlaams decreet over het lokaal bestuur van 22 december 2017;]6
[7 7° een mandaat als lid van een adviesorgaan in de culturele sectoren aangewezen door de gemeenschappen krachtens de decreten die die sectoren regelen, of een mandaat als lid van de Commissie Kunstenaars ingesteld bij de programmawet (I) van 24 december 2002, tot een totaalbedrag van 1225,32 euro per jaar toegekend voor één of meerdere mandaten.
Het mandaat wordt aangegeven volgens de regels bepaald door de Rijksdienst op het ogenblik van de uitkeringsaanvraag of later, uiterlijk op de laatste dag van de kalendermaand die volgt op deze van de eerste uitoefening van het mandaat in de loop van een maand waarvoor een werkloosheidsuitkering wordt gevraagd.
Het bedrag van 1225,32 euro wordt gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113.]7
[1 § 4. Voor de toepassing van § 1, eerste lid, 5°, wordt de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, met uitzondering van de vergoeding wegens morele schade en de vergoeding toegekend ter aanvulling van de werkloosheidsuitkering, geacht een aantal maanden te dekken dat wordt vastgesteld overeenkomstig deze paragraaf.
[3 De door de werkgever verschuldigde bedragen, in voorkomend geval samengeteld]3, exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie, en exclusief het bedrag dat betrekking heeft op een eindejaarspremie, wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende één maand.
Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op één van de hierna vermelde uitkeringen, indien de arbeidsovereenkomst niet ware beëindigd :
1° een onderbrekingsuitkering ingevolge een vermindering van de arbeidsprestaties, voor zover de vergoeding die aan de werknemer verschuldigd is, niet werd berekend op het loon dat vooraf gaat aan de vermindering;
2° de deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet;
3° [2 de vrijwillig deeltijdse werknemer die gedurende de werkhervatting in toepassing van artikel 104, § 1bis, gerechtigd is op een inkomensgarantie-uitkering;]2
4° de deeltijdse werknemer bedoeld in het koninklijk besluit van 30 juli 1994 betreffende het halftijds brugpensioen.
De proportionering geschiedt door het voormelde resultaat :
1° te vermenigvuldigen met de factor Q, zoals bedoeld in artikel 99, 1°, en te delen door de wekelijkse arbeidsduur die voorafging aan de vermindering, in de hypothese bedoeld in het vorige lid, 1°;
2° te vermenigvuldigen met de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding in de hypotheses bedoeld in het vorige lid, 2° en 4°;
3° te vermenigvuldigen met Q/(S x n/12), in functie van de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding, in de hypotheses bedoeld in het vorige lid, 3°. In dit geval correspondeert "n" met het aantal halve uitkeringen waarop de werknemer gerechtigd is overeenkomstig artikel 103.
De rest van het resultaat van de berekening overeenkomstig de vorige leden wordt omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30, waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid.]1
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-33b326792f1b76db80fec3a9 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 7. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit:
```

### bad-weather-wages-royal-decree-1981 p-6399be20768115fc56b60dc5 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Aanhef
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 27, laatste lid;
Gelet op het eensluidend en eenparig advies van het Paritair Comité voor het bouwbedrijf;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
.....
```

### bad-weather-wages-royal-decree-1981 p-5e650aede119fcc6f98fb07d (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Wijziging(en)
Koninklijk Besluit van 03-05-1999 gepubliceerd op 23-06-1999
Gewijzigde artikelen :
1BIS; 2
```

### employment-contracts-act-1978-recopy-2026-12 p-c33380f4c2490d1594b31bcf (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 26. De door overmacht ontstane gebeurtenissen hebben de beëindiging van de overeenkomst niet tot gevolg wanneer zij slechts tijdelijk de uitvoering van de overeenkomst schorsen.
Het faillissement of het kennelijk onvermogen van de werkgever, evenals de tijdelijke of definitieve sluiting van een onderneming die voortvloeit uit de maatregelen getroffen bij toepassing van de wetgeving op de reglementering betreffende de vrijwaring van het leefmilieu [1 of met toepassing van het Sociaal Strafwetboek]1, zijn op zichzelf geen gevallen van overmacht die een einde maken aan de verplichtingen der partijen.
----------
(1)<W 2010-06-06/06, art. 18, 070; Inwerkingtreding : 07-2011>
```

### employment-contracts-act-1978-recopy-2026-12 p-06ba2f66911e030dbf9f8b2a (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 27.[1 § 1.]1 Recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, heeft de werknemer die (op het ogenblik dat hij zich naar het werk begeeft), geschikt is om te werken en : <W 1978-07-18/33, art. 4, 011>
1° die, zich normaal naar zijn werk begevend, met vertraging of niet op de plaats van het werk aankomt, op voorwaarde dat die vertraging of die afwezigheid te wijten is aan een oorzaak die overkomen is op de weg naar het werk en die onafhankelijk is van zijn wil;
2° die, buiten het geval van staking, wegens een oorzaak die onafhankelijk is van zijn wil, hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten.
(3° die, zo hij niet voldoet aan de voorwaarden om bij volmacht te stemmen, afwezig is van het werk gedurende de tijd die noodzakelijk is om zijn plicht als kiezer op het Belgische grondgebied te vervullen.) <W 1985-07-18/33, art. 4, 011>
De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comité of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken.
[1 § 2. In geval van toepassing van een glijdend rooster zoals bepaald bij artikel 20ter van de arbeidswet van 16 maart 1971, zal het loon dat verschuldigd is op basis van § 1 worden berekend op basis van de gemiddelde dagelijkse arbeidsduur.]1
----------
(1)<W 2017-03-05/03, art. 71, 085; Inwerkingtreding : 01-02-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-f069d740231f0176af28a1b3 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1° de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2° (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2°bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3° (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4° gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, § 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5° gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-901b432773c3a52aa4f4bd95 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-4d64550fdfb3334a704e9c32 (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-f9e7512ff939c03552af734f (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978-recopy-2026-12 p-5ec1a0b5eefe1f42daa5e418 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> § 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comité en algemeen verbindend verklaard door de Koning kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
§ 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
§ 3. Het geschrift moet het volgende bevatten :
1° een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4° het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
§ 4. Het scholingsbeding wordt geacht onbestaande te zijn :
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

### employment-contracts-act-1978-recopy-2026-12 p-40b36279f31fd66a70b8f8a0 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
§ 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
§ 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
§ 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 § 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-935468092eba26ee8973c77b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-d3fd3e69f84d33af01320aa9 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van België, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van België, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-47f88950b4c8709eaa6e7471 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 12. In dezelfde wet wordt een artikel 37/11 ingevoegd, luidende :
"Art. 37/11. In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.".
Afdeling 2. - Wijzigingsbepalingen
```

### unified-status-act-2013-12-26 p-3f64f6b79eb92a3933d93278 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 13. In artikel 22bis, § 6, eerste lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2006, worden de woorden "tijdens de proefperiode" vervangen door de woorden "gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst".
```

### unified-status-act-2013-12-26 p-17be64f789f9aa7b9e503d9c (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 14. In artikel 39, § 1, van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "59, 82, 83, 84 en 115" vervangen door de woorden "37/2, 37/5, 37/6 en 37/11";
2° na het tweede lid worden de volgende twee leden ingevoegd :
"Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.".
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### employment-contracts-act-1978-recopy-2026-12 p-045c7c94a290f9f00d18b0c7 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-3efe4ea3dd606134099805c9 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, § 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1° het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2° het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3° het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4° het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-5460b4850f86f3cada92aa4b (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 3. In de voormelde collectieve arbeidsovereenkomst van Art. 3. Dans la convention collective de travail précitée du 12 juin 2014
12 juni 2014 betreffende diverse arbeidsvoorwaarden wordt na hoofd- relative aux conditions de travail diverses, un nouveau chapitre Vbis est
stuk V (Kosten verbonden aan medische schifting en tachograaf) een inséré après le chapitre V (Frais liés à la sélection médicale et au
nieuw hoofdstuk Vbis ingevoerd dat als volgt luidt : tachygraphe), qui est rédigé comme suit :
″HOOFDSTUK Vbis. — Kosten verbonden aan de opleidingen vakbekwaam- ″CHAPITRE Vbis. — Coûts liés aux formations aptitude professionnelle
heid chauffeurs (code 95) des chauffeurs (code 95)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-6f9764cc80371f7c767812fc (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-0206dbd04986d6b0f2093e0f (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e96b99a6a9c5f01cb2632fb3 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e0b889600dfee82182a9b3c7 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-25050c81814fcd11fbd2fb7b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à la modification de la
wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 convention collective de travail du 12 juin 2014 relative aux conditions
betreffende diverse arbeidsvoorwaarden. de travail diverses.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e7e33f61a660db31b622df1e (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-213e2bf76e10fa93ffd2f6e3 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
33848 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
HOOFDSTUK IV. — Diverse bepalingen CHAPITRE IV. — Dispositions diverses
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-1e12845a83616471d792d1b4 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. De bijzondere aanvullende vorstvergoeding wordt aan de Art. 4. L’indemnité-gel complémentaire spéciale est payée aux ayants
gerechtigden respectievelijk in de loop van de maanden juni 2020 droit respectivement pendant le mois de juin 2020 et de juin 2021 par
en juni 2021 uitbetaald door Constructiv, op basis van de inlichtingen Constructiv, sur la base des renseignements fournis par les organismes
verstrekt door de bij artikel 8 van de statuten van Constructiv beoogde de paiement, visés à l’article 8 des statuts de Constructiv.
uitbetalingsinstellingen.
De vergoeding wordt slechts uitbetaald wanneer ze minimum L’indemnité n’est payée que lorsqu’elle s’élève à minimum 15 EUR.
15 EUR bedraagt. In voorkomend geval wordt ze samen met de Le cas échéant, elle est payée ensemble avec l’indemnité pour l’exercice
vergoeding voor het volgende dienstjaar uitbetaald indien het totaal suivant lorsque le montant total des indemnités s’élève à minimum
van de vergoedingen minimum 15 EUR bedraagt. 15 EUR.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 6. Les frais liés à la sélection et à la surveillance médicale des Art. 6. De kosten die verbonden zijn aan de geneeskundige schifting
conducteurs de véhicules à moteur, tel qu’instauré par l’arrêté royal en het geneeskundig toezicht op de bestuurders van motorvoertuigen,
du 23 mars 1998 (Moniteur belge du 30 avril 1998), sont pris en charge ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch
par l’employeur. Le coût administratif est remboursé par le travailleur Staatsblad van 30 april 1998), worden gedragen door de werkgever. De
s’il quitte volontairement l’entreprise ou est licencié pour motif grave administratieve kost wordt terugbetaald door de werknemer, indien hij
dans l’année d’obtention du permis. de onderneming vrijwillig verlaat of ontslagen wordt omwille van
dringende reden binnen het jaar van het bekomen van het bewijs.
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### employment-contracts-act-1978-recopy-2026-12 p-4193835a7f64c2751dff64d4 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978-recopy-2026-12 p-4d3e2d9035b659d357c9bc1a (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4dd0280a6e1553a5699fcdd1 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, § 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-90c710bf01982876c4d3850a (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-898ee9d36a1d6fc809a54f91 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### employment-contracts-act-1978-recopy-2026-12 p-84cb47c1f964c71563711595 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comités, op voorstel van de Nationale Arbeidsraad, sommige categorieën studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978-recopy-2026-12 p-1479940fe2896f923ad29af6 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978-recopy-2026-12 p-ccf359ce17276a7123e1e7a8 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-827086bae4f59c54e076af18 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 37/2.[1 § 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.]4]2
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
[3 § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
§ 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
```

### employment-contracts-act-1978-recopy-2026-12 p-c6be9f3fdc99b1dfdf3f9dd6 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.]5
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-7797da723d6d5eb727650178 (context by lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
[3 20° de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12° tot 19° bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-af4ca1b32dee560937cf9513 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65.§ 1. Onder concurrentiebeding wordt verstaan het beding waarbij de werkman de verbintenis aangaat bij zijn vertrek uit de onderneming geen soortgelijke activiteiten uit te oefenen, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden bij een concurrerende werkgever, waardoor hij de mogelijkheid heeft de onderneming, die hij heeft verlaten, nadeel te berokkenen door de kennis, die eigen is aan die onderneming en die hij op industrieel of op handelsgebied in die onderneming heeft verworven, voor zichzelf of ten voordele van een concurrerende onderneming aan te wenden.
§ 2. Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald. Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure, mogen de categorieën van functies of de functies worden aangeduid op ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : de bedragen van 16 100 EUR en 32 200 EUR worden bij indexering respectievelijk gebracht op 25.277 EUR) en op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 25.921 EUR en op 51.842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
```

### employment-contracts-act-1978-recopy-2026-12 p-c306b6652645cb47a4c6b43f (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorieën van functies of voor de functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorieën van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in § 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978-recopy-2026-12 p-f95308f099429ce76abbbfe9 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1° het moet betrekking hebben op soortgelijke activiteiten;
2° het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978-recopy-2026-12 p-5c884887b5315d44bf1efc03 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4a9aa5e6674561305fbb1866 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65/1.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

