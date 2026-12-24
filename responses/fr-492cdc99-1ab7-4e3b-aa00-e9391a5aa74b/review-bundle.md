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
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-a75d3fb0-0fbe-41b0-925a-de231cae1166

- inputSha256: `9f794dbdcf98bf0bbad0ea2765b6d19a59773efe5fa1d6cf78c22f4f547ae027`
- dependencyDigests: `{"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b": "6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68"}`
- passages: royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (context), royal-decree-2001-01-25/p-9f3653943dfd66a9d9aa70fe (cited), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (context), royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a75d3fb0-0fbe-41b0-925a-de231cae1166","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 § 4: on a site where one single contractor carries out the works (section V) in an employer's establishment and the principal must ensure coordination under § 2, 3°, the employer in whose establishment the works are carried out cooperates in the coordination and cooperation; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-9f3653943dfd66a9d9aa70fe","quote":"§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-9f3653943dfd66a9d9aa70fe","quote":"gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"<KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The employer in whose establishment the works are carried out.","evidenceIds":["e1"]},"action":{"text":"Cooperate in the coordination and cooperation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e5","e6"]},{"text":"§ 2, 3° applies: the structure is intended for professional, profit-making or commercial use and the works are carried out in an establishment of an employer.","evidenceIds":["e1","e4","e3"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works. This paragraph can therefore concern only an establishment in which the principal does not employ workers.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the establishment employer's duty (§ 4) only, which the original recorded as a condition of the principal's duty; the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e1","e2"],"note":"Atomic successor: the establishment employer's duty under art. 42 § 4."},{"type":"DEPENDS_ON","target":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","evidenceIds":["e1"],"note":"§ 4 applies 'bij de toepassing van § 2, 3°', the principal's duty stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e11"],"note":"Start of the current wording of art. 42 § 2, which since then names profit-making use beside professional and commercial use. An earlier wording applied from 1 May 2001."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac994167-27c1-4535-bf45-ce95bb4e8173

- inputSha256: `82d701da23c31ce840ee9735dd0962ed27c3606cab80ca3e3b416833b9e13037`
- dependencyDigests: `{"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a": "eb6a772fe5414d6c230ec2975a0323f6bae9cd5b62b495dab4309cd9b46dae4d", "lk-38b625cf-1e6e-4292-9345-5716467c54a1": "0512f8fc1e43994e202f97fd1ca03e08768d8e0e2d639dca61b22bd925db27ef"}`
- passages: royal-decree-38-1967/p-480d18105e50960318975559 (context), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (context), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac994167-27c1-4535-bf45-ce95bb4e8173","kind":"exception","title":"Royal decree no. 38 art. 17bis § 2, first and second paragraphs: where there are mitigating circumstances the RSVZ official, or on appeal the labour courts, may set a KBO working-partner or helper fine (§ 1ter or § 1quater) below the EUR 500 minimum, but not below 40 percent of it","jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The RSVZ official referred to in art. 17ter who imposes the fine and, on appeal against that decision, the labour courts; the company or self-employed person fined under § 1ter or § 1quater benefits.","evidenceIds":["e1","e4"]},"action":{"text":"May, where mitigating circumstances exist, impose (official) or reduce (labour courts) the fine below the minimum of § 1ter or § 1quater, without going below 40 percent of that minimum.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Mitigating circumstances are present; the text does not define them.","evidenceIds":["e1","e5"]}],"timing":[{"text":"The first paragraph in this wording was inserted by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024 (Justel note); the labour courts' power in the second paragraph predates it.","evidenceIds":["e3","e7"]}],"quantities":[{"text":"Floor of 40 percent of the minimum; for the EUR 500 minimum of §§ 1ter and 1quater that is EUR 200 (computed, not stated in the text).","evidenceIds":["e3","e6"]}],"limitations":["Source: royal decree no. 38 (royal-decree-38-1967), Justel consolidation with amendments published up to 1 June 2026 (copy dated 9 June 2026), art. 17bis as amended by the Programme Act of 22 December 2023, art. 66; the enacted amending article is also archived (programme-act-2023-12-22 p-094699b71f8780533071e873, same wording). Later amendments after 1 June 2026 were not verified.","The same paragraph applies to the § 1 fines and the § 1quinquies withholding fine, which are outside this record. Its further paragraphs let the official (and on appeal the labour courts) grant full or partial suspension of payment for a five-year probation period, only if no other administrative fine was imposed on the person in the five years before the infringement; that rule is not stated here. Negative scenario: without mitigating circumstances the fine stays within EUR 500 to 4,000.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b (reduction for mitigating circumstances, now also stating the labour courts' power flagged by both blind Opus reviews), and superseding the mitigation exception of the bill-based lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431. The second-paragraph insertion date was not traced in the archived notes."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b","evidenceIds":["e1","e2"],"note":"Atomic successor for the reduction below the minimum of art. 17bis § 2 as it applies to the §§ 1ter and 1quater fines."},{"type":"SUPERSEDES","target":"lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431","evidenceIds":["e2","e3"],"note":"The bill's mitigation clause recorded in the target was enacted unchanged as art. 17bis § 2, first paragraph (Programme Act of 22 December 2023, art. 66, in force 1 July 2024)."},{"type":"EXCEPTION_TO","target":"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a","evidenceIds":["e2","e3"],"note":"Allows the § 1ter fine to be set below its EUR 500 minimum, down to 40 percent of it."},{"type":"EXCEPTION_TO","target":"lk-38b625cf-1e6e-4292-9345-5716467c54a1","evidenceIds":["e2","e3"],"note":"Allows the § 1quater fine to be set below its EUR 500 minimum, down to 40 percent of it."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 17bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a

- inputSha256: `239750da994c0ff1627d51c1369e078ab4f41803f316e02ba401696569db19b8`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-47d32bb0be6942b3ad2b5560 (context), welfare-act-1996/p-a75689f3439282e2db48e93c (cited), welfare-act-1996/p-7539432177eda8ac7b5ef42b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a","kind":"obligation","title":"Employer must determine, on a risk analysis and considering the activity and company size, measures to prevent violence, harassment and unwanted sexual behaviour, including material and organisational measures, reporting procedures, protection of workers in contact with third parties, hierarchical-line duties and worker training (Welfare Act art. 32quater)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"De werkgever bepaalt in toepassing van de algemene preventiebeginselen bedoeld in artikel 5 welke maatregelen moeten getroffen worden om geweld, pesterijen en ongewenst seksueel gedrag op het werk te voorkomen."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"Hij stelt deze preventiemaatregelen vast op grond van een risicoanalyse en rekening houdend met de aard van de activiteiten en de grootte van de onderneming."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"de specifieke maatregelen ter bescherming van de werknemers die bij de uitvoering van hun werk in contact komen met de andere dan de bij artikel 2"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"de voorlichting en de opleiding van de werknemers;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"die worden vastgesteld na akkoord van het comit"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"voor zover ten minste twee derden van de leden-vertegenwoordigers van de personeelsleden binnen het comit"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"<W 2007-01-10/33, art. 5, 015; Inwerkingtreding : 16-06-2007>"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"<W 2014-02-28/21, art. 15, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"en organisatorische maatregelen waardoor geweld, pesterijen en ongewenst seksueel gedrag op het werk, kunnen worden voorkomen;"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"de procedures van toepassing, wanneer er een melding gebeurt van feiten en die inzonderheid betrekking hebben op :"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"in de voorkoming van feiten van geweld, pesterijen en ongewenst seksueel gedrag op het werk;"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"De in het derde lid bedoelde maatregelen worden getroffen, na advies van het comit"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"Indien geen akkoord wordt bereikt vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Set prevention measures on the basis of a risk analysis, including at least: material and organisational measures; procedures for reported facts (reception and advice, access to the prevention adviser and confidential person, fast and impartial intervention, re-employment and support of the persons concerned); specific measures protecting workers who meet third parties at work; duties of the hierarchical line; information and training of workers; information of the Committee.","evidenceIds":["e2","e3","e4","e9","e10","e11"]},"conditions":[{"text":"The measures are taken after the Committee's advice, except the procedures, which need its agreement; without agreement the employer asks the supervising official's advice and may then act with the agreement of at least two thirds of the worker representatives.","evidenceIds":["e5","e6","e12","e13"]}],"timing":[{"text":"Wording of the Act of 10 January 2007 (in force 16 June 2007) as amended by the Act of 28 February 2014 (in force 1 September 2014).","evidenceIds":["e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The Code's register of facts caused by third parties (art. I.3-3) implements the third-party point; see the separate proposition. The two-thirds route is a general rule: its opening words ('Onverminderd de toepassing van de bepalingen tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel') only leave the public-sector union rules intact and do not limit it to public employers.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 32quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22

- inputSha256: `9227a3517a94b0589f998d8e0615326e6b304c7bed05977189eaeaaf76bb28e6`
- dependencyDigests: `{"lk-e6ceefdf-35d3-486c-952b-56b2733a9568": "646b819e0b6d77391c3c3076867792885455bd2f321eea723858f1785143e162"}`
- passages: royal-decree-2001-01-25/p-26bab6f7ae781f263688144a (context), royal-decree-2001-01-25/p-2e1b8eddbbce43ae1fb570d9 (cited), royal-decree-2001-01-25/p-7d2aebdffb36deb7682291fa (cited), royal-decree-2001-01-25/p-3229828eb06091a7070d25c6 (context), royal-decree-2001-01-25/p-8dc5a8e266dad7e6fb41da6b (context), royal-decree-2001-01-25/p-d6b91f0492a224ec7ee81bcd (cited), royal-decree-2001-01-25/p-36c7df92215318a0b2340204 (context), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (context), royal-decree-2001-01-25/p-0f4606835126f87e9d3f74f4 (cited), royal-decree-2001-01-25/p-7092f955a5290a0809fe068b (cited), royal-decree-2001-01-25/p-0e98fc6e754304c9ea7b8e16 (context), royal-decree-2001-01-25/p-471abab28fdb1cc188d0a930 (cited), royal-decree-2001-01-25/p-9f9e4f0e979d8de52f1c6fef (context), royal-decree-2001-01-25/p-b710cc6b390a169c526b72e5 (context), royal-decree-2001-01-25/p-63c7c0348ca4aa4489acd35d (cited), royal-decree-2001-01-25/p-4d9deb5d2b9167ced6f4fabe (context), royal-decree-2001-01-25/p-3d77d0624c7c5b29482aa6be (context), royal-decree-2001-01-25/p-e8766fc70822f688ad426252 (cited), royal-decree-2001-01-25/p-1c89fb9740f93ddd442484ba (context), royal-decree-2001-01-25/p-fe5b462100e76de2a78c8a2f (context), royal-decree-2001-01-25/p-e0d7bb72320a1928f7dde419 (cited), royal-decree-2001-01-25/p-3c00d35ecc1ad58212fc7ae8 (context), royal-decree-2001-01-25/p-1db9f2d29f8d00612443d65f (context), royal-decree-2001-01-25/p-8e8debbd1d1feb4b50acc372 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22","kind":"exception","title":"Royal decree of 25 January 2001 art. 62 (section VII, subsection I: sites of 500 m² or more, art. 55): by derogation from arts. 8 and 19, second paragraph, a person with a diploma of art. 56 § 1 who passed the recognised specific exam or completed a recognised course may assist a coordinator as adjunct under the coordinator's direction and responsibility (level A or first-level holders only assisting coordinators with such proof); after 2, 5 or 10 years as adjunct, by diploma, that experience replaces the art. 56 § 1 experience requirement for acting as design or realisation coordinator, without setting aside the other conditions for coordinators; whether the route also counts on smaller sites through the references to subsection I or to the art. 65ter § 1 persons in arts. 65ter § 1, 65quater § 1 and 65quinquies 1° is a reading, not settled by the text","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"op tijdelijke of mobiele bouwplaatsen een coördinator, onder zijn leiding en zijn verantwoordelijkheid, als adjunct"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"1° houder zijn van één van de diploma's bedoeld in artikel 56, § 1;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"2° geslaagd zijn in het in artikel 58, § 1, 3° bedoeld erkend specifiek examen voor coördinatoren inzake"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"uitsluitend coördinatoren bijstaan die eveneens houder zijn van één van deze bewijzen.)"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"1° twee jaar voor de houders van een in artikel 56, § 1, 1° bedoeld diploma;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"2° vijf jaar voor de houders van een in artikel 56, § 1, 2° bedoeld diploma;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"3° tien jaar voor de houders van een in artikel 56, § 1, 3° bedoeld diploma."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"coördinator-ontwerp of van coördinator-verwezenlijking uitoefenen, afhankelijk van de nuttige beroepservaring"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"§ 2. In afwijking van de bepalingen van artikel 56, § 1, mogen de personen bedoeld in § 1 die een coördinator als"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"oppervlakte gelijk aan of groter dan 500 m2."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"In afwijking van de bepalingen van de artikelen 8, tweede lid en 19, tweede lid, kunnen personen"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-471abab28fdb1cc188d0a930","quote":"Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-63c7c0348ca4aa4489acd35d","quote":"Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-e8766fc70822f688ad426252","quote":"van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"1° hetzij een persoon bedoeld in artikel 65ter, § 1;"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-7092f955a5290a0809fe068b","quote":"<KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8debbd1d1feb4b50acc372","quote":"Het in het eerste lid bedoelde bewijs moet kunnen voorgelegd worden uiterlijk op (31 december 2009)."}],"actor":{"text":"Persons assisting a coordinator as adjunct on sites covered by section VII, subsection I (total area of 500 m² or more, art. 55). Reading, not settled by the text: on smaller sites, art. 65ter § 1 (architect legally required) lets persons meeting the subsection I conditions, certification excepted, act as coordinator, and art. 65quater § 1 (no architect required; art. 26 § 1 works or the art. 26 § 2 size) and art. 65quinquies 1° (no architect required, no art. 26 § 1 works, below the art. 26 § 2 size) refer to the persons of art. 65ter § 1; the § 2 adjunct route to the coordinator function may therefore count on those sites too, while the § 1 adjunct permission itself follows less directly from those articles, which govern who exercises the coordinator function.","evidenceIds":["e1","e10","e11","e12","e13","e17","e18"]},"action":{"text":"By derogation from arts. 8 and 19, second paragraph (under which adjuncts of the design or realisation coordinator are subject to the same provisions as that coordinator), may assist a coordinator as adjunct, under the coordinator's direction and responsibility, if they hold a diploma of art. 56 § 1 and passed the recognised specific exam or completed a recognised supplementary or specific course.","evidenceIds":["e1","e2","e3","e14","e15","e16"]},"conditions":[{"text":"Adjuncts holding level A or first-level proof may only assist coordinators who hold one of those proofs too.","evidenceIds":["e4"]}],"timing":[{"text":"After 2 years (engineer or long-type higher diploma), 5 years (short-type higher technical) or 10 years (upper secondary) as adjunct, the person may act as design or realisation coordinator according to the relevant experience gained. This derogates only from art. 56 § 1 (diploma and experience); the other conditions for acting as coordinator still apply by their own terms, in particular the certification of art. 65 on sites of 500 m² or more (except art. 56 § 2 persons) and the refresher training of art. 65septies (see lk-cbc4dc49-e196-4c10-8347-bb454f255ce8).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned passages p-2e1b8eddbbce43ae1fb570d9 (art. 62 § 1) and p-7d2aebdffb36deb7682291fa (§ 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: no direct feature; noted for completeness of the coordinator qualification rules.","Arts. 58, 65 and 65septies were not re-read for this record; their content is taken from lk-cbc4dc49-e196-4c10-8347-bb454f255ce8 and lk-e6ceefdf-35d3-486c-952b-56b2733a9568. Art. 65sexies is marked repealed in the archived copy; the archived Act of 9 May 2019 (construction-liability-insurance-act-2019) repeals it in art. 21, and its art. 3 makes professional liability insurance compulsory for safety and health coordinators (stated in lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12), one of the other conditions that still apply by its own terms. § 1 (assisting as adjunct) and § 2 (adjunct experience as a route to the coordinator function) are kept in one record because § 2 applies only to the persons of § 1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: stated the scope (subsection I, art. 55; art. 65ter § 1) and that § 2 derogates only from art. 56 § 1, so the other coordinator conditions (art. 65 certification, art. 65septies refresher training) still apply; the title no longer reads as a complete entitlement.","LR5 improvement 2026-12-11: after the final reviews run-lr5-opus-w2-finF2-a and -b, the scope is no longer a closed list: the reach to smaller sites through arts. 65ter § 1, 65quater § 1 and 65quinquies 1° is stated as a reading of the cross-references (arts. 65bis to 65quinquies re-read; subsection II covers sites under 500 m²); the § 1 derogation from arts. 8 and 19, second paragraph, is stated with quotes; an EXCEPTION_TO edge to the art. 56 § 1 record is added; the art. 65sexies limitation now points to the archived Act of 9 May 2019, arts. 3 and 21. No record states arts. 8 and 19 on their own, so no edge is added for them."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-e6ceefdf-35d3-486c-952b-56b2733a9568","evidenceIds":["e9"],"note":"Art. 62 § 2 opens 'In afwijking van de bepalingen van artikel 56, § 1'; the target states the art. 56 § 1 experience-by-diploma requirement."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-04-22","evidenceIds":["e22","e23"],"note":"Start of the words 'de certificatie uitgezonderd en' in Art. 65ter, § 1, the latest part of the wording quoted in this record; the other quoted parts are older. For past periods: the proof of certification under art. 65, which the timing mentions, had to be available by 31 December 2009 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b5294550-851e-4211-a693-d9bac83ce581

- inputSha256: `61bd0faed27458d97d3027d76360615967fc744b4712d2fd63d00a82eec56aef`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (cited), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (cited), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5294550-851e-4211-a693-d9bac83ce581","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 6 a, b, d and e: every scaffold is properly designed, constructed and maintained so it cannot collapse or move accidentally; scaffold platforms, gangways and ladders are built, sized, protected and used so nobody can fall or be hit by falling objects; ladders are strong enough, properly maintained and used correctly where intended; mobile scaffolds are secured against unintended movement; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"6. d. De ladders moeten stevig genoeg zijn en op de juiste wijze worden onderhouden."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"Zij moeten op de juiste wijze worden gebruikt op de plaatsen waarvoor zij bestemd zijn."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"6. e. De verrijdbare steigers moeten worden beveiligd tegen ongewilde verplaatsingen."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e7"]},"action":{"text":"Ensure every scaffold is properly designed, constructed and maintained so that it cannot collapse or move accidentally (6 a); that scaffold platforms, gangways and ladders are constructed, sized, protected and used so that nobody can fall or be hit by falling objects (6 b); that ladders are strong enough, properly maintained and used correctly in the places they are meant for (6 d); and that mobile scaffolds are secured against unintended movement (6 e).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e9"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 6 a, b, d and e (scaffolds and ladders); the scaffold inspection of 6 c is lk-f1031c28-0f84-4790-9b09-c733f4a83f90. The original recorded 6 a and 6 e as conditions of the platform and fall duties; 6 b and 6 d were added. The original keeps its text and history.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1","e6"],"note":"Atomic successor: annex III part B section II item 6 a, b, d and e (scaffolds and ladders)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f

- inputSha256: `4c211e41d0c390b99d130f9973382856ae65cba10589d13d96689bfd501545c8`
- dependencyDigests: `{"lk-0f8744dc-b678-4289-b11b-e8234519240f": "11db0a755ef5158cddca33174e165986529d6b163b261b3d3fc66c32f6b356a8", "lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a": "06764c2e50284114fbe3f14d7b4c52e02e7940b9d75fa63f6ab96bd883807842"}`
- passages: procurement-execution-rules-2013/p-66e17f31946a1222499864b0 (context), procurement-execution-rules-2013/p-9cdc9dec807032cd80a633e6 (cited), procurement-execution-rules-2013/p-2a2150d3c6178e08530b5195 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f","kind":"exception","title":"Public works, bad weather during the acceptance period (royal decree of 14 January 2013, art. 92 § 4, second paragraph): where bad weather prevents recording the state of the work within the fifteen-day period for provisional or final acceptance, the impossibility is recorded in a report after summoning the contractor and the acceptance or refusal report is drawn up within fifteen days after the impossibility ends; the contractor cannot rely on it to avoid offering the work in a good state for acceptance","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"Wanneer ingevolge ongunstige weersomstandigheden de staat van het bouwwerk niet kan worden opgenomen gedurende de voor de voorlopige of voor de definitieve oplevering vastgestelde termijn van vijftien dagen"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"wordt die onmogelijkheid bij proces-verbaal na oproeping van de aannemer vastgesteld, en wordt het proces-verbaal van oplevering of van weigering van oplevering binnen de vijftien dagen na de dag waarop de onmogelijkheid heeft opgehouden te bestaan, opgesteld."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"De aannemer kan die omstandigheden niet inroepen om zich te onttrekken aan de verplichting het bouwwerk in goede staat van oplevering aan te bieden."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority, which records the impossibility and later draws up the acceptance report; the contractor, who is summoned.","evidenceIds":["e20"]},"action":{"text":"Record the weather impossibility in a report after summoning the contractor, and draw up the acceptance or refusal report within fifteen days after the impossibility ends.","evidenceIds":["e8","e20"]},"conditions":[{"text":"Applies only where unfavourable weather prevents recording the state of the work during the fifteen-day period set for provisional or final acceptance.","evidenceIds":["e8"]},{"text":"The contractor cannot invoke these circumstances to escape the obligation to offer the work in a good state for acceptance.","evidenceIds":["e11"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e13","e12"]},{"text":"Derogation (art. 9 § 4): art. 92 is not among the provisions art. 9 §§ 1 to 3 shield from derogation, so the contract documents may derogate from it only in duly justified cases where the special requirements of the contract make it necessary; the list of provisions derogated from is stated at the front of the specifications. For contracts covering the financing, design and execution of works, that first-paragraph limit does not apply, but the list must still be given.","evidenceIds":["e17","e18","e19"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"Acceptance or refusal report within fifteen days after the day the impossibility ceased.","evidenceIds":["e20"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 92 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","The decree does not define unfavourable weather in art. 92; no threshold is stated here. The fifteen-day periods it extends are in lk-0f8744dc-b678-4289-b11b-e8234519240f (provisional) and lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a (final).","For Flie: weather days recorded in Flie are internal records, not the statutory report of impossibility.","LR5 improvement 2026-12-16: split from lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53 (art. 92 §§ 2-4), which two blind Opus final reviews (run-lr5-opus-w10-017c1-fa and -fb, package lp-b178f6e3a90d95c2e3667d5b) found to bundle independently amendable rules with different triggers and actors; this record states the bad-weather extension of the acceptance periods. Scope (arts. 5 and 6), the art. 9 § 4 derogation rule (now with its third-paragraph carve-out for financing, design and execution contracts) and the amendment and transition position are carried over; quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53","evidenceIds":["e8"],"note":"Atomic successor: Public works, bad weather during the acceptance period (royal decree of 14 January 2013, art. 92 § 4, second paragraph)."},{"type":"EXCEPTION_TO","target":"lk-0f8744dc-b678-4289-b11b-e8234519240f","evidenceIds":["e8"],"note":"Extends the fifteen-day period for provisional acceptance."},{"type":"EXCEPTION_TO","target":"lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a","evidenceIds":["e8"],"note":"Extends the fifteen-day period for final acceptance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e25","e26","e21","e22","e23","e24"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 92. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c091fe34-8b56-4425-ba43-e0c627bd164d

- inputSha256: `cd6ba1641530c28f864d9b5de44381568cb5269db28bd9161cc65d4589d27d99`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-6882f87e78dc4abd2e38dfdd (context), procurement-execution-rules-2013/p-e64d48339daf443b37c2d6c3 (cited), procurement-execution-rules-2013/p-f3f26daa404897aa8ffbfea2 (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c091fe34-8b56-4425-ba43-e0c627bd164d","kind":"deadline","title":"Public contracts, approval of the contractor's drawings (royal decree of 14 January 2013, art. 36, second to fourth paragraphs): for the drawings that the contract documents designate for approval, the contracting authority or entity has thirty days from submission to approve or refuse them, and fifteen days to approve resubmitted corrected drawings, as far as the corrections do not result from its own new requirements; any overrun of these periods gives the contractor a proportional extension of the performance period unless the authority proves that the delay actually caused to the contractor is shorter than the overrun","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"De opdrachtdocumenten bepalen nader welke tekeningen door de "},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"Deze beschikt over een termijn van dertig dagen te rekenen vanaf de datum waarop de tekeningen werden voorgelegd om ze goed te keuren of te weigeren."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"die over een termijn van vijftien dagen beschikt om ze goed te keuren, voor zover de gevraagde verbeteringen niet het gevolg zijn van nieuwe eisen vanwege de "},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"Elke overschrijding van de in het tweede en derde lid vermelde termijnen geeft aanleiding tot een evenredige verlenging van de uitvoeringstermijn, tenzij de "},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"het bewijs levert dat de werkelijk ten nadele van de opdrachtnemer veroorzaakte vertraging van kortere duur is dan de overschrijding van de termijn."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"De bovenstaande beschikkingen zijn ook van toepassing op de andere documenten en voorwerpen die de opdrachtnemer opstelt of vervaardigt om de opdracht tot een goed einde te brengen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-e64d48339daf443b37c2d6c3","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority or entity (aanbesteder: a contracting authority, a public undertaking or a person with special or exclusive rights, art. 2, 26°) that approves the contractor's drawings.","evidenceIds":["e2","e7"]},"action":{"text":"Approves or refuses drawings submitted for approval within thirty days, and corrected drawings within fifteen days; an overrun extends the contractor's performance period proportionally.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The drawings are those the contract documents designate for approval by the aanbesteder; the fifteen-day period for corrected drawings applies as far as the requested corrections do not result from new requirements of the aanbesteder.","evidenceIds":["e1","e3"]},{"text":"The same rules apply to other documents and objects that the contractor draws up or makes to complete the contract.","evidenceIds":["e6"]},{"text":"Scope: a public contract whose performance the decree governs, i.e. a contract within titles 2 and 3 of the Public Procurement Act of 17 June 2016 or title 2 of the Defence and Security Act (art. 5, first paragraph), estimated at EUR 30,000 or more (art. 5, second paragraph, without prejudice to art. 6 § 5), and not one of the contracts art. 6 § 1 excludes whatever their value (for example certain negotiated supply contracts, insurance and banking services, social and other specific services of annex III of the Act, contracts for a company auditor).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"No proportional extension, or a shorter one, where the aanbesteder proves that the delay actually caused to the contractor is shorter than the overrun of the period.","evidenceIds":["e4","e5"]},{"text":"The contract documents may derogate from art. 36 only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); for contracts covering financing, design and execution of works together that paragraph does not apply and other derogation rules of art. 9 § 4 govern.","evidenceIds":["e12","e13"]}],"timing":[{"text":"Thirty days from the date the drawings were submitted; fifteen days for resubmitted corrected drawings; the decree entered into force on 1 July 2013.","evidenceIds":["e2","e3","e8"]}],"quantities":[{"text":"The extension of the performance period is proportional to the overrun of the approval period.","evidenceIds":["e4"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Passages: p-e64d48339daf443b37c2d6c3 (art. 36), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-35bfbb6cc2a21ad20599fa07 (art. 9 § 4).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Amendments after 16 September 2024 and force on 16 December 2026 were not verified.","The contractor's duty to prepare drawings at its own cost is in lk-1fa2bbbd-860f-4a95-aac7-b4b9b1feff37; the reproduction ban is in lk-0ad56766-33fe-40e8-a5c9-000774b39f0f. The text does not say when the fifteen-day period starts; resubmission is the natural reading but is not stated. Several quotes stop at the bracketed amendment marker '[1 aanbesteder]1'.","Private works for private clients are outside the decree; the contract documents of a specific contract must be read for the applicable rules.","For Flie: no automatic deadline tracking; a company could note submission dates of drawings itself. Drawings are outside Flie's scope beyond work-order attachments the company chooses to keep.","LR5 improvement 2026-12-16: split from the compound record lk-3f45e2c8-7f0b-4aef-86c2-b22cda5a9aef, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined art. 34 (conformity) with the separate rules of art. 36 (drawings at the contractor's cost, the authority's approval periods and the reproduction ban); this record states only the authority's approval periods under art. 36 and the proportional extension of the performance period. It adds the decree's scope (arts. 5 and 6) and the art. 9 § 4 derogation rule. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3f45e2c8-7f0b-4aef-86c2-b22cda5a9aef","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 36, second to fourth paragraphs (approval periods and extension of the performance period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e18","e19","e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 36. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e

- inputSha256: `044e49e3dc2aa893c31c1565b830d2a357f98ed0340a0f35ad906e61262ecb3b`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-496ab2e056ce6ee00eb8d4e1 (context), procurement-execution-rules-2013/p-af86fce8790174f8a89b647a (cited), procurement-execution-rules-2013/p-9656dc660c20914187b804f8 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e","kind":"obligation","title":"Public works, control by the contracting authority and notification of contract documents (royal decree of 14 January 2013, art. 75 § 1): without prejudice to art. 83 on the works diary, the contracting authority controls the works in particular by issuing service orders or drawing up official reports; service orders, reports and all other acts or documents about the contract are notified to the contractor by registered sending, by an electronic sending that likewise guarantees the exact date of sending, or by a written document whose receipt the contractor acknowledges","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-af86fce8790174f8a89b647a","quote":"oefent de [2 aanbesteder]2 de controle uit op de werken met name door het afleveren van dienstbevelen of het opstellen van processen-verbaal."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-af86fce8790174f8a89b647a","quote":"De dienstbevelen, de processen-verbaal en alle andere akten of documenten betreffende de opdracht worden aan de aannemer betekend, hetzij bij een [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-af86fce8790174f8a89b647a","quote":"Onverminderd de bepalingen van artikel 83 met betrekking tot het dagboek van de werken"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-af86fce8790174f8a89b647a","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority of a public works contract.","evidenceIds":["e1"]},"action":{"text":"Control the works, in particular by issuing service orders or drawing up official reports, and notify service orders, reports and other acts or documents about the contract to the contractor by registered or equivalent dated electronic sending or by a written document whose receipt the contractor acknowledges.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without prejudice to art. 83 on the works diary.","evidenceIds":["e3"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e5","e4"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary.","evidenceIds":["e9"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 75 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), the latter introducing the registered or equivalent electronic sending, as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Explanatory only (Report to the King, p-00f5172e3ae390226685ef6b): service by bailiff is no longer required. The operative text lists the permitted modes.","The contractor's direction of the works and its representative (art. 75 § 2) are stated in lk-2463a1e0-a412-4e70-8804-6de6088639b0. Other articles of the decree refer to this mode of notification; they were not listed here.","For Flie: a public-works site could keep received service orders and reports as documents with their notification date; only the office should manage them, and Flie does not notify documents on the authority's behalf.","LR5 improvement 2026-12-16: split from the compound record lk-dc4eb612-0a54-4662-aa8b-6d16f18bcef9, which two blind Opus initial reviews (run-lr5-opus-w10-017c-a and -b, package lp-017ce9faa8b3b0a3979222b6) found to bundle separate rules with different actors, triggers or consequences; this record states art. 75 § 1 (control by the authority and notification modes). The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dc4eb612-0a54-4662-aa8b-6d16f18bcef9","evidenceIds":["e1"],"note":"Atomic successor: art. 75 § 1 control and notification."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14","e15","e10","e11","e12","e13"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 75. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae

- inputSha256: `9e530746192a82e8def1cb9dfc906ef4e8dcc8ab57a1c554055dc06c8f9eaf14`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-f79552fbb2617c75076d886c (context), procurement-execution-rules-2013/p-a7c18a4eb0bfc0591ba4244d (cited), procurement-execution-rules-2013/p-4c228b1aa10af1b79188eb15 (context), procurement-execution-rules-2013/p-595fd861f69752e3d9d379a7 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (cited), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae","kind":"deadline","title":"Check and payment period in public supply contracts (royal decree of 14 January 2013, art. 127, wording in force from 1 January 2025): the authority checks and pays the amount due to the supplier within thirty days of delivery, provided it holds the regularly drawn-up invoice and other required documents; sixty days for authorities providing health care recognised for that purpose (for supplies linked to that activity); for partial deliveries the period runs from each delivery; the period is suspended for days the supplier exceeds its invoicing period and for days needed to obtain its answer on social or tax debts under joint liability","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"alsook over de andere, eventueel vereiste documenten."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"De in het eerste lid bedoelde behandelingstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de leveringen verbonden aan die specifieke activiteit."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"Indien de levering in verschillende keren plaatsvindt, gaat de behandelingstermijn in op de datum van levering en dit voor elke gedeeltelijke levering."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"De behandelingstermijn wordt geschorst naar rato van het aantal dagen:"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"van overschrijding van de termijn waarover de leverancier beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de leveringslijst of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"dat nodig is om het antwoord van de leverancier te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"indien de datum van ontvangst van de factuur door de aanbesteder niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de levering;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"De aanbesteder verricht het nazicht en de betaling van het aan de leverancier verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de levering, voor zover de aanbesteder over de regelmatig opgemaakte factuur beschikt"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"(1)<KB 2024-08-12/15, art. 10, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"de levering ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de levering."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"Elke andersluidende bepaling wordt voor niet geschreven gehouden."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de behandelingstermijn is in geen geval langer dan zestig dagen;"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-a7c18a4eb0bfc0591ba4244d","quote":"<KB 2024-08-12/15, art. 10, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Contracting authorities of public supply contracts (with the supplier as the party paid).","evidenceIds":["e8"]},"action":{"text":"The authority checks and pays the amount due to the supplier within the processing period of thirty days from delivery, provided it holds the regularly drawn-up invoice and the other documents that may be required.","evidenceIds":["e8","e1"]},"conditions":[{"text":"The period is suspended for the number of days by which the supplier exceeds its invoicing period, where the authority provided for verification on the basis of the delivery list or a separate claim and for invoicing after verification, and for the days needed to receive the supplier's answer where, under joint liability, the authority must ask it about the actual amount of its social or tax debt.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Sixty days for contracts awarded by authorities that provide health care and are specifically recognised for that purpose, only for supplies linked to that activity.","evidenceIds":["e2"]},{"text":"Where the date the authority received the invoice is not established, or the authority receives the invoice before delivery, check and payment take place within thirty days after delivery.","evidenceIds":["e7","e10"]},{"text":"Art. 9 § 2 (wording in force from 1 January 2025): the contract documents may not depart from the art. 127 period, and any contrary clause is deemed unwritten, unless each of the following is met: the documents expressly provide a longer processing period; the departure is objectively justified by the particular nature or features of the contract; the processing period is in no case longer than sixty days; and the extension is not manifestly unfair to the contractor within the meaning of art. 9 § 3.","evidenceIds":["e11","e12","e13","e14","e15","e16","e19"]},{"text":"Art. 9 § 3/1: for contracts awarded by health-care authorities specifically recognised for that purpose, and only for contracts linked to that activity, the contract documents may instead provide a separate verification period of at most thirty days and a separate payment period of sixty days running from the end of verification, provided the authority holds the regularly drawn-up invoice and the other required documents and the documents actually provide a verification procedure.","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"Thirty days from delivery (sixty in the health-care case); for deliveries made in several parts the period runs from the date of each partial delivery.","evidenceIds":["e8","e2","e3"]},{"text":"The wording of art. 127 quoted here is in force from 1 January 2025.","evidenceIds":["e9"]}],"limitations":["Cited passages: p-a7c18a4eb0bfc0591ba4244d (art. 127), p-5c2d4a798845aba6825096cd and p-35bfbb6cc2a21ad20599fa07 (art. 9, §§ 2, 3 and 3/1 and the amendment note).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions); private works for private clients are outside it. The art. 127 period is protected by art. 9 § 2 (see the exceptions): the contract documents can lengthen it only expressly, with objective justification and to at most sixty days, and other departing clauses are deemed unwritten. The contract documents of a specific tender must be read for the applicable rules.","The archived consolidation (text updated to 16 September 2024) already shows the wording of the royal decree of 12 August 2024 with 'Inwerkingtreding : 01-01-2025'; earlier wording was not read.","Construction companies mostly perform works contracts; this supply regime matters only where a company also supplies goods under a public supply contract.","For Flie: Flie does not manage public tenders; this rule matters only where a company performs a public contract and keeps its own records in Flie. Flie stores no contract terms as rules and never claims a contract obligation is met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: split from the compound record lk-db8e4ea4-0155-45b2-ba0a-d8622d7638cb, which an LR5 review (ATOMICITY, MAJOR) found joined independently amendable rules. This successor records art. 127 (check and payment period); art. 116 (delivery period) is in lk-fd178fcc-8c17-4b6b-a9f6-865b06a863e9; art. 118 (place of delivery and delivery list) is in lk-0e816578-c8f7-4ac4-a533-1d15d5fddd92; art. 123 (delay fines) is in lk-bc14e151-affe-4693-95cf-7fc0685a75e5; arts. 128, 130 and 131 (provisional acceptance) is in lk-126770a0-008a-4ff0-81f2-92e86061ff29; art. 133 (release of the bond) is in lk-50b47910-4b7d-4ee9-8c03-9401cca4a703. Quotations and claims come from the original (evidence renumbered); the health-care, partial-delivery, invoice-date and suspension rules, which the original listed as read but not stated, were added from the same passage; the original keeps all its evidence and history.","LR5 improvement 2026-12-11 (run-lr5-opus-i92): review B (EXCEPTIONS, MAJOR): added art. 9 § 2 (no departure from the art. 127 period except an express, objectively justified longer period of at most sixty days that is not manifestly unfair; other clauses deemed unwritten) and § 3/1 (health-care verification and payment periods), quoted from p-5c2d4a798845aba6825096cd with the amendment note from p-35bfbb6cc2a21ad20599fa07, and replaced the generic statement that many provisions may be derogated from under art. 9. Art. 9 § 3 (manifestly unfair clauses on the processing period, interest or recovery costs are deemed unwritten) was read and is referred to only through § 2, 4°. Review B (EVIDENCE, MINOR): the invoice-before-delivery case now has its own quotation."],"relationships":[{"type":"SPLIT_FROM","target":"lk-db8e4ea4-0155-45b2-ba0a-d8622d7638cb","evidenceIds":["e8","e9"],"note":"Atomic successor: art. 127 (check and payment period), which the original stated together with seven other articles of the supply-contract rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 127, Art. 9. An earlier wording may have applied before this date. The transitional rule is unverified: the amending royal decree of 12 August 2024 is not archived. Legal commentary says that the new wording applies to contracts published from 1 January 2025; contracts published earlier may therefore keep the earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9

- inputSha256: `c89998d8dba8bf3f57edba139e0e6b555b4f94017092dfde91446c427565cea3`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-faq-invoice/p-15bee4ef2a912785b70b9baa (cited), rsz-withholding-faq-invoice/p-950a1d0cbbf0d17303d83c3b (cited), rsz-withholding-faq-invoice/p-07125259ff11e2a43ec71a65 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9","kind":"threshold","title":"Social-part limitation certificate from an invoice of EUR 7,143.00 (law: equal to or higher, VAT basis not stated; RSZ FAQ: above, excl. VAT); none for RSVZ part","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw)."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;"},{"id":"e4","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap."},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The principal or contractor that must withhold (law: invites its co-contractor to present the certificate; pays) and the undertaking subject to withholding (requests and presents the certificate).","evidenceIds":["e2","e4","e6","e7"]},"action":{"text":"Law (art. 30bis § 4): where the payer establishes from RSZ's public database that it must withhold on its co-contractor's invoices and the invoice amount reaches the threshold, it invites the co-contractor to present a certificate stating the amount of the debt; if the co-contractor confirms that the debts exceed the withholdings to be made, or does not present the certificate within the month after the request, the payer withholds 35% of the invoice amount and pays it to RSZ. RSZ guidance: the withheld undertaking may request the certificate online and give it to the principal, who at payment pays the amount stated on the certificate with the structured communication.","evidenceIds":["e2","e3","e4","e6","e7","e8","e10"]},"conditions":[{"text":"Law in force (default): invoice amount 'hoger dan of gelijk aan 7 143,00 euro', i.e. EUR 7,143.00 or more; the law states no VAT basis. RSZ FAQ reading: invoice amount above EUR 7,143 excluding VAT. Both readings are recorded in register Q-e694eb3e conflict 25 (company value if built; the law's value is the default, the guidance does not set it).","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"No limitation certificate exists for the withholding for self-employed social debts (RSVZ part): art. 15/1 § 6 of royal decree no. 38 requires the payer to withhold 15% of the amount owed excl. VAT at each payment to a payee listed as having social debts, and the archived art. 15/1 (§§ 1 to 8) has no certificate limiting it, unlike art. 30bis § 4 (law); the RSZ FAQ says the same (guidance).","evidenceIds":["e11","e5"]}],"timing":[{"text":"If the co-contractor does not present the certificate within the month after the request, 35% of the invoice amount is withheld (law).","evidenceIds":["e8"]}],"quantities":[{"text":"Law: EUR 7,143.00 or more, VAT basis not stated; the King may adjust the amount. RSZ FAQ: more than EUR 7,143 excl. VAT (conflict 25).","evidenceIds":["e1","e7","e9"]},{"text":"35% of the invoice amount where the co-contractor confirms higher debts or presents no certificate within the month (law).","evidenceIds":["e8"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The law says 'hoger dan of gelijk aan 7 143,00 euro' without stating VAT treatment, while this FAQ says strictly above and excl. VAT; register Q-e694eb3e conflict 25 records both readings, with the law as the default and the company's value if built (see the LR5 note below).","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the condition and quantity no longer state the RSZ FAQ boundary ('hoger dan 7143 euro (excl. btw)') as the rule. The law in force, art. 30bis § 4 of the Act of 27 June 1969 (e7), reads 'hoger dan of gelijk aan 7 143,00 euro' and states no VAT basis; it is the default under D-047877e9 and both readings are shown (Q-e694eb3e conflict 25). Added the law's flow: the payer, having established from RSZ's database that it must withhold, invites the co-contractor to present the certificate, and withholds 35% of the invoice if higher debts are confirmed or no certificate comes within the month (e6, e8, e10). The earlier note asking to resolve the difference is answered by conflict 25: the company sets the value if built.","LR5 improvement 2026-12-11 (review of package lp-c8c004d0689797e7702721b1): the stale 'resolve before any rule' note now points to Q-e694eb3e conflict 25, which answers it. The RSVZ exception now cites the law, art. 15/1 § 6 of royal decree no. 38 (e11), instead of the RSZ FAQ alone; the archived art. 15/1 (§§ 1 to 8) contains no limitation certificate. Register row 25 cites only Recovery Code art. 55 for the law side; adding art. 30bis § 4 there is for the register owner."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e14","e12","e13"],"note":"Start of art. 15/1 of royal decree no. 38, the latest quoted part of the law. The EUR 7,143 rule in art. 30bis § 4 is older; the archive shows no amendment marker on its quoted parts. The change of art. 15/1 on 11 June 2026 (marker 2) does not touch the quoted words of § 6: there it changes only the reference to the public database."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e

- inputSha256: `a2e26f632f20e552be8e7911f26bf83c8ab1fadeb1885de42230288761177ad7`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-02f587b72371cba856ebadbf (cited), procurement-execution-rules-2013/p-0f7eb757a5509d7280571874 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e","kind":"obligation","title":"Public contracts, leading official (royal decree of 14 January 2013, art. 11): the contracting authority or entity designates the leading official (leidend ambtenaar: the official or other person in charge of directing and checking performance) in writing at the latest when the contract is concluded, which may already be done in the contract documents; it notifies the contractor of any limits on an own official's powers, or of the scope of the mandate of an external person, unless the contract documents already state them; it may replace the leading official during performance, in writing","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"De leidende ambtenaar wordt door de aanbesteder schriftelijk aangeduid uiterlijk bij de sluiting van de opdracht. Deze aanduiding mag reeds geschieden in de opdrachtdocumenten."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"wordt elke eventuele beperking van zijn bevoegdheden aan de opdrachtnemer betekend, tenzij dit in de opdrachtdocumenten is gebeurd."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"wordt de draagwijdte van zijn eventueel mandaat betekend aan de opdrachtnemer, tenzij dit in de opdrachtdocumenten is gebeurd."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"De leidende ambtenaar mag worden vervangen in de loop van de uitvoering van de opdracht. Deze vervanging moet op schriftelijke wijze geschieden."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"KB 2017-06-22/01, art. 11, 004; Inwerkingtreding : 30-06-2017"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"Indien de leiding van en de controle op de uitvoering worden toevertrouwd aan een persoon buiten de "},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-02f587b72371cba856ebadbf","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority or entity (aanbesteder: a contracting authority, a public undertaking or a person with special or exclusive rights, art. 2, 26°).","evidenceIds":["e1","e8"]},"action":{"text":"Designates the leading official in writing; notifies the contractor of limits on an own official's powers or of the scope of an external person's mandate unless the contract documents state them; replaces the leading official only in writing.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The leading official is the official or any person in charge of directing and checking the performance of the contract (art. 2, 7°); where that is a person outside the aanbesteder, the scope of the mandate is notified instead of limits on powers.","evidenceIds":["e6","e7","e3"]},{"text":"Scope: a public contract whose performance the decree governs, i.e. a contract within titles 2 and 3 of the Public Procurement Act of 17 June 2016 or title 2 of the Defence and Security Act (art. 5, first paragraph), estimated at EUR 30,000 or more (art. 5, second paragraph, without prejudice to art. 6 § 5), and not one of the contracts art. 6 § 1 excludes whatever their value (for example certain negotiated supply contracts, insurance and banking services, social and other specific services of annex III of the Act, contracts for a company auditor).","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"No separate notification is needed where the contract documents already state the limits on the official's powers or the scope of the external person's mandate.","evidenceIds":["e2","e3"]},{"text":"The contract documents may derogate from art. 11 only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); for contracts covering financing, design and execution of works together that paragraph does not apply and other derogation rules of art. 9 § 4 govern.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Designation at the latest at the conclusion of the contract (it may already be made in the contract documents); replacement during performance, in writing. The first and fourth paragraphs were replaced or inserted by the royal decree of 22 June 2017, art. 11, in force 30 June 2017 according to the Justel annotation; the decree entered into force on 1 July 2013.","evidenceIds":["e1","e4","e5","e9"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Passages: p-02f587b72371cba856ebadbf (art. 11), p-845bc1b8d414d430e5ebe823 (art. 2, 7°), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-35bfbb6cc2a21ad20599fa07 (art. 9 § 4).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Amendments after 16 September 2024 and force on 16 December 2026 were not verified.","The text does not state a sanction for a missing designation. Supervision and the contractor's duty to give information and facilities (art. 39) are the separate record lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736. Quotes stop at the bracketed amendment marker '[1 aanbesteder]1' where it occurs.","Private works for private clients are outside the decree; the contract documents of a specific contract must be read for the applicable rules.","For Flie: an office user could record the authority's leading official as a site contact; Flie does not check the designation.","LR5 improvement 2026-12-16: split from the compound record lk-b49a7243-381b-4893-a43b-523055cc0a17, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined art. 11 (designation of the leading official) and art. 39 (supervision and the contractor's duty to cooperate), rules with different actors and consequences; this record states only art. 11, including that the designation may already be made in the contract documents. It adds the decree's scope (arts. 5 and 6) and the art. 9 § 4 derogation rule. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b49a7243-381b-4893-a43b-523055cc0a17","evidenceIds":["e1","e4"],"note":"Atomic successor: art. 11 (designation and replacement of the leading official)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e19","e20","e15","e16","e17","e18"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 11. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d

- inputSha256: `a0620ac3ad11dad2ad148f08f228f60fc3c4804399f7a8f0838345f4a5634362`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-57dd32c82ed377bc09aa8948 (context), welfare-act-1996/p-36c57e24d53232c2e5a06e3f (cited), welfare-act-1996/p-4488061399b91062782ce324 (cited), welfare-act-1996/p-bf0c3515befbaf1c2ba7af1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d","kind":"prohibition","title":"Employer may not end the employment or take adverse measures for reasons linked to a formal psychosocial request, complaint, legal action or testimony about violence or harassment; reinstatement may be asked by registered letter within 30 days, and otherwise six months' gross pay or proven damage is due (Welfare Act art. 32terdecies)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"De werkgever mag noch de arbeidsverhouding van de werknemer bedoeld in paragraaf 1/1"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"om redenen die verband houden met de indiening of de inhoud van het verzoek tot formele psychosociale interventie voor feiten van geweld of pesterijen op het werk, de klacht, de rechtsvordering of de getuigenverklaring."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"binnen twaalf maanden"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"behalve wanneer het gaat om een preventiemaatregel die, overeenkomstig artikel 32/2"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De bescherming bedoeld in dit artikel geldt niet in geval van misbruik van de procedures."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"Deze werknemers genieten de bescherming van de wetgeving betreffende de strijd tegen discriminatie."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"Het verzoek moet met een aangetekende brief gebeuren binnen dertig dagen volgend op de datum van de kennisgeving van de opzegging"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De werkgever moet zich binnen dertig dagen volgend op de kennisgeving van de brief over het verzoek uitspreken."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"<W 2023-04-07/29, art. 14, 045; Inwerkingtreding : 01-06-2023>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"hetzij een forfaitair bedrag dat overeenstemt met het brutoloon voor zes maanden, hetzij aan de werkelijk door de werknemer geleden schade."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De schadevergoeding bedoeld in paragraaf 4 kan worden gecumuleerd met de schadevergoeding bedoeld in artikel 32decies"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"bedoelde redenen en rechtvaardiging berust bij de werkgever"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"en dit tot drie maanden"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"en voor zover deze een proportioneel en redelijk karakter heeft."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De bescherming van dit artikel is niet van toepassing op de werknemers die de stappen ondernemen bedoeld in paragaaf 1/1 voor feiten van geweld of pesterijen op het werk die verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, of ongewenst seksueel gedrag op het werk."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"of de werknemersorganisatie waarbij hij is aangesloten, verzoeken hem opnieuw in de onderneming of de instelling op te nemen"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"moet het wegens ontslag of wijziging van de arbeidsvoorwaarden gederfde loon betalen alsmede de werkgevers- en werknemersbijdragen op dat loon storten."},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"en de rechter geoordeeld heeft dat het ontslag of de eenzijdige wijziging van de arbeidsvoorwaarden indruist tegen de bepalingen van"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"bedoelde verzoek niet heeft ingediend en de rechter geoordeeld heeft dat het ontslag of [1 de door de werkgever getroffen maatregel]1 indruist tegen de bepalingen van"}],"actor":{"text":"The employer of a protected worker.","evidenceIds":["e1"]},"action":{"text":"Not terminate the employment relationship, and not take any adverse measure during or after it, for reasons connected with the filing or content of a formal psychosocial intervention request for violence or harassment, a complaint, a legal action or a testimony.","evidenceIds":["e2"]},"conditions":[{"text":"The employer bears the burden of proving other reasons when the termination or measure occurs within twelve months after it knew or could know of the request, complaint or testimony, or after a legal action until three months after the judgment became final.","evidenceIds":["e3","e12","e13"]},{"text":"The indemnity is due only where the court has held that the dismissal, unilateral change or measure breaches § 1, and the worker either was not reinstated after asking or did not ask for reinstatement.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"A proportionate and reasonable prevention measure under art. 32/2, § 4 is allowed during the relationship; the protection does not apply in case of abuse of procedures; facts linked to a discrimination ground or unwanted sexual behaviour are protected by anti-discrimination law instead.","evidenceIds":["e4","e5","e6","e14","e15"]}],"timing":[{"text":"The worker (or union) asks reinstatement by registered letter within thirty days of notice of dismissal, termination or unilateral change; the employer answers within thirty days of the letter's notification and, if it reinstates, pays the lost wages and contributions.","evidenceIds":["e7","e8","e16","e17"]},{"text":"§§ 6 to 8 were added by the Act of 7 April 2023, in force 1 June 2023.","evidenceIds":["e9"]}],"quantities":[{"text":"Indemnity, at the worker's choice: six months' gross pay or the damage actually suffered (to be proven); cumulable with the damages of art. 32decies, § 1/1.","evidenceIds":["e10","e11"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","§§ 1 to 3 are in passage p-36c57e24d53232c2e5a06e3f, read as context. Under art. 32terdecies/1 the prevention adviser tells the employer when a worker is protected, so an HR record of the protection period may be needed; Flie should not store the underlying request.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 32terdecies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1

- inputSha256: `dc7ce9f3653c55072970aed520eb1e635a4213d1048697830a82dfb8c78bc4d5`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (context), procurement-execution-rules-2013/p-250313752ad50898308f827e (cited), procurement-execution-rules-2013/p-5b0d549d9254dd0a6e03fb17 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1","kind":"prohibition","title":"Public contracts, three-year exclusion of a defaulting contractor (royal decree of 14 January 2013, art. 48): the contracting authority may exclude a defaulting contractor from its contracts for three years, in particular for a significant or persistent failure to perform an essential requirement during the execution of the contract or for breach of art. 5 § 1, second paragraph, of the Act (or art. 10 of the Defence and Security Act), after hearing the contractor and notifying a reasoned decision that refers to this article","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-250313752ad50898308f827e","quote":"voor een periode van drie jaar van deelname aan haar opdrachten worden uitgesloten, meer bepaald wanneer hij blijk heeft gegeven van een aanzienlijke of voortdurende tekortkoming bij de toepassing van een wezenlijk voorschrift"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-250313752ad50898308f827e","quote":"De betrokkene wordt vooraf gehoord om zich te verdedigen en de gemotiveerde beslissing wordt hem betekend."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-250313752ad50898308f827e","quote":"dan wel wanneer de opdrachtnemer de bepalingen van artikel 5,"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-250313752ad50898308f827e","quote":"In de schorsingsbeslissing moet verwezen worden naar het onderhavig artikel."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-250313752ad50898308f827e","quote":"De periode van uitsluiting bedraagt drie jaar. Voor de berekening van de termijn van drie jaar is artikel 69, tweede lid, van de wet van toepassing."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-250313752ad50898308f827e","quote":"<KB 2017-06-22/01, art. 26, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"2° [4 ...]4"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority, towards a defaulting contractor.","evidenceIds":["e1"]},"action":{"text":"May exclude the defaulting contractor from participating in its contracts for three years.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Grounds: in particular a significant or persistent failure to perform an essential requirement during the execution of the contract, or breach of art. 5 § 1, second paragraph, of the Act or of art. 10 of the Defence and Security Act.","evidenceIds":["e1","e3"]},{"text":"Procedure: the contractor is heard beforehand to defend itself, and the reasoned decision is notified to it; the decision must refer to this article.","evidenceIds":["e2","e4"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e7","e6"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary, and, as it is among arts. 44 to 61, the derogation must be expressly reasoned in the specifications, failing which it is deemed unwritten (except in an agreement signed by the parties).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"The exclusion lasts three years, computed under art. 69, second paragraph, of the Act.","evidenceIds":["e5"]}],"quantities":[{"text":"Exclusion: three years.","evidenceIds":["e5"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 48 was replaced by the royal decree of 22 June 2017, art. 26 (in force 30 June 2017). The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Read but not stated as claims: the exclusion applies without prejudice to corrective measures under art. 70 of the Act, to the other sanctions of the decree and to the sanctions of art. 19 of the Contractor Recognition Act of 20 March 1991, and counts as a comparable sanction under art. 69, second paragraph, 7°, of the Act. Arts. 69 and 70 of the Act of 17 June 2016 were not re-read for this record. The prior hearing and reasoned decision, which the original listed as an exception, are conditions here.","Related successors of the same split: ex officio measures lk-12c96671-48db-48f3-9dea-2a9b8a22c657, exclusion lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1, refund of delay fines lk-6218cd8e-aed6-48ef-94db-2efd92a59b11.","For Flie: no behaviour; Flie does not manage public tenders or exclusions.","LR5 improvement 2026-12-16: split from the compound record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb, which two blind Opus initial reviews (run-lr5-opus-w10-017c-a and -b, package lp-017ce9faa8b3b0a3979222b6) found to bundle separate rules with different actors, triggers or consequences; this record states the three-year exclusion of art. 48, with the hearing and reasoned decision as conditions. The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb","evidenceIds":["e1"],"note":"Atomic successor: art. 48 exclusion."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e17","e18","e19","e13","e14","e15","e16"],"note":"Start of the rule as this record states it. The quoted text of art. 9 § 4 dates from 30 June 2017 (Justel marker 3); since 28 April 2018, when point 2° was deleted (marker 4), an agreement signed by the parties is the only listed case in which a missing justification does not void the derogation. The archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 48. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 28 April 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11

- inputSha256: `4e315cde16e28ee1c3196c04a93f2ebbe9943796d9e1e17b91d35a9eea50ddf8`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (cited), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (cited), royal-decree-2001-01-25/p-026431281fa996001641d1cb (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 9: installations, machines and equipment, including powered or non-powered hand tools, are properly designed and constructed with regard to ergonomics, kept in good repair, used only for the work they were designed for and operated by specially trained workers; pressure installations and equipment are regularly examined, tested and checked under the rules in force; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"9. a. Installaties, machines en uitrustingen, met inbegrip van al dan niet gemotoriseerde handwerktuigen,"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"2° in een goede staat van onderhoud zijn;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"3° uitsluitend worden gebruikt voor werkzaamheden waarvoor zij zijn ontworpen;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"4° worden bediend door werknemers die hiervoor speciaal zijn opgeleid."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"9. b. Installaties en toestellen onder druk moeten, overeenkomstig de vigerende wetsvoorschriften, regelmatig"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"worden nagekeken en aan tests en controles worden onderworpen."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e8"]},"action":{"text":"Ensure installations, machines and equipment, including powered or non-powered hand tools, are properly designed and constructed, taking ergonomic principles into account as far as possible, kept in good repair, used only for the work they were designed for and operated by workers specially trained for it (9 a); and that pressure installations and equipment are regularly examined, tested and checked in accordance with the rules in force (9 b).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e10"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-4224cb67-7f34-433c-818a-c6641a561c62, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 9 (installations, machines and equipment) only, which the original recorded as a condition of the lifting-appliance duty; items 9 a 1° and 2° were added. The original keeps its text and history.","The examination intervals and the 'rules in force' referred to in 9 b are set elsewhere and were not read here. Codex book IV on work equipment (for example lk-f6653f1d-29de-428d-b31f-56057c575e06 on checks of work equipment) was not compared item by item; whether it holds specific or stricter provisions displacing this item under art. 50 is not determined here.","For Flie: an inspection due date per machine or pressure installation could be kept as the company's own data; Flie must not mark equipment safe or block work on it.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4224cb67-7f34-433c-818a-c6641a561c62","evidenceIds":["e4","e5","e6"],"note":"Atomic successor: annex III part B section II item 9 (installations, machines and equipment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eb601678-d742-4ee6-b884-3bcf25dc8a11

- inputSha256: `d541834475a4ff8bc95bac1caa53cd4c235156f81e6cfd1c254c182005e25537`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-c102da4addf8965aeeecc3d4 (context), royal-decree-2001-01-25/p-8223994ab218d6a347a74ffe (cited), royal-decree-2001-01-25/p-82e001d2f840f07d46047a4c (cited), royal-decree-2001-01-25/p-0b47b8d2936ffbaf6b226cc4 (context), royal-decree-2001-01-25/p-5276170001d49793ec39ac4d (cited), royal-decree-2001-01-25/p-2508d05341e3fad7107fc743 (cited), royal-decree-2001-01-25/p-f11a9dd4aa60c311d85790ad (context), royal-decree-2001-01-25/p-fda5297d4e5befc15e6e61c9 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb601678-d742-4ee6-b884-3bcf25dc8a11","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 4sexies and 11: the design coordinator draws up the safety and health plan with the design choices and the critical phases for the realisation coordinator's presence, adapts it to design changes, passes relevant parts to the parties, in section II (art. 4sexies, 4°) has them warned in writing of breaches of the general prevention principles, advises the principals on whether bidders' documents match the plan, keeps the post-intervention file (and in section III the coordination journal) and hands them over","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"1° hij stelt het veiligheids- en gezondheidsplan op en neemt er de keuzen, bedoeld in artikel 17 van de wet in op,"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"4° hij zorgt ervoor dat de betrokkenen schriftelijk in kennis worden gesteld van hun eventuele gedragingen,"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"5° hij adviseert de opdrachtgevers inzake de overeenstemming van het document gevoegd bij de offertes,"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"6° hij opent het postinterventiedossier, houdt het bij en vult het aan;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"7° hij draagt het veiligheids- en gezondheidsplan, het eventuele coördinatiedagboek en het"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"5° hij opent het coördinatiedagboek en postinterventiedossier, houdt ze bij en vult ze aan (...); <KB 2005-01-"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"aan de (opdrachtgevers) en stelt die overdracht en het einde van het ontwerp van bouwwerk vast in het"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-82e001d2f840f07d46047a4c","quote":"coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 4sexies, 7°."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-2508d05341e3fad7107fc743","quote":"Art. 12. De opdracht van de coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 11, 6°."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"<KB 2005-01-\n19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Design coordinator (section II: art. 4sexies; section III: art. 11), in addition to the tasks of Welfare Act art. 18.","evidenceIds":["e1","e7"]},"action":{"text":"Draws up the safety and health plan with the choices of Welfare Act art. 17 and the critical phases where the realisation coordinator must at least be on site; adapts the plan to every design change; passes the relevant parts to the intervening parties.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Section II only (art. 4sexies, 4°): ensures the persons concerned are notified in writing of conduct, acts, choices or omissions contrary to the general prevention principles, and may use a coordination journal for that; the task list of art. 11 (section III) has no matching item.","evidenceIds":["e3"]},{"text":"Advises the principals whether the document bidders attach under art. 30 matches the plan and notifies them of mismatches.","evidenceIds":["e4"]},{"text":"Opens, keeps and completes the post-intervention file, and in section III also the coordination journal.","evidenceIds":["e5","e7"]}],"timing":[{"text":"At the end of the design, hands the plan, the (possible) coordination journal and the post-intervention file to the principals and records that handover and the end of the design in writing (section III: in the journal and a separate document); the assignment ends with that handover (arts. 4septies and 12).","evidenceIds":["e6","e8","e10","e11"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passages p-8223994ab218d6a347a74ffe (art. 4sexies) and p-5276170001d49793ec39ac4d (art. 11).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Welfare Act arts. 17 and 18 were not read for this proposition.","For Flie: relevant when a company bids with a document under art. 30 or receives plan extracts; Flie could store the received plan elements per site.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4sexies, Art. 11, Art. 4septies, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1031c28-0f84-4790-9b09-c733f4a83f90

- inputSha256: `436788f7228cf37184a7dd9aede1bbf4332c595809062b859f674b3b860ea775`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (cited), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1031c28-0f84-4790-9b09-c733f4a83f90","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 6 c: scaffolds are inspected by a competent person before they are put into use, then at regular intervals, and after every alteration, period of non-use, exposure to weather or earth tremors, or other circumstance that may have affected their strength or stability; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"6. c. De steigers moeten door een bevoegd persoon worden geïnspecteerd :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"1° voor hun ingebruikname;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"2° daarna, op gezette tijden;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"3° na iedere wijziging, periode van niet-gebruiken, blootstelling aan weer en wind of aardschokken, of andere"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"omstandigheden waardoor de stevigheid of stabiliteit ervan mogelijk is aangetast."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e6"]},"action":{"text":"Have scaffolds inspected by a competent person.","evidenceIds":["e1"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e8"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Before they are put into use; then at regular intervals; and after every alteration, period of non-use, exposure to weather or earth tremors, or other circumstance by which their strength or stability may have been affected.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the scaffold inspection of item 6 c as its own duty; the original recorded it as the timing of the platform and fall duties. The original keeps its text and history.","Item 6 c sets no interval for 'op gezette tijden' and no record-keeping; who is a competent person is not defined in this item. Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","For Flie: a scaffold inspection log per site (date, inspector, result, photo) is a plausible optional office feature; Flie must not mark a scaffold safe or block work on the log.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: annex III part B section II item 6 c (scaffold inspection)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ff637aee-3ad8-476d-a9ab-9a83a9f50767

- inputSha256: `3a470166b316fe04a8b9b681a4d203ca40d0d7c0936f49bd6bcc5aa96ad5fff0`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-1fc47cc36463a75d533e057b (context), vat-royal-decree-1-1992/p-5e08b9ea55f5adc7cfaef049 (cited), vat-royal-decree-1-1992/p-e39cd1aed43e66e3c8a10327 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff637aee-3ad8-476d-a9ab-9a83a9f50767","kind":"obligation","title":"Royal decree no. 1 on VAT art. 30: where the VAT identification number must be communicated under VAT Code art. 53quater, it must appear on all contracts, invoices, order forms, delivery notes and other documents relating to the person's economic activity; members of a VAT unit state only their sub-VAT number","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-5e08b9ea55f5adc7cfaef049","quote":"Voor zover het BTW-identificatienummer krachtens artikel 53quater van het Wetboek dient te worden medegedeeld, moet dit nummer worden vermeld op alle contracten, facturen, bestelbons, verzendingsnota's en andere stukken met betrekking tot de economische activiteit van de betrokken persoon."},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-5e08b9ea55f5adc7cfaef049","quote":"enkel het sub-BTW-identificatienummer vermelden"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-5e08b9ea55f5adc7cfaef049","quote":"<KB 2009-12-09/10, art. 8, 027; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"A person that must communicate its VAT identification number under VAT Code art. 53quater.","evidenceIds":["e1"]},"action":{"text":"States its VAT identification number on all contracts, invoices, order forms, delivery notes and other documents of its economic activity.","evidenceIds":["e1"]},"exceptions":[{"text":"Members of a VAT unit may state only the sub-VAT number assigned to them.","evidenceIds":["e2"]}],"limitations":["Research package rq-8436aa14e57efb99b27c7238e023dbe0. Assigned passages cited: p-5e08b9ea55f5adc7cfaef049.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","VAT Code art. 53quater (when the number must be communicated) was not read in this batch.","For Flie: quotes, work orders, delivery notes and invoices that Flie generates for customers should carry the company's VAT number from its settings. This is a low-risk default; the company enters its own number.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the only amendment footnote of Art. 30 is that of the royal decree of 9 December 2009 (art. 8). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2001-01-25 p-29476fafd3f85bfec811bf57 (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 3. De aannemer is ertoe gehouden :
1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan
die werken;
2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°.
```

### royal-decree-2001-01-25 p-9f3653943dfd66a9d9aa70fe (cited by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe
gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking.
```

### royal-decree-2001-01-25 p-4b469f829a0567f0f3901665 (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 43. § 1. (Een postinterventiedossier wordt opgesteld overeenkomstig de bepalingen van artikel 36.) <KB
2005-01-19/31, art. 34, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-b27006bf5fe25ee48ff5b273 (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 42. § 1. Bij de toepassing van (de artikelen 4octies of 13) is de opdrachtgever ertoe gehouden een
exemplaar van het veiligheids- en gezondheidsplan aan de aannemer over te maken. <KB 2005-01-19/31, art.
33, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-6b45302ac7ae0b5313aa89e7 (cited by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de
opdrachtgever ertoe gehouden : <KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>
1° bij de toepassing van (de artikelen 4octies of 13), de bepalingen van het veiligheids- en gezondheidsplan die
op hem, in de hoedanigheid van opdrachtgever, van toepassing zijn, na te leven; <KB 2005-01-19/31, art. 33,
004; Inwerkingtreding : 27-01-2005>
2° erover te waken dat de aannemer de nodige informatie ontvangt met betrekking tot de risico's inzake het
welzijn van de betrokken personen op de plaats waar de werken worden uitgevoerd;
3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten
op de plaats van uitvoering van de werken worden gecoördineerd en dat met de aannemer wordt samengewerkt
bij de uitvoering van de maatregelen inzake veiligheid en gezondheid van de personen betrokken bij het uitvoeren
van de werken;
4° in de andere dan de onder 3° bedoelde gevallen, de activiteiten op de plaats van uitvoering van de werken te
coördineren en met de aannemer samen te werken bij de uitvoering van de maatregelen inzake veiligheid en
gezondheid van de personen betrokken bij het uitvoeren van de werken.
Pagina 14 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-a2bab809481e2feeaeecc42e (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 40. De coördinator-verwezenlijking zit de coördinatiestructuur voor.
Hij roept ze samen op eigen initiatief of op het gemotiveerd verzoek van een lid of van de met het toezicht
belaste ambtenaar.
Afdeling V. - Bouwplaatsen waar de werken door één enkele aannemer worden uitgevoerd.
```

### royal-decree-2001-01-25 p-a7ed52e1eba652d83769d8a4 (cited by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de
werken worden uitgevoerd door één enkele aannemer.
```

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 2. Dit besluit is niet van toepassing op :
1° de boor- en winningswerkzaamheden in de winningsindustrieën;
2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties
en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken
Pagina 3 van 37 Copyright Belgisch S taatsblad 18-04-2023
die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;
3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de
opdrachtgever werknemers tewerkstelt.
De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°.
```

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 3. Voor de toepassing van dit besluit, wordt verstaan onder :
1° "wet" : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk;
2° "tussenkomende partij" : elke persoon bedoeld in artikel 14 van de wet, met uitzondering van de
werknemers;
3° "coördinator-ontwerp" : "coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het
ontwerp van het bouwwerk", bedoeld in de wet;
4° "coördinator-verwezenlijking" : "coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het
bouwwerk", bedoeld in de wet.
(5° "totale oppervlakte van een bouwwerk" : de som van de horizontaal gemeten oppervlaktes van de
verschillende niveaus van het te verwezenlijken bouwwerk.
Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van
eenzelfde project.
De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de
wanden zelf inbegrepen.
Op de niveaus waar de buitenwanden van een bouwwerk of van een deel ervan, geheel of gedeeltelijk afwezig
zijn, of in de gevallen waar het bouwwerk van dergelijke aard is dat het niet toelaat één of meer niveaus te
definiëren, worden de oppervlaktes begrensd door de verticale projectie van de buitenste contouren van het
bouwwerk.
Op de plaatsen waar openingen in de vloer van een niveau zijn aangebracht, inzonderheid voor de
```

### royal-decree-38-1967 p-480d18105e50960318975559 (context by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (cited by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (context by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### welfare-act-1996 p-47d32bb0be6942b3ad2b5560 (context by lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a)

```text
Art. 32ter.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> Voor de toepassing van deze wet wordt verstaan onder :
1° (geweld op het werk : elke feitelijkheid waarbij een werknemer of een andere persoon waarop [1 deze afdeling]1 van toepassing is psychisch of fysiek wordt bedreigd of aangevallen bij de uitvoering van het werk); <W 2007-01-10/33, art. 4, a), 015; Inwerkingtreding : 16-06-2007>
2° (pesterijen op het werk [1 een onrechtmatig geheel van meerdere gelijkaardige of uiteenlopende gedragingen]1, buiten of binnen de onderneming of instelling, die plaats hebben gedurende een bepaalde tijd, die tot doel of gevolg hebben dat de persoonlijkheid, de waardigheid of de fysieke of psychische integriteit van een werknemer of een andere persoon waarop [1 deze afdeling]1 van toepassing is bij de uitvoering van zijn werk wordt aangetast, dat zijn betrekking in gevaar wordt gebracht of dat een bedreigende, vijandige, beledigende, vernederende of kwetsende omgeving wordt gecreëerd en die zich inzonderheid uiten in woorden, bedreigingen, handelingen, gebaren of eenzijdige geschriften [2 ...]2; <W 2007-01-10/33, art. 4, b, 015; Inwerkingtreding : 16-06-2007>
3° [2 ongewenst seksueel gedrag op het werk: elke vorm van ongewenst verbaal, non-verbaal of fysiek gedrag met een seksuele connotatie dat als doel of gevolg heeft dat de waardigheid van een persoon wordt aangetast, in het bijzonder wanneer een bedreigende, vijandige, beledigende, vernederende of kwetsende omgeving wordt gecreëerd.]2
[2 Geweld op het werk en pesterijen op het werk kunnen inzonderheid verband houden met leeftijd, burgerlijke staat, geboorte, vermogen, geloof of levensbeschouwing, politieke overtuiging, syndicale overtuiging, taal, huidige of toekomstige gezondheidstoestand, een handicap, een fysieke of genetische eigenschap, sociale afkomst, nationaliteit, zogenaamd ras, huidskleur, afkomst, nationale of etnische afstamming, geslacht, seksuele geaardheid, genderidentiteit, genderexpressie, sekse-kenmerken, zwangerschap, bevalling, geven van borstvoeding, moederschap, adoptie, medisch begeleide voortplanting, geslachtsverandering, vader- en meemoederschap.]2
Alle functiebenamingen die gebruikt worden in dit hoofdstuk, zoals die van preventieadviseur of vertrouwenspersoon hebben zowel op vrouwen als op mannen betrekking.
(Voor zover de [1 pesterijen of het geweld op het werk verband houden met]1 godsdienst of overtuiging, handicap, leeftijd, seksuele geaardheid, geslacht, ras of etnische afstamming zijn de bepalingen van dit hoofdstuk de omzetting in Belgisch recht van :
1° de richtlijn 2000/78/EG van 27 november 2000 tot instelling van een algemeen kader voor gelijke behandeling in arbeid en beroep;
2° de richtlijn 2000/43/EG van 29 juni 2000 houdende toepassing van het beginsel van gelijke behandeling van personen ongeacht ras of etnische afstamming;
3° [1 de Richtlijn 2006/54/EG van het Europees Parlement en de Raad van 5 juli 2006 betreffende de toepassing van het beginsel van gelijke kansen en gelijke behandeling van mannen en vrouwen in arbeid en beroep.]1
----------
(1)<W 2014-02-28/21, art. 13, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 12, 045; Inwerkingtreding : 01-06-2023>
Onderafdeling 2. [1 Bijzondere preventiemaatregelen.]1
----------
(1)<W 2014-02-28/21, art. 14, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-a75689f3439282e2db48e93c (cited by lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a)

```text
Art. 32quater.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> [1 ...]1 (De werkgever bepaalt in toepassing van de algemene preventiebeginselen bedoeld in artikel 5 welke maatregelen moeten getroffen worden om geweld, pesterijen en ongewenst seksueel gedrag op het werk te voorkomen.
Hij stelt deze preventiemaatregelen vast op grond van een risicoanalyse en rekening houdend met de aard van de activiteiten en de grootte van de onderneming.
De in het tweede lid bedoelde maatregelen zijn ten minste :
1° materiële en organisatorische maatregelen waardoor geweld, pesterijen en ongewenst seksueel gedrag op het werk, kunnen worden voorkomen;
2° de procedures van toepassing, wanneer er een melding gebeurt van feiten en die inzonderheid betrekking hebben op :
a) het onthaal en de adviesverlening aan de personen die verklaren het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk;
b) de nadere regels volgens welke deze personen een beroep kunnen doen op de preventieadviseur [1 bedoeld in artikel 32sexies, § 1 en de vertrouwenspersoon;]1
c) de snelle en volledig onpartijdige interventie van de vertrouwenspersoon en de preventieadviseur;
d) de wedertewerkstelling van de werknemers die verklaard hebben het voorwerp te zijn geweest van geweld, pesterijen of ongewenst seksueel gedrag op het werk en de begeleiding van deze personen naar aanleiding van hun wedertewerkstelling.
3° de specifieke maatregelen ter bescherming van de werknemers die bij de uitvoering van hun werk in contact komen met de andere dan de bij artikel 2, § 1 bedoelde personen [1 ...]1;
4° de verplichtingen van de hiërarchische lijn in de voorkoming van feiten van geweld, pesterijen en ongewenst seksueel gedrag op het werk;
5° de voorlichting en de opleiding van de werknemers;
6° de voorlichting van het comité.
De in het derde lid bedoelde maatregelen worden getroffen, na advies van het comité, met uitzondering van de maatregelen bedoeld in 2°, die worden vastgesteld na akkoord van het comité.
Indien geen akkoord wordt bereikt vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80.
Onverminderd de toepassing van de bepalingen tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel, kan de werkgever, indien ingevolge het in het vijfde lid bedoelde advies, nog geen akkoord wordt bereikt, de maatregelen treffen, voor zover ten minste twee derden van de leden-vertegenwoordigers van de personeelsleden binnen het comité hun akkoord geven.) <W 2007-01-10/33, art. 5, 015; Inwerkingtreding : 16-06-2007>
§ 2. [1 ...]1
----------
(1)<W 2014-02-28/21, art. 15, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-7539432177eda8ac7b5ef42b (context by lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a)

```text
Art. 32quinquies. <W 2007-01-10/33, art. 6, 015; Inwerkingtreding : 16-06-2007> De werkgever waakt er over dat de werknemers die, bij de uitvoering van hun werk, het voorwerp zijn geweest van een daad van geweld, gepleegd door andere personen dan deze bedoeld in artikel 2, § 1, van de wet en die zich op de arbeidsplaats bevinden, een passende psychologische ondersteuning krijgen van gespecialiseerde diensten of instellingen.
Onverminderd de toepassing van andere wettelijke bepalingen, draagt de werkgever de kosten van de in het eerste lid bedoelde maatregel.
De Koning kan de grenzen bepalen waarbinnen de in het tweede lid bedoelde kosten ten laste zijn van de werkgever.
```

### royal-decree-2001-01-25 p-26bab6f7ae781f263688144a (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 61. (Opgeheven) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
Adjunct-coördinatoren. <Ingevoegd bij KB 2001-12-19/43, art. 2; Inwerkingtreding : 09-02-2002>
```

### royal-decree-2001-01-25 p-2e1b8eddbbce43ae1fb570d9 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 62. (§ 1. In afwijking van de bepalingen van de artikelen 8, tweede lid en 19, tweede lid, kunnen personen
op tijdelijke of mobiele bouwplaatsen een coördinator, onder zijn leiding en zijn verantwoordelijkheid, als adjunct
bijstaan, indien zij aan elk van de volgende voorwaarden voldoen :
1° houder zijn van één van de diploma's bedoeld in artikel 56, § 1;
2° geslaagd zijn in het in artikel 58, § 1, 3° bedoeld erkend specifiek examen voor coördinatoren inzake
veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen of met vrucht een erkende cursus hebben
beëindigd :
a) hetzij, van aanvullende vorming en een erkende cursusmodule " aanvulling tot coördinator ", bedoeld in artikel
58, § 1, 1°, waarbij de vrijstelling bedoeld in artikel 63 van toepassing is;
b) hetzij, van de specifieke aanvullende vorming voor coördinatoren inzake veiligheid en gezondheid op tijdelijke
of mobiele bouwplaatsen bedoeld in artikel 58, § 1, 2°.
Voor de toepassing van het eerste lid, mogen adjuncten die houder zijn van een bewijs geslaagd te zijn in een
erkend specifiek examen van niveau A of van een bewijs met vrucht een erkende cursus te hebben beëindigd
van, hetzij, de aanvullende vorming van het eerste niveau, hetzij, de specifieke aanvullende vorming van niveau A,
uitsluitend coördinatoren bijstaan die eveneens houder zijn van één van deze bewijzen.) <KB 2001-12-19/43, art.
3, 002; Inwerkingtreding : 02-02-2002>
```

### royal-decree-2001-01-25 p-7d2aebdffb36deb7682291fa (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van artikel 56, § 1, mogen de personen bedoeld in § 1 die een coördinator als
adjunct hebben bijgestaan, na de minimumduur vereist door het tweede lid van deze paragraaf, de functie van
coördinator-ontwerp of van coördinator-verwezenlijking uitoefenen, afhankelijk van de nuttige beroepservaring
Pagina 22 van 37 Copyright Belgisch S taatsblad 18-04-2023
die zij in hun hoedanigheid van adjunct hebben opgedaan inzake de opdrachten van een coördinator-ontwerp,
van een coördinator-verwezenlijking, of van beiden.
Om de functie van coördinator uit te oefenen, wordt de vereiste ervaring als adjunct-coördinator, als volgt
vastgesteld :
1° twee jaar voor de houders van een in artikel 56, § 1, 1° bedoeld diploma;
2° vijf jaar voor de houders van een in artikel 56, § 1, 2° bedoeld diploma;
3° tien jaar voor de houders van een in artikel 56, § 1, 3° bedoeld diploma.
Overgangsmaatregelen. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3229828eb06091a7070d25c6 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 63. <KB 2001-12-19/43, art. 4, 002; Inwerkingtreding : 02-02-2002> De personen die aan de bepalingen
van de artikelen 56 en 59 voldoen en in staat zijn binnen een termijn van drie jaar na de datum van
inwerkingtreding van dit besluit het bewijs te leveren, bedoeld in artikel 58, § 1, 1°, a, zijn voor de uitoefening van
de functie van coördinator vrijgesteld van het leveren van het bewijs bedoeld in artikel 58, § 1, 1°, b.
In afwijking van de bepalingen van de artikelen 56, § 1, 58, § 3, 5°, a en 58, § 4, 5°, a, mogen de personen die
niet voldoen aan de diplomavereisten, bedoeld in artikel 56, zich binnen een termijn van 3 jaar na de datum van
inwerkingtreding van dit besluit inschrijven voor het volgen van een erkende cursus van specifieke aanvullende
vorming, bedoeld in artikel 58, § 1, 2°, of deelnemen aan een erkend specifiek examen, bedoeld in artikel 58, § 1,
3°, op voorwaarde dat zij voldoen aan de bepalingen van artikel 59 en dat zij het bewijs kunnen leveren te
beschikken over een beroepservaring, bedoeld in artikel 57, van ten minste 15 jaar.
```

### royal-decree-2001-01-25 p-8dc5a8e266dad7e6fb41da6b (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
art. 36, 004; Inwerkingtreding : 27-01-2005>
De in vorig lid bedoelde kennisgeving wordt gedaan binnen de vijftien kalenderdagen na de dag van het ongeval
en omvat ten minste volgende elementen :
1° de naam, de voornaam en het adres van het slachtoffer;
2° de datum van het ongeval;
3° het adres van de tijdelijke of mobiele bouwplaats, waar het ongeval zich heeft voorgedaan;
Pagina 18 van 37 Copyright Belgisch S taatsblad 18-04-2023
4° een bondige beschrijving van de opgelopen letsels;
5° een bondige beschrijving van de wijze waarop het ongeval is gebeurd;
6° de vermoedelijke duur van de arbeidsongeschiktheid.
(Voor de toepassing van dit artikel wordt onder ernstig arbeidsongeval verstaan, het ernstig arbeidsongeval
omschreven in artikel 26 van het koninklijk besluit van 27 maart 1998 betreffende het beleid inzake het welzijn
van de werknemers bij de uitvoering van hun werk.) <KB 2005-01-19/31, art. 36, 004; Inwerkingtreding : 27-01-
2005>
Afdeling VII. - Voorwaarden voor de uitoefening van de functie van coördinator.
Onderafdeling I. - (Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte gelijk aan of groter dan 500
m2.) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-d6b91f0492a224ec7ee81bcd (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 55. <Nieuw art. 55 ingevoegd bij KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> De
bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale
oppervlakte gelijk aan of groter dan 500 m2.
Basisvorming en nuttige beroepservaring. <Ingevoegd bij KB 2005-01-19/31, art. 37; Inwerkingtreding : 27-01-
2005>
```

### royal-decree-2001-01-25 p-36c7df92215318a0b2340204 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 56. § 1. De personen die de functie van coördinator willen uitoefenen op een tijdelijke of mobiele bouwplaats
waar een veiligheids- en gezondheidsplan vereist is in toepassing van artikel 26, § 1 of § 2, moeten het bewijs
kunnen leveren dat zij voldoen aan de volgende vereisten inzake nuttige beroepservaring en diploma's :
1° twee jaar beroepservaring voor de houders van een diploma van ingenieur of een einddiploma van het hoger
technisch onderwijs van universitair niveau of van het hoger technisch of kunstonderwijs van het lange type;
2° vijf jaar beroepservaring voor de houders van een einddiploma van het hoger technisch onderwijs van het
korte type;
3° tien jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs.
```

### royal-decree-2001-01-25 p-913872b327d5a9814302c3ad (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65bis. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> De bepalingen
van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte
kleiner dan 500 m2.
Pagina 23 van 37 Copyright Belgisch S taatsblad 18-04-2023
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is. <Ingevoegd
bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-0f4606835126f87e9d3f74f4 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65ter. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Voor de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de
functie van coördinator-ontwerp en van coördinator-verwezenlijking uitgeoefend door personen die voldoen aan
de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen
bedoeld in artikel 56, § 2, slechts deze functies mogen uitoefenen op bouwplaatsen waar geen werkzaamheden
uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner dan de omvang gedefinieerd in
```

### royal-decree-2001-01-25 p-7092f955a5290a0809fe068b (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
artikel 26, § 2. <KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>
```

### royal-decree-2001-01-25 p-0e98fc6e754304c9ea7b8e16 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. Zonder afbreuk te doen aan de verantwoordelijkheden van de verschillende tussenkomende partijen, zien
de (opdrachtgevers) erop toe dat de verschillende tussenkomende partijen samenwerken en hun activiteiten
coördineren, teneinde aan de coördinator de bevoegdheid, de middelen en de informatie te verzekeren, nodig
voor de goede uitvoering van zijn opdrachten.<KB 2005-01-19/31, art. 7, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-471abab28fdb1cc188d0a930 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 8. De aangeduide coördinator-ontwerp kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-ontwerp.
```

### royal-decree-2001-01-25 p-9f9e4f0e979d8de52f1c6fef (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 9. <KB 2005-01-19/31, art. 8, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
ontwerp maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en de
Pagina 8 van 37 Copyright Belgisch S taatsblad 18-04-2023
opdrachtgevers.
Wanneer de coördinator-ontwerp een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-b710cc6b390a169c526b72e5 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 18. De functies van coördinator-ontwerp en van coördinator-verwezenlijking mogen door een zelfde
persoon vervuld worden.
```

### royal-decree-2001-01-25 p-63c7c0348ca4aa4489acd35d (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 19. De aangeduide coördinator-verwezenlijking kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-4d9deb5d2b9167ced6f4fabe (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 20. <KB 2005-01-19/31, art. 14, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
verwezenlijking maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en
de opdrachtgevers.
Wanneer de coördinator-verwezenlijking een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-3d77d0624c7c5b29482aa6be (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-verwezenlijking uitgeoefend worden
door personen die aan de volgende voorwaarden voldoen :
1° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 1, of artikel 26, § 2, voldoen zij aan de
bepalingen van artikel 65quater, § 2;
2° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 3, voldoen zijn aan de bepalingen van artikel
65quater, § 2 of artikel 65quinquies.
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-e8766fc70822f688ad426252 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65quater. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is en waar
ofwel werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1, ofwel de omvang van de werkzaamheden
ten minste gelijk is aan de omvang gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en
van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van
de personen bedoeld in artikel 56, § 2.
```

### royal-decree-2001-01-25 p-1c89fb9740f93ddd442484ba (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-ontwerp en van coördinator-
verwezenlijking uitgeoefend worden door de natuurlijke persoon die één van de betrokken bouwdirecties belast
met de uitvoering leidt, of door één van zijn werknemers, indien aan de volgende voorwaarde voldaan is :
1° de persoon die de functie van coördinator uitoefent moet het bewijs kunnen leveren dat hij voldoet aan de
volgende vereisten en, wat betreft c), levert naast de werknemer ook de natuurlijke persoon van de werkgever
dit bewijs :
a) ten minste tien jaar nuttige beroepservaring bezitten inzake de soorten werken, bedoeld in artikel 26, § 1,
waarvoor de functie van coördinator wordt uitgeoefend, alsook kennis van de uitvoerings- en
risicopreventietechnieken van de andere werken die het voorwerp van dezelfde coördinatieopdracht uitmaken;
b) gedurende ten minste vijf jaar een onderneming hebben geleid die één of meer van de in artikel 2, § 1,
bedoelde werken als voorwerp had, of een even lange praktische beroepservaring bezitten in verband met de
leiding van een tijdelijke of mobiele bouwplaats of met het beheer en de opvolging van de werken op zulke
bouwplaats;
c) gedurende de in punt b) bedoelde periode, of, gedurende de laatste vijf jaar op de tijdelijke of mobiele
bouwplaatsen waar hij de functie van coördinator heeft uitgeoefend, en wegens inbreuken op de voorschriften
betreffende het welzijn van de werknemers bij de uitvoering van hun werk, niet het voorwerp hebben uitgemaakt
van :
- hetzij, een definitief geworden veroordeling;
- hetzij, een administratieve geldboete;
- hetzij, een niet vernietigd bevel tot stopzetting der werken in toepassing van de bepalingen van artikel 3 van de
```

### royal-decree-2001-01-25 p-fe5b462100e76de2a78c8a2f (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
dat hij aan één of meer van de voorwaarden niet langer beantwoordt.
Pagina 24 van 37 Copyright Belgisch S taatsblad 18-04-2023
Bij de uitoefening van haar in vorig lid opgedragen taak, kan de Algemene Directie een aannemer horen op het
kantoor van haar buitendienst, bevoegd voor de hoofdzetel van de aannemer.
De aannemer die van de lijst is verwijderd om reden van een onverenigbaarheid met één of meer van de onder
1° opgesomde voorwaarden, kan slechts opnieuw in de lijst opgenomen worden, na het indienen van een nieuwe
aanvraag na afloop van de termijn vermeld in de voorwaarde die de reden vormde van de verwijdering.
```

### royal-decree-2001-01-25 p-e0d7bb72320a1928f7dde419 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65quinquies. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is, waar geen
werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner is dan de omvang
gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en van coördinator-verwezenlijking
uitgeoefend door :
1° hetzij een persoon bedoeld in artikel 65ter, § 1;
2° hetzij een persoon bedoeld in artikel 65quater, § 2;
3° hetzij de persoon die één van de betrokken bouwdirecties belast met de uitvoering leidt, op voorwaarde dat
hij in staat is om een attest voor te leggen dat algemeen door de bouwsector aanvaard wordt als bewijs dat hij
met gunstig gevolg een opleiding heeft beëindigd van ten minste 12 uur, de duur van het examen inbegrepen,
betreffende de maatregelen, de technieken en de regelgeving inzake de veiligheid en de gezondheid op de
tijdelijke of mobiele bouwplaatsen.
Onderafdeling III. - Voorwaarden geldend voor alle coördinatoren inzake veiligheid en gezondheid op tijdelijke of
mobiel bouwplaatsen. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
Burgerlijke aansprakelijkheidsverzekering. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3c00d35ecc1ad58212fc7ae8 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65sexies.
<Opgeheven bij W 2019-05-09/16, art. 21, 011; Inwerkingtreding : 01-07-2019>
Bijscholing. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-1db9f2d29f8d00612443d65f (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. Voor de toepassing van de bepalingen van § 1, 2° en 3° en in afwijking van de bepalingen van de artikelen
56, § 1, 58, § 3, 5°, a en 58, § 4, 5°, a, worden de personen die het bewijs kunnen leveren dat zij op de datum
van inwerkingtreding van dit besluit beschikken over een beroepservaring, bedoeld in artikel 57, van ten minste
15 jaar, vrijgesteld van de diplomavereisten vastgesteld in artikel 56.
(Certificatie). <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-8e8debbd1d1feb4b50acc372 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> Met uitzondering van de personen
bedoeld in artikel 56, § 2, moet de persoon die de functie van coördinator-ontwerp of coördinator-verwezenlijking
uitoefent, in staat zijn om het bewijs te leveren gecertificeerd te zijn volgens de norm NBN EN ISO 17024 (deze
norm kan bekomen worden bij het Belgisch Instituut voor Normalisatie).
Het in vorig lid bedoelde bewijs wordt geleverd aan de hand van een certificaat, uitgereikt door een certificatie-
instelling die specifiek voor het uitvoeren van de certificatie van personen geaccrediteerd is door het Belgisch
Accreditatiesysteem, overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van certificatie- en
keuringsinstellingen alsmede van beproevingslaboratoria, of door een gelijkwaardige accreditatie-instelling
opgericht binnen de Europese Economische Ruimte.
Het in het eerste lid bedoelde bewijs moet kunnen voorgelegd worden uiterlijk op (31 december 2009). <KB
2007-05-17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>
Uiterlijk op (31 december 2008) moet de in het eerste lid bedoelde persoon een door de certificatie-instelling
verstrekt ontvangstbewijs kunnen voorleggen waaruit blijkt dat hij bij die instelling een aanvraagdossier heeft
ingediend om als coördinator-ontwerp of coördinator-verwezenlijking te worden gecertificeerd. <KB 2007-05-
17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>
(De Minister die het Welzijn van de werknemers in zijn bevoegdheid heeft, stelt het certificatieschema vast.) <KB
2006-03-22/45, art. 8, 006; Inwerkingtreding : 22-04-2006>
Onderafdeling II. - Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte kleiner dan 500 m2.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-6edb3788e87485e275df4164 (context by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
1. b. Controle
De stabiliteit en de stevigheid moeten adequaat en vooral na een eventuele wijziging van de hoogte of van de
diepte van de werkplek worden gecontroleerd.
2. Installaties voor energiedistributie.
2. a. Op de bouwplaats aanwezige installaties voor energiedistributie, met name die welke aan externe invloeden
blootstaan, dienen regelmatig te worden gecontroleerd en onderhouden.
2. b. Installaties die al voor het begin van de werkzaamheden op de bouwplaats aanwezig waren dienen te
worden geïdentificeerd, gecontroleerd en duidelijk gekenmerkt.
2. c. Wanneer er bovengrondse elektriciteitsleidingen zijn, dienen deze zoveel mogelijk hetzij buiten de
bouwplaats om te worden geleid, hetzij spanningloos te worden gemaakt.
Indien dit niet mogelijk is, moeten er hekken of waarschuwingen worden geplaatst om voertuigen en installaties
op een afstand te houden.
Wanneer voertuigen op de bouwplaats onder elektriciteitsleidingen door moeten rijden, dienen passende
waarschuwingen en een bescherming onder deze draden te zijn aangebracht.
3. Ongunstige weersomstandigheden.
De werknemers moeten worden beschermd tegen ongunstige weersomstandigheden die hun veiligheid en
gezondheid in gevaar kunnen brengen.
4. Vallende voorwerpen.
Pagina 32 van 37 Copyright Belgisch S taatsblad 18-04-2023
De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende
```

### royal-decree-2001-01-25 p-89f0d91d81cd087e70755f09 (cited by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
voorwerpen worden beschermd.
Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,
verschuiven, omvallen of kantelen.
Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot
gevaarlijke zones onmogelijk worden gemaakt.
5. Naar beneden vallen van een hoogte.
5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog
genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige
voorziening hebben.
5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate
uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten.
Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient
te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere
veiligheidsvoorzieningen met verankering.
6. Bouwsteigers en ladders.
6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan
instorten of bij toeval gaan schuiven.
6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,
gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden
getroffen.
```

### royal-decree-2001-01-25 p-6f8baedc5746b885f4e8dd8d (cited by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
6. c. De steigers moeten door een bevoegd persoon worden geïnspecteerd :
1° voor hun ingebruikname;
2° daarna, op gezette tijden;
3° na iedere wijziging, periode van niet-gebruiken, blootstelling aan weer en wind of aardschokken, of andere
omstandigheden waardoor de stevigheid of stabiliteit ervan mogelijk is aangetast.
6. d. De ladders moeten stevig genoeg zijn en op de juiste wijze worden onderhouden.
Zij moeten op de juiste wijze worden gebruikt op de plaatsen waarvoor zij bestemd zijn.
6. e. De verrijdbare steigers moeten worden beveiligd tegen ongewilde verplaatsingen.
7. Hefwerktuigen.
7. a. Ieder hefwerktuig en elk hulpstuk, met inbegrip van de bestanddelen, bevestigingspunten, verankeringen
en steunen moeten :
1° goed zijn ontworpen en geconstrueerd en stevig genoeg zijn voor het gebruik dat ervan wordt gemaakt;
2° op de juiste wijze worden geïnstalleerd en gebruikt;
3° in een goede staat van onderhoud zijn;
4° overeenkomstig de vigerende wetsvoorschriften regelmatig worden nagekeken en aan tests en controles
worden onderworpen;
5° worden bediend door gekwalificeerde werknemers die hiervoor speciaal zijn opgeleid.
7. b. Op elk hefwerktuig en elk hulpstuk moet het maximumlaadvermogen duidelijk zichtbaar zijn aangegeven.
7. c. De hefwerktuigen en de hulpstukken mogen niet voor andere doeleinden worden gebruikt dan die
waarvoor zij bestemd zijn.
```

### royal-decree-2001-01-25 p-a11fc943d23557ba34bcecac (cited by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
8. Voertuigen en grondverzet- en materiaalverladingsmachines.
8. a. Alle voertuigen en grondverzet- en materiaalverladingsmachines moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° op de juiste wijze worden gebruikt.
8. b. De bestuurders en bedieners van voertuigen en machines voor grondverzetwerkzaamheden en
materiaalverlading moeten hiervoor speciaal zijn opgeleid.
8. c. Er moeten voorzorgsmaatregelen worden getroffen om te voorkomen dat voertuigen of machines voor
grondverzetwerkzaamheden en materiaalverlading in uitgravingen of in het water terechtkomen.
8. d. Evenwel moeten grondverzet- en materiaalverladingsmachines voorzien zijn van een constructie die moet
voorkomen dat de bestuurder, ingeval de machine omslaat, wordt verpletterd en die bescherming biedt tegen
vallende voorwerpen.
9. Installaties, machines en uitrustingen.
9. a. Installaties, machines en uitrustingen, met inbegrip van al dan niet gemotoriseerde handwerktuigen,
moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° uitsluitend worden gebruikt voor werkzaamheden waarvoor zij zijn ontworpen;
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-36f0b898f680ba95dd56852c (context by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
6. c. Transparante of lichtdoorlatende wanden en met name volledig glazen wanden in de ruimten of in de
onmiddellijke omgeving van werkplekken en verkeersroutes, dienen duidelijk te worden gemarkeerd en van
veiligheidsmateriaal vervaardigd te zijn of goed gescheiden te zijn van deze werkplekken en verkeersroutes en
wel zodanig dat de werknemers niet met deze wanden in aanraking kunnen komen en niet gewond kunnen raken
bij verbrijzeling ervan.
7. Ramen en bovenlichten van de ruimten.
7. a. Ramen, bovenlichten en ventilatie-inrichtingen dienen door de werknemers zonder risico te kunnen worden
geopend, gesloten, geregeld en vastgezet.
In geopende stand mogen zij geen gevaar voor de werknemers opleveren.
7. b. Ramen en bovenlichten dienen zodanig te zijn ontworpen en uitgerust dat zij kunnen worden
schoongemaakt zonder gevaar voor de werknemers die dit schoonmaakwerk verrichten of voor de aanwezige
werknemers.
8. Deuren en poorten.
8. a. De lokatie, het aantal, de gebruikte materialen en de afmetingen van deuren en poorten zijn afhankelijk van
de aard en de bestemming van de ruimten.
8. b. Op doorzichtige deuren dient op ooghoogte een markering te worden aangebracht.
8. c. Klapdeuren en poorten moeten transparant zijn of van transparante kijkvensters zijn voorzien.
8. d. Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van
veiligheidsmateriaal zijn vervaardigd en de vrees bestaat dat werknemers bij het verbrijzelen van een van deze
oppervlakten gewond kunnen raken, dienen deze oppervlakten tegen indrukken of induwen te zijn beschermd.
```

### royal-decree-2001-01-25 p-a00e75c1ec21c8c918c23483 (cited by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
9. Verkeersroutes.
Voor zover gebruik en uitrusting van de ruimten dat noodzakelijk maken om de veiligheid van de werknemers te
garanderen, dienen de verkeersroutes duidelijk te worden afgebakend.
10. Specifieke maatregelen voor roltrappen en -paden.
Roltrappen en -paden moeten veilig functioneren.
Zij dienen van de nodige veiligheidsinrichtingen te zijn voorzien.
Zij dienen met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen te zijn uitgerust.
11. Afmetingen en luchtvolume van de ruimten.
Arbeidsruimten dienen een zodanige oppervlakte en hoogte te bezitten dat de werknemers zonder gevaar voor
hun veiligheid, gezondheid of welzijn hun werk kunnen doen.
Afdeling II. - Werkplekken in de open lucht op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. Hoger of lager gesitueerde mobiele of vaste werkplekken moeten stevig en stabiel zijn, waarbij rekening
wordt gehouden met :
- het aantal werknemers dat zich op een plek bevindt;
- de maximale belasting en de verdeling daarvan;
- eventuele externe invloeden.
Indien de ondersteunende en de andere samenstellende delen van deze werkplekken zelf niet stabiel zijn, moet
men voor stabiliteit zorgen door middel van geschikte, veilige bevestigingsmiddelen ten einde een toevallige of
ongewilde verplaatsing van de gehele werkplek of delen ervan te voorkomen.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-eb601678-d742-4ee6-b884-3bcf25dc8a11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-eb601678-d742-4ee6-b884-3bcf25dc8a11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### procurement-execution-rules-2013 p-66e17f31946a1222499864b0 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 91.Door de voorlopige oplevering beschikt de [1 aanbesteder]1 over heel het door de aannemer uitgevoerde bouwwerk.
Vóór de voorlopige oplevering mag de [1 aanbesteder]1 wanneer zij dit wenselijk acht, over de verschillende delen van het bouwwerk beschikken naargelang ze beëindigd worden, op voorwaarde dat hiervan een plaatsbeschrijving wordt opgemaakt.
De volledige of gedeeltelijke inbezitneming van het bouwwerk door de [1 aanbesteder]1 kan niet gelden als voorlopige oplevering.
Zodra de [1 aanbesteder]1 het bouwwerk geheel of gedeeltelijk in bezit heeft genomen, is de aannemer evenwel niet meer verplicht de aan het gebruik te wijten beschadigingen te herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-9cdc9dec807032cd80a633e6 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 92.§ 1. Het bouwwerk dat niet aan de bepalingen of voorwaarden van de opdracht voldoet of niet volgens de regels van vakmanschap en bouwkunde is uitgevoerd, wordt door de aannemer gesloopt en herbouwd. Zo niet geschiedt dit van ambtswege op bevel van de [3 aanbesteder]3 op zijn kosten en risico, overeenkomstig de middelen van optreden bepaald in artikel 87. De aannemer stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht.
De [3 aanbesteder]3 kan de aannemer op dezelfde manier verplichten het bouwwerk of delen ervan waarin niet aanvaarde producten werden verwerkt of die in een verbodsperiode werden uitgevoerd, te slopen en te herbouwen. Desnoods handelt ze ambtshalve op kosten en risico van de aannemer.
§ 2. Wanneer het bouwwerk op de daartoe vastgestelde datum wordt voltooid en voor zover de resultaten van de keuringen en van de voorgeschreven proeven gekend zijn, wordt binnen vijftien dagen na bovengenoemde datum, naargelang het geval, een proces-verbaal van voorlopige oplevering of van weigering van oplevering opgemaakt.
Wanneer het bouwwerk vóór of na die datum wordt voltooid, geeft de aannemer daarvan bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 kennis aan de leidend ambtenaar en vraagt terzelfdertijd de voorlopige oplevering. Binnen vijftien dagen na de datum waarop het verzoek van de aannemer wordt ontvangen en voorzover de resultaten van de keuringen en van de voorgeschreven proeven zijn gekend, wordt een proces-verbaal van voorlopige oplevering of van weigering van oplevering opgemaakt.
[1 ...]1
Het bouwwerk dat in staat van voorlopige oplevering is bevonden, wordt tot bewijs van het tegendeel, vermoed in die toestand te hebben verkeerd op de datum waarop het diende te zijn voltooid of, wat de gevallen van het tweede lid betreft, op de datum van de werkelijke voltooiing die door de aannemer in zijn [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd vermeld.
De waarborgtermijn gaat in op de datum van de voorlopige oplevering. Indien de opdrachtdocumenten geen waarborgtermijn vooropstellen, wordt hij op één jaar gesteld.
§ 3. Binnen de vijftien dagen vóór de dag waarop de waarborgtermijn verstrijkt, wordt naargelang het geval een proces-verbaal van definitieve oplevering of van weigering van oplevering opgesteld.
In dit laatste geval moet de aannemer achteraf bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 aan de [3 aanbesteder]3 meedelen dat het geheel van het bouwwerk in staat van definitieve oplevering is gesteld. Het bouwwerk wordt binnen de vijftien dagen volgend op de ontvangst van die mededeling door de [3 aanbesteder]3 opgeleverd.
Het bouwwerk dat in staat van definitieve oplevering is bevonden, wordt tot bewijs van het tegendeel vermoed in die toestand te hebben verkeerd op de einddatum van de waarborgtermijn of, wat de gevallen van het tweede lid betreft, op de datum van de definitieve oplevering die door de aannemer in zijn [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd vermeld.
§ 4. Het nazicht met het oog op de voorlopige of de definitieve oplevering van het bouwwerk, geschiedt in aanwezigheid van de aannemer ofwel nadat hij tenminste zeven dagen vóór de dag van de oplevering behoorlijk bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd opgeroepen.
Wanneer ingevolge ongunstige weersomstandigheden de staat van het bouwwerk niet kan worden opgenomen gedurende de voor de voorlopige of voor de definitieve oplevering vastgestelde termijn van vijftien dagen, wordt die onmogelijkheid bij proces-verbaal na oproeping van de aannemer vastgesteld, en wordt het proces-verbaal van oplevering of van weigering van oplevering binnen de vijftien dagen na de dag waarop de onmogelijkheid heeft opgehouden te bestaan, opgesteld.
De aannemer kan die omstandigheden niet inroepen om zich te onttrekken aan de verplichting het bouwwerk in goede staat van oplevering aan te bieden.
Het bouwwerk wordt pas als voltooid beschouwd nadat de aannemer ieder depot, iedere belemmering of iedere wijziging van de plaatsgesteldheid aangebracht voor de uitvoering van de opdracht heeft doen verdwijnen.
----------
(1)<KB 2014-05-22/03, art. 8, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-2a2150d3c6178e08530b5195 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 93.Ingeval van twee opleveringen, een voorlopige en een definitieve, wordt de borgtocht bij helften vrijgegeven : de ene helft na de voorlopige oplevering van de gehele opdracht, de andere helft na de definitieve oplevering, in beide gevallen na aftrek van de sommen die de aannemer eventueel aan de [1 aanbesteder]1 verschuldigd is.
Wanneer slechts in één enkele oplevering is voorzien, gebeurt de vrijgave ineens na die oplevering.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Opdrachtprijs bij vertraging van de uitvoering
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f, lk-c091fe34-8b56-4425-ba43-e0c627bd164d, lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e, lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e, lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-6882f87e78dc4abd2e38dfdd (context by lk-c091fe34-8b56-4425-ba43-e0c627bd164d)

```text
Art. 35.§ 1. [1 Indien hij dit vraagt, ontvangt de opdrachtnemer kosteloos en zo mogelijk op elektronische wijze een volledig stel kopijen van de plannen die als basis voor de gunning van de opdracht hebben gediend. De aanbesteder is verantwoordelijk voor de overeenstemming van de kopijen met de oorspronkelijke plannen.
Wanneer gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking of de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging, verkrijgt de opdrachtnemer op zijn vraag kosteloos en zo mogelijk op elektronische wijze een kopij van de opdrachtdocumenten.]1
De opdrachtdocumenten vermelden welke andere documenten en voorwerpen ter beschikking van de opdrachtnemer kunnen worden gesteld om zijn werk te vergemakkelijken. Ze bevatten ook de voorwaarden en voorschriften voor de beschikbaarstelling en, in voorkomend geval, voor de terugbezorging van deze documenten en voorwerpen.
De bovenstaande bepalingen zijn eveneens van toepassing wanneer materieel ter beschikking van de opdrachtnemer wordt gesteld.
§ 2. [1 De opdrachtnemer bewaart alle docu men ten en informatie-uitwisseling met betrek king tot de gunning en de uit voe ring van de opdracht en houdt die ter beschikking van de aanbesteder tot de definitieve oplevering.]1
----------
(1)<KB 2017-06-22/01, art. 19, 004; Inwerkingtreding : 30-06-2017>
Detail- en werktekeningen opgemaakt door de opdrachtnemer
```

### procurement-execution-rules-2013 p-e64d48339daf443b37c2d6c3 (cited by lk-c091fe34-8b56-4425-ba43-e0c627bd164d)

```text
Art. 36.De opdrachtnemer maakt op eigen kosten alle detail- en werktekeningen op die hij nodig heeft om de uitvoering van de opdracht tot een goed einde te brengen.
De opdrachtdocumenten bepalen nader welke tekeningen door de [1 aanbesteder]1 worden goedgekeurd. Deze beschikt over een termijn van dertig dagen te rekenen vanaf de datum waarop de tekeningen werden voorgelegd om ze goed te keuren of te weigeren.
De eventueel verbeterde tekeningen worden opnieuw aan de [1 aanbesteder]1 voorgelegd die over een termijn van vijftien dagen beschikt om ze goed te keuren, voor zover de gevraagde verbeteringen niet het gevolg zijn van nieuwe eisen vanwege de [1 aanbesteder]1.
Elke overschrijding van de in het tweede en derde lid vermelde termijnen geeft aanleiding tot een evenredige verlenging van de uitvoeringstermijn, tenzij de [1 aanbesteder]1 het bewijs levert dat de werkelijk ten nadele van de opdrachtnemer veroorzaakte vertraging van kortere duur is dan de overschrijding van de termijn.
De opdrachtdocumenten vermelden het aantal exemplaren van de tekeningen dat de opdrachtnemer aan de [1 aanbesteder]1 ter hand moet stellen.
De [1 aanbesteder]1 mag deze tekeningen niet reproduceren. Ze mogen enkel ten behoeve van de opdracht en niet voor enig ander doel worden gebruikt.
De bovenstaande beschikkingen zijn ook van toepassing op de andere documenten en voorwerpen die de opdrachtnemer opstelt of vervaardigt om de opdracht tot een goed einde te brengen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 5. - Wijzigingen van de opdracht
Beginsel
```

### procurement-execution-rules-2013 p-f3f26daa404897aa8ffbfea2 (context by lk-c091fe34-8b56-4425-ba43-e0c627bd164d)

```text
Art. 37.[1 Opdrachten en raamovereenkomsten kunnen enkel zonder nieuwe plaatsingsprocedure worden gewijzigd in de gevallen voorzien in deze afdeling.]1
----------
(1)<KB 2017-06-22/01, art. 20, 004; Inwerkingtreding : 30-06-2017>
De herzieningsclausule
```

### procurement-execution-rules-2013 p-496ab2e056ce6ee00eb8d4e1 (context by lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e)

```text
Art. 74.Alleen de principiële toelatingen die voor de uitvoering van de opdracht zelf nodig zijn, worden door de [1 aanbesteder]1 bezorgd. Het verkrijgen van de vergunningen nodig voor de uitvoering van de werken en alle andere verrichtingen en verplichtingen die eraan onderworpen zijn, vallen ten laste van de aannemer.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Leiding en controle
```

### procurement-execution-rules-2013 p-af86fce8790174f8a89b647a (cited by lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e)

```text
Art. 75.§ 1. Onverminderd de bepalingen van artikel 83 met betrekking tot het dagboek van de werken, oefent de [2 aanbesteder]2 de controle uit op de werken met name door het afleveren van dienstbevelen of het opstellen van processen-verbaal. De dienstbevelen, de processen-verbaal en alle andere akten of documenten betreffende de opdracht worden aan de aannemer betekend, hetzij bij een [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. De aannemer neemt persoonlijk de leiding van en het toezicht op de werken op zich of wijst hiervoor een gemachtigde aan.
De draagwijdte van het mandaat van de gemachtigde wordt schriftelijk door de aannemer aan de [2 aanbesteder]2 medegedeeld, die hiervoor een ontvangstbewijs aflevert.
De [2 aanbesteder]2 is gerechtigd te allen tijde de gemachtigde te doen vervangen.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Uitvoeringstermijnen
```

### procurement-execution-rules-2013 p-9656dc660c20914187b804f8 (context by lk-c1b21b15-31e8-4082-8b21-03fa6ad17d6e)

```text
Art. 76.§ 1. De uitvoeringstermijn kan betrekking hebben op de volledige opdracht. De opdracht kan ook uit verschillende delen of fasen bestaan, ieder met een eigen uitvoeringstermijn en een eigen bedrag. Indien de opdracht niet uit delen of fasen bestaat kunnen de opdrachtdocumenten bovendien gedeeltelijke uitvoeringstermijnen bepalen die al dan niet bindend zijn.
§ 2. De [2 aanbesteder]2 bepaalt de aanvangsdatum van de werken. Behalve voor de opdrachten die gedurende de winterperiode worden gegund en waarvan de uitvoering tot het gunstige seizoen moet worden uitgesteld, moet de aanvangsdatum van de werken gelegen zijn :
1° voor gewone werken waarvan de aannemingssom overeenstemt met of lager ligt dan klasse 5 van de reglementering houdende regeling van de erkenning van aannemers van werken : tussen de vijftiende en zestigste dag volgend op de dag van de sluiting van de opdracht;
2° voor de werken waarvan de aannemingssom overeenstemt met of hoger ligt dan klasse 6 van dezelfde reglementering : tussen de dertigste en de vijfenzeventigste dag volgend op de dag van de sluiting van de opdracht;
3° voor de werken waarvan de aannemingsom overeenstemt met of lager ligt dan klasse 5 van dezelfde reglementering doch waarvoor bijzondere technieken of materialen moeten worden aangewend, zijn de modaliteiten van 2° van toepassing. De opdrachtdocumenten vermelden of dat geval op de opdracht toepasselijk is.
Er moeten minstens vijftien dagen verlopen tussen de verzending van de brief waarin de aanvang van de werken wordt vastgesteld en de hiervoor bepaalde datum. Deze bepaling geldt echter niet :
1° in geval van dringendheid;
2°[4 behoudens andersluidende bepaling in de opdrachtdocumenten, voor elke andere dan de eerste fase of het eerste deel van eenzelfde opdracht;]4
3° voor de opdrachten die volgen op een eerste opdracht, gesloten met dezelfde aannemer op basis van een raamovereenkomst.
De aannemer is verplicht de werken aan te vangen op de dag die hem werd medegedeeld en deze regelmatig voort te zetten zodat zij volledig binnen de contractueel bedongen uitvoeringstermijn zullen voltooid zijn.
§ 3. De aannemer heeft het recht de verbreking van de opdracht te eisen wanneer de [2 aanbesteder]2 de aanvangsdatum van de werken niet heeft vastgesteld na het verstrijken van de honderdtwintigste of honderdvijftigste dag na het sluiten van de opdracht, naargelang de bovengenoemde respectieve termijnen van zestig of vijfenzeventig dagen op de opdracht van toepassing zijn. De aannemer kan de verbreking van de opdracht bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aanvragen binnen een termijn van maximum dertig dagen na de betekening van het bevel om de werken aan te vatten.
§ 4. Wanneer de uitvoeringstermijn in werkdagen is bepaald, worden als zodanig niet beschouwd :
1° de zaterdagen behalve deze waarop de aannemer heeft of had moeten werken omwille van de verdeling van de arbeidsduur op de bouwplaats;
2° de zondagen en wettelijke feestdagen;
3° de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald bij koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst;
4° de dagen waarop, zoals aanvaard door de [2 aanbesteder]2, het werken wegens ongunstige weersomstandigheden of de gevolgen ervan gedurende ten minste vier uren onmogelijk was of zou zijn geweest.
Indien de uitvoeringstermijn van de opdracht evenwel om economische redenen niet in werkdagen is uitgedrukt maar in dagen, weken, maanden of jaren, of van de ene datum tot de andere of tegen een bepaalde einddatum, worden alle dagen zonder onderscheid in deze termijn gerekend. Zo de oorspronkelijke uitvoeringstermijn in dit geval de tachtig dagen niet overschrijdt, is de verplichte vakantieperiode verondersteld niet in deze uitvoeringstermijn te zijn begrepen, voor zover deze vakantieperiode tijdens de uitvoeringstermijn plaatsvindt.
§ 5. Indien de aannemer buiten de bij wet gestelde perken moet werken, laat hij de [2 aanbesteder]2 over de werkelijkheid van deze toestand oordelen en vraagt hij daarvoor bij de bevoegde overheden de nodige toelatingen aan.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-f79552fbb2617c75076d886c (context by lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae)

```text
Art. 126.De kostprijs van de leveringen tijdens een periode van vertraging die te wijten is aan de leverancier, wordt berekend op basis van de meest voordelige eindprijs voor de [2 aanbesteder]2. Daartoe worden aan de samenstellende factoren van de [1 vastgestelde prijzen]1 voor de herziening de waarden toegekend die worden bepaald hetzij door verwijzing naar de contractuele leveringstermijn, hetzij door verwijzing naar de werkelijke leveringstermijn.
----------
(1)<KB 2014-02-07/10, art. 77, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-a7c18a4eb0bfc0591ba4244d (cited by lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae)

```text
Art. 127.[1 De aanbesteder verricht het nazicht en de betaling van het aan de leverancier verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de levering, voor zover de aanbesteder over de regelmatig opgemaakte factuur beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de leveringen verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de datum van ontvangst van de factuur door de aanbesteder niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de levering;
- indien de aanbesteder de factuur vóór de levering ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de levering.
Indien de levering in verschillende keren plaatsvindt, gaat de behandelingstermijn in op de datum van levering en dit voor elke gedeeltelijke levering.
De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn waarover de leverancier beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de leveringslijst of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;
2° dat nodig is om het antwoord van de leverancier te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 10, 008; Inwerkingtreding : 01-01-2025>
Afdeling 2. - Aanvullende bepalingen opdrachten voor leveringen met aankoop
Voorlopige opleveringen
```

### procurement-execution-rules-2013 p-4c228b1aa10af1b79188eb15 (context by lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae)

```text
Art. 128.Wanneer de [1 aanbesteder]1 vaststelt dat de leveringen niet in staat zijn om te worden opgeleverd of dat de leverancier merkelijk kleinere hoeveelheden aanbiedt dan in zijn aanvraag was vermeld, wordt de vraag tot oplevering van de leverancier als onbestaande beschouwd. De leverancier moet dan een nieuwe vraag tot oplevering indienen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-595fd861f69752e3d9d379a7 (context by lk-c6c0e3f9-f0aa-4cde-b2f9-c6707aac8aae)

```text
Art. 8.Wanneer [1 ...]1 door het in aanmerking nemen van een [1 variante of optie]1 een opdracht voor leveringen een opdracht voor diensten is geworden of omgekeerd, blijven de volgens de opdrachtdocumenten geldende uitvoeringsbepalingen in principe toepasselijk op de opdracht. Evenwel, in de mate dat de toepassing van één of meer van die bepalingen hierdoor onmogelijk zou worden, kan dit aanleiding geven tot wijzigingen die desgevallend in een bijakte worden opgenomen.
----------
(1)<KB 2017-06-22/01, art. 8, 004; Inwerkingtreding : 30-06-2017>
Afwijkingen en onbillijke bedingen
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-faq-invoice p-15bee4ef2a912785b70b9baa (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Aan het einde van de voorbereiding krijgt u een gestructureerde mededeling. Deze stelt ons in staat om de situatie van de onderneming waarvoor de inhouding werd toegepast en de reden ervan te achterhalen. Vermeld de gestructureerde mededeling bij de betaling van de inhouding.
Opmerking: gebruik een gestructureerde mededeling niet voor meerdere voorbereidingen, want elke mededeling is uniek (doordat ze specifieke informatie op basis van de voorbereiding bevat).
Voor het fiscale luik:
U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld.
Op welke rekening moet de inhouding op factuur worden gestort en wanneer?
De inhouding op factuur voor het sociale luik moet worden gestort op de rekening ‘Retenue Sociale Inhoudingen’:
BE76 6790 0001 9295; BIC: GEBABEBB.
De inhouding op factuur voor het fiscale luik moet worden gestort op de rekening van de FOD Financiën:
BE63 6792 0036 4008; BIC: GEBABEBB
In beide gevallen moet de betaling onmiddellijk, op hetzelfde moment als de betaling van de factuur, worden uitgevoerd.
Waarom is het aangewezen om gebruik te maken van de gestructureerde mededeling die door ‘checkinhoudingsplicht’ wordt gegenereerd?
Het gebruiken van de gestructureerde mededeling is voordelig voor beide partijen. De betaling wordt namelijk sneller verwerkt.
De gestructureerde mededeling bevat alle informatie die nodig is om zowel de onderneming die de betaling heeft uitgevoerd als de onderneming waarvoor deze inhouding werd toegepast, te identificeren.
De onderneming waarop de inhouding van toepassing is, ontvangt via e-Box Enterprise of per post een melding van de betaling.
Hoe wordt een inhouding op factuur verwerkt?
De inhouding op factuur wordt gebruikt om de vervallen schulden van de onderneming die aan de inhoudingsplicht onderworpen is te dekken.
Beperking van de inhouding op factuur
Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw). Met dit attest kunt u voorkomen dat de toegepaste inhouding niet in verhouding staat tot het werkelijke bedrag dat uw (onder)aannemer verschuldigd is.
Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast.
Voor het sociale luik:
```

### rsz-withholding-faq-invoice p-950a1d0cbbf0d17303d83c3b (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Stappen:
De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest voor het beperken van de inhouding via de website https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze en ontvangt een gestructureerde mededeling;
Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking.
Gebruik de gestructureerde mededeling bij het uitvoeren van de betaling.
Voor het fiscale luik:
De aanvraag moet online worden ingediend door uw (onder)aannemer via de website van de FOD Financiën: Fiscaal Attest Nieuw venster.
Dit attest is 20 dagen geldig. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw) u moet 15% van het totaalbedrag van de factuur (excl. btw) inhouden.
Contactgegevens voor vragen inzake de inhoudingsplicht
Fiscaal luik:
FOD Financiën:
cpic.finwithholdingobligation@minfin.fed.be,
tel: 02 572 57 57
Sociale luik:
RSZ:
inhoudingen@rsz.fgov.be
```

### rsz-withholding-faq-invoice p-07125259ff11e2a43ec71a65 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
RSVZ:
mailbox-ecl-ori@rsvz-inasti.fgov.be (zie ook volgende vraag)
Tel: 0800 12 018. Voor Nederlands, druk op 1 en toets daarna 4545 in.
PDOK:
info@opoc-pdok.be,
tel: 02/545.57.75
FBZB:
info@fseg-fbzb.be,
tel: 02/528.89.90
Contactgegevens van de Sociale Verzekeringsfondsen
Group S
tel. +32 2 555 15 20
e-mail: zelfstandige@groups.be
website: http://www.groups.be Nieuw venster
Xerius
tel. +32 78 15 05 52
e-mail: info@xerius.be
website: http://www.xerius.be Nieuw venster
Liantis sociaal verzekeringsfonds vzw
tel. +32 2 212 22 30
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9; excerpt; retrieve the complete passage with source.passages)

```text
[... 2237 characters before]
 de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aa
[... 24 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### procurement-execution-rules-2013 p-02f587b72371cba856ebadbf (cited by lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e)

```text
Art. 11.[2 De leidende ambtenaar wordt door de aanbesteder schriftelijk aangeduid uiterlijk bij de sluiting van de opdracht. Deze aanduiding mag reeds geschieden in de opdrachtdocumenten.]2
Indien de leiding van en de controle op de uitvoering worden toevertrouwd aan een ambtenaar van de [1 aanbesteder]1, wordt elke eventuele beperking van zijn bevoegdheden aan de opdrachtnemer betekend, tenzij dit in de opdrachtdocumenten is gebeurd.
Indien de leiding van en de controle op de uitvoering worden toevertrouwd aan een persoon buiten de [1 aanbesteder]1, wordt de draagwijdte van zijn eventueel mandaat betekend aan de opdrachtnemer, tenzij dit in de opdrachtdocumenten is gebeurd.
[2 De leidende ambtenaar mag worden vervangen in de loop van de uitvoering van de opdracht. Deze vervanging moet op schriftelijke wijze geschieden.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 11, 004; Inwerkingtreding : 30-06-2017>
Onderaannemers
```

### procurement-execution-rules-2013 p-0f7eb757a5509d7280571874 (context by lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e)

```text
Art. 12.[1 § 1. De opdrachtnemer blijft aansprakelijk ten opzichte van de aanbesteder wanneer hij de uitvoering van zijn verbintenissen geheel of gedeeltelijk aan derden toevertrouwt. De aanbesteder heeft geen enkele contractuele band met die derden.
§ 2. In volgende gevallen doet de opdrachtnemer verplicht een beroep op een of meerdere vooraf bepaalde onderaannemer(s):
1° wanneer de opdrachtnemer voor zijn kwalitatieve selectie in verband met de criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, gebruik heeft gemaakt van de draag kracht van vooraf bepaalde onderaannemers overeen komstig artikel 73, § 1, van het koninklijk besluit klassieke sectoren, artikel 72 van het koninklijk besluit speciale sectoren of artikel 79 van het koninklijk besluit defensie en veiligheid, al naargelang ;
2° wanneer de aanbesteder het inzetten van bepaalde onderaannemers oplegt aan de opdrachtnemer.
Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder.
Enkel in het in het eerste lid, onder 2°, bedoelde geval, staat de aanbesteder in voor de financiële en economische draagkracht en de technische en beroepsbekwaamheid van de betreffende onderaannemer(s).
§ 3. Wanneer de opdrachtnemer bepaalde onderaannemers in zijn offerte heeft voorgedragen overeenkomstig artikel 74 van het koninklijk besluit klassieke sectoren, artikel 73 van het koninklijk besluit speciale sectoren of artikel 140 van het koninklijk besluit defensie en veiligheid, al naargelang, kan de eerstgenoemde, wanneer hij in de uitvoering gebruik maakt van onderaanneming, daarbij in principe alleen beroep doen op de betreffende voorgedragen onderaannemers, tenzij wanneer hij de toestemming van de aanbesteder verkrijgt tot het inzetten van een andere onderaannemer.
Het eerste lid is niet van toepassing in het geval waarbij de aanbesteder, overeenkomstig artikel 12/2, zou hebben verzocht om vervanging van de betreffende onderaannemer(s) omdat deze zich in een uitsluitingsgrond bevind(en)t.
§ 4. Wanneer het om een overheidsopdracht voor werken gaat verwijst de aanbesteder in de opdrachtdocumenten naar de rechtstreekse vordering van de onderaannemer conform artikel 1798 van het Burgerlijk Wetboek.]1
----------
(1)<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>
```

### welfare-act-1996 p-57dd32c82ed377bc09aa8948 (context by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
Art. 32duodecies.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> Ter verdediging van de rechten van de personen op wie [2 deze afdeling]2 van toepassing is, kunnen in alle geschillen waartoe de toepassing [2 van deze afdeling]2 aanleiding zou kunnen geven, in rechte optreden :
1° de representatieve werknemers- en werkgeversorganisaties, zoals die bij artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en paritaire comités zijn bepaald;
2° de representatieve vakorganisaties in de zin van artikel 7 van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten en instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
4° de [3 rechtspersonen die de voorwaarden voorzien in artikel 17, tweede lid, 1° tot 3°, van het Gerechtelijk Wetboek vervullen]3, wanneer door de feiten van geweld, pesterijen of ongewenst seksueel gedrag afbreuk is gedaan aan hetgeen zij statutair nastreven.
5° [1 het interfederaal Centrum voor gelijke kansen en bestrijding van discriminatie en racisme opgericht door het samenwerkingsakkoord van 12 juni 2013]1
6° het Instituut voor de gelijkheid van vrouwen en mannen, opgericht door de wet van 16 december 2002 in de geschillen die betrekking hebben op het geslacht.) <W 2007-01-10/33, art. 12, 1°, 015; Inwerkingtreding : 16-06-2007>
(De bevoegdheid van de in het eerste lid bedoelde organisaties doet geen afbreuk aan het recht van de persoon die meent het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk om zelf op te treden of in het geding tussen te komen ".
De in het eerste lid, (...), bedoelde organisaties kunnen hun bevoegdheid evenwel enkel uitoefenen mits (de persoon die meent het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk) ermee akkoord gaat. <W 2007-01-10/33, art. 12, 3° en 4°, 015; Inwerkingtreding : 16-06-2007>
----------
(1)<W 2013-08-17/43, art. 14, 028; Inwerkingtreding : 15-03-2014>
(2)<W 2014-03-28/21, art. 3, 030; Inwerkingtreding : 01-09-2014>
(3)<W 2018-12-21/09, art. 144, 038; Inwerkingtreding : 10-01-2019>
```

### welfare-act-1996 p-36c57e24d53232c2e5a06e3f (cited by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
Art. 32terdecies.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> § 1. [2 De werkgever mag noch de arbeidsverhouding van de werknemer bedoeld in paragraaf 1/1 beëindigen, noch een nadelige maatregel treffen ten aanzien van dezelfde werknemer na de beëindiging van de arbeidsverhoudingen, om redenen die verband houden met de indiening of de inhoud van het verzoek tot formele psychosociale interventie voor feiten van geweld of pesterijen op het werk, de klacht, de rechtsvordering of de getuigenverklaring.
Bovendien mag de werkgever tijdens de arbeidsverhouding, ten aanzien van dezelfde werknemer en om dezelfde redenen als deze bedoeld in het eerste lid, geen nadelige maatregel treffen, behalve wanneer het gaat om een preventiemaatregel die, overeenkomstig artikel 32/2, § 4, wordt genomen om het gevaar uit te schakelen, de schade te voorkomen of te beperken, en voor zover deze een proportioneel en redelijk karakter heeft.]2
[1 § 1/1. [2 Genieten de bescherming bedoeld in paragraaf 1, de werknemers die, voor feiten van geweld of pesterijen op het werk die geen verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, de volgende stappen ondernemen :]2
1° de werknemer die op het vlak van de onderneming of instelling die hem tewerkstelt, overeenkomstig de geldende procedures, een verzoek tot formele psychosociale interventie heeft ingediend [2 voor feiten van geweld of pesterijen op het werk]2;
2° de werknemer die een klacht heeft ingediend bij de met het toezicht belaste ambtenaar bedoeld in artikel 80, waarbij hij de tussenkomst van deze ambtenaar verzoekt om één van de volgende redenen :
a) de werkgever heeft geen preventieadviseur gespecialiseerd in de psychosociale aspecten van het werk aangeduid;
b) de werkgever heeft niet voorzien in procedures die in overeenstemming zijn met afdeling 2 van dit hoofdstuk;
c) volgens de werknemer heeft het verzoek tot formele psychosociale interventie [2 voor feiten van geweld of pesterijen op het werk]2 er niet toe geleid dat een einde werd gesteld aan de feiten [2 ...]2;
d) volgens de werknemer werden de procedures van afdeling 2 van dit hoofdstuk niet wettig toegepast;
3° de werknemer die een klacht heeft ingediend bij de politiediensten, bij het openbaar ministerie of bij de onderzoeksrechter, waarbij hij hun tussenkomst verzoekt om één van de volgende redenen :
a) de werkgever heeft geen preventieadviseur gespecialiseerd in de psychosociale aspecten van het werk aangeduid;
b) de werkgever heeft niet voorzien in procedures die in overeenstemming zijn met afdeling 2 van dit hoofdstuk;
c) volgens de werknemer heeft het verzoek tot formele psychosociale interventie [2 voor feiten van geweld of pesterijen op het werk]2 er niet toe geleid dat een einde werd gesteld aan de feiten [2 ...]2;
d) volgens de werknemer werden de procedures van afdeling 2 van dit hoofdstuk niet wettig toegepast;
e) de interne procedure is niet geschikt, gelet op de ernst van de feiten waarvan hij het voorwerp is geweest;
4° de werknemer die een rechtsvordering instelt of voor wie een rechtsvordering wordt ingesteld met het oog op het doen naleven van de bepalingen van afdeling 2 van dit hoofdstuk;
5° de werknemer die optreedt als getuige doordat hij, in het kader van het onderzoek van een verzoek tot formele psychosociale interventie [2 voor feiten van geweld of pesterijen op het werk]2, in een ondertekend en gedateerd document de feiten die hij zelf heeft gezien of gehoord en die betrekking hebben op de toestand die het voorwerp is van het verzoek, ter kennis brengt van de preventieadviseur bedoeld in artikel 32sexies, § 1, of doordat hij optreedt als getuige in rechte.]1
§ 2. [1 De bewijslast van de in § 1 bedoelde redenen en rechtvaardiging berust bij de werkgever, wanneer de arbeidsverhouding werd beëindigd of de maatregelen werden getroffen binnen twaalf maanden [2 die volgen op het moment waarop de werkgever kennis heeft genomen of redelijkerwijs kennis kon hebben van de indiening van het verzoek tot formele psychosociale interventie voor feiten van geweld of pesterijen op het werk, van de klacht of van het afleggen van de getuigenverklaring]2.
Deze bewijslast berust eveneens bij de werkgever wanneer deze beëindiging plaatsvond of deze maatregel werd getroffen nadat een rechtsvordering werd ingesteld, en dit tot drie maanden [2 na de dag waarop de gerechtelijke beslissing in kracht van gewijsde is getreden]2.]1
§ 3. Wanneer de werkgever de arbeidsverhouding beëindigt of de arbeidsvoorwaarden eenzijdig wijzigt in strijd met de bepalingen van § 1, kan de werknemer, of de werknemersorganisatie waarbij hij is aangesloten, verzoeken hem opnieuw in de onderneming of de instelling op te nemen onder de voorwaarden die bestonden [1 voor de beëindiging of de wijziging]1.
```

### welfare-act-1996 p-4488061399b91062782ce324 (cited by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
Het verzoek moet met een aangetekende brief gebeuren binnen dertig dagen volgend op de datum van de kennisgeving van de opzegging, van de beëindiging zonder opzegging of van de eenzijdige wijziging van de arbeidsvoorwaarden. De werkgever moet zich binnen dertig dagen volgend op de kennisgeving van de brief over het verzoek uitspreken.
De werkgever die de werknemer opnieuw in de onderneming of de instelling opneemt of hem zijn functie onder de voorwaarden die bestonden [1 voor de beëindiging of de wijziging]1 laat uitoefenen, moet het wegens ontslag of wijziging van de arbeidsvoorwaarden gederfde loon betalen alsmede de werkgevers- en werknemersbijdragen op dat loon storten.
§ 4. (De werkgever moet in de volgende gevallen een vergoeding betalen aan de werknemer :
1° wanneer de werknemer na het in § 3, eerste lid bedoelde verzoek niet opnieuw wordt opgenomen of zijn functie niet kan uitoefenen onder de voorwaarden die bestonden [1 voor de beëindiging of de wijziging]1 en de rechter geoordeeld heeft dat het ontslag of de eenzijdige wijziging van de arbeidsvoorwaarden indruist tegen de bepalingen van § 1;
2° wanneer de werknemer het in § 3, eerste lid bedoelde verzoek niet heeft ingediend en de rechter geoordeeld heeft dat het ontslag of [1 de door de werkgever getroffen maatregel]1 indruist tegen de bepalingen van § 1.
Deze vergoeding is, naar keuze van de werknemer, gelijk aan hetzij een forfaitair bedrag dat overeenstemt met het brutoloon voor zes maanden, hetzij aan de werkelijk door de werknemer geleden schade. In laatstgenoemd geval moet de werknemer de omvang van deze schade bewijzen.) <W 2007-01-10/33, art. 13, c), 015; Inwerkingtreding : 16-06-2007>
§ 5. (...). <W 2007-01-10/33, art. 13, d), 015; Inwerkingtreding : 16-06-2007>
[2 § 6. De schadevergoeding bedoeld in paragraaf 4 kan worden gecumuleerd met de schadevergoeding bedoeld in artikel 32decies, § 1/1.
§ 7. De bescherming bedoeld in dit artikel geldt niet in geval van misbruik van de procedures. Dit misbruik kan aanleiding geven tot het betalen van een schadevergoeding.
§ 8. De bescherming van dit artikel is niet van toepassing op de werknemers die de stappen ondernemen bedoeld in paragaaf 1/1 voor feiten van geweld of pesterijen op het werk die verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, of ongewenst seksueel gedrag op het werk. Deze werknemers genieten de bescherming van de wetgeving betreffende de strijd tegen discriminatie.]2
----------
(1)<W 2014-02-28/21, art. 21, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 14, 045; Inwerkingtreding : 01-06-2023>
Art. 32terdecies/1. [1 Wanneer een procedure op grond van een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk wordt aangevat op het niveau van de onderneming of instelling, brengt de preventieadviseur bedoeld in artikel 32sexies, § 1, de werkgever op de hoogte :
1° van zodra het verzoek werd aanvaard overeenkomstig de nadere regels vastgesteld door de Koning, van het feit dat de werknemer die dit verzoek heeft ingediend een bescherming tegen nadelige maatregelen geniet;
2° van het feit dat de werknemer die optreedt als getuige doordat hij, in het kader van het onderzoek van het verzoek, in een ondertekend en gedateerd document de feiten die hij zelf heeft gezien of gehoord en die betrekking hebben op de toestand die het voorwerp is van het verzoek, ter kennis brengt van de preventieadviseur bedoeld in artikel 32sexies, § 1, een bescherming tegen nadelige maatregelen geniet, voor zover deze werknemer heeft ingestemd met deze mededeling.
De getuige in rechte deelt zelf aan de werkgever mee dat er een bescherming tegen nadelige maatregelen op hem van toepassing is. In de oproeping en de dagvaarding wordt vermeld dat het aan de werknemer toekomt zijn werkgever op de hoogte te brengen van zijn bescherming.
In de andere gevallen dan deze bedoeld in het eerste en tweede lid, is de persoon die de klacht, waarbij de werknemer zijn tussenkomst verzoekt voor de redenen vermeld in artikel 32terdecies, § 1/1, 2° en 3°, in ontvangst neemt ertoe gehouden zo snel mogelijk de werkgever op de hoogte te brengen van het feit dat een klacht werd ingediend en dat de betrokken persoon derhalve een bescherming tegen nadelige maatregelen geniet.
Wanneer een werknemer of een organisatie bedoeld in artikel 32duodecies, eerste lid, een rechtsvordering instelt met het oog op het doen naleven van de bepalingen van deze afdeling, komt het aan de werknemer toe om zijn werkgever op de hoogte te brengen van het feit dat hij een bescherming tegen nadelige maatregelen geniet.]1
----------
```

### welfare-act-1996 p-bf0c3515befbaf1c2ba7af1f (context by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
(1)<Ingevoegd bij W 2023-04-07/29, art. 15, 045; Inwerkingtreding : 01-06-2023>
Afdeling 3. [1 - Mededeling van informatie en toegang tot documenten.]1
----------
(1)<W 2014-02-28/21, art. 22, 029; Inwerkingtreding : 01-09-2014>
```

### procurement-execution-rules-2013 p-5de9f996cbb94918fbf3c5b1 (context by lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 47.§ 1. Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, inactief is gebleven of middelen heeft aangevoerd die door de [2 aanbesteder]2 als niet gerechtvaardigd worden beoordeeld, kan deze laatste de ambtshalve maatregelen vermeld in paragraaf 2 treffen.
De [2 aanbesteder]2 mag de ambtshalve maatregelen nochtans treffen zonder het verstrijken van de termijn bedoeld in artikel 44, § 2, af te wachten wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven.
§ 2. De ambtshalve maatregelen zijn :
1° het eenzijdig verbreken van de opdracht, in welk geval de [4 aanbesteder, behoudens in het in artikel 49, eerste lid, 1°, bedoelde geval, van rechtswege]4 het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag. Deze maatregel sluit de toepassing uit van iedere vertragingsboete op het deel waarop de verbreking slaat;
2° de uitvoering in eigen beheer van het geheel of van een deel van de niet-uitgevoerde opdracht;
3° het sluiten van één of meerdere opdrachten voor rekening met één of meerdere derden voor het geheel of een deel van de nog uit te voeren opdracht.
De maatregelen onder het eerste lid, 2° en 3°, worden getroffen op kosten en risico van de in gebreke gebleven opdrachtnemer. Nochtans vallen de vertragingsboetes en straffen die bij de uitvoering van een opdracht voor rekening worden toegepast, ten laste van de nieuwe opdrachtnemer.
§ 3. De beslissing van de [2 aanbesteder]2 om tot de gekozen ambtshalve maatregel over te gaan, wordt bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer bekendgemaakt.
Vanaf deze kennisgeving mag de in gebreke gebleven opdrachtnemer niet meer tussenkomen in de uitvoering van het gedeelte van de opdracht onderworpen aan de ambtshalve maatregel.
Wanneer tot het sluiten van een overeenkomst voor rekening wordt overgegaan, wordt een exemplaar van de opdrachtdocumenten aangaande de te sluiten opdracht, bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer verzonden.
§ 4. Wanneer de prijs van de uitvoering in eigen beheer of deze van de nieuwe overeenkomst, welke voor rekening werd gesloten, hoger is dan die van de oorspronkelijke opdracht, draagt de in gebreke gebleven opdrachtnemer de meerkosten. In het tegenovergestelde geval komt het verschil ten goede aan de [2 aanbesteder]2.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 25, 004; Inwerkingtreding : 30-06-2017>
Overige sancties
```

### procurement-execution-rules-2013 p-250313752ad50898308f827e (cited by lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 48.[1 Onverminderd de in artikel 70 van de wet bedoelde mogelijkheid om corrigerende maatregelen te laten gelden en de in dit besluit bedoelde sancties, kan de in gebreke gebleven opdrachtnemer door de aanbesteder voor een periode van drie jaar van deelname aan haar opdrachten worden uitgesloten, meer bepaald wanneer hij blijk heeft gegeven van een aanzienlijke of voortdurende tekortkoming bij de toepassing van een wezenlijk voorschrift in de loop van de uitvoering van de opdracht, dan wel wanneer de opdrachtnemer de bepalingen van artikel 5, § 1, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd.
De betrokkene wordt vooraf gehoord om zich te verdedigen en de gemotiveerde beslissing wordt hem betekend.
In de schorsingsbeslissing moet verwezen worden naar het onderhavig artikel.
De periode van uitsluiting bedraagt drie jaar. Voor de berekening van de termijn van drie jaar is artikel 69, tweede lid, van de wet van toepassing.
De in onderhavige bepaling vermelde sanctie is van toepassing onverminderd de in artikel 19 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde sancties. De in onderhavige bepaling vermelde sanctie moet aanzien worden als een "vergelijkbare sanctie" in de zin van artikel 69, tweede lid, 7°, van de wet.]1
----------
(1)<KB 2017-06-22/01, art. 26, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5b0d549d9254dd0a6e03fb17 (context by lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1)

```text
Art. 49.[1 Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, geen middelen heeft aangevoerd of middelen heeft aangevoerd die door de aanbesteder als niet gerechtvaardigd worden beoordeeld, treft deze laatste één of meer van de volgende maatregelen, indien hij op eender welk ogenblik vaststelt dat de opdrachtnemer de bepa lingen van artikel 5, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd:
1° de toepassing van een ambtshalve maatregel. In geval van eenzijdige verbreking van de opdracht door de aanbesteder, brengt dit niet met zich mee dat deze laatste het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag;
2° indien het een aannemer van werken betreft, een voorstel tot sanctie bij toepassing van artikel 19 van de wet van 21 maart 1991 houdende regeling van de erkenning van aannemers van werken;
3° de in artikel 48 bedoelde beslissing tot uitsluiting.
Wanneer de aanbesteder op grond van het onderhavige artikel een maatregel neemt, deelt deze dit onverwijld mee aan de auditeur-generaal van de Belgische Mededingings autoriteit. De melding bevat een omschrijving van de betreffende opdracht, een kopij van de voornaamste stukken en een verwijzing naar het onderhavige artikel.]1
----------
(1)<KB 2017-06-22/01, art. 27, 004; Inwerkingtreding : 30-06-2017>
Teruggave vertragingsboetes en straffen
```

### royal-decree-2001-01-25 p-458f8b9a502300f9070207db (cited by lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11)

```text
4° worden bediend door werknemers die hiervoor speciaal zijn opgeleid.
9. b. Installaties en toestellen onder druk moeten, overeenkomstig de vigerende wetsvoorschriften, regelmatig
worden nagekeken en aan tests en controles worden onderworpen.
10. Uitgravingen, bouwputten, ondergrondse werkzaamheden, tunnels, grondverzetwerkzaamheden.
10. a. Bij een uitgraving, bouwput, ondergronds werk of tunnel moeten passende voorzorgsmaatregelen
worden genomen :
1° door middel van passende stut- of taludwerkzaamheden;
Pagina 33 van 37 Copyright Belgisch S taatsblad 18-04-2023
2° om gevaren in verband met het vallen van personen, materiaal of voorwerpen dan wel overstromingsgevaar
te voorkomen;
3° om te zorgen voor voldoende ventilatie op alle werkplekken zodat er een gezonde werkomgeving ontstaat
die niet gevaarlijk of schadelijk is voor de luchtwegen;
4° om de werknemers de gelegenheid te bieden om zich in geval van brand, overstroming of instorting in
veiligheid te brengen.
10. b. Vóór het begin van de grondverzetwerkzaamheden moeten maatregelen worden getroffen om gevaren
in verband met ondergrondse kabels en andere distributiesystemen op te sporen en tot een minimum te
beperken.
10. c. Er moeten veilige wegen naar en vanuit de uitgraving worden aangelegd.
10. d. De uitgegraven aarde, het materiaal en de voertuigen die in gebruik zijn moeten op veilige afstand van de
uitgravingen worden gehouden; in voorkomend geval moet passend hekwerk worden geplaatst.
```

### royal-decree-2001-01-25 p-026431281fa996001641d1cb (context by lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11)

```text
11. Sloopwerkzaamheden.
Indien de sloop van een gebouw of een werk gevaar kan opleveren :
1° moeten passende voorzorgen, methoden en procedures worden aanvaard;
2° mogen de werkzaamheden slechts worden gepland en uitgevoerd onder toezicht van een bevoegd persoon.
12. Metaal- en betonconstructies, bekisting en zware prefabelementen.
12. a. Metaal- en betonconstructies en hun onderdelen, bekistingen, prefabelementen of tijdelijke stutten en
schoren mogen slechts worden gemonteerd of gedemonteerd onder toezicht van een bevoegd persoon.
12. b. Er moeten toereikende voorzorgsmaatregelen worden getroffen om de werknemers te beschermen
tegen gevaren die samenhangen met de breekbaarheid of de tijdelijke instabiliteit van een werk.
12. c. Bekistingen, tijdelijke stutten en schoren moeten zodanig ontworpen, berekend, geïnstalleerd en
onderhouden worden dat zij zonder gevaar de spanning kunnen dragen waaraan zij kunnen blootstaan.
13. Bouwkuipen en caissons.
13. a. Alle bouwkuipen en caissons moeten :
1° goed geconstrueerd zijn, met geschikt en stevig materiaal dat voldoende resistent is;
2° voorzien zijn van een adequate uitrusting die de werknemers in staat stelt een veilig onderkomen te vinden
wanneer water of materiaal binnendringt.
13. b. Een bouwkuip of caisson mag slechts worden gebouwd, geïnstalleerd, aangepast of gedemonteerd
onder toezicht van een bevoegd persoon.
13. c. Alle bouwkuipen en caissons moeten regelmatig door een bevoegd persoon worden geïnspecteerd.
14. Werken op het dak.
```

### royal-decree-2001-01-25 p-c102da4addf8965aeeecc3d4 (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
§ 4. Het document bedoeld in § 1, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-ontwerp;
2° de tijd die de coördinator-ontwerp en zijn eventuele medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-8223994ab218d6a347a74ffe (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 4sexies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Naast de uitvoering van
de opdrachten bedoeld in artikel 18 van de wet is de coördinator-ontwerp, inzonderheid, belast met de volgende
taken :
1° hij stelt het veiligheids- en gezondheidsplan op en neemt er de keuzen, bedoeld in artikel 17 van de wet in op,
alsook de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste
op de bouwplaats aanwezig moet zijn;
2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;
3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen
voorzover deze elementen hen betreffen;
4° hij zorgt ervoor dat de betrokkenen schriftelijk in kennis worden gesteld van hun eventuele gedragingen,
handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes; daartoe mag hij ook
een coördinatiedagboek aanwenden;
5° hij adviseert de opdrachtgevers inzake de overeenstemming van het document gevoegd bij de offertes,
bedoeld in artikel 30, tweede lid, 1°, met het veiligheids- en gezondheidsplan en stelt hen in kennis van eventuele
niet-overeenstemmingen;
6° hij opent het postinterventiedossier, houdt het bij en vult het aan;
7° hij draagt het veiligheids- en gezondheidsplan, het eventuele coördinatiedagboek en het
postinterventiedossier over aan de opdrachtgevers en stelt die overdracht en het einde van het ontwerp van
bouwwerk schriftelijk vast.
```

### royal-decree-2001-01-25 p-82e001d2f840f07d46047a4c (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 4septies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De opdracht van de
coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 4sexies, 7°.
Onderafdeling II.De coördinatie van de verwezenlijking van het bouwwerk
```

### royal-decree-2001-01-25 p-0b47b8d2936ffbaf6b226cc4 (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
§ 3. Het document bedoeld in artikel 9, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, het aantal adjuncten van de coördinator-ontwerp en de wijze waarop zij worden
aangesteld;
2° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-ontwerp;
3° de tijd die de coördinator-ontwerp en zijn eventuele adjuncten en medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-5276170001d49793ec39ac4d (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 11. Naast de uitvoering van de opdrachten bedoeld in artikel 18 van de wet is de coördinator-ontwerp,
inzonderheid, belast met de volgende taken :
1° hij stelt het veiligheids- en gezondheidsplan op, (en neemt er de keuzen, bedoeld in artikel 17 van de wet in
op, alsook de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten
minste op de bouwplaats aanwezig moet zijn); <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-01-
2005>
2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;
3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen voor
zover deze elementen hen betreffen;
4° hij adviseert de (opdrachtgevers) inzake de overeenstemming van het document gevoegd bij de offertes,
bedoeld in artikel 30, tweede lid, 1°, met het veiligheids- en gezondheidsplan en stelt hen in kennis van eventuele
niet-overeenstemmingen; <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>
5° hij opent het coördinatiedagboek en postinterventiedossier, houdt ze bij en vult ze aan (...); <KB 2005-01-
19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>
6° hij draagt het veiligheids- en gezondheidsplan, het coördinatiedagboek en het postinterventiedossier over
aan de (opdrachtgevers) en stelt die overdracht en het einde van het ontwerp van bouwwerk vast in het
coördinatiedagboek en in een afzonderlijk document. <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-
01-2005>
```

### royal-decree-2001-01-25 p-2508d05341e3fad7107fc743 (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 12. De opdracht van de coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 11, 6°.
Onderafdeling II. - De coördinatie van de verwezenlijking van het bouwwerk.
```

### royal-decree-2001-01-25 p-f11a9dd4aa60c311d85790ad (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 4octies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De coördinatie,
uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de verwezenlijking van het bouwwerk
niet verder gezet, wanneer alle werken door één enkele aannemer worden uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### royal-decree-2001-01-25 p-fda5297d4e5befc15e6e61c9 (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 13. De coördinatie, uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de
verwezenlijking van het bouwwerk niet verdergezet, wanneer alle werken door één enkele aannemer worden
uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### vat-royal-decree-1-1992 p-1fc47cc36463a75d533e057b (context by lk-ff637aee-3ad8-476d-a9ab-9a83a9f50767)

```text
Art. 29.De inschrijvingen in de registers bedoeld in de artikelen 23, 25 en 28 worden zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven. Voor elk gebruik moeten de registers genummerd worden en vervolgens voorgelegd worden (om geviseerd en geparafeerd te worden) op het controlekantoor van de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert.
(De in de artikelen 23, [1 24bis, 24ter,]1 25 en 28 bedoelde registers kunnen op geïnformatiseerde wijze worden gehouden overeenkomstig de modaliteiten bepaald [1 door de Minister van Financiën of zijn gemachtigde]1.) <KB 2007-05-17/35, art. 16, 025; Inwerkingtreding : 01-04-2007>
----------
(1)<KB 2019-12-11/14, art. 4, 046; Inwerkingtreding : 01-01-2020>
```

### vat-royal-decree-1-1992 p-5e08b9ea55f5adc7cfaef049 (cited by lk-ff637aee-3ad8-476d-a9ab-9a83a9f50767)

```text
Art. 30.[1 Voor zover het BTW-identificatienummer krachtens artikel 53quater van het Wetboek dient te worden medegedeeld, moet dit nummer worden vermeld op alle contracten, facturen, bestelbons, verzendingsnota's en andere stukken met betrekking tot de economische activiteit van de betrokken persoon.
De leden van een BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek, mogen op de in het eerste lid bedoelde stukken die zij uitreiken, enkel het sub-BTW-identificatienummer vermelden dat hen werd toegekend krachtens artikel 50, §§ 1, eerste lid, 6° of 2, tweede lid, van het Wetboek.]1
----------
(1)<KB 2009-12-09/10, art. 8, 027; Inwerkingtreding : 01-01-2010>
HOOFDSTUK V. [1 - Tijdelijke bepaling]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 28, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-e39cd1aed43e66e3c8a10327 (context by lk-ff637aee-3ad8-476d-a9ab-9a83a9f50767)

```text
Art. 30bis.[1 Wanneer, in afwijking van artikel 21bis, § 1, eerste lid, de exploitant van een inrichting waar regelmatig maaltijden worden verbruikt of de traiteur die regelmatig cateringdiensten verricht een ander kasregister gebruikt dan het in het koninklijk besluit van 30 december 2009 bedoeld geregistreerd kassasysteem, is hij ertoe gehouden om van 1 januari 2013 tot en met [2 31 december 2015]2 kasticketten te blijven uitreiken door middel van dit kasregister.
Bij gebrek aan een dergelijk kasregister gedurende voornoemde periode, moet de bovenbedoelde belastingplichtige de rekening of het ontvangstbewijs uitreiken bedoeld in artikel 22, § 1, eerste lid, 2°.
Zodra deze belastingplichtige in dezelfde periode het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 in gebruik neemt, moet hij een kasticket uitreiken overeenkomstig artikel 2, punt 4 van dit besluit.]1
----------
(1)<KB 2013-12-15/07, art. 3, 036; Inwerkingtreding : 01-01-2014>
(2)<KB 2015-02-22/11, art. 1, 040; Inwerkingtreding : 01-01-2015>
```

