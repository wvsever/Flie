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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-2542192b-616d-48ce-aa0a-c893107bb971

- inputSha256: `53f4fe36d38db848067044e9a0f4f53aad4142dff5bf3c38e52be95240649a48`
- dependencyDigests: `{}`
- passages: flemish-social-supervision-amendment-decree-2023-10-27/p-2ac207e467a7acdb71edbf66 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-0724e43c5aaba6361f3440eb (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-2eb505c2dfddf3b2df0ab9d9 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-8095ef04504b79054e1ff000 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-4850a00d0dfa9caa77eaaab2 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-386eb0535ffd1a70e846ea91 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-fa1d542ac38580a180ce8b8c (context), flemish-social-supervision-amendment-decree-2023-10-27/p-c607e6fe65e626959511db39 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-9f4c27cd412b82bfefc07df0 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2542192b-616d-48ce-aa0a-c893107bb971","kind":"amendment","title":"Historical, never applied in this wording: Flemish decree of 27 October 2023, art. 6, amending art. 12/4: written statement plus due diligence for every direct subcontractor, data request, immediate report and 10-year retention cap; from its start on 1 January 2026 art. 12/4 applies as changed by the decree of 27 June 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"Art. 6. In artikel 12/4 van dezelfde wet, ingevoegd bij het decreet van 23 december 2016, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"\"In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e4","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte."},{"id":"e5","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.\""},{"id":"e6","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-4850a00d0dfa9caa77eaaab2","quote":"Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt."},{"id":"e7","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-c607e6fe65e626959511db39","quote":"Publicatie: 30 november 2023"},{"id":"e8","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-c607e6fe65e626959511db39","quote":"Inwerkingtreding : 10 december 2023"},{"id":"e9","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan."},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e12","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e13","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."},{"id":"e14","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen"},{"id":"e15","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer"},{"id":"e16","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-0724e43c5aaba6361f3440eb","quote":"Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond."},{"id":"e17","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT."},{"id":"e18","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e19","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e20","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e21","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"}],"actor":{"text":"Contractor and intermediate contractor (in the 2023 wording; the principal was added by the decree of 27 June 2025).","evidenceIds":["e2"]},"action":{"text":"Not the rule in force. As written in 2023, art. 6 amended art. 12/4 as follows: the predicate offences in §§1-3 are extended to art. 12/1, §1 of the Act and art. 22, 1° of the decree of 15 October 2021 (foreign self-employed); escaping liability under §1 for the direct subcontractor's illegal employment requires both a written statement and due diligence at appointment (supplied data on the subcontractor and its foreign workers and self-employed), asking for missing data and reporting a refusal immediately to the social inspectors; a party that knew of the illegal employment before the offence is still punished, and inspectors may prove that knowledge by any means; the fine is multiplied per foreign national; parties are GDPR controllers and data are kept at most ten years after the appointment ends. This text never applied as written: the due-diligence condition was replaced from the same start date (see timing).","evidenceIds":["e1","e2","e3","e4","e5","e9","e14","e15","e16","e12","e20"]},"timing":[{"text":"The decree was published on 30 November 2023 and generally in force on 10 December 2023, but art. 6 enters into force on a date set by the Flemish Government (art. 15).","evidenceIds":["e6","e7","e8"]},{"text":"The Flemish Government set that date in art. 2 of its decree of 26 April 2024: 1 January 2025 as published in the Gazette of 4 June 2024, replaced by 1 January 2026 by the decree of 20 December 2024 (in force 31 December 2024).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The 2023 wording of art. 12/4, §1, second paragraph, 2° (due diligence for every direct subcontractor) did not apply as such: the Justel consolidation shows it replaced by the decree of 27 June 2025, art. 3, in force 1 January 2026 (the same day art. 6 took effect), so that due diligence applies only where the direct contractor or subcontractor belongs to the risk sectors set by the Flemish Government, the principal is added and §1 does not apply to a natural-person principal using a contractor for exclusively private purposes; the decree of 19 June 2026, art. 2 added 'or activities' and the Government's power to set additional conditions, in force 19 July 2026. Justel still labels this version 'future law'. The rule in force is recorded from the consolidated art. 12/4.","evidenceIds":["e17","e18","e19","e20","e21"]}],"limitations":["Research package rq-38bd92f62c2853583c78ea399cb65086; Flemish decree of 27 October 2023 amending the Act of 30 April 1999, the social supervision decree of 30 April 2004 and other decrees (Vlaamse Codex HTML of the published text, Belgisch Staatsblad 30 November 2023), art. 6, art. 15 and the title block.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The consolidated Flemish art. 12/4 is recorded from the Act (package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3). Open question Q-f3643870-6cd7-4451-992a-17dfcad015cf on the start date is closed: the date is 1 January 2026.","Start date: the Gazette of 4 June 2024 gave 1 January 2025 for arts. 6 and 8, 2° (`flemish-foreign-workers-amendment-2024-04-26-gazette`). The Flemish government decree of 20 December 2024 (`flemish-foreign-workers-amendment-2024-12-20`), art. 1, replaced \"2025\" by \"2026\", in force 31 December 2024. The date of 1 January 2025 therefore never took effect, although Justel still shows it.","The decree of 27 June 2025 is not archived; it is known only from the Justel consolidation of the Act, which labels the version 'future law' and dates the 2023 change to 1 January 2025. This record describes the 2023 amendment only, not the rule in force.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from flemish-social-supervision-amendment-decree-2023-10-27 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"No day on which this wording applied as written: art. 6 starts on 1 January 2026, and the decree of 27 June 2025 changed art. 12/4 from that same day."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11","e12","e20"],"note":"Exclusive end: from 1 January 2026 art. 12/4 applies as changed by the decree of 27 June 2025. Parts of the 2023 text live on in that wording."},"verifiedOn":"2026-12-24"}}
```

## lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc

- inputSha256: `765571eddf3213fc17868818a0625f972ec668b3f672c727ffcd2fa0cd8cfcec`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-d4bff84210ad80f7db3d9f86 (context), programme-act-2006-limosa/p-ac1f3b6e8c744da017531ab7 (cited), programme-act-2006-limosa/p-5578117e63f2892c16cddb87 (context), programme-act-2006-limosa/p-b36a4e70b01f37fc56ec5326 (context), programme-act-2006-limosa/p-01134e434ba1c0a4b1cd21c6 (cited), programme-act-2006-limosa/p-603be276a48ab08b23739278 (context), programme-act-2006-12-27-gazette/p-7537bf8d9e90aed0c6b7bb02 (context), programme-act-2006-12-27-gazette/p-3ca1f4c233ee91889bf3fd51 (cited), programme-act-2006-12-27-gazette/p-016221c0d97510675806f077 (context), programme-act-2006-12-27-gazette/p-9f91082449d76b9305517942 (context), programme-act-2006-12-27-gazette/p-c7b71fd448171d2f06be888b (cited), programme-act-2006-12-27-gazette/p-f85c0de38f11cc3d92ae44fc (context), posting-act-royal-decree-2007-04-01/p-c7e51e78cd15db92dabe4ac7 (context), posting-act-royal-decree-2007-04-01/p-c0aab8adae346513a98dcd85 (cited), posting-act-royal-decree-2007-04-01/p-eec3902923ef946b7f38556f (context), posting-act-royal-decree-2007-04-01/p-4ecc345f54d2e01a2c5b2ae6 (context), posting-act-royal-decree-2007-04-01/p-b83011f7a531b781f1a895e8 (cited), posting-act-royal-decree-2007-04-01/p-fcd9c5f373c3c2d67d13a501 (context), posting-act-royal-decree-2007-04-01/p-ed8be4288458ea84db81487e (context), posting-act-royal-decree-2007-04-01/p-0c62d8949029c10564a27156 (cited), posting-act-royal-decree-2007-04-01/p-87c650c41bd6be163fd1abb0 (context), wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (context), wage-protection-act-1965/p-babc0833fd791adb135df614 (cited), wage-protection-act-1965/p-f78b273552aebf88e0222b80 (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc","kind":"exception","title":"Historical (1 April 2007 to 29 December 2016): Programme Act (I) 2006 art. 148, original Wage Protection Act art. 15bis § 2: posting employers were temporarily exempted from the Belgian pay statement if they kept equivalent home-country documents available on request; replaced from 30 December 2016 (§ 5 on the pay statement afterwards still applies)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"§ 2. De werkgevers zijn gedurende een door de Koning vastgestelde"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"periode vrijgesteld van het opstellen van de in artikel 15 bedoelde"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"afrekening voor zover zij, gedurende de in § 1 bedoelde tewerkstel-"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"lingsperiode, een afschrift van de documenten betreffende het loon"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"bepaald door de wetgeving van het land waar de werkgever gevestigd"},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"ter beschikking houden van de door de Koning aangewezen ambtena-"},{"id":"e7","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"ren, op hun verzoek. Zij kunnen van de verplichting vergelijkbare"},{"id":"e8","sourceId":"programme-act-2006-limosa","passageId":"p-ac1f3b6e8c744da017531ab7","quote":"met de beperkte duur van hun activiteiten in België of de bijzondere"},{"id":"e9","sourceId":"programme-act-2006-limosa","passageId":"p-01134e434ba1c0a4b1cd21c6","quote":"periode zijn de werkgevers verplicht de in artikel 15 bedoelde"},{"id":"e10","sourceId":"programme-act-2006-limosa","passageId":"p-01134e434ba1c0a4b1cd21c6","quote":"afrekening op te stellen overeenkomstig ditzelfde artikel. »."},{"id":"e11","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-3ca1f4c233ee91889bf3fd51","quote":"De werkgevers zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen van de in artikel 15 bedoelde afrekening"},{"id":"e12","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-c7b71fd448171d2f06be888b","quote":"Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel."},{"id":"e13","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden."},{"id":"e14","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>"},{"id":"e15","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-b83011f7a531b781f1a895e8","quote":"Inwerkingtreding : 1 april 2007"},{"id":"e16","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0c62d8949029c10564a27156","quote":"Gelet op de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, inzonderheid op artikel 15bis, ingevoegd bij de wet van 27 december 2006;"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15"},{"id":"e19","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."}],"actor":{"text":"Employers within the meaning of art. 15bis, § 1 of the Wage Protection Act of 12 April 1965 (employers of workers in Belgium who habitually work abroad or were recruited abroad).","evidenceIds":["e1","e3"]},"action":{"text":"Were exempted until 29 December 2016, for a period set by the King, from drawing up the pay statement (afrekening) of art. 15 of the Wage Protection Act.","evidenceIds":["e1","e2","e11","e17"]},"conditions":[{"text":"During the employment period they kept a copy of the pay documents required by the law of the employer's country of establishment, equivalent to the art. 15 pay statement, available to officials designated by the King at their request.","evidenceIds":["e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"The King could also exempt them from keeping equivalent documents available, taking into account the limited duration or particular nature of their activities in Belgium.","evidenceIds":["e7","e8"]}],"timing":[{"text":"This 2006 wording of art. 15bis, §§ 1 to 4, applied from 1 April 2007 (entry into force of chapter VIII of Title IV, art. 167) until 29 December 2016: the Act of 11 December 2016, art. 11, replaced §§ 1 to 4 from 30 December 2016 (current § 2: delivery of comparable documents and translations on request). § 5 keeps its 2006 wording.","evidenceIds":["e17","e18","e19"]},{"text":"After the period set by the King under § 2, the employers must draw up the art. 15 pay statement in accordance with that article (§ 5). This paragraph was not replaced in 2016 and is also recorded with the current text in lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23.","evidenceIds":["e9","e10","e12"]}],"quantities":[{"text":"The period set by the King under this 2006 wording of § 2 (1 April 2007 to 29 December 2016) is unknown: the royal decree of 1 April 2007 (in force from 1 April 2007) sets it in art. 1, but only the wording of art. 1 from 1 February 2018 (royal decree of 5 December 2017) is archived. That wording sets twelve months for the current art. 15bis, § 2 (replaced from 30 December 2016) and is not the period of this 2006 text.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Original Gazette text of 28 December 2006, read in the workinginbelgium copy (programme-act-2006-limosa, registry status SUPERSEDED) and in the Gazette page (programme-act-2006-12-27-gazette). The current Wage Protection Act art. 15bis is recorded in lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23.","Art. 15bis § 1 (definition of employers) sits in another research package and is summarised, not quoted, in the actor text.","Research proposition, not validated; not legal advice and not an executable rule.","Follow-up 2026-12-10: the royal decree setting the period is now read: royal decree of 1 April 2007 (posting-act-royal-decree-2007-04-01, Justel, text to 10 November 2022, legislation), art. 1: twelve months, wording from 1 February 2018 (see lk-68807b89-6824-4d1a-b598-95191d8e276a). Its earlier wording (1 April 2007 to 31 January 2018) is not in the archive, so the period that applied then stays open. The royal decree of 29 March 2002 (posting-act-royal-decree-2002-03-29) is repealed from 1 April 2007 by art. 5 of the 2007 decree and predates art. 15bis; the royal decree of 15 July 2020 (posting-act-royal-decree-2020-07-15) only inserts art. 4ter (12-to-18-month notification) and changes no document period. The 2006 wording of §§ 2 and 5 is confirmed in the Gazette text.","LR5 improvement 2026-12-16: the twelve-month period (royal decree of 1 April 2007, art. 1, wording from 1 February 2018) belongs to the current art. 15bis, § 2 and not to this 2006 wording; verified in the archived Wage Protection Act consolidation (§§ 1 to 4 replaced by the Act of 11 December 2016, art. 11, from 30 December 2016). The quantity now states the period under the 2006 wording as unknown, and a timing claim gives the validity of the 2006 wording. The King used the exemption power of § 2, second sentence, only in the current wording: royal decree of 1 April 2007, art. 2 (from 1 February 2018), exempts employers from delivering comparable documents and translations for workers in the categories of the Limosa royal decree of 20 March 2007, art. 1, 4° to 11°; any exemption under the 2006 wording is unknown (earlier wording not archived).","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Historical reading of the 2006 text. Current rule: Wage Protection Act art. 15bis as consolidated, lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23, and the twelve-month period of the royal decree of 1 April 2007, lk-68807b89-6824-4d1a-b598-95191d8e276a."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e19"],"note":"Programme Act (I) of 27 December 2006, art. 167: the chapter enters into force on 1 April 2007."},"applicationUntil":{"status":"KNOWN","value":"2016-12-30","evidenceIds":["e17"],"note":"Exclusive end: the Act of 11 December 2016, art. 11, replaced §§ 1 to 4 from 30 December 2016. § 5 keeps its 2006 wording and still applies."},"verifiedOn":"2026-12-24"}}
```

## lk-49709833-f809-44e9-a109-44755655e473

- inputSha256: `8cbcd37662f278e6565998e3ea14f0143f3aa25acc35795a3a2e68f2782ed9a7`
- dependencyDigests: `{}`
- passages: deposit-consignment-office-act-2018-07-11/p-af677fd2f0d4e39082b1f885 (context), deposit-consignment-office-act-2018-07-11/p-d93a43e4e645f3ac39608c1a (cited), deposit-consignment-office-act-2018-07-11/p-ff2e0daa43fa2535efeb9725 (cited), deposit-consignment-office-act-2018-07-11/p-5f67f3b177ea4c07e8f4e376 (context), deposit-consignment-office-act-2018-07-11/p-4b1feb04a2e069a7a8e00d1c (context), deposit-consignment-office-act-2018-07-11/p-db899ad4c36b827fe0646db1 (cited), deposit-consignment-office-act-2018-07-11/p-19397f7c7aa60d6ee3720b73 (context), deposit-consignment-office-act-2018-07-11/p-359d3f7ba3a7f0a5a1e21eb0 (context), deposit-consignment-office-act-2018-07-11/p-f2072a3430700ab2f90fbd90 (cited), deposit-consignment-office-act-2018-07-11/p-f78f05881d1665754597b3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49709833-f809-44e9-a109-44755655e473","kind":"obligation","title":"Act of 11 July 2018 on the Deposit and Consignment Office, art. 6, with art. 7 § 1 (wording from 1 January 2020, confirmed only until 31 December 2024; the Act of 5 July 2022 was to change arts. 6 to 9 from 1 January 2025 and that text is not known here): in that wording the Office provides an electronic application to consign goods and request their return; legal persons and natural persons acting professionally (such as notaries, lawyers, receivers and bailiffs) must use it; persons established abroad are exempted, by an authorisation, when they show they lack the necessary computer means, and then act on paper","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-d93a43e4e645f3ac39608c1a","quote":"Voor natuurlijke personen die in het kader van hun beroepswerkzaamheid handelen, zoals notarissen, advocaten, curatoren, gerechtsdeurwaarders, alsook de rechtspersonen, is het gebruik van deze elektronische toepassing verplicht."},{"id":"e2","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-d93a43e4e645f3ac39608c1a","quote":"Art. 6. De Deposito- en Consignatiekas stelt een elektronische toepassing ter beschikking van haar gebruikers die toelaat goederen te consigneren en de teruggave ervan te vragen."},{"id":"e3","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-d93a43e4e645f3ac39608c1a","quote":"worden gelijkgesteld met een gewaarmerkte, gedagtekende en ondertekende aangifte of opvraging van consignatie."},{"id":"e4","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-ff2e0daa43fa2535efeb9725","quote":"Elke uitwisseling van informatie tussen de Deposito- en Consignatiekas en de burgers en rechtspersonen die rechtsgevolgen teweegbrengt wordt ingediend langs elektronische weg."},{"id":"e5","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-ff2e0daa43fa2535efeb9725","quote":"De in het buitenland gevestigde natuurlijke en rechtspersonen zijn vrijgesteld van de verplichting om een elektronische dienst te gebruiken voor het vervullen van de in deze wet en haar uitvoeringsbesluiten opgenomen verplichtingen voor zover zij aantonen dat zij niet over de nodige ge"},{"id":"e6","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-ff2e0daa43fa2535efeb9725","quote":"Een machtiging tot vrijstelling zal hen dan worden toegekend. In dit geval moet het verrichten van deze verplichtingen geschieden op papier. Deze vrijstelling is niet van toepassing op de personen die gemachtigd zijn om deze verplichtingen te voldoen."},{"id":"e7","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-ff2e0daa43fa2535efeb9725","quote":"In afwijking van het eerste lid, zijn de natuurlijke personen vrijgesteld van de verplichting om een elektronische dienst te gebruiken"},{"id":"e8","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-ff2e0daa43fa2535efeb9725","quote":"zolang zij niet over de nodige ge"},{"id":"e9","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-db899ad4c36b827fe0646db1","quote":"die in werking treden op 1 januari 2019 en van hoofdstuk 4, dat in werking treedt op 1 januari 2020."},{"id":"e10","sourceId":"deposit-consignment-office-act-2018-07-11","passageId":"p-f2072a3430700ab2f90fbd90","quote":"art. 6-9 gewijzigd in de toekomst door W 2022-07-05/06, art. 47-49, 004; Inwerkingtreding : 01-01-2025"}],"actor":{"text":"Legal persons (such as a construction company lodging a security) and natural persons acting in their professional activity; the Deposit and Consignment Office.","evidenceIds":["e1"]},"action":{"text":"In the wording confirmed until 31 December 2024: consign goods and request their return through the Office's electronic application. Whether the same duty applies from 1 January 2025 is unknown here.","evidenceIds":["e2","e1","e10"]},"conditions":[{"text":"A declaration or request filed through the application as instructed is treated as an authenticated, dated and signed declaration or request; every exchange of information with legal effect between the Office and citizens and legal persons goes by electronic means (art. 7 § 1, first paragraph).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Natural and legal persons established abroad are exempted when they show they lack the necessary computer means; an exemption authorisation is then granted and they act on paper; the exemption does not apply to persons authorised to act for them (art. 7 § 1, third paragraph). Natural persons are exempted from using an electronic service while they lack the necessary computer means, and then act on paper, unless they are authorised to act for others (art. 7 § 1, second paragraph); how this exemption relates to the art. 6 duty of natural persons acting professionally was not established.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Chapter 4 (arts. 6 to 10) applies from 1 January 2020 (art. 31). The Justel header notes that arts. 6 to 9 are amended by the Act of 5 July 2022, arts. 47 to 49, in force 1 January 2025, but the archived consolidated text shows no amendment marks in arts. 6 to 9: this record states the archived wording, and the wording in force since 1 January 2025 is unknown.","evidenceIds":["e9","e10"]}],"limitations":["Passages read: arts. 6 to 10 and 31 and the Justel header of deposit-consignment-office-act-2018-07-11.","Source: Justel consolidated Dutch text of the Act of 11 July 2018 on the Deposit and Consignment Office (deposit-consignment-office-act-2018-07-11; text updated to 1 June 2026; amended by Acts of 2 May 2019, 27 June 2021, 5 July 2022, 20 December 2023 and 30 May 2026). The extractor renders some accented characters and the degree and section signs as U+FFFD, so some quotes stop before such a character. Force on 16 December 2026 and amendments after 1 June 2026 were not verified.","The Act of 5 July 2022 is not archived; whether its arts. 47 to 49 changed the compulsory use of the application is unknown. The royal decree on access to and use of the application was not read.","For Flie: an office checklist could record that a security was lodged with the Office and keep the receipt date, reference and release dates as office data; Flie does not consign goods, connect to the Office's application, request releases or verify deposits.","Split on 16 December 2026 from the compound record lk-1c7ae15d-e5a6-4496-aa20-e9f6078ea29a, which joined independently amendable rules with different actors or triggers; this record states the compulsory use of the electronic application (art. 6) with the art. 7 § 1 exemptions.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1c7ae15d-e5a6-4496-aa20-e9f6078ea29a","evidenceIds":["e1"],"note":"Atomic successor: compulsory electronic application (art. 6) with art. 7 § 1 exemptions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e9"],"note":"Art. 31: chapter 4 enters into force on 1 January 2020. The King could set an earlier date; whether that happened was not checked."},"applicationUntil":{"status":"UNKNOWN","note":"The Justel header announces a change of arts. 6 to 9 from 1 January 2025 by arts. 47 to 49 of the Act of 5 July 2022, which is not archived. This wording is confirmed only until 31 December 2024; whether the duty changed or continued after that is unknown."},"verifiedOn":"2026-12-24"}}
```

## lk-49d1cd25-7710-4df0-8918-687b06868cf8

- inputSha256: `d356cb7d9faa8162c20e37933759e858a4d17fd324d42bfc16d6ba6ec2b2af98`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-9bfde55a9009f881a2a27e34 (context), programme-act-2006-12-27/p-f7757eb879f16e8557457391 (cited), programme-act-2006-12-27/p-b378b64fdc85b7801e7e4703 (context), programme-act-2006-12-27/p-a2635976460c5e03db36e50b (cited), programme-act-2006-12-27/p-a2a545b6232c35bf2f7d6d49 (context), vat-rates-table-a-xxxvii/p-1b2559a582d6332002ff18f1 (cited), vat-rates-table-a-xxxvii/p-8f3c6b6a38ead4294675643a (cited), vat-rates-table-a-xxxvii/p-b8e3790f861f44d135a84c82 (context), vat-rates-table-a-xxxvii/p-638d19de853b016c7aff07db (cited), vat-rates-table-a-xxxvii/p-4e51a2f74b1659a1e8c4b4d0 (cited), vat-rates-table-a-xxxvii/p-b251aa8dc6cdc74a8ebe3c00 (cited), vat-rates-table-a-xxxvii/p-0a1abb34c8f801879f70a195 (cited), vat-rates-table-a-xxxvii/p-4870c86291ae185e41773f55 (context), vat-rates-table-a-xxxvii/p-177521850729e59393f1deed (context), vat-rates-table-a-xxxvii/p-f29add83de881d3c91947dea (cited), vat-rates-table-a-xxxvii/p-a1fb30d9c776a8ab34df2c35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49d1cd25-7710-4df0-8918-687b06868cf8","kind":"exception","title":"Historical (1 January 2007 to 16 June 2010, while a registered contractor was required): rubric XXXVII of table A of royal decree No. 20, inserted by Programme Act (I) 2006 art. 56: 6% VAT on demolition and reconstruction of dwellings in the large cities, subject to private-dwelling use, a registered contractor and a prior declaration by the client; replaced since, the current rubric having other conditions","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"Afbraak en heropbouw van gebouwen in stadsgebieden"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"hetzij uitsluitend, hetzij hoofdzakelijk als priv"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"de handelingen moeten betrekking hebben op een woning die gelegen is in "},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"de handelingen moeten worden verstrekt en gefactureerd door een persoon die op het tijdstip van het sluiten van de aannemingsovereenkomst geregistreerd is als zelfstandige aannemer"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"de bouwvergunning;"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-a2635976460c5e03db36e50b","quote":"De artikelen 55 tot 57 treden in werking op 1 januari 2007."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"Het verlaagd tarief van 6 pct. is van toepassing op het werk in onroerende staat"},{"id":"e11","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-1b2559a582d6332002ff18f1","quote":"Tekst met ingang van 02.03.2026"},{"id":"e12","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-8f3c6b6a38ead4294675643a","quote":"de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e13","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-8f3c6b6a38ead4294675643a","quote":"b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"het besluit van de bevoegde overheid waarin de naleving van de in 2"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-f7757eb879f16e8557457391","quote":"stadsgebieden zoals bepaald door de bevoegde overheid van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005"},{"id":"e16","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"(De tekst van KB nr. 20, TABEL A, XXXVII, is ingevoegd met ingang van 01.01.2007 (Art. 55 en 56, W 27.12.2006, B.S. 28.12.2006 en art. 132, W 27.04.2007, B.S. 08.05.2007))"},{"id":"e17","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005"},{"id":"e18","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"- het (de) aannemingscontract(en)."},{"id":"e19","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;"},{"id":"e20","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e21","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-b251aa8dc6cdc74a8ebe3c00","quote":"werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e22","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-b251aa8dc6cdc74a8ebe3c00","quote":"zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties;"},{"id":"e23","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-b251aa8dc6cdc74a8ebe3c00","quote":"gehele of gedeeltelijke reiniging van een woning."},{"id":"e24","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-638d19de853b016c7aff07db","quote":"(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 3°, werd opgeheven met ingang van 17.06.2010 (Art. 7, KB 02.06.2010, B.S. 07.06.2010))"},{"id":"e25","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 4°, a), en 5°, werd gewijzigd met ingang van 01.01.2013 (Art. 27, KB 30.04.2013, B.S. 08.05.2013))"},{"id":"e26","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-f29add83de881d3c91947dea","quote":"Tabel A, Rubriek XXXVII, met ingang van 01.01.2024 [de rubriek werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)]"},{"id":"e27","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;"},{"id":"e28","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"3° de handelingen moeten worden verstrekt en gefactureerd door een persoon die op het tijdstip van het sluiten van de aannemingsovereenkomst geregistreerd is als zelfstandige aannemer"},{"id":"e29","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen."}],"actor":{"text":"Contractor performing, and client (bouwheer) commissioning, the demolition and related reconstruction of a dwelling between 1 January 2007 and 16 June 2010.","evidenceIds":["e2","e5","e16","e24"]},"action":{"text":"From 1 January 2007 to 16 June 2010, on the conditions below, the 6% reduced VAT rate applied to immovable work and the other operations listed in rubric XXXI § 3, 3° to 6°, whose object was the demolition and associated reconstruction of a dwelling.","evidenceIds":["e1","e2","e10","e16","e24"]},"conditions":[{"text":"After the works the dwelling was used exclusively or mainly as a private dwelling.","evidenceIds":["e3","e27"]},{"text":"The dwelling lay in one of the large cities listed in the royal decrees of 12 August 2000, 26 September 2001 and 28 April 2005 (urban policy), per the FisconetPlus coordination of the text from 1 January 2007. Art. 56 as published said: in one of the urban areas determined by the competent authority of those cities.","evidenceIds":["e4","e15","e17"]},{"text":"Until 16 June 2010 only: the operations were supplied and invoiced by a person registered as a contractor (arts. 400-401 ITC 1992) when the contract was concluded.","evidenceIds":["e5","e28","e24"]},{"text":"Before VAT became due, the client filed a declaration with the competent VAT office (private-dwelling use, with copies of the building permit and the contracts) and gave the contractor a copy. Art. 56 as published also asked for the authority's decision confirming the urban-area location; the FisconetPlus coordination does not.","evidenceIds":["e6","e7","e14","e8","e29","e18"]}],"timing":[{"text":"In force 1 January 2007 (art. 58).","evidenceIds":["e9"]},{"text":"Unofficial coordination (FisconetPlus history): the rubric was inserted with effect from 1 January 2007 by arts. 55 and 56 of the Programme Act and art. 132 of the Act of 27 April 2007 (Gazette 8 May 2007; not archived). In that 2007 text condition 2° refers to a dwelling in one of the large cities listed in the royal decrees (not to urban areas set by the city authority); the declaration is accompanied only by the building permit and the contract(s); 5° requires VAT to become chargeable at the latest on 31 December of the year of first occupation; 6° requires the invoice and its duplicate to state that the justifying elements are present, the client's declaration relieving the provider of liability save collusion or manifest non-compliance; and the rate never applies to works not on the dwelling itself (cultivation, garden works, fencing), to pools, saunas, mini-golf, tennis courts and similar installations, or to cleaning. The official wording of art. 132 was not read; whether the published art. 56 wording ever applied unamended is unknown.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Later versions per the same FisconetPlus history (unofficial): the registered-contractor condition (second paragraph, 3°) was repealed from 17 June 2010 (royal decree of 2 June 2010, art. 7), so it applied at most until 16 June 2010; the second paragraph, 4°, a) and 5° were amended from 1 January 2013 (royal decree of 30 April 2013, art. 27); the rubric was replaced from 1 January 2024 (Programme Act of 22 December 2023, arts. 58 and 60).","evidenceIds":["e24","e25","e26"]},{"text":"Historical: the rubric has since been replaced. In its text in force from 2 March 2026, § 1 covers the demolition of a building and the associated reconstruction of a dwelling on the same cadastral parcel, intended for occupation by the client as a natural person, with among other conditions a total habitable area of at most 200 m2; the urban-area condition of the 2007 text does not appear in it.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"6% VAT.","evidenceIds":["e10"]}],"limitations":["Research package rq-925921b940429a637779fcc659b1ccbc. Passage p-f7757eb879f16e8557457391 (art. 56); art. 58 (p-a2635976460c5e03db36e50b) is context.","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","This is the 2007 text of rubric XXXVII and is historical. The rubric without the registered-contractor condition (17 June 2010 to 31 December 2023, and the transitional rule after it) is in lk-c44d3879-4c08-4cbc-b938-ed6a4091997e. The current rubric (vat-rates-table-a-xxxvii, FisconetPlus, text from 2 March 2026, also in vat-rates-royal-decree-20-coordinated) was replaced several times: § 1 now covers demolition and reconstruction on the same cadastral parcel of a dwelling for the client's own use as sole dwelling (at most 200 m2 habitable area, declaration sent electronically before VAT becomes due), § 2 long-term social rental, § 3 sales of the rebuilt dwelling; no urban-area or contractor-registration condition appears in § 1. Only §§ 1-3 of the current text were read for this note; the history entries at the end of the archived page keep the older urban-area titles.","The archived Justel HTML shows replacement characters for section signs, degree signs and accented letters; quotes avoid them or keep them exactly.","For Flie (quotes and invoices), the reduced rate depends on client declarations and documents; at most Flie could hold the client's declaration as an attachment.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: two independent reviews (CURRENCY, MAJOR) found that the record presented the art. 56 wording as the rule applicable from 1 January 2007, while the FisconetPlus history of rubric XXXVII (vat-rates-table-a-xxxvii, p-4e51a2f74b1659a1e8c4b4d0, p-b251aa8dc6cdc74a8ebe3c00, p-638d19de853b016c7aff07db, p-0a1abb34c8f801879f70a195, p-f29add83de881d3c91947dea) gives a 2007 text that also reflects art. 132 of the Act of 27 April 2007. Where the two texts differ (location, documents) the conditions give both; the coordinated 2007 text and the dated later versions are added as timing claims from the unofficial coordination. The Act of 27 April 2007 and the royal decrees of 2 June 2010 and 30 April 2013 are not archived, so the official wording of those changes is unverified; no value from them is presented as settled."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2007-01-01","evidenceIds":["e9"],"note":"Programme Act (I) of 27 December 2006, art. 58."},"applicationFrom":{"status":"KNOWN","value":"2007-01-01","evidenceIds":["e9","e16"],"note":"Programme Act (I) 2006, art. 58. FisconetPlus gives the text as amended by art. 132 of the Act of 27 April 2007 from the same day; that Act is not archived, so from when the changed location and document wording applied is not verified in the official text."},"applicationUntil":{"status":"KNOWN","value":"2010-06-17","evidenceIds":["e24"],"note":"Exclusive: the last day of the rubric with the registered-contractor condition is 16 June 2010 (royal decree of 2 June 2010, art. 7, per FisconetPlus). The rubric without that condition ran until 31 December 2023."},"verifiedOn":"2026-12-24"}}
```

## lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627

- inputSha256: `86855b68e95ced62961b73fa2ee2e45487d3bfd7a525120b6e0cdb040f4d8ac4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-aef756fd49661ab3563aaa0f (context), wellbeing-at-work-code-2017/p-6fac31ca15e05925591276a7 (cited), wellbeing-at-work-code-2017/p-7fd27f0124239f38da31999f (cited), wellbeing-at-work-code-2017/p-6342c91d40bd3aaa9f4d9369 (cited), wellbeing-at-work-code-2017/p-6b06288c2c8d04321d5c69e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627","kind":"threshold","title":"Codex on well-being at work art. VI.3-2: asbestos means actinolite, amosite, anthophyllite, chrysotile, crocidolite and tremolite (CLP category 1A carcinogens); bonded asbestos is undamaged or good-condition asbestos cement, tiles and floor coverings, bitumen and roofing, and gaskets with cement, bitumen, plastic or glue binder, and all other asbestos-containing material is non-bonded; the limit value (8-hour TWA) is 0.01 fibres/cm3 from 21 December 2025 to 20 December 2029 and 0.002 fibres/cm3 from 21 December 2029; an asbestos inventory expert is a laboratory's competent person, an occupational hygiene adviser or a person competent under regional rules","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"als kankerverwekkende stoffen van categorie 1A zijn ingedeeld"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"chrysotiel, CAS-nummer 12001-29-5**;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"losgebonden asbest : alle andere asbesthoudende materialen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"tot en met 20 december 2025: de concentratie van asbestvezels in de lucht die gelijk is aan 0,1 vezel per cm3"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"met ingang van 21 december 2025 tot en met 20 december 2029: de concentratie van asbestvezels in de lucht die gelijk is aan 0,01 vezel per cm3"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshyg"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7fd27f0124239f38da31999f","quote":"(1)<KB 2025-12-19/29, art. 4, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6342c91d40bd3aaa9f4d9369","quote":"(2)<KB 2025-12-19/29, art. 59, 033; Inwerkingtreding : 21-12-2029>"}],"actor":{"text":"Applies to employers under book VI title 3 (asbestos).","evidenceIds":["e1"]},"action":{"text":"Use these definitions of asbestos, bonded and non-bonded asbestos and the inventory expert, and the limit value that applies on the date concerned (0.01 fibres/cm3 up to and including 20 December 2029).","evidenceIds":["e1","e2","e3","e4","e5","e8","e9","e7"]},"timing":[{"text":"Limit value by period: 0.1 f/cm3 up to 20 December 2025 (ended); 0.01 f/cm3 from 21 December 2025 up to 20 December 2029; 0.002 f/cm3 from 21 December 2029, when the derogation in point 4/1° is repealed.","evidenceIds":["e6","e7","e5","e11"]}],"quantities":[{"text":"Limit value 0.01 fibres per cm3 as an 8-hour time-weighted average, from 21 December 2025 up to and including 20 December 2029.","evidenceIds":["e7"]},{"text":"Limit value 0.002 fibres per cm3 as an 8-hour time-weighted average, from 21 December 2029.","evidenceIds":["e5","e11"]}],"limitations":["Research package rq-67eb2654e74a93a6ed9f3f30d570ab28 (wellbeing-at-work-code-2017). Assigned passages p-6fac31ca15e05925591276a7.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Definitions 1° (asbestos), 4°, 4/1° and 9° as amended: the footnote for marker 1, which follows the passage in the archived text, names the royal decree of 19 December 2025, art. 4, in force 22 December 2025. The archived text also holds a future version of art. VI.3-2 in which 4/1° is removed by art. 59 of the same decree with effect from 21 December 2029, which matches the end of the transitional values.","The FPS asbestos FAQ propositions from batch P1-059 describe guidance on these points; this proposition records the Codex text itself.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10"],"note":"Codex art. VI.3-2 as amended by the royal decree of 19 December 2025, art. 4. An earlier wording applied before this date. The text itself lets the value of 0.01 start on 21 December 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The definitions have no end date in the archived text. The limit value of 0.01 ends on 20 December 2029; from 21 December 2029 the value of 0.002 applies. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241

- inputSha256: `d02e56e68969543b91e9c994a39e536f5a33f1b325043b8f282a6a5c0b45002e`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-802d8a2c3579759f255d3d20 (context), unemployment-royal-decree-1991/p-fca3a89962f381bf747ad5e6 (cited), unemployment-royal-decree-1991/p-b67ce3658126f025243170a6 (context), unemployment-ministerial-decree-1991/p-05496d590511a6486a63bd8d (context), unemployment-ministerial-decree-1991/p-dd5bfa3ae394f4a5c55fe2fc (cited), unemployment-ministerial-decree-1991/p-a71f82bd3849de776a360dda (context), regulation-883-2004-consolidated-2026-11-01/p-cdff051562632dc2a5465a0f (context), regulation-883-2004-consolidated-2026-11-01/p-c380a56c74e81815ad672869 (cited), regulation-883-2004-consolidated-2026-11-01/p-b21d95d9780883c0d20abe15 (context), regulation-883-2004/p-06f6f4e7c6fcd6fcdf1585e4 (context), regulation-883-2004/p-982b17d48e7c0eaa396f3d53 (cited), regulation-883-2004/p-dd1dc295ae6c1ddbd42b21de (context), regulation-883-2004-consolidated-2026-11-01/p-7943c0c8239173ab9072e8db (context), regulation-883-2004-consolidated-2026-11-01/p-c3019c50cb1f82a14f370770 (cited), regulation-883-2004-consolidated-2026-11-01/p-5c992ead1d3f6b9f4849a013 (context), regulation-883-2004-consolidated-2026-11-01/p-d257f9df01f0d3ae077499f6 (context), regulation-883-2004-consolidated-2026-11-01/p-18087896aa9e69187edb21c4 (cited), regulation-883-2004-consolidated-2026-11-01/p-1454e0ade794f5a011b74df3 (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241","kind":"obligation","title":"Unemployment royal decree art. 66: to receive benefits every unemployed person must have his main residence in Belgium and actually stay there; the Minister sets the cases of benefits without actual stay (ministerial decree art. 39, including a frontier worker living abroad who is temporarily unemployed in Belgium)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-fca3a89962f381bf747ad5e6","quote":"Om uitkeringen te genieten moet de werkloze zijn (hoofdverblijfplaats) in Belgi"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-fca3a89962f381bf747ad5e6","quote":"hij moet bovendien effectief in Belgi"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-fca3a89962f381bf747ad5e6","quote":"De Minister bepaalt na advies van het beheerscomit"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-fca3a89962f381bf747ad5e6","quote":"de gevallen waarin en de voorwaarden waaronder uitkeringen toegekend kunnen worden aan de werkloze die niet effectief in Belgi"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-fca3a89962f381bf747ad5e6","quote":"<KB 2003-02-06/37, art. 2, 122; Inwerkingtreding : 01-04-2003>"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"De werkloze die niet effectief in Belgi"},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"voor de periode die hij op de controlekaart aanduidt als jaarlijkse vakantie, gedurende een periode van maximaal vier weken per kalenderjaar;"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"voor de periode van ten hoogste twee weken indien de directeur erkent dat het verblijf in het buitenland gewettigd is voor het zoeken naar een dienstbetrekking;"},{"id":"e9","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"indien hij een grensarbeider is, woonachtig in het buitenland, die in Belgi"},{"id":"e10","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"op onbezoldigde wijze deelneemt aan een culturele manifestatie"},{"id":"e11","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"op onbezoldigde wijze deelneemt aan een sportmanifestatie of een oefenkamp"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"voor de periode aangeduid bij ministeri"},{"id":"e13","sourceId":"regulation-883-2004-consolidated-2026-11-01","passageId":"p-c380a56c74e81815ad672869","quote":"Een persoon die volledig, gedeeltelijk of met tussenpozen werkloos is en die tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, stelt zich ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, of, in het geval van personen die gedeeltelijk of met tussenpozen werkloos zijn, indien van toepassing, van de werkgever voor wie hij of zij beschikbaar blijft."},{"id":"e14","sourceId":"regulation-883-2004-consolidated-2026-11-01","passageId":"p-c380a56c74e81815ad672869","quote":"Die persoon ontvangt een uitkering overeenkomstig de wetgeving van de bevoegde lidstaat, alsof hij of zij in die lidstaat woonde, en is onderworpen aan de rechten en plichten die door die wetgeving zijn vastgelegd. Die uitkering wordt door het orgaan van de bevoegde lidstaat verstrekt."},{"id":"e15","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde."},{"id":"e16","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"De gedeeltelijke of door onvoorziene omstandighedenwerkloos geraakte werkloze die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen."},{"id":"e17","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Deze uitkering wordt door het orgaan van de bevoegde lidstaat verleend."},{"id":"e18","sourceId":"regulation-883-2004-consolidated-2026-11-01","passageId":"p-c3019c50cb1f82a14f370770","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e19","sourceId":"regulation-883-2004-consolidated-2026-11-01","passageId":"p-18087896aa9e69187edb21c4","quote":"de artikelen 64 bis, 65 en 65 bis;"},{"id":"e20","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e21","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."}],"actor":{"text":"Every unemployed person claiming benefits, of any nationality, including a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"Must have his main residence in Belgium and must moreover actually stay in Belgium in order to receive benefits.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The Minister, after advice of the RVA management committee, determines the cases in which and the conditions under which benefits may be granted to an unemployed person who does not actually stay in Belgium (art. 66, second paragraph). The delegation covers actual stay only, not the main-residence requirement of the first paragraph.","evidenceIds":["e3","e4"]},{"text":"Art. 39 of the ministerial decree of 26 November 1991 lists those cases: up to four weeks a calendar year marked as annual holiday on the control card; up to two weeks where the office director accepts the stay abroad as justified to look for a job; a frontier worker living abroad who is placed on temporary unemployment in Belgium (3°); up to four weeks a calendar year of unpaid participation in a recognised cultural event or in a sports event or training camp, with the director's exemption; and periods set by ministerial decision.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]},{"text":"EU coordination: under art. 65(1) of Regulation (EC) No 883/2004, in the wording that applies today, a partially or intermittently unemployed person who resided in a Member State other than the competent State during the last activity makes himself available to his employer or the employment services of the competent State and receives benefits under that State's legislation as if residing there, paid by its institution.","evidenceIds":["e16","e15","e17"]}],"timing":[{"text":"The amendment note on the first paragraph shows that the parenthesised word 'hoofdverblijfplaats' (main residence) results from the royal decree of 6 February 2003, in force 1 April 2003; the former wording is not in a saved text.","evidenceIds":["e5"]},{"text":"Future wording: art. 65 as reworded by Regulation (EU) 2026/2359 applies only from 2 November 2028. For partially or intermittently unemployed persons it keeps the same result.","evidenceIds":["e13","e14","e18","e19"]}],"limitations":["Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (legislation); the passages have no recorded versionId. The extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Art. 39 of the ministerial decree is read in the archived Justel consolidation (source unemployment-ministerial-decree-1991, passage p-dd5bfa3ae394f4a5c55fe2fc); the conditions of cases 4° and 5° (prior request with an attestation, not a professional athlete, case 1° exhausted) are summarised, not quoted in full. The frontier-worker case is also recorded in lk-fe69c734-cfe8-414c-8b1e-836d986c038c.","The EUR-Lex consolidation of 1 November 2026 already prints the reworded art. 65 of Regulation 883/2004, although its art. 91 makes that wording applicable only from 2 November 2028. The wording that applies today is quoted from the consolidation of 31 July 2019 and is recorded in lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, with the separate rules for Luxembourg and for claims filed before the change.","Inference, not stated in the texts: art. 39, 3° of the ministerial decree lifts only the actual-stay requirement, because art. 66, second paragraph delegates only that; a frontier worker living abroad has no main residence in Belgium, so his entitlement despite the first paragraph rests on art. 65(1) of Regulation 883/2004, on the usual reading that Belgian temporary unemployment is partial unemployment in the Regulation's sense. That reading is not stated in the saved texts, and the Regulation does not cover frontier workers living outside the EU, EEA and Switzerland.","For Flie, a worker's residence country is personal data held only where a defined purpose requires it.","Split on 16 December 2026 from the compound record lk-c30bb3f4-64df-438b-89f8-b4f3e1f73c5b, which combined three independently amendable rules with different actors (arts. 43, 66 and 69 of the royal decree of 25 November 1991); quotations re-checked against the archived texts. This record: art. 66 (main residence and actual stay), with the ministerial cases and the EU coordination context.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c30bb3f4-64df-438b-89f8-b4f3e1f73c5b","evidenceIds":["e1","e2","e9"],"note":"Atomic successor: residence and actual-stay condition (art. 66), the original's evidence e4 to e6 and e12 to e15."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e20","e21"],"note":"Latest start among the parts of this record: Regulation 883/2004 applies from the entry into force of Regulation 987/2009. The residence and stay condition of art. 66 already applies in this wording from 1 April 2003 (e5)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for art. 66 in the archived text; later amendments not checked. Only the EU wording in the third exception is replaced from 2 November 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-66c4611f-8901-4d11-821f-6eb84cd86d86

- inputSha256: `807ed9deeebec73f9b7acd6fe2e47aa4fdd0bae734592886a42be3aa021cd67f`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-5b614de046625d0b072833fa (context), programme-act-2006-12-27/p-52798aee038caddda7d29100 (cited), programme-act-2006-12-27/p-6c72e64c1326ee0e10bdf345 (cited), programme-act-2006-12-27/p-9bfde55a9009f881a2a27e34 (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), vat-rates-royal-decree-20-coordinated/p-d916d78f32747bf92642d3da (context), vat-rates-royal-decree-20-coordinated/p-a7b3c0f4cca1db3790779f83 (cited), vat-rates-royal-decree-20-coordinated/p-317e21ca38b329df651fe1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66c4611f-8901-4d11-821f-6eb84cd86d86","kind":"amendment","title":"Historical (ended 31 December 2010 as set by this Act): Programme Act (I) 2006 arts. 53-54 limited the reduced-rate regimes of arts. 1bis and 1ter of royal decree No. 20 that applied from 1 January 2000 (immovable work, 6% rate) to 31 December 2010","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-52798aee038caddda7d29100","quote":"In artikel 1bis,"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-52798aee038caddda7d29100","quote":"worden de woorden \" tot en met 31 december 2010 \" ingevoegd tussen de woorden \" vanaf 1 januari 2000 \" en de woorden \", het werk in onroerende staat \"."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-6c72e64c1326ee0e10bdf345","quote":"In artikel 1ter, van hetzelfde besluit"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-6c72e64c1326ee0e10bdf345","quote":"worden de woorden \" tot en met 31 december 2010 \" ingevoegd tussen de woorden \" vanaf 1 januari 2000 \" en de woorden \" onderworpen aan het tarief van 6 pct. \""},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Inwerkingtreding : 7 januari 2007"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"(De tekst van KB nr. 20, Tabel A, Rubriek XXXVIII, werd opgeheven met ingang van 03.11.2022 (Art. 25, W 16.10.2022"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"Renovatie en herstel van privéwoningen."}],"actor":{"text":"Contractors and customers relying on the temporary 6% VAT regimes of arts. 1bis and 1ter of royal decree No. 20.","evidenceIds":["e1","e3"]},"action":{"text":"Inserted the end date 'up to and including 31 December 2010' after 'from 1 January 2000' in art. 1bis § 1 (immovable work) and in art. 1ter (operations subject to the 6% rate) of royal decree No. 20 of 20 July 1970. These regimes are no basis for a 6% rate today.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"As amended by this Act, the regimes ran from 1 January 2000 up to and including 31 December 2010.","evidenceIds":["e2","e4"]},{"text":"A later rubric XXXVIII of table A (renovation and repair of private dwellings) was repealed from 3 November 2022.","evidenceIds":["e7","e6"]}],"quantities":[{"text":"6% rate (art. 1ter).","evidenceIds":["e4"]}],"limitations":["Research package rq-925921b940429a637779fcc659b1ccbc. Passages p-52798aee038caddda7d29100 (art. 53) and p-6c72e64c1326ee0e10bdf345 (art. 54).","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","Historical provision. The content of arts. 1bis and 1ter of royal decree No. 20 as they stood in 2006 (which operations and dwellings they covered) is not in these passages and was not read. In the current coordination (vat-rates-royal-decree-20-coordinated, no. 39) art. 1bis is a lapsed article that applied until 31 March 2023 (its note links it to the 6% rate for electricity, now in table A rubric XIV § 1) and art. 1ter a lapsed article that applied until 31 December 2022, so these article numbers no longer hold the 2000 immovable-work regimes; their earlier history was not read. Whether a later act extended the regimes beyond 31 December 2010, and when rubric XXXVIII took over, is not in the archive and was not verified; a secondary source (lexgo.be, not archived) says that the Programme Act of 4 July 2011 made the 6% rate for renovation and labour-intensive repairs permanent. The current reduced rates for immovable work on private dwellings are in table A rubrics XXXI and XXXVII (vat-rates-table-a-xxxi, vat-rates-table-a-xxxvii).","The archived Justel HTML shows replacement characters for section signs, degree signs and accented letters; quotes avoid them or keep them exactly.","No direct Flie use; context only for historical VAT on construction invoices.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-07","evidenceIds":["e5"],"note":"General entry into force of the Programme Act (I) of 27 December 2006 in the Justel title block; art. 58 sets another date only for arts. 55 to 57. The regimes themselves applied from 1 January 2000."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e2","e4"],"note":"Exclusive: arts. 53 and 54 set 31 December 2010 as the last day. A later extension is not in the archive and was not verified."},"verifiedOn":"2026-12-24"}}
```

## lk-768f278b-7864-45fe-bcca-b0b9298182d3

- inputSha256: `35d017b579bc078eb165171227af1c924da3acbf40ed635974d9cb7025c62da6`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-03770896fc3d27b981ffc195 (context), pc124-cao-2022-05-12-basic-safety/p-7e8e1fcdf379eb6302e309f5 (cited), pc124-cao-2022-05-12-basic-safety/p-9cb1eaad4f7c6e38afeb1a0e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-768f278b-7864-45fe-bcca-b0b9298182d3","kind":"deadline","title":"Historical (1 April 2022 to 31 March 2023 at the latest): PC 124 basic safety training CAO 2022 art. 13: six-month transition from 1 April 2022, extendable by up to six months; the transition has ended","actor":{"text":"PC 124 employers and workers covered by the new basic safety training obligation.","evidenceIds":["e2"]},"action":{"text":"Had a transitional period of 6 months from entry into force (1 April 2022) to comply; it can no longer be relied on.","evidenceIds":["e1","e2","e6"]},"exceptions":[{"text":"For objective or practical organisational reasons the deadline could be extended by up to 6 months with the union delegation's agreement, or, without a union delegation, by notifying Constructiv; never beyond 31 March 2023.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 applies alongside and was not read here.","Historical: the transition has expired; relevant only for assessing compliance in 2022-2023.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e8e1fcdf379eb6302e309f5","quote":"1 april 2022. en vigueur le 1er avril 2022."},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e8e1fcdf379eb6302e309f5","quote":"overgangsperiode van 6 maanden vanaf de mois à compter de l'entrée en vigueur de cette"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-9cb1eaad4f7c6e38afeb1a0e","quote":"syndicale afvaardiging met maximaal 6 maanden moyennant accord avec la délégation syndicale."},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-9cb1eaad4f7c6e38afeb1a0e","quote":"termijn mits melding aan Constructiv met maximaal de maximum 6 mois moyennant notification à"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-9cb1eaad4f7c6e38afeb1a0e","quote":"6 maanden worden verlengd. Dit uitstel mag in Constructiv. En aucun cas, ce report ne peut"},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-9cb1eaad4f7c6e38afeb1a0e","quote":"geen gevallanger duren dan tot 31 maart 2023. dépasser le 31 mars 2023."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e1","e2"],"note":"Agreement of 12 May 2022, arts. 12 and 13: the transition runs from the entry into force on 1 April 2022."},"applicationUntil":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e6"],"note":"Exclusive: art. 13 allows no extension beyond 31 March 2023. Without an extension the transition ended after six months, before that date."},"verifiedOn":"2026-12-24"}}
```

## lk-7c821843-028c-41f9-a81f-43ee4a858532

- inputSha256: `10b441e30c6a15403d783daf09a5365f1d6070c3b78272f41ae3fb0b553233cb`
- dependencyDigests: `{}`
- passages: pc124-notice-repeal-royal-decree-2012-09-20/p-dd2879d87bdfeadaf9b78fa6 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-167348023427a3cf703009b7 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-54f8269b87e24bd6cb4fc540 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-07ea18f8b6775de36db3fe6c (context), pc124-notice-repeal-royal-decree-2012-09-20/p-beea7ca68d37595900f81359 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-45184e3b57c06a97c47f0a82 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-93acf1e3734afad9e035ad45 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-5333e897a53719ddc5f587c0 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-cb0a4d615f797411e7b73f28 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-e394a853d1b4101fa69f29bc (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-38f684ecab8236f9d7563090 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-dc7a9dc33bbf7e97198f1e58 (context), rva-first-day-notice-royal-decree-2014-02-03/p-a58f6f3ea0c46bc44dc4907e (cited), rva-first-day-notice-royal-decree-2014-02-03/p-810522306311c6ccc674cd1b (cited), rva-first-day-notice-royal-decree-2014-02-03/p-b1d5783cf41b932077064294 (cited), rva-first-day-notice-royal-decree-2014-02-03/p-dba39893f0091c200714ddf2 (cited), rva-first-day-notice-royal-decree-2014-02-03/p-e9961f4647ddb527360b0167 (cited), rva-first-day-notice-royal-decree-2014-02-03/p-e78a55482818a6a8dfe866b5 (cited), rva-first-day-notice-royal-decree-2014-02-03/p-cfbc13262f5023df27efac4f (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7c821843-028c-41f9-a81f-43ee4a858532","kind":"amendment","title":"Historical wording (1 October 2012 to 22 March 2014): the royal decree of 20 September 2012 rewrote art. 1 and inserted arts. 1bis and 1ter of the royal decree of 14 November 2011, so that all employers had to notify the RVA of the first day of actual suspension each month for technical disruption, bad weather and economic reasons, and repealed the PC 124 decree of 13 March 2011; the notification times were replaced from 23 March 2014","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-167348023427a3cf703009b7","quote":"Inwerkingtreding : 1 oktober 2012"},{"id":"e2","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-beea7ca68d37595900f81359","quote":"Artikel 1. In het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, wordt artikel 1 vervangen als volgt :"},{"id":"e3","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-beea7ca68d37595900f81359","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis"},{"id":"e4","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-beea7ca68d37595900f81359","quote":"de aard van de technische stoornis"},{"id":"e5","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-45184e3b57c06a97c47f0a82","quote":"Art. 2. In hetzelfde besluit wordt een artikel 1bis ingevoegd, luidende :"},{"id":"e6","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-45184e3b57c06a97c47f0a82","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de gewone activiteitsdag die daarop volgt"},{"id":"e7","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-45184e3b57c06a97c47f0a82","quote":"de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden"},{"id":"e8","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-93acf1e3734afad9e035ad45","quote":"Art. 3. In hetzelfde besluit wordt een artikel 1ter ingevoegd, luidende :"},{"id":"e9","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-93acf1e3734afad9e035ad45","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de gewone activiteitsdag die daarop volgt"},{"id":"e10","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-93acf1e3734afad9e035ad45","quote":"indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de gewone activiteitsdag die voorafgaat aan de voormelde eerste dag."},{"id":"e11","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-93acf1e3734afad9e035ad45","quote":"het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben"},{"id":"e12","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-e394a853d1b4101fa69f29bc","quote":"Art. 6. Het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comit"},{"id":"e13","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-38f684ecab8236f9d7563090","quote":"Art. 7. Op 1 oktober 2012 treden in werking :"},{"id":"e14","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-810522306311c6ccc674cd1b","quote":"3 FEBRUARI 2014. - Koninklijk besluit tot wijziging van het koninklijk besluit van 14 november 2011"},{"id":"e15","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-a58f6f3ea0c46bc44dc4907e","quote":"Inhoudstafel van 13 maart 2014"},{"id":"e16","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-b1d5783cf41b932077064294","quote":"wordt het eerste lid vervangen als volgt"},{"id":"e17","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-b1d5783cf41b932077064294","quote":"in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e18","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-dba39893f0091c200714ddf2","quote":"wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt"},{"id":"e19","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e9961f4647ddb527360b0167","quote":"op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e20","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e9961f4647ddb527360b0167","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren"},{"id":"e21","sourceId":"rva-first-day-notice-royal-decree-2014-02-03","passageId":"p-e78a55482818a6a8dfe866b5","quote":"In hetzelfde besluit wordt een artikel 3bis ingevoegd, luidende"},{"id":"e22","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e23","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e24","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"Employers who suspend employment contracts for technical disruption (art. 49), bad weather (art. 50) or lack of work for economic reasons (art. 51) of the Act of 3 July 1978.","evidenceIds":["e3","e6","e9"]},"action":{"text":"The decree amended the royal decree of 14 November 2011: art. 1 (technical disruption, after the seven-day period) was replaced and arts. 1bis (bad weather) and 1ter (economic reasons) were inserted. Until 22 March 2014 each required a communication to the RVA on the first day of actual suspension in each calendar month or the next normal working day; the times in force since then are in the later change under timing. The PC 124-specific royal decree of 13 March 2011 was repealed.","evidenceIds":["e2","e3","e5","e6","e8","e9","e12","e22","e23","e24"]},"conditions":[{"text":"Until 22 March 2014: for economic reasons, the communication could be made on the normal working day before the first day if the employer knew for certain the suspension would occur; the same option was in arts. 1 and 1bis. Since 23 March 2014 the advance communication for economic reasons may be made at the earliest on the fifth working day before the first day.","evidenceIds":["e10","e19","e22"]},{"text":"Content includes employer and worker identification, the first day of suspension in the month and the full address where the worker would normally have worked; for technical disruption also its nature (5°); for bad weather also the weather, the work in progress and why the work was impossible.","evidenceIds":["e4","e7","e11"]}],"timing":[{"text":"In force on 1 October 2012, together with chapter 2 of title 4 of the Programme Act of 22 June 2012.","evidenceIds":["e1","e13"]},{"text":"Later change: the royal decree of 3 February 2014 (Official Gazette 13 March 2014) replaced the first paragraph of arts. 1 and 1bis ('the working day' that follows or precedes instead of 'the normal day of activity'; the advance communication stays on the working day before the first day), replaced the first paragraph of art. 1ter (advance communication for economic reasons at the earliest on the fifth working day before the first day), inserted a cancellation paragraph in art. 1ter and inserted art. 3bis on how the cancellation is made. That decree has no entry-into-force article, so the general rule (tenth day after publication, 23 March 2014) applies.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"limitations":["Research package rq-e3fc31925c74c3b7bb376aac04355152 (batch P1-041). Assigned passages: p-beea7ca68d37595900f81359 (art. 1), p-45184e3b57c06a97c47f0a82 (art. 2) and p-93acf1e3734afad9e035ad45 (art. 3); the title block, art. 6 and art. 7 are context.","Royal decree of 20 September 2012 implementing chapter 2 of title 4 of the Programme Act of 22 June 2012 (Official Gazette 4 October 2012, Numac 2012204986); amending legislation. The amended provisions as currently consolidated are read in lk-5773e314 (art. 1), lk-56619d5f (art. 1bis) and lk-3b38bf97 (art. 1ter), from the archived consolidation rva-communications-royal-decree-2011 (updated to 20 July 2016). This proposition records only the 2012 amendment and its date, to avoid duplicating those readings.","Later change, read in the amending decree itself (rva-first-day-notice-royal-decree-2014-02-03, royal decree of 3 February 2014 as published in the Official Gazette of 13 March 2014, Numac 2014200559): art. 1 replaces the first paragraph of art. 1 and art. 2 that of art. 1bis, each now saying 'de werkdag' where the 2012 text said 'de gewone activiteitsdag' and keeping the advance communication on the working day before the first day; art. 3 replaces the first paragraph of art. 1ter (advance communication at the earliest on the fifth working day before the first day) and inserts a third paragraph allowing cancellation between the fifth working day before and the working day after the first day; art. 4 inserts art. 3bis (cancellation made under the arrangements of arts. 2 and 3). The decree has no entry-into-force article; the general ten-day rule gives 23 March 2014, the date in the Justel annotations of the 2011 consolidation. The consolidated art. 1ter in lk-3b38bf97 matches art. 3 word for word. Arts. 4 and 5 of the 2012 decree (cross-reference changes in arts. 2 and 3 of the 2011 decree) were read and not proposed.","HTML Gazette or Justel text extracted per block; accented characters are partly replaced by '�' in the extraction and quotes stop before them.","For Flie: shows from when the monthly first-day communication applies to all three suspension types; Flie may remind the office but must not send RVA communications itself.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e1","e13"],"note":"Royal decree of 20 September 2012, art. 7."},"applicationUntil":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e22","e23","e24"],"note":"Exclusive: the last day of the first paragraphs of arts. 1, 1bis and 1ter in this wording is 22 March 2014. The lists of data to communicate and the repeal of the decree of 13 March 2011 were not affected."},"verifiedOn":"2026-12-24"}}
```

## lk-874b6806-1bae-4cb2-95ec-35eddef1c943

- inputSha256: `0536980b573b5abde0c08e508d1f0bcf82fc95bac98b0536d8847a9a44227077`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxvii/p-6b3b8fadb75c50a8892461a4 (cited), vat-rates-table-a-xxxvii/p-659b3f3e422d094f306443db (cited), vat-rates-table-a-xxxvii/p-035072352fdfc8d4e810dfcf (cited), vat-rates-table-a-xxxvii/p-4bb3181ba79c6e94a9c768be (cited), vat-rates-table-a-xxxvii/p-a9436590a45de88e261eaa81 (cited), vat-rates-table-a-xxxvii/p-8db0cd77f7f8c8a186d68a22 (context), vat-rates-table-a-xxxvii/p-47578d261dea07277fbd690a (cited), vat-rates-table-a-xxxvii/p-7e4ed2a4c9278733c35df008 (cited), vat-rates-table-a-xxxvii/p-03767a9a47c6bb7494214784 (cited), vat-rates-table-a-xxxvii/p-bbef5482799ad2483b773633 (cited), vat-rates-table-a-xxxvii/p-a42613b066eadb82e46d4475 (context), vat-rates-table-a-xxxvii/p-08b051d2252324dd76323251 (cited), vat-rates-table-a-xxxvii/p-3d5ec7e845a78e77ef4af0f5 (context), vat-rates-table-a-xxxvii/p-b3bd2d8d368c707aac5e4c8f (context), programme-act-2023-12-22/p-48a67aeb930b1840d26f6667 (context), programme-act-2023-12-22/p-6621b0a850f5142829d299f3 (cited), programme-act-2023-12-22/p-44934c1f2db8b0318bb4b54d (context), various-fiscal-provisions-act-2024-05-12/p-7002e7077c3644ddf68c8ea2 (context), various-fiscal-provisions-act-2024-05-12/p-7107ed97ed79b2cf52546de2 (cited), various-fiscal-provisions-act-2024-05-12/p-b12107b3bb72318a71a42fcb (context), vat-rates-table-a-xxxvii/p-177521850729e59393f1deed (context), vat-rates-table-a-xxxvii/p-f29add83de881d3c91947dea (cited), vat-rates-table-a-xxxvii/p-a1fb30d9c776a8ab34df2c35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-874b6806-1bae-4cb2-95ec-35eddef1c943","kind":"amendment","title":"Historical (1 January to 31 May 2024): rubric XXXVII in the text of the Act of 22 December 2023: 6% for demolition-rebuild across Belgium covered the owner-occupier client (§ 1) and letting through a social rental agency or approved social-housing company (§ 2), plus a transitional sale by the builder (§ 3); replaced from 1 June 2024 (Act of 12 May 2024) and again from 29 July 2025","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-659b3f3e422d094f306443db","quote":"die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e2","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-035072352fdfc8d4e810dfcf","quote":"bestemd voor langdurende verhuur in het kader van het sociaal beleid en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e3","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-035072352fdfc8d4e810dfcf","quote":"1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of dat als woning wordt verhuurd in het kader van een door de bouwheer aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting toegekend beheersmandaat;"},{"id":"e4","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4bb3181ba79c6e94a9c768be","quote":"1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van een woning werd ingediend bij de bevoegde overheid vóór 1 juli 2023;"},{"id":"e5","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-a9436590a45de88e261eaa81","quote":"§ 4. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:"},{"id":"e6","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-7e4ed2a4c9278733c35df008","quote":"a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;"},{"id":"e7","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-bbef5482799ad2483b773633","quote":"die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e8","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-bbef5482799ad2483b773633","quote":"a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;"},{"id":"e9","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-47578d261dea07277fbd690a","quote":"bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e10","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-03767a9a47c6bb7494214784","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek."},{"id":"e11","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-6b3b8fadb75c50a8892461a4","quote":"werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)"},{"id":"e12","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-a9436590a45de88e261eaa81","quote":"31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;"},{"id":"e13","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-08b051d2252324dd76323251","quote":"werd vervangen (Art. 114, W 12.05.2024, B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422) met ingang van 01.06.2024 (Art. 115, W 12.05.2024)"},{"id":"e14","sourceId":"programme-act-2023-12-22","passageId":"p-6621b0a850f5142829d299f3","quote":"Art. 60. Artikel 58 treedt in werking op 1 januari 2024."},{"id":"e15","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7107ed97ed79b2cf52546de2","quote":"Art. 115. Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad."},{"id":"e16","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-f29add83de881d3c91947dea","quote":"Tabel A, Rubriek XXXVII, met ingang van 29.07.2025 [de rubriek werd vervangen (Art. 53, W 18.07.2025"},{"id":"e17","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4bb3181ba79c6e94a9c768be","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek."}],"actor":{"text":"Clients and builders of demolition-rebuild projects under the text in force from 1 January to 31 May 2024.","evidenceIds":["e1"]},"action":{"text":"From 1 January to 31 May 2024 the 6% rate applied for an owner-occupier client (§ 1), for letting via a social rental agency or approved social-housing company (§ 2) and, transitionally, for a sale by the builder (§ 3; permit applied for before 1 July 2023, VAT chargeable by 31 December 2024); § 4 of that text required the own-home conditions to stay met until 31 December of the fifth year after the year of first occupation.","evidenceIds":["e1","e2","e3","e4","e17","e5","e12"]},"timing":[{"text":"Text from 1 January 2024 (Act of 22 December 2023, arts. 58 and 60); replaced from 1 June 2024 (Act of 12 May 2024, arts. 114 and 115).","evidenceIds":["e11","e13","e14","e15"]},{"text":"Differences in the text from 1 June 2024: § 2 also covered other public or private legal persons with a social purpose, and a new § 4 covered long-term letting to a natural person who takes up domicile; § 1 (owner-occupier) and § 3 (sale, VAT chargeable by 31 December 2024) remained. The rubric was replaced again from 29 July 2025.","evidenceIds":["e6","e7","e8","e9","e10","e16"]}],"limitations":["Research package rq-c940c09a356d9a5722f8768ca9abfe04. Passages cited: p-659b3f3e422d094f306443db, p-035072352fdfc8d4e810dfcf, p-4bb3181ba79c6e94a9c768be, p-a9436590a45de88e261eaa81 (text from 1 January 2024); p-47578d261dea07277fbd690a, p-7e4ed2a4c9278733c35df008, p-03767a9a47c6bb7494214784, p-bbef5482799ad2483b773633 (text from 1 June 2024); heading p-6b3b8fadb75c50a8892461a4.","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXVII, as published on FisconetPlus (vat-rates-table-a-xxxvii): the current text 'met ingang van 02.03.2026', a history list and earlier versions back to 1 January 2007. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","Historical. The 1 June 2024 text is covered in detail by lk-0cf5b9fc-8893-47ee-9453-cc79cd861603 (§ 2), lk-4938592a-6af2-4579-abe0-8ff06626b44c (§ 4), lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-c495fe5e-5d15-4c6f-be20-ea779e508492 and lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b (from the Act of 12 May 2024); this proposition holds the 1 January 2024 text and names the differences. The text from 29 July 2025 is in lk-48b177b4 (§ 1), lk-5fa860c0 (§ 2), lk-1a224089 (§ 3) and lk-8defe6bf (§ 4). The further conditions of §§ 1 to 3, such as the maximum area, the declaration and the invoice statement, are not listed here.","For Flie: Flie does not decide the VAT rate or file the client's declaration. A project can hold the client's declaration copy and the permit-application date as office-entered documents, and the office chooses the rate per invoice line.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e14","e11"],"note":"Programme Act of 22 December 2023, art. 60: art. 58 enters into force on 1 January 2024."},"applicationUntil":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e13","e15"],"note":"Exclusive: the last day of this text is 31 May 2024. The Act of 12 May 2024 replaced the rubric; much of its substance continued in the new text."},"verifiedOn":"2026-12-24"}}
```

## lk-87eca3cb-f1a8-4866-b652-f33cd08f3571

- inputSha256: `5f0d6899fe30a9b9014a2e663a33a00dd3d5b2fb200e70a1cca64dd501a4f916`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxvii/p-0fbf841d0cc8e881d1159ab9 (context), vat-rates-table-a-xxxvii/p-4870c86291ae185e41773f55 (cited), vat-rates-table-a-xxxvii/p-0a1abb34c8f801879f70a195 (context), vat-rates-table-a-xxxvii/p-40703b340a7502454fc8c3e9 (context), vat-rates-table-a-xxxvii/p-3d5ec7e845a78e77ef4af0f5 (cited), vat-rates-table-a-xxxvii/p-6b3b8fadb75c50a8892461a4 (cited), vat-rates-table-a-xxxvii/p-167eb7e63be23f8743573824 (context), vat-rates-table-a-xxxvii/p-b3bd2d8d368c707aac5e4c8f (cited), vat-rates-table-a-xxxvii/p-08b051d2252324dd76323251 (cited), vat-rates-table-a-xxxvii/p-b0a7e93d117c83ee1dab1887 (context), vat-rates-table-a-xxxvii/p-a1e53191d248ed92eec8613e (cited), vat-rates-table-a-xxxvii/p-d586ff676d760f603ca6d074 (context), vat-rates-table-a-xxxvii/p-659b3f3e422d094f306443db (context), vat-rates-table-a-xxxvii/p-47578d261dea07277fbd690a (context), programme-act-2023-12-22/p-48a67aeb930b1840d26f6667 (context), programme-act-2023-12-22/p-6621b0a850f5142829d299f3 (cited), programme-act-2023-12-22/p-44934c1f2db8b0318bb4b54d (context), vat-circular-2025-c-2/p-54adcc0dc17840640a0982b6 (cited), vat-circular-2025-c-2/p-06a4128360d2b22fa20d814c (context), vat-circular-2025-c-44/p-1c48848de71b27af9e2932b8 (context), vat-circular-2025-c-44/p-824715abafdfc84628ab3336 (cited), vat-circular-2025-c-44/p-97e62cdd7e416e581e7856a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87eca3cb-f1a8-4866-b652-f33cd08f3571","kind":"deadline","title":"Historical transitional rule of rubric XXXVII (1 January 2024 to 30 June 2025): the former urban-area demolition-rebuild rubric (version of 31 December 2023) kept applying to operations not covered by the new rubric when the environmental permit for the rebuild was applied for before 1 January 2024 and VAT became chargeable by 30 June 2025 (31 December 2024 before the Act of 10 December 2024 extended it from 24 December 2024)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4870c86291ae185e41773f55","quote":"Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:"},{"id":"e2","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4870c86291ae185e41773f55","quote":"1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;"},{"id":"e3","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4870c86291ae185e41773f55","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek."},{"id":"e4","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-3d5ec7e845a78e77ef4af0f5","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek."},{"id":"e5","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-b3bd2d8d368c707aac5e4c8f","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 30 juni 2025 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek."},{"id":"e6","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-a1e53191d248ed92eec8613e","quote":"§ 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024)."},{"id":"e7","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-6b3b8fadb75c50a8892461a4","quote":"werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)"},{"id":"e8","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-08b051d2252324dd76323251","quote":"werd vervangen (Art. 114, W 12.05.2024, B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422) met ingang van 01.06.2024 (Art. 115, W 12.05.2024)"},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-6621b0a850f5142829d299f3","quote":"Art. 60. Artikel 58 treedt in werking op 1 januari 2024."},{"id":"e10","sourceId":"vat-circular-2025-c-2","passageId":"p-54adcc0dc17840640a0982b6","quote":"bijgevolg de toepassing ervan van 31.12.2024 tot uiterlijk 30.06.2025 (BS van 24.12.2024)."},{"id":"e11","sourceId":"vat-circular-2025-c-44","passageId":"p-824715abafdfc84628ab3336","quote":"zijn uitgedoofd op 30.06.2025."}],"actor":{"text":"Contractors and clients of demolition-rebuild works that qualified under the former urban-area rubric XXXVII.","evidenceIds":["e1"]},"action":{"text":"Until 30 June 2025: could still apply the former rubric (version of 31 December 2023) to operations the new rubric does not cover, if the permit for the rebuild was applied for before 1 January 2024 and VAT became chargeable by 30 June 2025 at the latest. The rule no longer applies to VAT chargeable after that date.","evidenceIds":["e1","e2","e5","e11"]},"timing":[{"text":"End date for chargeability: 31 December 2024 in the texts from 1 January 2024 (Act of 22 December 2023) and 1 June 2024 (Act of 12 May 2024); 30 June 2025 from 24 December 2024 (Act of 10 December 2024, art. 2).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"limitations":["Research package rq-c940c09a356d9a5722f8768ca9abfe04. Passages cited: p-4870c86291ae185e41773f55 (§ 7, text from 1 January 2024), p-3d5ec7e845a78e77ef4af0f5 (§ 8, text from 1 June 2024), p-b3bd2d8d368c707aac5e4c8f (§ 8, text from 24 December 2024), p-6b3b8fadb75c50a8892461a4 and p-08b051d2252324dd76323251 (version headings); rq-808c02efe5c23fe8152f615d3324a9f6: p-a1e53191d248ed92eec8613e (heading of the 24 December 2024 text).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXVII, as published on FisconetPlus (vat-rates-table-a-xxxvii): the current text 'met ingang van 02.03.2026', a history list and earlier versions back to 1 January 2007. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","Historical: the end date has passed. The Act of 10 December 2024 is not archived; the date 30 June 2025 rests on the FisconetPlus text and on circulars 2025/C/2 and 2025/C/44 (guidance). Circular 2025/C/2 adds that the extension served only projects already within the transitional scope in 2024. The bill text of this rule is in lk-44d305de-5acf-4768-b842-05593363f33b; this proposition adds the enacted texts and the extension.","For Flie: Flie does not decide the VAT rate or file the client's declaration. A project can hold the client's declaration copy and the permit-application date as office-entered documents, and the office chooses the rate per invoice line.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9","e7"],"note":"Programme Act of 22 December 2023, art. 60. The end date for chargeability was 31 December 2024 until the extension in force from 24 December 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e5","e6","e10","e11"],"note":"Exclusive: VAT had to be chargeable on 30 June 2025 at the latest. The extending Act of 10 December 2024 is not archived; FisconetPlus gives its text and two circulars confirm the date."},"verifiedOn":"2026-12-24"}}
```

## lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af

- inputSha256: `b341287b26e6d4384b3a28ff9f11d6f5d4e8fdafc3fa4c208e3201cfee50f3a0`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxi/p-82ce7fa7a2c474343f4a40b3 (context), vat-rates-table-a-xxxi/p-3b8363ce32308907003556d1 (cited), vat-rates-table-a-xxxi/p-e391cce40c9bf3f6df40641e (context), vat-rates-table-a-xxxi/p-c4a37fedc88148e3329036f9 (context), vat-rates-table-a-xxxi/p-27f7582253ac5e4d3ab13526 (cited), vat-rates-table-a-xxxi/p-79869f3f446665a7d4cbbaf2 (context), vat-rates-table-a-xxxi/p-03ad52474f1282ba2b56aaf9 (cited), vat-rates-table-a-xxxi/p-cdfb5e0ea71e38329ccca51f (cited), vat-rates-table-a-xxxi/p-d575a45a7a115e7629e94baa (context), vat-rates-table-a-xxxi/p-741684f4b6ac0f174d04a67f (context), vat-rates-table-a-xxxi/p-0bbfd53a625ca88e2b786387 (cited), vat-rates-table-a-xxxi/p-cc022031cc1ec265321bcdf7 (context), vat-rates-table-a-xxxi/p-02740017e0d7acb82b1d6a76 (context), vat-rates-table-a-xxxi/p-8f708916146447fc63d156cd (cited), vat-rates-table-a-xxxi/p-b8234317afcb46006e975329 (context), vat-rates-table-a-xxxi/p-99ba0d13c0d7014f955c9cd2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af","kind":"amendment","title":"Historical (1 January 1993 to 16 June 2010): rubric XXXI: the 6% rate for work on private dwellings required that the work be supplied and invoiced by a person registered as a contractor under Income Tax Code arts. 400 and 401 when the contract was concluded; the royal decree of 2 June 2010 removed that condition from 17 June 2010","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxi","passageId":"p-3b8363ce32308907003556d1","quote":"4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;"},{"id":"e2","sourceId":"vat-rates-table-a-xxxi","passageId":"p-27f7582253ac5e4d3ab13526","quote":"geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;"},{"id":"e3","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cdfb5e0ea71e38329ccca51f","quote":"geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;"},{"id":"e4","sourceId":"vat-rates-table-a-xxxi","passageId":"p-0bbfd53a625ca88e2b786387","quote":"4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker […];"},{"id":"e5","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Tabel A, rubriek XXXI, met ingang van 17.06.2010 [§ 1, 4°, werd gewijzigd (Art. 3, KB 02.06.2010, B.S. 07.06.2010)]"},{"id":"e6","sourceId":"vat-rates-table-a-xxxi","passageId":"p-03ad52474f1282ba2b56aaf9","quote":"is van toepassing met ingang van 01.01.1993 (Art. 2, A t/m O, KB 29.12.1992)"}],"actor":{"text":"Contractors invoicing work on private dwellings at 6% before 17 June 2010.","evidenceIds":["e1"]},"action":{"text":"Until 16 June 2010: had to be registered as contractors under ITC arts. 400-401 at the time the works contract was concluded; from 17 June 2010 the condition reads only that the work is supplied and invoiced to an end consumer.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Removed from 17 June 2010 (royal decree of 2 June 2010, art. 3).","evidenceIds":["e5"]}],"limitations":["Research packages rq-b7d63c4bff3fd42a0444c03eaa9be19a (p-3b8363ce32308907003556d1, p-0bbfd53a625ca88e2b786387, p-8f708916146447fc63d156cd) and rq-9f3e11f52515b61aa0984cdff669e820 (p-27f7582253ac5e4d3ab13526, p-cdfb5e0ea71e38329ccca51f).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXI, as published on FisconetPlus (vat-rates-table-a-xxxi): the current text 'met ingang van 29.07.2025', a history list and earlier versions back to 1 January 1993. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","The registration of contractors under ITC arts. 400-401 was itself abolished around the same time; that was not checked here. The urban demolition-rebuild rubric XXXVII had the same condition (see this batch).","For Flie: Flie does not decide the VAT rate. A quote or invoice can carry the rate and the statement the office chooses, and a work order can hold the dwelling's first-occupation year as office-entered data; historical conditions matter only for corrections of old invoices.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-01-01","evidenceIds":["e6"],"note":"Start of the oldest archived text of rubric XXXI per FisconetPlus. An earlier version of the condition may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2010-06-17","evidenceIds":["e5"],"note":"Exclusive: the last day of the registration condition is 16 June 2010 (royal decree of 2 June 2010, art. 3, per FisconetPlus). The rest of rubric XXXI, § 1 continued."},"verifiedOn":"2026-12-24"}}
```

## lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63

- inputSha256: `36d176af7b43fdc9bbeb69daf0a7832a5e48326708fb598d5cec0374ec8dbcc1`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (cited), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (context), flemish-foreign-workers-amendment-2025-10-24/p-93b5afb094bb53ead2422728 (cited), flemish-foreign-workers-amendment-2025-10-24/p-51bf827e066fae7a8796759e (context), flemish-foreign-workers-amendment-2026-09-04/p-9947f33c55b16efd6543dbf0 (context), flemish-foreign-workers-amendment-2026-09-04/p-3bf9b0d4b847b8a67d89ca2b (cited), flemish-foreign-workers-amendment-2026-09-04/p-eb433e28e1afc5f13f6b8593 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63","kind":"amendment","title":"Historical (1 January 2026 to 15 October 2026): Flemish government decree of 24 October 2025, original art. 79/3: due diligence limited to risk sectors, with all construction works of art. 30bis, §1, 1° covered, and extended to the professional principal; list narrowed from 16 October 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"“Art. 79/3. Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:"},{"id":"e2","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;"},{"id":"e3","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten."},{"id":"e4","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.”."},{"id":"e5","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"is bepaald om het toepassingsgebied van die zorgvuldigheidsplicht initieel te beperken tot de risicosectoren, en ook uit te breiden naar de professionele opdrachtgever."},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"Daarnaast worden er wijzigingen aangebracht over de bepalingen over de wijze waarop de gegevens moeten worden aangebracht en wordt bepaald hoe de melding aan inspectie moet gebeuren."},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2026-09-04","passageId":"p-3bf9b0d4b847b8a67d89ca2b","versionId":"1550922","versionStart":"2026-10-16","quote":"aan punt 1° wordt de zinsnede “die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten” toegevoegd;"}],"actor":{"text":"Principal (opdrachtgever), contractor and intermediate contractor appointing a direct contractor or subcontractor.","evidenceIds":["e5"]},"action":{"text":"From 1 January 2026 to 15 October 2026, due diligence applied only where the direct (sub)contractor belonged to a risk sector listed in the original art. 79/3: works of art. 30bis, §1, 1° of the Act of 27 June 1969 (construction), art. 30ter activities except security services, activities of art. 22, 2° of the Programme Act (I) of 26 December 2022, and parcel delivery services.","evidenceIds":["e1","e2","e3","e7","e8"]},"conditions":[{"text":"The department evaluates the list at least every two years.","evidenceIds":["e4"]},{"text":"The decree also changes how data are supplied and how the report to the inspection is made.","evidenceIds":["e6"]}],"timing":[{"text":"This original wording of art. 79/3 applied from 1 January 2026 to 15 October 2026 and covered all works of art. 30bis, §1, 1°. From 16 October 2026 the decree of 4 September 2026 limits point 1° to works subject to the declaration of art. 30bis, §7, and also narrows point 4°.","evidenceIds":["e1","e8"]}],"limitations":["Research package rq-f45469d2661a56697e949dfe64edfe24; Flemish government decree of 24 October 2025 amending the agency work code of conduct and the decree of 7 December 2018 (Codex Vlaanderen), preamble and art. 5 (version 1534516 from 1 January 2026).","The period rests on the Codex Vlaanderen version dates; the authentic publication (Belgisch Staatsblad) was not read.","Superseded: the list from 16 October 2026 is in lk-81af1b60-17ac-432a-8eee-9c835fbd3900. What art. 22, 2° of the Programme Act (I) of 26 December 2022 covers was not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2"],"note":"Start of the Codex Vlaanderen version of art. 5 of the decree of 24 October 2025, which inserts art. 79/3."},"applicationUntil":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e8"],"note":"Exclusive end: art. 2 of the decree of 4 September 2026 changes art. 79/3 from 16 October 2026. The last day of this wording was 15 October 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a

- inputSha256: `f652d9209eea309583ad691acc19c72a00ac7fccf00d87eca7c016afccbf1742`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-883bf4e7b90558fe629fcce1 (context), various-fiscal-provisions-act-2024-05-12/p-507318d8cc1f76ad25c4bf8c (cited), various-fiscal-provisions-act-2024-05-12/p-7002e7077c3644ddf68c8ea2 (cited), various-fiscal-provisions-act-2024-05-12/p-7107ed97ed79b2cf52546de2 (cited), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), various-fiscal-provisions-act-2024-05-12/p-b12107b3bb72318a71a42fcb (context), programme-act-2025-07-18/p-10c4cbbb5dddf19c2154d80e (context), programme-act-2025-07-18/p-b5b8e06bad644db1dd7f71dd (cited), programme-act-2025-07-18/p-72304fae201085ab103f1699 (context), programme-act-2025-07-18/p-616d332f59edda6873008295 (context), programme-act-2025-07-18/p-d52fa8469d04d41c6a755c85 (cited), programme-act-2025-07-18/p-d5d9fd25260ed5518fef12e2 (context), programme-act-2025-07-18/p-ac2e5e63234db8287739051c (context), programme-act-2025-07-18/p-0d003ee94f4f6f0ed99a152e (cited), programme-act-2025-07-18/p-56981f4faa6bf8bea1de7147 (context), vat-rates-table-a-xxxvii/p-177521850729e59393f1deed (context), vat-rates-table-a-xxxvii/p-f29add83de881d3c91947dea (cited), vat-rates-table-a-xxxvii/p-a1fb30d9c776a8ab34df2c35 (context), programme-act-2025-07-18/p-5da9a6ce4983c666e23e7700 (context), programme-act-2025-07-18/p-a99d797a0b53dc61ca4baf7b (cited), programme-act-2025-07-18/p-9e9ebce6968650137099d80b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a","kind":"obligation","title":"Historical (1 June 2024 to 28 July 2025): Demolition-rebuild 6% VAT (rubric XXXVII as replaced on 1 June 2024, replaced again on 29 July 2025): owner-occupier conditions must stay met until 31 December of the fifth year after first occupation and letting conditions until the fifteenth year; if they stop, the client or acquirer declares it to Finance within three months and repays the advantage pro rata (one fifth or one fifteenth per remaining year), except on death or proven force majeure","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"blijven vervuld gedurende een periode die ten vroegste eindigt op:"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financi"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;"},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar."},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht"},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning."},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren, tot beloop van een vijftiende per jaar."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht"},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7107ed97ed79b2cf52546de2","quote":"Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad."},{"id":"e12","sourceId":"programme-act-2025-07-18","passageId":"p-b5b8e06bad644db1dd7f71dd","quote":"Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:"},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-d52fa8469d04d41c6a755c85","quote":"Art. 55. Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-0d003ee94f4f6f0ed99a152e","quote":"Publicatie: 29 juli 2025"},{"id":"e15","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-f29add83de881d3c91947dea","quote":"Tabel A, Rubriek XXXVII, met ingang van 24.12.2024 [1. § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024)."},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-a99d797a0b53dc61ca4baf7b","quote":"§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1° en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:"},{"id":"e17","sourceId":"programme-act-2025-07-18","passageId":"p-9e9ebce6968650137099d80b","quote":"blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning."}],"actor":{"text":"Client (bouwheer) or acquirer who obtained the 6% rate for a demolished and rebuilt dwelling.","evidenceIds":["e3"]},"action":{"text":"Under the wording that applied until 28 July 2025: declares to the Finance electronic address within three months any change that ends the conditions and repays the VAT advantage for the year of change and the remaining years.","evidenceIds":["e3","e4","e5","e8","e12","e13"]},"conditions":[{"text":"Owner-occupier conditions (§ 1 and § 3, a)) must remain met until at least 31 December of the fifth year after first occupation; letting conditions (§§ 2, 3, b) and 4) until 31 December of the fifteenth year.","evidenceIds":["e1","e2","e7"]}],"exceptions":[{"text":"No repayment on the death of the natural-person client or acquirer (owner-occupier case) or in a duly justified case of force majeure that definitively prevents meeting the conditions.","evidenceIds":["e6","e9"]}],"timing":[{"text":"Declaration and repayment within three months from the date the change begins.","evidenceIds":["e4"]},{"text":"This wording of the rubric applied from 1 June 2024 to 28 July 2025; it was replaced on 29 July 2025.","evidenceIds":["e11","e10","e12","e13","e14","e15"]},{"text":"The replacing rubric contains the same kind of duties: conditions that stay met until the fifth or fifteenth year, a declaration within three months and pro rata repayment (§§ 5 and 6).","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Repayment of one fifth (owner-occupier) or one fifteenth (letting) of the advantage per year for the year of change and remaining years.","evidenceIds":["e5","e8"]}],"limitations":["Research package rq-f7f2d6c43d70b5a99dc954c3ef7acad0.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Historical text: rubric XXXVII as replaced by art. 114 of the Act of 12 May 2024. The Act of 10 December 2024 changed only § 3, first paragraph, 2° and § 8, 2° from 24 December 2024. The own-home duties under the current rubric are in lk-4b0ef572-e1c6-427a-a231-72c89909e111.","The end date concerns the wording of the rubric. It does not mean that a client who obtained the 6% rate between 1 June 2024 and 28 July 2025 is released from the five-year or fifteen-year conditions. Arts. 53 to 55 of the Programme Act of 18 July 2025 contain no transitional rule for the remaining years; which text governs them is not established here.","The duty rests on the client or acquirer, not on the contractor; the contractor is protected by the declaration (see the companion proposition).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e11","e10"],"note":"Act of 12 May 2024, art. 115: art. 114 enters into force on the first day of the month after publication; the Justel header gives 1 June 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e12","e13","e14"],"note":"Exclusive end: the Programme Act of 18 July 2025, art. 53, replaced the rubric from its publication on 29 July 2025 (art. 55). The last day of this wording was 28 July 2025."},"verifiedOn":"2026-12-24"}}
```

## lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b

- inputSha256: `584c532a4f1eda8ee490a6dae776e304ac566b08560a2fb66f13c06420927726`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-507318d8cc1f76ad25c4bf8c (context), various-fiscal-provisions-act-2024-05-12/p-7002e7077c3644ddf68c8ea2 (cited), various-fiscal-provisions-act-2024-05-12/p-7107ed97ed79b2cf52546de2 (cited), various-fiscal-provisions-act-2024-05-12/p-dd629b951f50fab694354daa (context), various-fiscal-provisions-act-2024-05-12/p-d23af7f9f94c5d4a3b1295a4 (cited), various-fiscal-provisions-act-2024-05-12/p-0b0a317b49c3e22af6059964 (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), various-fiscal-provisions-act-2024-05-12/p-b12107b3bb72318a71a42fcb (context), programme-act-2025-07-18/p-10c4cbbb5dddf19c2154d80e (context), programme-act-2025-07-18/p-b5b8e06bad644db1dd7f71dd (cited), programme-act-2025-07-18/p-72304fae201085ab103f1699 (context), programme-act-2025-07-18/p-616d332f59edda6873008295 (context), programme-act-2025-07-18/p-d52fa8469d04d41c6a755c85 (cited), programme-act-2025-07-18/p-d5d9fd25260ed5518fef12e2 (context), programme-act-2025-07-18/p-ac2e5e63234db8287739051c (context), programme-act-2025-07-18/p-0d003ee94f4f6f0ed99a152e (cited), programme-act-2025-07-18/p-56981f4faa6bf8bea1de7147 (context), vat-rates-table-a-xxxvii/p-177521850729e59393f1deed (context), vat-rates-table-a-xxxvii/p-f29add83de881d3c91947dea (cited), vat-rates-table-a-xxxvii/p-a1fb30d9c776a8ab34df2c35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b","kind":"definition","title":"Historical (1 June 2024 to 28 July 2025): Demolition-rebuild 6% VAT (rubric XXXVII as replaced on 1 June 2024, replaced again on 29 July 2025): how the 200 m2 total habitable area is measured for a house, an apartment and a unit in a co-housing project; living rooms count only from 4 m2 and 2 m height, and rooms used for an economic activity count as living rooms","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkanten van de opgaande muren."},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen."},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes."},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen."},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-d23af7f9f94c5d4a3b1295a4","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7107ed97ed79b2cf52546de2","quote":"Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad."},{"id":"e10","sourceId":"programme-act-2025-07-18","passageId":"p-b5b8e06bad644db1dd7f71dd","quote":"Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:"},{"id":"e11","sourceId":"programme-act-2025-07-18","passageId":"p-d52fa8469d04d41c6a755c85","quote":"Art. 55. Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"programme-act-2025-07-18","passageId":"p-0d003ee94f4f6f0ed99a152e","quote":"Publicatie: 29 juli 2025"},{"id":"e13","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-f29add83de881d3c91947dea","quote":"Tabel A, Rubriek XXXVII, met ingang van 24.12.2024 [1. § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024)."}],"actor":{"text":"Client and contractor assessing whether a rebuilt dwelling meets the 200 m2 limit.","evidenceIds":["e7"]},"action":{"text":"Under the wording that applied until 28 July 2025: measure total habitable area by adding all living rooms, measured to the inner side of the rising walls (house) or of the common walls (apartment, co-housing unit), excluding common parts.","evidenceIds":["e1","e2","e10","e11"]},"conditions":[{"text":"Living rooms include kitchens, living and dining rooms, bedrooms, habitable attics and cellars, offices and all rooms intended for housing; rooms used for an economic activity are assimilated.","evidenceIds":["e3"]},{"text":"A room counts only if it has at least 4 m2 and a height of at least 2 m above the floor.","evidenceIds":["e4"]},{"text":"Shared living rooms in a co-housing project count for each unit in proportion to the number of units.","evidenceIds":["e6"]}],"timing":[{"text":"This wording of the rubric applied from 1 June 2024 to 28 July 2025; it was replaced on 29 July 2025. The King could amend this paragraph.","evidenceIds":["e5","e9","e8","e10","e11","e12","e13"]}],"quantities":[{"text":"Limit 200 m2; room minimum 4 m2 and 2 m height.","evidenceIds":["e4","e7"]}],"limitations":["Research package rq-f7f2d6c43d70b5a99dc954c3ef7acad0.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Historical text: rubric XXXVII as replaced by art. 114 of the Act of 12 May 2024. The Act of 10 December 2024 changed only § 3, first paragraph, 2° and § 8, 2° from 24 December 2024. The replacing rubric has its own § 7 on measuring, which for apartments counts all private living rooms (alle privatieve woonvertrekken); use that text for current operations.","Art. 21 of the Act of 10 February 2026 (vat-act-2026-02-10, p-73004f4e18877244839cbedf) later changed the Dutch wording of the co-housing sentence in the current rubric; the corrected wording was not compared here.","For Flie: no product rule; a site record could hold the measured area the client relies on.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e9","e8"],"note":"Act of 12 May 2024, art. 115: art. 114 enters into force on the first day of the month after publication; the Justel header gives 1 June 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e10","e11","e12"],"note":"Exclusive end: the Programme Act of 18 July 2025, art. 53, replaced the rubric from its publication on 29 July 2025 (art. 55). The last day of this wording was 28 July 2025."},"verifiedOn":"2026-12-24"}}
```

## lk-c44d3879-4c08-4cbc-b938-ed6a4091997e

- inputSha256: `7ba11a0567b43ebdb15287f697886f441690cb10f1c618f031857521b22f8e8c`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxvii/p-638d19de853b016c7aff07db (cited), vat-rates-table-a-xxxvii/p-4e51a2f74b1659a1e8c4b4d0 (cited), vat-rates-table-a-xxxvii/p-b251aa8dc6cdc74a8ebe3c00 (context), vat-rates-table-a-xxxvii/p-0a1abb34c8f801879f70a195 (cited), vat-rates-table-a-xxxvii/p-4870c86291ae185e41773f55 (cited), vat-rates-table-a-xxxvii/p-3d5ec7e845a78e77ef4af0f5 (context), vat-rates-table-a-xxxvii/p-6b3b8fadb75c50a8892461a4 (cited), vat-rates-table-a-xxxvii/p-659b3f3e422d094f306443db (context), vat-rates-table-a-xxxvii/p-0fbf841d0cc8e881d1159ab9 (context), vat-rates-table-a-xxxvii/p-167eb7e63be23f8743573824 (context), vat-rates-table-a-xxxvii/p-b3bd2d8d368c707aac5e4c8f (cited), vat-rates-table-a-xxxvii/p-08b051d2252324dd76323251 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c44d3879-4c08-4cbc-b938-ed6a4091997e","kind":"amendment","title":"Historical (1 January 2007 to 31 December 2023; after that only under a transitional rule for VAT chargeable by 30 June 2025): former urban-area rubric XXXVII: 6% for demolition and rebuilding of a dwelling in the large cities listed under the Act of 17 July 2000, used mainly as a private dwelling, with a client declaration to the local VAT control office (with building permit and contracts) before chargeability and chargeability by 31 December of the year of first occupation; the condition that a registered contractor supply and invoice the work was repealed from 17 June 2010, and from 1 January 2013 chargeability referred to VAT Code arts. 22, § 1 and 22bis","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"3° de handelingen moeten worden verstrekt en gefactureerd door een persoon die op het tijdstip van het sluiten van de aannemingsovereenkomst geregistreerd is als zelfstandige aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;"},{"id":"e2","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"2° de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000"},{"id":"e3","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-638d19de853b016c7aff07db","quote":"(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 3°, werd opgeheven met ingang van 17.06.2010 (Art. 7, KB 02.06.2010, B.S. 07.06.2010))"},{"id":"e4","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-638d19de853b016c7aff07db","quote":"3° [opgeheven]"},{"id":"e5","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"a) vooraleer de belasting opeisbaar wordt overeenkomstig de artikelen 22, § 1 en 22bis van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen."},{"id":"e6","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 4°, a), en 5°, werd gewijzigd met ingang van 01.01.2013 (Art. 27, KB 30.04.2013, B.S. 08.05.2013))"},{"id":"e7","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22, § 1 en 22bis van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;"},{"id":"e8","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-638d19de853b016c7aff07db","quote":"- de bouwvergunning;"},{"id":"e9","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-638d19de853b016c7aff07db","quote":"behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e10","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;"},{"id":"e11","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen."},{"id":"e12","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"(De tekst van KB nr. 20, TABEL A, XXXVII, is ingevoegd met ingang van 01.01.2007 (Art. 55 en 56, W 27.12.2006, B.S. 28.12.2006 en art. 132, W 27.04.2007, B.S. 08.05.2007))"},{"id":"e13","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-6b3b8fadb75c50a8892461a4","quote":"werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)"},{"id":"e14","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4870c86291ae185e41773f55","quote":"Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:"},{"id":"e15","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-b3bd2d8d368c707aac5e4c8f","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 30 juni 2025 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek."},{"id":"e16","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-b3bd2d8d368c707aac5e4c8f","quote":"1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;"},{"id":"e17","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;"},{"id":"e18","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-4e51a2f74b1659a1e8c4b4d0","quote":"a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen."}],"actor":{"text":"Clients and contractors of demolition-rebuild works in the listed large cities (1 January 2007 to 31 December 2023).","evidenceIds":["e2"]},"action":{"text":"Until 31 December 2023: could apply 6% when the rebuilt dwelling was used mainly as a private dwelling, the client filed a declaration with the VAT control office before chargeability (with the building permit and contracts) and gave the contractor a copy, and VAT became chargeable by 31 December of the year of first occupation; the declaration relieved the contractor of rate liability except collusion or manifest non-compliance.","evidenceIds":["e2","e5","e7","e8","e9","e10","e11","e17","e18","e13"]},"timing":[{"text":"Registered-contractor condition repealed from 17 June 2010 (royal decree of 2 June 2010, art. 7); references to arts. 22, § 1 and 22bis from 1 January 2013 (royal decree of 30 April 2013, art. 27).","evidenceIds":["e1","e3","e4","e6"]},{"text":"The rubric applied from 1 January 2007 and was replaced from 1 January 2024 (Act of 22 December 2023, art. 58).","evidenceIds":["e12","e13"]},{"text":"After 31 December 2023 the former rubric kept applying to operations the new rubric does not cover when the environmental permit for the rebuild was applied for before 1 January 2024 and VAT became chargeable by the end date: first 31 December 2024, extended to 30 June 2025 (see lk-87eca3cb-f1a8-4866-b652-f33cd08f3571).","evidenceIds":["e14","e16","e15"]}],"limitations":["Research package rq-c940c09a356d9a5722f8768ca9abfe04. Passages cited: p-4e51a2f74b1659a1e8c4b4d0 (text from 1 January 2007), p-638d19de853b016c7aff07db (text from 17 June 2010), p-0a1abb34c8f801879f70a195 (text from 1 January 2013, preceded by the end of the 1 January 2024 version). Unassigned context: p-b251aa8dc6cdc74a8ebe3c00 (exclusions of the 2007 text).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXVII, as published on FisconetPlus (vat-rates-table-a-xxxvii): the current text 'met ingang van 02.03.2026', a history list and earlier versions back to 1 January 2007. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","Historical. The 2007 text is also covered by lk-49d1cd25-7710-4df0-8918-687b06868cf8 (Programme Act 2006); this proposition adds the 2010 and 2013 changes. The FisconetPlus passage labels ('§ 8') for these old versions are mechanical and wrong; the old rubric had no paragraphs.","For Flie: Flie does not decide the VAT rate or file the client's declaration. A project can hold the client's declaration copy and the permit-application date as office-entered documents, and the office chooses the rate per invoice line.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-01","evidenceIds":["e12"],"note":"Start of the rubric per FisconetPlus. The conditions in the action are the same in the texts from 2007, 2010 and 2013; the two changes are dated under timing."},"applicationUntil":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e13"],"note":"Exclusive: the last day of the former rubric is 31 December 2023. See transitional for permits applied for before 1 January 2024."},"transitional":[{"text":"After 31 December 2023 the former rubric kept applying to operations the new rubric does not cover when the environmental permit for the rebuild was applied for before 1 January 2024 and VAT became chargeable by the end date: first 31 December 2024, extended to 30 June 2025 (see lk-87eca3cb-f1a8-4866-b652-f33cd08f3571).","evidenceIds":["e14","e16","e15"]}],"verifiedOn":"2026-12-24"}}
```

## lk-c495fe5e-5d15-4c6f-be20-ea779e508492

- inputSha256: `214b5580198b7ef97bc7f4a40af4f263dc1bbd9b4daf5a0ac02e3aafafd2f33f`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-883bf4e7b90558fe629fcce1 (context), various-fiscal-provisions-act-2024-05-12/p-507318d8cc1f76ad25c4bf8c (cited), various-fiscal-provisions-act-2024-05-12/p-7002e7077c3644ddf68c8ea2 (cited), various-fiscal-provisions-act-2024-05-12/p-dd629b951f50fab694354daa (context), various-fiscal-provisions-act-2024-05-12/p-d23af7f9f94c5d4a3b1295a4 (cited), various-fiscal-provisions-act-2024-05-12/p-0b0a317b49c3e22af6059964 (context), various-fiscal-provisions-act-2024-05-12/p-7107ed97ed79b2cf52546de2 (cited), various-fiscal-provisions-act-2024-05-12/p-b12107b3bb72318a71a42fcb (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), programme-act-2025-07-18/p-10c4cbbb5dddf19c2154d80e (context), programme-act-2025-07-18/p-b5b8e06bad644db1dd7f71dd (cited), programme-act-2025-07-18/p-72304fae201085ab103f1699 (context), programme-act-2025-07-18/p-616d332f59edda6873008295 (context), programme-act-2025-07-18/p-d52fa8469d04d41c6a755c85 (cited), programme-act-2025-07-18/p-d5d9fd25260ed5518fef12e2 (context), programme-act-2025-07-18/p-ac2e5e63234db8287739051c (context), programme-act-2025-07-18/p-0d003ee94f4f6f0ed99a152e (cited), programme-act-2025-07-18/p-56981f4faa6bf8bea1de7147 (context), vat-rates-table-a-xxxvii/p-177521850729e59393f1deed (context), vat-rates-table-a-xxxvii/p-f29add83de881d3c91947dea (cited), vat-rates-table-a-xxxvii/p-a1fb30d9c776a8ab34df2c35 (context), vat-circular-2025-c-2/p-54adcc0dc17840640a0982b6 (context), vat-circular-2025-c-2/p-06a4128360d2b22fa20d814c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c495fe5e-5d15-4c6f-be20-ea779e508492","kind":"obligation","title":"Historical (1 June 2024 to 28 July 2025): Demolition-rebuild 6% VAT (rubric XXXVII as replaced on 1 June 2024, replaced again on 29 July 2025): the client sends a declaration to the Finance electronic address before VAT becomes chargeable, with the environmental permit and the works contracts, and hands a copy to the contractor; the contractor's invoices and retained copies state the justifying elements, and the declaration relieves the contractor of liability for the rate save collusion or manifest non-compliance; operations that moved to § 4 from the version of 31 May 2024 needed a declaration by 31 March 2025 (by 30 September 2025 according to circular 2025/C/2)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"verstuurt v"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"r het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis,"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"een verklaring aan het elektronisch adres aangeduid door de minister van Financi"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben en is vergezeld van een afschrift van:\n- de omgevingsvergunning;\n- het (de) aannemingscontract(en);"},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;"},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-507318d8cc1f76ad25c4bf8c","quote":"het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-d23af7f9f94c5d4a3b1295a4","quote":"Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning"},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7002e7077c3644ddf68c8ea2","quote":"a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels."},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7107ed97ed79b2cf52546de2","quote":"Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad."},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)"},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-b5b8e06bad644db1dd7f71dd","quote":"Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"programme-act-2025-07-18","passageId":"p-d52fa8469d04d41c6a755c85","quote":"Art. 55. Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-0d003ee94f4f6f0ed99a152e","quote":"Publicatie: 29 juli 2025"},{"id":"e17","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-f29add83de881d3c91947dea","quote":"Tabel A, Rubriek XXXVII, met ingang van 24.12.2024 [1. § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024)."},{"id":"e18","sourceId":"vat-circular-2025-c-2","passageId":"p-06a4128360d2b22fa20d814c","quote":"werd beslist dat § 9, van rubriek XXXVII, voormeld, als volgt moeten gelezen worden:"},{"id":"e19","sourceId":"vat-circular-2025-c-2","passageId":"p-06a4128360d2b22fa20d814c","quote":"wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024."},{"id":"e20","sourceId":"vat-circular-2025-c-2","passageId":"p-06a4128360d2b22fa20d814c","quote":"In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels."}],"actor":{"text":"Client (bouwheer) of demolition-rebuild works and the contractor that invoices them.","evidenceIds":["e1","e5","e7"]},"action":{"text":"Under the wording that applied until 28 July 2025: the client sends, before VAT becomes chargeable, a declaration of the intended use to the electronic address designated by the Minister of Finance, with copies of the environmental permit and the works contract(s), and gives a copy to each contractor; the contractor's invoices and retained duplicates state, based on that copy, that the elements justifying the reduced rate are present.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8","e9","e14","e15"]},"conditions":[{"text":"VAT must become chargeable at the latest on 31 December of the year of first occupation or first taking possession of the dwelling.","evidenceIds":["e6"]}],"exceptions":[{"text":"The client's declaration relieves the contractor of liability for the rate, except in case of collusion between the parties or manifest non-compliance.","evidenceIds":["e8"]}],"timing":[{"text":"Transition in the Act (§ 9): operations under the version applicable on 31 May 2024 that fall under § 4 from 1 June 2024 follow the § 4 formalities, with the declaration sent by 31 March 2025. This deadline has passed.","evidenceIds":["e10","e11"]},{"text":"This wording of the rubric applied from 1 June 2024 to 28 July 2025; it was replaced on 29 July 2025.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"Administrative reading (circular 2025/C/2 of 8 January 2025; guidance, not law): § 9 is read with operations falling under § 4 from 1 July 2025 and the declaration sent by 30 September 2025. This deadline has passed too.","evidenceIds":["e18","e19","e20"]}],"limitations":["Research package rq-f7f2d6c43d70b5a99dc954c3ef7acad0 (with p-d23af7f9f94c5d4a3b1295a4 from rq-645dcf00dcd4ad09db88966566de31fb).","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Historical text: rubric XXXVII as replaced by art. 114 of the Act of 12 May 2024. The Act of 10 December 2024 changed only § 3, first paragraph, 2° and § 8, 2° from 24 December 2024. The declaration for private letting under the current rubric is in lk-8defe6bf-980c-401c-b61d-2e3aa72976c5.","Related bill propositions (chamber-55-3697-016, DOC 55 3697/016) record the earlier December 2023 text of §§ 1 to 3 and its transition; they are a different source and not duplicates, but the owner-occupier and social-rental conditions are largely the same wording.","The quotes are taken from § 4; §§ 1 and 2 contain the same declaration, copy, chargeability and invoice-statement wording (p-d23af7f9f94c5d4a3b1295a4, p-0b0a317b49c3e22af6059964). No fixed invoice text is prescribed.","For Flie: an invoice for such works would need a field confirming the client's declaration copy was received; Flie does not issue invoices in its current scope.","Overlap: the § 9 transition (declaration by 31 March 2025) is also recorded from the FisconetPlus copy in lk-44537055-77cf-4c23-a3ef-b7da245de5d9, which also gives the administrative reading of circular 2025/C/2. That reading covers the § 4 case too. The statutory date is the default; the circular is guidance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e12","e13"],"note":"Act of 12 May 2024, art. 115: art. 114 enters into force on the first day of the month after publication; the Justel header gives 1 June 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e14","e15","e16"],"note":"Exclusive end: the Programme Act of 18 July 2025, art. 53, replaced the rubric from its publication on 29 July 2025 (art. 55). The last day of this wording was 28 July 2025."},"verifiedOn":"2026-12-24"}}
```

## lk-c4de1075-bd16-4ecb-967a-326464ee1cca

- inputSha256: `546045af7e0e2551aa85a8a157d68faa9f788635899d105ce5fcdd8dc0d16455`
- dependencyDigests: `{}`
- passages: vat-code-art-60/p-44be5dddf7e4df5bf58e58bb (context), vat-code-art-60/p-1b8c82ee4fbc97c0cf66e210 (cited), vat-code-art-60/p-1dc505e90a0ed12cf48a02d6 (context), vat-code-art-60/p-3f9e0fa4564f9b62086a8e8d (context), vat-code-art-60/p-0219e3ffbaf6c4a4afbbcc6a (cited), vat-code-art-60/p-452d695428fdb2e11284e380 (context), vat-code-art-60/p-022e1960720ce437a978f53e (context), vat-code-art-60/p-b1c6c0eb625fefbd0c1da51b (cited), vat-code-art-60/p-7fb20cfed20aab85f52f65f1 (cited), vat-code-art-60/p-b17f2c0392facf447cb3193f (cited), vat-code-art-60/p-351c90fa5e97f3b07011d66a (context), vat-code-art-60/p-74fef7298610040c0ac8c17e (cited), vat-code-art-60/p-eb15022a14cef4e61f68fbda (cited), vat-code-art-60/p-33ee1ce89660bf55680647fa (cited), vat-code-art-60/p-1816958d6e695e44b24ac67a (context), vat-code-art-60/p-4d1e11f9b881591a0878d6cc (cited), vat-code-art-60/p-b3ad7f0e33a58b27eb7f2377 (context), vat-code-art-60/p-9540554057bb5ae8b91de7c6 (context), vat-code-art-60/p-9506db20334ac2711a741e8d (cited), vat-code-art-60/p-35a3d94986cbd5e3d5ee947a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4de1075-bd16-4ecb-967a-326464ee1cca","kind":"amendment","title":"Historical (1 January 2004 to 31 December 2012, replaced from 1 January 2013): VAT Code art. 60: all issued and received invoices had to be kept in Belgium, except electronic storage with full online access from Belgium in another EU member state after prior notice to the VAT administration; from 2004 invoices were kept in the original form received (paper or electronic), and from 9 January 2006 electronically received invoices in their original form while paper invoices could be digitised with means guaranteeing authenticity and integrity","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-code-art-60","passageId":"p-1b8c82ee4fbc97c0cf66e210","quote":"Alle door belastingplichtigen hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, uitgereikte facturen en alle door hen ontvangen facturen dienen op het Belgische grondgebied te worden bewaard."},{"id":"e2","sourceId":"vat-code-art-60","passageId":"p-1b8c82ee4fbc97c0cf66e210","quote":"mogen evenwel in een andere lidstaat van de Gemeenschap worden bewaard op voorwaarde dat de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft hiervan op voorhand wordt in kennis gesteld."},{"id":"e3","sourceId":"vat-code-art-60","passageId":"p-1b8c82ee4fbc97c0cf66e210","quote":"De facturen moeten worden bewaard in de oorspronkelijke vorm, papier of elektronisch, waarin zij werden ontvangen."},{"id":"e4","sourceId":"vat-code-art-60","passageId":"p-0219e3ffbaf6c4a4afbbcc6a","quote":"De facturen die elektronisch werden ontvangen worden in hun oorspronkelijke vorm bewaard, met inbegrip van de gegevens die de authenticiteit van de herkomst en de integriteit van de inhoud van elke factuur waarborgen."},{"id":"e5","sourceId":"vat-code-art-60","passageId":"p-0219e3ffbaf6c4a4afbbcc6a","quote":"De facturen die in papieren vorm werden ontvangen worden ofwel in hun oorspronkelijke vorm ofwel digitaal bewaard. In geval van digitale bewaring moeten de gebruikte technologieën of procesmatige middelen de authenticiteit van de herkomst en de integriteit van de inhoud van de facturen waarborgen."},{"id":"e6","sourceId":"vat-code-art-60","passageId":"p-b1c6c0eb625fefbd0c1da51b","quote":"Eenieder is gehouden zijn ontvangen facturen te bewaren."},{"id":"e7","sourceId":"vat-code-art-60","passageId":"p-7fb20cfed20aab85f52f65f1","quote":"De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen"},{"id":"e8","sourceId":"vat-code-art-60","passageId":"p-74fef7298610040c0ac8c17e","quote":"Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard."},{"id":"e9","sourceId":"vat-code-art-60","passageId":"p-b17f2c0392facf447cb3193f","quote":"gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking."},{"id":"e10","sourceId":"vat-code-art-60","passageId":"p-33ee1ce89660bf55680647fa","quote":"Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden"},{"id":"e11","sourceId":"vat-code-art-60","passageId":"p-7fb20cfed20aab85f52f65f1","quote":"In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt."},{"id":"e12","sourceId":"vat-code-art-60","passageId":"p-4d1e11f9b881591a0878d6cc","quote":"Art. 60, met ingang van 01.01.2004 [§ 1, eerste lid, §§ 3 en 4, werden gewijzigd (Art. 11, W 28.01.2004, B.S. 10.02.2004)]"},{"id":"e13","sourceId":"vat-code-art-60","passageId":"p-9506db20334ac2711a741e8d","quote":"Art. 60, met ingang van 01.01.2013 [het artikel werd vervangen (Art. 36, W 17.12.2012 (I), B.S. 21.12.2012 – Ed. 2, erratum B.S. 22.01.2013)]"},{"id":"e14","sourceId":"vat-code-art-60","passageId":"p-eb15022a14cef4e61f68fbda","quote":"(De tekst van art. 60, § 1, eerste lid, §§ 3 en 4, werd gewijzigd met ingang van 09.01.2006 (Art. 32, W 27.12.2005, B.S. 30.12.2005))"}],"actor":{"text":"Taxable persons keeping issued and received invoices (texts from 1 January 2004 and 9 January 2006, until 2012).","evidenceIds":["e1"]},"action":{"text":"Until 31 December 2012, under the texts from 1 January 2004 and 9 January 2006, had to keep all issued and received invoices in Belgium, unless stored electronically with full online access from Belgium in another EU member state after prior notice; had to keep invoices in the form received (2004 text), with digitisation of paper invoices allowed from 9 January 2006.","evidenceIds":["e1","e2","e3","e4","e5","e14"]},"timing":[{"text":"The rule on the place of storage applied from 1 January 2004 to 31 December 2012. The rule on the form of storage changed on 9 January 2006.","evidenceIds":["e12","e14","e13"]},{"text":"From 1 January 2013 (Act of 17 December 2012, art. 36) the article was replaced: everyone keeps received invoices, the place of storage is free subject to availability, except that taxable persons established in Belgium keep issued invoice copies and received invoices in Belgium unless stored electronically with full online access in Belgium, storage is electronic or paper, seven years from 1 January after the issue date, and the duty for commercial documents applies to persons established in Belgium.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Research packages rq-abc810e872d30aa8804a6689043c16b0 (p-0219e3ffbaf6c4a4afbbcc6a, p-b1c6c0eb625fefbd0c1da51b, p-7fb20cfed20aab85f52f65f1, p-b17f2c0392facf447cb3193f, p-33ee1ce89660bf55680647fa, p-74fef7298610040c0ac8c17e) and rq-bc3d1a1a09190781ffbfa867d33c2259 (p-1b8c82ee4fbc97c0cf66e210).","Source: VAT Code art. 60 as published on FisconetPlus (vat-code-art-60): the current Dutch text '(Tekst met ingang van 01.01.2023)*retroactief' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","Historical texts. The 2014 change (§ 2, naming of the VAT administration, p-7fb20cfed20aab85f52f65f1 against p-ca566c5f261bc1ec94fb24ad) is wording only. The 2013 versions of §§ 3-5 (p-b17f2c0392facf447cb3193f, p-33ee1ce89660bf55680647fa, p-351c90fa5e97f3b07011d66a) match the current text except the § 5 definition and the ten-year episode. The texts from 1 January 1993 and 1 January 1995 shown by FisconetPlus have no rule on the place of storage, so the Belgium rule is recorded only for 2004-2012.","For Flie: no product change; current rules apply (place of storage: lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135).","The timing records the derogation of § 2, second paragraph, of the 2013 text (e11; unchanged in substance in the current text, p-ca566c5f261bc1ec94fb24ad): Belgian-established taxable persons keep invoices in Belgium unless stored electronically with full online access in Belgium.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-01-01","evidenceIds":["e12"],"note":"Act of 28 January 2004, art. 11, as listed by FisconetPlus. The 2006 wording on digitising paper invoices starts later, on 9 January 2006."},"applicationUntil":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e13"],"note":"Exclusive end: art. 60 was replaced from 1 January 2013 by the Act of 17 December 2012, art. 36. The last day of this text was 31 December 2012."},"verifiedOn":"2026-12-24"}}
```

## lk-e538e99d-32a1-400a-b9d1-b32695636658

- inputSha256: `c309989a1dad27f6f60c1b153a5e442162700ddaff5cfb6d5dcfabe006d79d36`
- dependencyDigests: `{}`
- passages: limosa-rsz-instructions-introduction/p-ee5b35669ece242756771454 (context), limosa-rsz-instructions-introduction/p-70b52691d590240346e5a911 (cited), limosa-rsz-instructions-introduction/p-b0701f0359e0523dd56c60d4 (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e538e99d-32a1-400a-b9d1-b32695636658","kind":"reference","title":"RSZ instructions 2026/4 (not law), read with Programme Act (I) 2006 art. 137: posted employees temporarily or partly working in Belgium are declared to RSZ (since 1 April 2007); posted self-employed persons are declared to RSVZ, since 1 January 2019 only when they work in a risk sector; both feed the Limosa register","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-rsz-instructions-introduction","passageId":"p-70b52691d590240346e5a911","quote":"Vanaf 1 april 2007 moeten gedetacheerde werknemers die tijdelijk of gedeeltelijk in België komen werken (en die hetzij gewoonlijk op het grondgebied van een of meerdere andere landen dan België werken, hetzij in een ander land dan België in dienst worden genomen) bij de Rijksdienst voor sociale zekerheid worden gemeld"},{"id":"e2","sourceId":"limosa-rsz-instructions-introduction","passageId":"p-70b52691d590240346e5a911","quote":"Kort gezegd gaat het in principe om werknemers die niet aan de Belgische sociale zekerheid zijn onderworpen."},{"id":"e3","sourceId":"limosa-rsz-instructions-introduction","passageId":"p-70b52691d590240346e5a911","quote":"In dit geval moet de melding evenwel worden gedaan bij het RSVZ (Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen)."},{"id":"e4","sourceId":"limosa-rsz-instructions-introduction","passageId":"p-70b52691d590240346e5a911","quote":"De meldingen voeden, samen met andere gegevens, het kadaster « LIMOSA » dat beoogt een centrale gegevensbron te bieden voor de buitenlandse tewerkstelling in België ."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>"}],"actor":{"text":"Posted employees temporarily or partly working in Belgium who habitually work abroad or were recruited abroad (in principle not subject to Belgian social security); posted self-employed persons who carry out an activity in Belgium that belongs to a risk sector.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Must be declared to RSZ (employees) or RSVZ (self-employed in a risk sector); the declarations feed the LIMOSA cadastre of foreign employment in Belgium.","evidenceIds":["e1","e3","e4","e5"]},"timing":[{"text":"Employees: from 1 April 2007.","evidenceIds":["e1"]},{"text":"Self-employed persons: the definition limited to risk sectors (art. 137, 8°) is in force from 1 January 2019.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-71af04c0a241fb4dded16096e937e0fb. Source is an RSZ administrative instructions page (Instructies 2026/4, socialezekerheid.be), an administrative explanation and not legislation; it binds neither courts nor companies. The legal basis is the Programme Act (I) of 27 December 2006, arts. 137 et seq., and the royal decree of 20 March 2007. Effective dates of the page are not recorded.","The other assigned passages of this page are site navigation (DmfA and contribution menus) and yield no claim.","Overlaps with lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059 (RSZ guidance on which employees fall under Limosa, other source); this proposition only adds the start date and the RSZ/RSVZ split. The RSZ page does not mention that the self-employed declaration is limited to risk sectors; that limit comes from art. 137, 8° of the Programme Act, and the sectors are listed in lk-f77164ce-01a4-4c8a-b8c7-1229f386296f.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e6"],"note":"Start of the risk-sector limit for posted self-employed persons, the latest start among the parts of this record. The declaration of posted employees already applies from 1 April 2007 (e1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80

- inputSha256: `51846da24edbd83a1e7900299b4f094ba58ae162fe3141927156bf43f7c8a96e`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-amendment-2024-04-26/p-996932aeb8594ca30626d756 (cited), flemish-foreign-workers-amendment-2024-04-26/p-cff6e523b84a916ed8bdb3dd (cited), flemish-foreign-workers-amendment-2024-04-26/p-94695c74fea9c5629d42f6c6 (cited), flemish-foreign-workers-amendment-2024-04-26/p-e17a667ea6a931b334f1d51f (context), flemish-foreign-workers-amendment-2025-10-24/p-f0288165fbfaeb1d607c4a55 (context), flemish-foreign-workers-amendment-2025-10-24/p-4f291f190a193d62d74858cf (cited), flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (cited), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (context), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80","kind":"amendment","title":"Historical, never applied in this wording: Flemish government decree of 26 April 2024, original arts. 79/1 and 79/2 on data a direct subcontractor must supply; amended by the decree of 24 October 2025 from 1 January 2026, the day they were to take effect","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"wordt een hoofdstuk 11/1, dat bestaat uit artikel 79/1 tot en met 79/2, ingevoegd, dat luidt als volgt:"},{"id":"e2","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"Art. 79/1. Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse onderaannemer:"},{"id":"e3","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"a) het bewijs van een geldig paspoort of een daarmee gelijkgestelde reistitel van alle onderdanen van derde landen die worden tewerkgesteld door de rechtstreekse onderaannemer"},{"id":"e4","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig zijn in de daartoe voorziene applicatie."},{"id":"e5","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"De aannemer en de intermediaire aannemer houden de voormelde gegevens ter beschikking van de sociale inspectiediensten."},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-996932aeb8594ca30626d756","versionId":"1504346","quote":"In het kader van de optimalisatie van de ketenaansprakelijkheid voor illegale tewerkstelling moet een (intermediaire) aannemer voldoen aan een gepaste zorgvuldigheidsplicht als hij een beroep doet op een rechtstreekse (onder)aannemer, om niet aansprakelijk te worden gesteld voor illegale tewerkstelling door de rechtstreekse (onder)aannemer."},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2026:"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°, a)."},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-cff6e523b84a916ed8bdb3dd","versionId":"1504347","versionStart":"2026-01-01","quote":"De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid."},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-4f291f190a193d62d74858cf","versionId":"1534514","versionStart":"2026-01-01","quote":"“de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren”"},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-1ff8ba31df6de1d43363d572","versionId":"1534515","versionStart":"2026-01-01","quote":"Artikel 79/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."}],"actor":{"text":"Contractor (aannemer) and intermediate contractor engaging a direct subcontractor, in the version inserted in 2024 (no principal, no risk-sector limit).","evidenceIds":["e2"]},"action":{"text":"This original wording never applied on its own. It would have required them to have the direct subcontractor supply listed data to show due diligence under Act of 30 April 1999, art. 12/4, §1, second paragraph, 2°; to check them in the application provided, request those the application cannot show, and keep them available for the social inspection.","evidenceIds":["e2","e4","e5","e6","e12"]},"conditions":[{"text":"For posted service provision (art. 16, §1, first paragraph, 7° in that version): proof of valid passport of all third-country nationals, EEA/Swiss residence of more than three months, Limosa registration where applicable, and the foreign social-security document; for third-country nationals needing a work authorisation: passport, lawful residence, Belgian work authorisation or professional card and Dimona where applicable.","evidenceIds":["e3"]}],"exceptions":[{"text":"The duty to request data the application cannot show does not apply to the passport data (art. 79/1, first paragraph, 1°, a) and 2°, a)); the contractor checks their presence only where the application allows it.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 11/1 was to take effect on 1 January 2026. On that same day the decree of 24 October 2025 amended art. 79/1 (principal added, limited to risk sectors) and replaced art. 79/2. Art. 79/1 changed again from 16 October 2026 (lk-b3b8422c-4edf-4698-9e51-db878f51130a).","evidenceIds":["e1","e7","e10","e11","e12"]}],"limitations":["Research package rq-86d1d8da2fa8068fd8c5cd4c953a9e5f; Flemish government decree of 26 April 2024 amending the decree of 7 December 2018 (Codex Vlaanderen), art. 1 (version 1504347 from 1 January 2026) and preamble.","The authentic publication (Belgisch Staatsblad) was not read.","Historical wording: from the same day it took effect it was amended by the decree of 24 October 2025 (principal added, limited to risk sectors, art. 79/2 replaced). Do not apply this version; use the consolidated arts. 79/1 to 79/3.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"No day on which this wording applied on its own: it was to start on 1 January 2026 and was amended from that same day."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e12","e10","e11"],"note":"Exclusive end: from 1 January 2026 the wording of the decree of 24 October 2025 applies."},"verifiedOn":"2026-12-24"}}
```

## lk-f3313f0f-9669-470b-8c32-3079d474ae23

- inputSha256: `2ff9613aeab180a52a7d0c8995446ead6d05eac1bd81966cc12bf600c4ebf09d`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-55984d81235f1030631f69e0 (context), pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-eacdd6aefb9520adadf08bc7 (cited), pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-b773abc0e2296a577a06ce7c (cited), pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-1736148401d4666772e026de (cited), pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-3cd1c4f2e4f5d73b731d9123 (cited), pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-6462d1c68e3c9eee452dbe72 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-cb0a4d615f797411e7b73f28 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-e394a853d1b4101fa69f29bc (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-38f684ecab8236f9d7563090 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-dd2879d87bdfeadaf9b78fa6 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-167348023427a3cf703009b7 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-54f8269b87e24bd6cb4fc540 (context), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-communications-royal-decree-2011/p-c2b4a63e0c2d0bf2160597fc (cited), rva-communications-royal-decree-2011/p-fee328b92d7c5a5035965fb8 (context), rva-communications-royal-decree-2011/p-b1bfffb7a7b5e088efa6abf5 (cited), rva-communications-royal-decree-2011/p-3a3dbcd594f92ad947f4fee2 (context), rva-communications-royal-decree-2011/p-713c6184f191a935599c90f4 (context), rva-communications-royal-decree-2011/p-7207acb34779fd684049f3ff (cited), rva-communications-royal-decree-2011/p-edad90725cd8ffb85a807f43 (context), pc124-economic-unemployment-notice-royal-decree-2011-03-13/p-a794dfa4bfc226e5782f416b (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3313f0f-9669-470b-8c32-3079d474ae23","kind":"obligation","title":"Historical (ended 30 September 2012): royal decree of 13 March 2011 (PC 124, repealed from 1 October 2012): employers had to notify the RVA unemployment office of the first day of actual economic suspension in each calendar month, on that day, the next working day or the preceding working day; the original text prescribed registered letter or fax (or electronic means), a method clause removed from 30 November 2011 by the royal decree of 14 November 2011","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-eacdd6aefb9520adadf08bc7","quote":"Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-b773abc0e2296a577a06ce7c","quote":"zijn verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten in elke kalendermaand mede te delen aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening."},{"id":"e3","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-1736148401d4666772e026de","quote":"De bij artikel 2 bedoelde mededeling geschiedt met een ter post aangetekend schrijven of bij telefaxbericht aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is"},{"id":"e4","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-1736148401d4666772e026de","quote":"in elke kalendermaand of de gewone activiteitsdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de gewone activiteitsdag die voorafgaat aan de voormelde eerste dag."},{"id":"e5","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-1736148401d4666772e026de","quote":"het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben."},{"id":"e6","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-1736148401d4666772e026de","quote":"De mededeling kan op elektronische wijze worden verricht"},{"id":"e7","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-3cd1c4f2e4f5d73b731d9123","quote":"Art. 4. Het koninklijk besluit van 3 mei 1999 waarbij aan de werkgevers die onder het Paritair Comit"},{"id":"e8","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-e394a853d1b4101fa69f29bc","quote":"Art. 6. Het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comit"},{"id":"e9","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-167348023427a3cf703009b7","quote":"Inwerkingtreding : 1 oktober 2012"},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-c2b4a63e0c2d0bf2160597fc","quote":"het derde lid wordt opgeheven"},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-c2b4a63e0c2d0bf2160597fc","quote":"in het tweede lid, 1"},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-b1bfffb7a7b5e088efa6abf5","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-7207acb34779fd684049f3ff","quote":"Publicatie: 30 november 2011"},{"id":"e14","sourceId":"pc124-economic-unemployment-notice-royal-decree-2011-03-13","passageId":"p-a794dfa4bfc226e5782f416b","quote":"Inhoudstafel van 28 maart 2011"},{"id":"e15","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>"}],"actor":{"text":"Employers under Joint Committee 124 (construction) whose blue-collar workers' contracts are actually suspended for lack of work for economic reasons under art. 51 of the Act of 3 July 1978.","evidenceIds":["e1","e2"]},"action":{"text":"Until 30 September 2012: had to communicate to the unemployment office of the RVA (ONEM) where the undertaking is located the first day of actual suspension in each calendar month. The current duty is in the royal decree of 14 November 2011, art. 1ter.","evidenceIds":["e2","e3","e8","e9","e15"]},"conditions":[{"text":"Original text (Official Gazette 28 March 2011 until 29 November 2011): by registered letter or fax to the RVA unemployment office where the undertaking is located, or electronically under the rules adopted under art. 51 of the Act of 3 July 1978 (art. 3, first and third paragraphs).","evidenceIds":["e3","e6"]},{"text":"From 30 November 2011 (art. 4 of the royal decree of 14 November 2011, in force on its publication that day): the words prescribing registered letter or fax to the unemployment office were deleted from art. 3, first paragraph, and the third paragraph (electronic option) was repealed, so this decree no longer set the method; the method then followed the royal decree of 14 November 2011, whose original version of arts. 2-3 is not reconstructed here (the archived consolidation shows only later versions).","evidenceIds":["e10","e12","e13"]},{"text":"Content (art. 3, second paragraph, items 1° to 4°): name, address and NSSO (RSZ) number of the employer (enterprise number from 30 November 2011); name, first name and social-security identification number of each worker (until 29 November 2011 also 'as shown on the social identity card' and the postcode of the worker's residence); the first day of suspension in the month; the full address where the worker would normally have worked that day (only the last item is quoted).","evidenceIds":["e5","e11"]}],"timing":[{"text":"On the first day of actual suspension in the month or the next normal working day, or, if the employer knows for certain that the suspension will take place, on the normal working day before it.","evidenceIds":["e4"]},{"text":"Replaced the earlier royal decree of 3 May 1999 on the same notification (art. 4); repealed by art. 6 of the royal decree of 20 September 2012, in force 1 October 2012.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-b0fc840150a4b3945affe2b6eadf8353 (batch P1-041). Assigned passage: p-b773abc0e2296a577a06ce7c (art. 2); arts. 1, 3 and 4 of this decree and art. 6 and the title block of the royal decree of 20 September 2012 (pc124-notice-repeal-royal-decree-2012-09-20) are context.","Royal decree of 13 March 2011 (Official Gazette 28 March 2011, Numac 2011200610) under art. 51 § 3quater of the Act of 3 July 1978. No entry-into-force clause was found in the text; under the general rule it would apply ten days after publication, which was not verified. Art. 3 was amended by art. 4 of the royal decree of 14 November 2011 from 30 November 2011. Repealed from 1 October 2012; historical only (repository status SUPERSEDED).","The general (all-sector) successor rule is art. 1ter of the royal decree of 14 November 2011, inserted by the royal decree of 20 September 2012 (see lk-7c821843) and later amended (consolidated reading in lk-3b38bf97).","HTML Gazette or Justel text extracted per block; accented characters are partly replaced by '�' in the extraction and quotes stop before them.","For Flie: historical only; current monthly RVA notification is under the royal decree of 14 November 2011. Flie must not send RVA notifications itself.","LR5 improvement 2026-12-16: art. 4 of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, in force on publication, 30 November 2011, art. 6) amended art. 3 of this decree: registered letter or fax, the RSZ number, the identity-card reference, the worker's postcode and the electronic-option paragraph are now dated to the original text, and the title and conditions say the method clause was removed from 30 November 2011. The method applicable between 30 November 2011 and 30 September 2012 under the 2011 decree's original arts. 2-3 is left unknown because only later consolidated versions are archived.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"publication":{"status":"KNOWN","value":"2011-03-28","evidenceIds":["e14"],"note":"Official Gazette of 28 March 2011."},"applicationFrom":{"status":"UNKNOWN","note":"The decree has no entry-into-force article. The general rule (tenth day after publication) would give 7 April 2011, but no archived text states that date."},"applicationUntil":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e8","e9"],"note":"Exclusive: the last day is 30 September 2012."},"repeal":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e8","e9"],"note":"Royal decree of 20 September 2012, art. 6, in force on 1 October 2012."},"verifiedOn":"2026-12-24"}}
```

## lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567

- inputSha256: `1b80b0a7ccf0bd2a1e8f48ceabad7b09707600f8b55207ff2f9ed633c3c4c729`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-ac1f3b6e8c744da017531ab7 (context), programme-act-2006-limosa/p-5578117e63f2892c16cddb87 (cited), programme-act-2006-limosa/p-b36a4e70b01f37fc56ec5326 (cited), programme-act-2006-limosa/p-01134e434ba1c0a4b1cd21c6 (context), programme-act-2006-12-27-gazette/p-3ca1f4c233ee91889bf3fd51 (context), programme-act-2006-12-27-gazette/p-016221c0d97510675806f077 (cited), programme-act-2006-12-27-gazette/p-9f91082449d76b9305517942 (cited), programme-act-2006-12-27-gazette/p-c7b71fd448171d2f06be888b (context), wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (context), wage-protection-act-1965/p-babc0833fd791adb135df614 (cited), wage-protection-act-1965/p-f78b273552aebf88e0222b80 (context), chamber-doc-51-2773-001/p-37b61881c5f95b467495281b (context), chamber-doc-51-2773-001/p-f4550c4b76a1c751dd6bba10 (cited), chamber-doc-51-2773-001/p-1792318561f48016563af7c4 (context), programme-act-2006-limosa/p-49df01af1fb17a71ec06f1d4 (context), programme-act-2006-limosa/p-a8aaa511758bab8c341dd6af (cited), programme-act-2006-limosa/p-c08ceece61861858f938ae1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567","kind":"obligation","title":"Historical (1 April 2007 to 29 December 2016): Programme Act (I) 2006 art. 148 §§ 3 and 4 (original text): posting employers had to send copies of equivalent pay documents on request for two years after the posting, or else draw up the Belgian pay statement; since 30 December 2016 the period is one year","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-5578117e63f2892c16cddb87","quote":"werkgevers, gedurende een periode van twee jaren, ertoe gehouden de"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-5578117e63f2892c16cddb87","quote":"afschriften van de in § 2 bedoelde vergelijkbare documenten over te"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-5578117e63f2892c16cddb87","quote":"zenden aan de door de Koning aangewezen ambtenaren, op hun"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-b36a4e70b01f37fc56ec5326","quote":"§ 4. Wanneer de werkgevers, die ertoe gehouden zijn, de in § 2"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-b36a4e70b01f37fc56ec5326","quote":"verzenden overeenkomstig dezelfde paragraaf en overeenkomstig § 3,"},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-b36a4e70b01f37fc56ec5326","quote":"15 bedoelde afrekening op te stellen en bij te houden."},{"id":"e7","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-016221c0d97510675806f077","quote":"gedurende een periode van twee jaren, ertoe gehouden de afschriften van de in § 2 bedoelde vergelijkbare documenten over te zenden aan de door de Koning aangewezen ambtenaren, op hun verzoek."},{"id":"e8","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-9f91082449d76b9305517942","quote":"zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"n jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e11","sourceId":"chamber-doc-51-2773-001","passageId":"p-f4550c4b76a1c751dd6bba10","quote":"ming van het loon der werknemers voert het nieuw arti-"},{"id":"e12","sourceId":"programme-act-2006-limosa","passageId":"p-a8aaa511758bab8c341dd6af","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden."}],"actor":{"text":"Employers within the meaning of Wage Protection Act art. 15bis, § 1 (posting employers).","evidenceIds":["e1"]},"action":{"text":"Until 29 December 2016: had to send copies of the equivalent pay documents referred to in § 2 to officials designated by the King, at their request.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"On request of the designated officials.","evidenceIds":["e3"]},{"text":"Employers bound to do so who did not make the equivalent documents available or send them as required after a request had to draw up and keep the art. 15 pay statement. The current art. 15bis, § 4 keeps this consequence.","evidenceIds":["e4","e5","e6","e8","e13"]}],"timing":[{"text":"During two years after the end of the employment period referred to in § 1 (one year in the text in force since 30 December 2016).","evidenceIds":["e1","e7","e9","e10"]},{"text":"Current text: art. 15bis, § 3 of the Wage Protection Act, in the wording of the Act of 11 December 2016 (in force 30 December 2016 according to the Justel footnote), requires the documents for one year after the employment period instead of two years. The memorandum of the bill (Chamber document 51 2773/001, p. 103, not law) presents art. 15bis as an exemption system based on equivalent documents, identical to that for the individual account.","evidenceIds":["e9","e10","e11"]}],"limitations":["Original Gazette text of 28 December 2006, read in the workinginbelgium copy (programme-act-2006-limosa, registry status SUPERSEDED) and in the Gazette page (programme-act-2006-12-27-gazette).","Research proposition only, not legal advice and not an executable rule.","Follow-up 2026-12-10: the current one-year period is now quoted from the Wage Protection Act (wage-protection-act-1965, Justel consolidated, art. 15bis, § 3), not only taken from another proposition's title. The word before 'jaar' is extracted as replacement characters (the archived bytes read 'één', as in royal decree No. 5 art. 6sexies, lk-95e303d4-7fe2-488e-a09b-9ff48893daf9), so the quote starts at 'n jaar'. The royal decrees of 1 April 2007 and 15 July 2020 do not concern this one-year (formerly two-year) period. Still open: whether the two-year wording applied to postings that ended before 30 December 2016 and how the change applies to postings running across that date.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Historical reading of the 2006 text (two years). Current rule: Wage Protection Act art. 15bis as consolidated, lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23 (one year after the posting, per that proposition's title), and lk-68807b89-6824-4d1a-b598-95191d8e276a."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e12"],"note":"Programme Act (I) of 27 December 2006, art. 167: the chapter with art. 148 enters into force on 1 April 2007."},"applicationUntil":{"status":"KNOWN","value":"2016-12-30","evidenceIds":["e9","e10"],"note":"Exclusive: the last day of the two-year wording is 29 December 2016. The Act of 11 December 2016, art. 11, replaced it with one year. Which period applies to postings that ended before that date or ran across it is not settled in the archived text."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-social-supervision-amendment-decree-2023-10-27 p-2ac207e467a7acdb71edbf66 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 5. In artikel 12/3, § 1, eerste lid, van dezelfde wet, ingevoegd bij het decreet van 23 december 2016, worden de volgende wijzigingen aangebracht:
1° de woorden "in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan" worden opgeheven;
2° in punt 3° wordt het woord "geëist" vervangen door het woord "gevraagd";
3° punt 4° wordt vervangen door wat volgt:
"4° zijn opgetreden tussen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of de controle en het toezicht op de wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de vermelde autoriteiten en waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de vermelde autoriteiten op een dwaalspoor kunnen brengen.".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-0724e43c5aaba6361f3440eb (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 6. In artikel 12/4 van dezelfde wet, ingevoegd bij het decreet van 23 december 2016, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, wordt de zinsnede "artikel 12/2 van deze wet" vervangen door de zinsnede "artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen";
2° in paragraaf 1 worden het tweede, het derde en het vierde lid vervangen door wat volgt:
"In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1° de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten de aannemer en de intermediaire aannemer de volgende categorieën van gegevens aanbrengen door de rechtstreekse onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.";
3° aan paragraaf 1 worden een zesde tot en met een tiende lid toegevoegd, die luiden als volgt:"Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.";
4° in paragraaf 2, eerste lid, wordt de zinsnede "artikel 12/2 van deze wet" vervangen door de zinsnede "artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen" en wordt de zin "Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn." vervangen door de zin "Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.";
5° in paragraaf 3, eerste lid, 1° en 2°, wordt de zinsnede "artikel 12/2 van deze wet" vervangen door de zinsnede "artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen" en wordt de zin "Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn." vervangen door de zin "Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.".
HOOFDSTUK 3. - Wijzigingen van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-2eb505c2dfddf3b2df0ab9d9 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 7. Aan artikel 13/2, § 2, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, ingevoegd bij het decreet van 12 juli 2013, wordt een tweede lid toegevoegd, dat luidt als volgt:
"Onder de voorwaarden, vermeld in dit decreet, en als de feiten ook voor strafvervolging vatbaar zijn, kan een administratieve geldboete opgelegd worden van 50 euro tot 500 euro aan de werkgever, zijn lasthebber of aangestelde als hij in strijd met de bepalingen van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers en de uitvoeringsbesluiten ervan de arbeidsovereenkomst van de buitenlandse onderdaan verbreekt of een betekenisvolle wijziging aan de arbeidsvoorwaarden doorvoert, en moedwillig nalaat de bevoegde overheid hiervan schriftelijk te verwittigen.".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-8095ef04504b79054e1ff000 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 14. In artikel 3 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij de decreten van 13 juli 2012 en 29 maart 2019, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° werknemer:
a) de natuurlijke persoon die een beroepsactiviteit uitoefent of wil uitoefenen onder het gezag van een werkgever. Met werknemer worden zowel werkzoekende als zelfstandige gelijkgesteld;
b) de jonge au pair;";
2° er wordt een punt 14° toegevoegd, dat luidt als volgt:
"14° jonge au pair: de Unieburger, vermeld in artikel 2, 5, van verordening (EU) 2016/399 van het Europees Parlement en de Raad van 9 maart 2016 betreffende een Uniecode voor de overschrijding van de grenzen door personen (Schengengrenscode), of de onderdaan van een derde land, vermeld in artikel 2, 6, van de voormelde verordening (EU) 2016/399, die tijdelijk in een gastgezin wordt opgenomen waar hij kost en inwoning geniet in ruil voor lichte dagdagelijkse huishoudelijke taken, om zijn taalkennis te vervolmaken en zijn algemene ontwikkeling te verruimen door een betere kennis van het land door deel te nemen aan het gezinsleven van het gastgezin.".
HOOFDSTUK 6. - Slotbepaling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-4850a00d0dfa9caa77eaaab2 (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-386eb0535ffd1a70e846ea91 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Artikel 7 treedt in werking op 1 januari 2024.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-fa1d542ac38580a180ce8b8c (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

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
Dossiernummer : 2023102717
Naar boven
Naar boven
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-c607e6fe65e626959511db39 (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Titel
2023047351
27 OKTOBER 2023. - Decreet tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
Bron: Vlaamse Overheid
Publicatie: 30 november 2023
Nummer: 2023047351
bladzijde: 111569
Dossiernummer: 2023-10-27/17
Inwerkingtreding : 10 december 2023
Deze tekst heeft de volgende teksten gewijzigd:
2018010227 1999012338 2010036022 2004036200
2 uitvoeringbesluiten
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-9f4c27cd412b82bfefc07df0 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### foreign-workers-act-1999-recopy-2026-12 p-641e02ebc1b9fee0abafb6a3 (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1° de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten de aannemer en de intermediaire aannemer de volgende categorieën van gegevens aanbrengen door de rechtstreekse onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999-recopy-2026-12 p-aa6658824a85dd3ab06c5467 (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971; excerpt; retrieve the complete passage with source.passages)

```text
[... 1575 characters before]
 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2° de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1° [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorieën van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit
[... 70 characters after]
```

### foreign-workers-act-1999-recopy-2026-12 p-ba817bd23ce901aabde72907 (cited by lk-2542192b-616d-48ce-aa0a-c893107bb971; excerpt; retrieve the complete passage with source.passages)

```text
[... 986 characters before]
roepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden.]4
§ 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
§ 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, § 1, en artikel 12/2 van deze wet, en in artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-4013ee0ce472ff1674aa093f (context by lk-2542192b-616d-48ce-aa0a-c893107bb971)

```text
Art. 12/5_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van één maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van één maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### programme-act-2006-limosa p-d4bff84210ad80f7db3d9f86 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 148. In de wet van 12 april 1965 betreffende de bescherming van Art. 148. Un article 15bis, rédigé comme suit, est inséré dans la loi du
het loon der werknemers wordt een artikel 15bis ingevoegd, luidende : 12 avril 1965 concernant la protection de la rémunération des tra-
vailleurs :
« Art. 15bis. — § 1. Voor de toepassing van dit artikel wordt onder « Art. 15bis. — § 1er. Pour l’application du présent article, on entend
werkgevers verstaan de werkgevers in de zin van artikel 1, die op het par employeurs, les employeurs, au sens de l’article 1er, qui occupent
Belgisch grondgebied één of meer werknemers in de zin van artikel 1 sur le territoire belge un ou plusieurs travailleurs au sens de l’article 1er
tewerkstellen die hetzij gewoonlijk werken op het grondgebied van één qui, soit travaillent habituellement sur le territoire d’un ou de plusieurs
of meer andere landen dan België, hetzij zijn aangeworven in een ander pays autre que la Belgique, soit ont été engagés dans un pays autre que
land dan België. la Belgique.
```

### programme-act-2006-limosa p-ac1f3b6e8c744da017531ab7 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 2. De werkgevers zijn gedurende een door de Koning vastgestelde § 2. Les employeurs sont dispensés, durant une période déterminée
periode vrijgesteld van het opstellen van de in artikel 15 bedoelde par le Roi, d’établir le décompte visé à l’article 15 pour autant que,
afrekening voor zover zij, gedurende de in § 1 bedoelde tewerkstel- durant la période d’occupation visée au § 1er, ils tiennent à la
lingsperiode, een afschrift van de documenten betreffende het loon disposition des fonctionnaires désignés par le Roi, à leur demande, une
bepaald door de wetgeving van het land waar de werkgever gevestigd copie des documents relatifs à la rémunération prévus par la législation
is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening du pays où est établi l’employeur et qui sont équivalents au décompte
ter beschikking houden van de door de Koning aangewezen ambtena- visé à l’article 15. Ils peuvent être dispensés par le Roi, dans les
ren, op hun verzoek. Zij kunnen van de verplichting vergelijkbare conditions qu’Il détermine, en tenant compte de la durée limitée de
documenten ter beschikking te houden door de Koning worden leurs activités en Belgique ou de la nature particulière de ces activités
vrijgesteld, volgens de voorwaarden die Hij bepaalt, rekening houdend de l’obligation de tenir à disposition des documents équivalents.
met de beperkte duur van hun activiteiten in België of de bijzondere
aard van deze activiteiten.
```

### programme-act-2006-limosa p-5578117e63f2892c16cddb87 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 3. Na aﬂoop van de tewerkstellingsperiode bedoeld in § 1 zijn de § 3. Au terme de la période d’occupation visée au § 1er les
werkgevers, gedurende een periode van twee jaren, ertoe gehouden de employeurs sont tenus, durant une période de deux ans, d’envoyer les
afschriften van de in § 2 bedoelde vergelijkbare documenten over te copies des documents équivalents visées au § 2 aux fonctionnaires
zenden aan de door de Koning aangewezen ambtenaren, op hun désignés par le Roi, à leur demande.
verzoek.
```

### programme-act-2006-limosa p-b36a4e70b01f37fc56ec5326 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 4. Wanneer de werkgevers, die ertoe gehouden zijn, de in § 2 § 4. Lorsque les employeurs, qui y sont tenus, ne mettent pas à
bedoelde vergelijkbare documenten niet ter beschikking stellen of disposition ou n’envoient pas les documents équivalents visés au § 2,
verzenden overeenkomstig dezelfde paragraaf en overeenkomstig § 3, conformément à ce même paragraphe et au § 3, alors que la demande
wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel en a été faite, ils sont tenus d’établir et de tenir le décompte visé à
15 bedoelde afrekening op te stellen en bij te houden. l’article 15.
```

### programme-act-2006-limosa p-01134e434ba1c0a4b1cd21c6 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 5. Na aﬂoop van de door de Koning krachtens § 2 vastgestelde § 5. Au terme de la période déterminée par le Roi en vertu du § 2, les
periode zijn de werkgevers verplicht de in artikel 15 bedoelde employeurs doivent établir le décompte visé à l’article 15 conformé-
afrekening op te stellen overeenkomstig ditzelfde artikel. ». ment à ce même article. ».
Onderonderafdeling 4. — Wijziging van de wet van 4 augustus 1978 Sous-sous-section 4. — Modiﬁcation de la loi du 4 août 1978
tot economische heroriëntering de réorientation économique
```

### programme-act-2006-limosa p-603be276a48ab08b23739278 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische Art. 149. L’article 69 de la loi du 4 août 1978 de réorientation
heroriëntering wordt opgeheven. économique est abrogé.
Onderonderafdeling 5. — Wijziging van de wet van 30 juni 1971 Sous-sous-section 5. — Modiﬁcation de la loi du 30 juin 1971 relative
betreffende de administratieve geldboeten toepasselijk in geval van aux amendes administratives applicables en cas d’infraction à
inbreuk op sommige sociale wetten certaines lois sociales
```

### programme-act-2006-12-27-gazette p-7537bf8d9e90aed0c6b7bb02 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 148. In de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt een artikel 15bis ingevoegd, luidende :
« Art. 15bis. - § 1. Voor de toepassing van dit artikel wordt onder werkgevers verstaan de werkgevers in de zin van artikel 1, die op het Belgisch grondgebied één of meer werknemers in de zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.
```

### programme-act-2006-12-27-gazette p-3ca1f4c233ee91889bf3fd51 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 2. De werkgevers zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen van de in artikel 15 bedoelde afrekening voor zover zij, gedurende de in § 1 bedoelde tewerkstellingsperiode, een afschrift van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening ter beschikking houden van de door de Koning aangewezen ambtenaren, op hun verzoek. Zij kunnen van de verplichting vergelijkbare documenten ter beschikking te houden door de Koning worden vrijgesteld, volgens de voorwaarden die Hij bepaalt, rekening houdend met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten.
```

### programme-act-2006-12-27-gazette p-016221c0d97510675806f077 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 3. Na afloop van de tewerkstellingsperiode bedoeld in § 1 zijn de werkgevers, gedurende een periode van twee jaren, ertoe gehouden de afschriften van de in § 2 bedoelde vergelijkbare documenten over te zenden aan de door de Koning aangewezen ambtenaren, op hun verzoek.
```

### programme-act-2006-12-27-gazette p-9f91082449d76b9305517942 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 4. Wanneer de werkgevers, die ertoe gehouden zijn, de in § 2 bedoelde vergelijkbare documenten niet ter beschikking stellen of verzenden overeenkomstig dezelfde paragraaf en overeenkomstig § 3, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.
```

### programme-act-2006-12-27-gazette p-c7b71fd448171d2f06be888b (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel. ».
Onderonderafdeling 4. - Wijziging van de wet van 4 augustus 1978
tot economische heroriëntering
```

### programme-act-2006-12-27-gazette p-f85c0de38f11cc3d92ae44fc (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische heroriëntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### posting-act-royal-decree-2007-04-01 p-c7e51e78cd15db92dabe4ac7 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Tekst
```

### posting-act-royal-decree-2007-04-01 p-c0aab8adae346513a98dcd85 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Artikel 1.[1 De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden.]1
----------
(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-eec3902923ef946b7f38556f (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 2.[1 De werkgevers bedoeld in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en in artikel 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.
De werkgevers bedoeld in artikel 7/1, § 3, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn vrijgesteld, gedurende een periode van één jaar, van het bezorgen van de documenten bedoeld in artikel 7/1, §§ 1 en 2, voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.]1
----------
(1)<KB 2017-12-05/05, art. 5, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-4ecc345f54d2e01a2c5b2ae6 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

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
Dossiernummer : 2007040134
Naar boven
Naar boven
```

### posting-act-royal-decree-2007-04-01 p-b83011f7a531b781f1a895e8 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Titel
2007012139
1 APRIL 2007. - [Koninklijk besluit van 1 april 2007 houdende diverse uitvoeringsmaatregelen betreffende de detachering van werknemers in België.] <KB 2017-12-05/05, art. 3, 002; Inwerkingtreding : 01-02-2018>(NOTA : Raadpleging van vroegere versies vanaf 12-04-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 12 april 2007
Nummer: 2007012139
bladzijde: 20208
Dossiernummer: 2007-04-01/34
Inwerkingtreding : 1 april 2007
Deze tekst wijzigt de volgende tekst:
2002012514
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### posting-act-royal-decree-2007-04-01 p-fcd9c5f373c3c2d67d13a501 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Inhoudstafel
```

### posting-act-royal-decree-2007-04-01 p-ed8be4288458ea84db81487e (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Handtekening
Gegeven te Brussel, 1 april 2007.
ALBERT
Van Koningswege :
De Minister van Werk,
P. VANVELTHOVEN.
```

### posting-act-royal-decree-2007-04-01 p-0c62d8949029c10564a27156 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, inzonderheid op artikel 6, § 2, en artikel 8, vervangen bij de wet van 27 december 2006;
Gelet op het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, inzonderheid op de artikelen 6quater en 6quinquies, vervangen bij de wet van 27 december 2006;
Gelet op de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, inzonderheid op artikel 15bis, ingevoegd bij de wet van 27 december 2006;
Gelet op het koninklijk besluit van 29 maart 2002 tot vaststelling van de uitvoeringsmodaliteiten van het vereenvoudigd stelsel betreffende het opmaken en bijhouden van sociale documenten voor de ondernemingen die in België werknemers ter beschikking stellen en tot bepaling van de activiteiten in de bouwsector bedoeld in artikel 6, § 2, van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 28 april 2006;
Gelet op het advies van de Nationale Arbeidsraad, gegeven op 30 januari 2007;
Gelet op het advies nr. 42.312/1 van de Raad van State, gegeven op 1 maart 2007, in toepassing van artikel 84, § 1, eerste lid, 1°, van de gecoördineerde wetten op de Raad van State;
Op de voordracht van Onze Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### posting-act-royal-decree-2007-04-01 p-87c650c41bd6be163fd1abb0 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Wijziging(en)
Koninklijk Besluit van 02-10-2022 gepubliceerd op 10-11-2022
Gewijzigde artikelen :
3; 4bis
Koninklijk Besluit van 15-07-2020 gepubliceerd op 20-07-2020
Gewijzigd artikel :4ter
Koninklijk Besluit van 05-12-2017 gepubliceerd op 18-12-2017
Gewijzigde artikelen :
OPSCHRIFT; 1; 2; 3; 4; 4bis
```

### wage-protection-act-1965 p-2a9b99c42e724bb6b549b3f7 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 15.Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm). <W 2007-06-03/81, art. 22, 019; Inwerkingtreding : 02-08-2007>
[1 De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten, en op welke wijze deze gegevens in rubrieken moeten worden onderverdeeld.]1
Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comités welke gegevens dat stuk moet bevatten.
Deze beslissingen van de paritaire comités kunnen door de Koning algemeen verbindend worden verklaard (...) <KB 1-3-1971, art. 16, 3°.>
Wanneer de paritaire comités in gebreke blijven, of wanneer er geen paritair comité bestaat, neemt de Koning de in het [1 derde lid]1 bedoelde maatregelen op advies van de Nationale Arbeidsraad.
----------
(1)<W 2009-03-27/37, art. 52, 020; Inwerkingtreding : 17-04-2009>
```

### wage-protection-act-1965 p-babc0833fd791adb135df614 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 15bis.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgische grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van deze paragraaf tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
Zij kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
§ 3. Na afloop van de tewerkstellingsperiode bedoeld in paragraaf 1, 1°, zijn de werkgevers ertoe gehouden, gedurende een periode van één jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren.
§ 4. Wanneer de werkgevers die ertoe gehouden zijn, de in paragraaf 2 bedoelde documenten niet bezorgen overeenkomstig dezelfde paragraaf en paragraaf 3, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.]1
§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel.
[1 § 6. De documenten bedoeld in paragraaf 2, 1° en 2°, en in paragraaf 3 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 7. Het huidige artikel is niet van toepassing op werkgevers die één of meerdere bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer, zoals bedoeld in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.]2
----------
(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 18, 034; Inwerkingtreding : 11-07-2022>
```

### wage-protection-act-1965 p-f78b273552aebf88e0222b80 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 15ter. [1 § 1. Voor de toepassing van dit artikel moet worden begrepen onder :
1° werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer : de werkgevers in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, en die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002;
2° bestuurders : werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
3° substantiële activiteiten : activiteiten verricht door een onderneming, andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.
§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15.
§ 3. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn ertoe gehouden na de detacheringsperiode, op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren, en uiterlijk acht weken na de datum van het verzoek, een kopie te verstrekken van de documenten betreffende het loon, zoals bepaald bij de wetgeving van het land waar de werkgever gevestigd is en die gelijkwaardig zijn met de in artikel 15 bedoelde afrekening. Zowel het verzoek van de voormelde ambtenaren als de aan hen te verstrekken documenten moet gebeuren via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012. De voormelde ambtenaren hebben toegang tot de meegedeelde gegevens via deze verbonden openbare interface. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens die gegenereerd worden door deze toegang.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de bepaalde termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het voormelde informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het eerste lid, wanneer de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, gebeurt zowel het verzoek van de door de Koning aangewezen ambtenaren, als de door de werkgever te verstrekken documenten per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 19, 034; Inwerkingtreding : 11-07-2022>
```

### programme-act-2006-12-27-gazette p-91cecdf207e737558c13908b (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
« 14° de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. »
```

### programme-act-2006-12-27-gazette p-e4ead5edf3c99c17471ce635 (cited by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag
Afdeling 1. - Bevestiging van koninklijke besluiten
```

### programme-act-2006-12-27-gazette p-94b6434a273b23af757c5857 (context by lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### deposit-consignment-office-act-2018-07-11 p-af677fd2f0d4e39082b1f885 (context by lk-49709833-f809-44e9-a109-44755655e473)

```text
Art. 5. De leidende ambtenaar van de Deposito- en Consignatiekas is rekenplichtig voor de aan de Deposito- en Consignatiekas toevertrouwde goederen.
HOOFDSTUK 4. - Werking en digitalisering van de relatie tussen de Deposito- en Consignatiekas en de burgers en rechtspersonen
```

### deposit-consignment-office-act-2018-07-11 p-d93a43e4e645f3ac39608c1a (cited by lk-49709833-f809-44e9-a109-44755655e473)

```text
Art. 6. De Deposito- en Consignatiekas stelt een elektronische toepassing ter beschikking van haar gebruikers die toelaat goederen te consigneren en de teruggave ervan te vragen. De elektronische aangifte van consignatie of opvraging van consignatie via deze toepassing, die werden ingevuld en overgezonden overeenkomstig de daarin voorkomende aanduidingen, worden gelijkgesteld met een gewaarmerkte, gedagtekende en ondertekende aangifte of opvraging van consignatie.
De Koning bepaalt de wijze van toegang tot, de werking en het gebruik van deze elektronische toepassing.
Voor natuurlijke personen die in het kader van hun beroepswerkzaamheid handelen, zoals notarissen, advocaten, curatoren, gerechtsdeurwaarders, alsook de rechtspersonen, is het gebruik van deze elektronische toepassing verplicht.
```

### deposit-consignment-office-act-2018-07-11 p-ff2e0daa43fa2535efeb9725 (cited by lk-49709833-f809-44e9-a109-44755655e473)

```text
Art. 7. § 1. Elke uitwisseling van informatie tussen de Deposito- en Consignatiekas en de burgers en rechtspersonen die rechtsgevolgen teweegbrengt wordt ingediend langs elektronische weg. Daartoe stelt de Deposito- en Consignatiekas, via een beveiligd elektronisch platform de nodige elektronische diensten ter beschikking van de burgers en rechtspersonen.
In afwijking van het eerste lid, zijn de natuurlijke personen vrijgesteld van de verplichting om een elektronische dienst te gebruiken voor het vervullen van de in deze wet en haar uitvoeringsbesluiten opgenomen verplichtingen, alsook de verplichtingen die voortvloeien uit andere wetgeving die verband houden met de Deposito- en Consignatiekas, zolang zij niet over de nodige geïnformatiseerde middelen beschikken om aan deze verplichtingen te voldoen. In dit geval geschieden de voormelde verplichtingen op papier. Deze vrijstelling is niet van toepassing op de personen die gemachtigd zijn om deze verplichtingen te voldoen.
De in het buitenland gevestigde natuurlijke en rechtspersonen zijn vrijgesteld van de verplichting om een elektronische dienst te gebruiken voor het vervullen van de in deze wet en haar uitvoeringsbesluiten opgenomen verplichtingen voor zover zij aantonen dat zij niet over de nodige geïnformatiseerde middelen beschikken om aan deze verplichtingen te voldoen. Een machtiging tot vrijstelling zal hen dan worden toegekend. In dit geval moet het verrichten van deze verplichtingen geschieden op papier. Deze vrijstelling is niet van toepassing op de personen die gemachtigd zijn om deze verplichtingen te voldoen.
§ 2. Wanneer een burger of rechtspersoon, langs elektronische weg en met naleving van de gebruiksregels, één van de in deze wet en haar uitvoeringsbesluiten opgenomen verplichtingen vervult, dan wordt de elektronische uitvoering ervan geacht dezelfde rechtsgevolgen te hebben als diegene die door de toepasselijke wettelijke of reglementaire bepalingen voor de uitwisseling van gegevens op papieren drager zijn voorzien.
Een handtekening geplaatst met de elektronische identiteitskaart (e-ID) wordt gelijkgesteld met een handgeschreven handtekening.
```

### deposit-consignment-office-act-2018-07-11 p-5f67f3b177ea4c07e8f4e376 (context by lk-49709833-f809-44e9-a109-44755655e473)

```text
Art. 8. Elke uitwisseling van informatie tussen de Deposito- en Consignatiekas en de burgers of rechtspersonen die rechtsgevolgen teweegbrengt maakt het voorwerp uit van een elektronische ontvangstbevestiging.
Wanneer informatie gericht wordt tot de Deposito- en Consignatiekas overeenkomstig het eerste lid, komt de datum van de betaling, de vraag, het document of informatie overeen met de datum van de ontvangstbevestiging bedoeld in het eerste lid.
```

### deposit-consignment-office-act-2018-07-11 p-4b1feb04a2e069a7a8e00d1c (context by lk-49709833-f809-44e9-a109-44755655e473)

```text
Art. 30. De besluiten genomen ter uitvoering van het koninklijk besluit nr. 150 van 18 maart 1935 tot samenschakeling van de wetten betreffende de inrichting en de werking van de Deposito- en Consignatiekas en tot aanbrenging van wijzigingen daarin krachtens de wet van 31 juli 1934, blijven van kracht voor zover ze niet strijdig zijn met de bepalingen van deze wet.
HOOFDSTUK 13. - Inwerkingtreding
```

### deposit-consignment-office-act-2018-07-11 p-db899ad4c36b827fe0646db1 (cited by lk-49709833-f809-44e9-a109-44755655e473)

```text
Art. 31. Deze wet treedt in werking op 1 september 2018, met uitzondering van de artikelen 20 en 26, 1°, die in werking treden op 1 januari 2019 en van hoofdstuk 4, dat in werking treedt op 1 januari 2020.
De Koning kan voor hoofdstuk 4 een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
```

### deposit-consignment-office-act-2018-07-11 p-19397f7c7aa60d6ee3720b73 (context by lk-49709833-f809-44e9-a109-44755655e473)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K54-3100 Integraal verslag: 5 juli 2018.
```

### deposit-consignment-office-act-2018-07-11 p-359d3f7ba3a7f0a5a1e21eb0 (context by lk-49709833-f809-44e9-a109-44755655e473)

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
Dossiernummer : 2018071108
Naar boven
Naar boven
```

### deposit-consignment-office-act-2018-07-11 p-f2072a3430700ab2f90fbd90 (cited by lk-49709833-f809-44e9-a109-44755655e473)

```text
Titel
2018040362
11 JULI 2018. - Wet op de Deposito- en Consignatiekas (NOTA : art. 6-9 gewijzigd in de toekomst door W 2022-07-05/06, art. 47-49, 004; Inwerkingtreding : 01-01-2025)(NOTA : Raadpleging van vroegere versies vanaf 20-07-2018 en tekstbijwerking tot 01-06-2026)
Bron: Financiën
Publicatie: 20 juli 2018
Nummer: 2018040362
bladzijde: 58350
Dossiernummer: 2018-07-11/08
Inwerkingtreding : 1 september 2018
Deze tekst heeft de volgende teksten gewijzigd:
1934121250 1935031850
5 gearchiveerde versies
5 uitvoeringbesluiten
```

### deposit-consignment-office-act-2018-07-11 p-f78f05881d1665754597b3b2 (context by lk-49709833-f809-44e9-a109-44755655e473)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorwerp
```

### programme-act-2006-12-27 p-9bfde55a9009f881a2a27e34 (context by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
Art. 55. In tabel A van de bijlage bij hetzelfde besluit, wordt een rubriek XXXVI ingevoegd, luidende :
" XXXVI Sociale huisvesting
� 1. Het verlaagd tarief van 6 pct. is van toepassing op :
A) de leveringen van nagenoemde gebouwen en de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op dergelijke gebouwen, die niet zijn vrijgesteld door artikel 44, � 3, 1�, van het Wetboek, wanneer die gebouwen bestemd zijn voor sociale huisvesting :
a) priv�-woningen die worden geleverd en gefactureerd aan de gewestelijke huisvestingsmaatschappijen en aan de door hen erkende maatschappijen voor sociale huisvesting en die door deze maatschappijen worden bestemd om als sociale woningen te worden verhuurd;
b) priv�-woningen die worden geleverd en gefactureerd aan de gewestelijke huisvestingsmaatschappijen en aan de door hen erkende maatschappijen voor sociale huisvesting en die door deze maatschappijen worden bestemd om als sociale woningen te worden verkocht;
c) priv�-woningen die als sociale woning worden geleverd en gefactureerd door de gewestelijke huisvestingsmaatschappijen en door de door hen erkende maatschappijen voor sociale huisvesting;
B) werk in onroerende staat in de zin van artikel 19, � 2, tweede lid, van het Wetboek, met uitsluiting van het reinigen, en de andere handelingen opgesomd in rubriek XXXI, � 3, 3� tot 6�, van tabel A met betrekking tot de onder A genoemde priv�-woningen mits die worden verstrekt en gefactureerd door een persoon die op het tijdstip van het sluiten van het aannemingscontract geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992 aan de gewestelijke huisvestingsmaatschappijen en aan de door hen erkende maatschappijen voor sociale huisvesting;
C) de in artikel 44, � 3, 2�, b), van het Wetboek, bedoelde onroerende financieringshuur of onroerende leasing die betrekking heeft op de onder A bedoelde priv�-woningen wanneer de leasingnemer een gewestelijke huisvestingsmaatschappij of een door die maatschappij erkende maatschappij voor sociale huisvesting is.
� 2. Het verlaagd tarief van 6 pct. is in geen geval van toepassing op :
1� werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2� werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties. "
```

### programme-act-2006-12-27 p-f7757eb879f16e8557457391 (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
Art. 56. In tabel A van de bijlage bij hetzelfde besluit, wordt een rubriek XXXVII ingevoegd, luidende :
" XXXVII Afbraak en heropbouw van gebouwen in stadsgebieden
Het verlaagd tarief van 6 pct. is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, � 3, 3� tot 6�, die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning.
Het voordeel van het verlaagd tarief is onderworpen aan het vervullen van de navolgende voorwaarden :
1� de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als priv�-woning wordt gebruikt;
2� de handelingen moeten betrekking hebben op een woning die gelegen is in ��n van de stadsgebieden zoals bepaald door de bevoegde overheid van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000 tot bepaling van de voorwaarden waaronder de plaatselijke overheden een financi�le bijstand kunnen genieten van de Staat in het kader van het stedelijk beleid;
3� de handelingen moeten worden verstrekt en gefactureerd door een persoon die op het tijdstip van het sluiten van de aannemingsovereenkomst geregistreerd is als zelfstandige aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
4� de bouwheer moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen. Deze verklaring dient te vermelden dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om hetzij uitsluitend, hetzij hoofdzakelijk, als priv�-woning te worden gebruikt en dient vergezeld te zijn van een afschrift van :
- de bouwvergunning;
- het (de) aannemingscontract(en);
- het besluit van de bevoegde overheid waarin de naleving van de in 2� vermelde voorwaarde wordt bevestigd.
b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen. "
```

### programme-act-2006-12-27 p-b378b64fdc85b7801e7e4703 (context by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
Art. 57. In � 1, A) van rubriek X van tabel B van de bijlage bij hetzelfde besluit, gewijzigd bij de koninklijke besluiten van 29 december 1992 en 26 april 1999, worden de volgende wijzigingen aangebracht :
1� punt a) wordt vervangen als volgt :
" a) priv�-woningen die worden geleverd en gefactureerd aan de provincies, de intercommunales, de gemeenten, de intercommunale openbare centra voor maatschappelijk welzijn, de openbare centra voor maatschappelijk welzijn en de gemengde holdingmaatschappijen waarin de overheid een meerderheid heeft, en die door deze instellingen of maatschappijen worden bestemd om als sociale woningen te worden verhuurd; ";
2� punt b) wordt vervangen als volgt :
" b) priv�-woningen die worden geleverd en gefactureerd aan de openbare centra voor maatschappelijk welzijn en die door deze centra worden bestemd om als sociale woningen te worden verkocht; ";
3� punt c) wordt vervangen als volgt :
" c) priv�-woningen die als sociale woning worden geleverd en gefactureerd door de openbare centra voor maatschappelijk welzijn; ".
```

### programme-act-2006-12-27 p-a2635976460c5e03db36e50b (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
Art. 58. De artikelen 55 tot 57 treden in werking op 1 januari 2007.
Afdeling 3. - Bekrachtiging van koninklijke besluiten genomen ter uitvoering van de artikelen 37, � 1, en 109, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.
```

### programme-act-2006-12-27 p-a2a545b6232c35bf2f7d6d49 (context by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
Art. 59. Het koninklijk besluit van 6 juli 2006 tot wijziging van het Wetboek van de belasting over de toegevoegde waarde, wordt bekrachtigd met ingang van 1 juli 2006, de dag van zijn inwerkingtreding.
```

### vat-rates-table-a-xxxvii p-1b2559a582d6332002ff18f1 (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
Btw, KB nr. 20, Bijlage, Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
Tekst met ingang van 02.03.2026 [historiek]
```

### vat-rates-table-a-xxxvii p-8f3c6b6a38ead4294675643a (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-b8e3790f861f44d135a84c82 (context by lk-49d1cd25-7710-4df0-8918-687b06868cf8)

```text
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-638d19de853b016c7aff07db (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
6° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van het afschrift bedoeld onder punt 4°, b), hiervoor, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is in geen geval van toepassing op :
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van gebouwen in stadsgebieden.
(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 3°, werd opgeheven met ingang van 17.06.2010 (Art. 7, KB 02.06.2010, B.S. 07.06.2010))
Het verlaagd tarief van 6 pct., is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning.
Het voordeel van het verlaagd tarief is onderworpen aan het vervullen van de navolgende voorwaarden :
1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;
2° de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000 tot bepaling van de voorwaarden waaronder de plaatselijke overheden een financiële bijstand kunnen genieten van de Staat in het kader van het stedelijk beleid;
3° [opgeheven]
4° de bouwheer moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen. Deze verklaring dient te vermelden dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning te worden gebruikt en dient vergezeld te zijn van een afschrift van :
- de bouwvergunning;
- het (de) aannemingscontract(en).
b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen.
5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;
6° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van het afschrift bedoeld onder punt 4°, b), hiervoor, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxvii p-4e51a2f74b1659a1e8c4b4d0 (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
Het verlaagd tarief is in geen geval van toepassing op :
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van gebouwen in stadsgebieden.
(De tekst van KB nr. 20, TABEL A, XXXVII, is ingevoegd met ingang van 01.01.2007 (Art. 55 en 56, W 27.12.2006, B.S. 28.12.2006 en art. 132, W 27.04.2007, B.S. 08.05.2007))
Het verlaagd tarief van 6 pct., is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning.
Het voordeel van het verlaagd tarief is onderworpen aan het vervullen van de navolgende voorwaarden :
1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;
2° de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000 tot bepaling van de voorwaarden waaronder de plaatselijke overheden een financiële bijstand kunnen genieten van de Staat in het kader van het stedelijk beleid;
3° de handelingen moeten worden verstrekt en gefactureerd door een persoon die op het tijdstip van het sluiten van de aannemingsovereenkomst geregistreerd is als zelfstandige aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
4° de bouwheer moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen. Deze verklaring dient te vermelden dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning te worden gebruikt en dient vergezeld te zijn van een afschrift van :
- de bouwvergunning;
- het (de) aannemingscontract(en).
b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen.
5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;
6° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van het afschrift bedoeld onder punt 4°, b), hiervoor, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is in geen geval van toepassing op :
```

### vat-rates-table-a-xxxvii p-b251aa8dc6cdc74a8ebe3c00 (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
[Top]
```

### vat-rates-table-a-xxxvii p-0a1abb34c8f801879f70a195 (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 8. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.".
(1) Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
(Zie § 7, van deze rubriek)
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van gebouwen in stadsgebieden.
(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 4°, a), en 5°, werd gewijzigd met ingang van 01.01.2013 (Art. 27, KB 30.04.2013, B.S. 08.05.2013))
Het verlaagd tarief van 6 pct., is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning.
Het voordeel van het verlaagd tarief is onderworpen aan het vervullen van de navolgende voorwaarden :
1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;
2° de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000 tot bepaling van de voorwaarden waaronder de plaatselijke overheden een financiële bijstand kunnen genieten van de Staat in het kader van het stedelijk beleid;
3° […]
4° de bouwheer moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig de artikelen 22, § 1 en 22bis van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen. Deze verklaring dient te vermelden dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning te worden gebruikt en dient vergezeld te zijn van een afschrift van :
- de bouwvergunning;
- het (de) aannemingscontract(en).
b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen.
5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22, § 1 en 22bis van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;
```

### vat-rates-table-a-xxxvii p-4870c86291ae185e41773f55 (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 7. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
```

### vat-rates-table-a-xxxvii p-177521850729e59393f1deed (context by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-f29add83de881d3c91947dea (cited by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Historiek van de wijzigingen
Tabel A, Rubriek XXXVII, met ingang van 02.03.2026 (Art.21 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291) (taalfout in §7, wijziging enkel in de Nederlandse tekst)
Tabel A, Rubriek XXXVII, met ingang van 29.07.2025 [de rubriek werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]
Tabel A, Rubriek XXXVII, met ingang van 24.12.2024 [1. § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024). 2. Bij beslissing, opgenomen in de Circulaire 2025/C/2 van 08.01.2025, werden bepaalde data welke zijn vermeld in § 9 van deze rubriek, eveneens verder in de tijd geplaatst)]
Tabel A, Rubriek XXXVII, met ingang van 01.06.2024 [de rubriek werd vervangen (Art. 114, W 12.05.2024, B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422) met ingang van 01.06.2024 (Art. 115, W 12.05.2024)]
Tabel A, Rubriek XXXVII, met ingang van 01.01.2024 [de rubriek werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)]
Tabel A, Rubriek XXXVII, met ingang van 01.01.2013 [het tweede lid, 4°, a), en 5°, werd gewijzigd (Art. 27, KB 30.04.2013, B.S. 08.05.2013)]
Tabel A, Rubriek XXXVII, met ingang van 17.06.2010 [het tweede lid, 3°, werd opgeheven (Art. 7, KB 02.06.2010, B.S. 07.06.2010)]
Tabel A, Rubriek XXXVII, met ingang van 01.01.2007 [de rubriek werd ingevoegd (Art. 55 en 56, W 27.12.2006, B.S. 28.12.2006 en art. 132, W 27.04.2007, B.S. 08.05.2007)]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
Tabel A, Rubriek XXXVII, met ingang van 02.03.2026 (Art.21 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-rates-table-a-xxxvii p-a1fb30d9c776a8ab34df2c35 (context by lk-49d1cd25-7710-4df0-8918-687b06868cf8, lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### wellbeing-at-work-code-2017 p-aef756fd49661ab3563aaa0f (context by lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627)

```text
Art. VI.3-1.Onverminderd het toepassingsgebied bedoeld in artikel I.1-2, is deze titel eveneens van toepassing op de erkende ondernemingen bedoeld in artikel 6bis van de wet [1 en op de ondernemingen opgenomen in de lijst bedoeld in artikel VI.4-23]1.
----------
(1)<KB 2025-12-19/29, art. 3, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6fac31ca15e05925591276a7 (cited by lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627)

```text
Art. VI.3-2.Voor de toepassing van deze titel wordt verstaan onder :
1� asbest : [1 de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld]1 :
a) actinoliet, CAS-nummer 77536-66-4**;
b) [1 amosiet (bruine asbest), CAS-nummer 12172-73-5*;]1
c) anthofylliet, CAS-nummer 77536-67-5**;
d) chrysotiel, CAS-nummer 12001-29-5**;
e) crocidoliet, CAS-nummer 12001-28-4**;
f) tremoliet, CAS-nummer 77536-68-6**;
2� hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;
3� losgebonden asbest : alle andere asbesthoudende materialen;
4� [1 grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
[1 4/1� in afwijking van het bepaalde onder 4�, gelden de volgende grenswaarden:
a) tot en met 20 december 2025: de concentratie van asbestvezels in de lucht die gelijk is aan 0,1 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;
b) met ingang van 21 december 2025 tot en met 20 december 2029: de concentratie van asbestvezels in de lucht die gelijk is aan 0,01 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
5� werknemer blootgesteld aan asbest : werknemer die tijdens zijn werk wordt of kan worden blootgesteld aan vezels afkomstig van asbest of van asbesthoudende materialen;
6� blootstelling aan asbest : blootstelling aan vezels afkomstig van asbest of van asbesthoudende materialen;
7� meting : de monsterneming, de analyse en de berekening van het resultaat;
8� koninklijk besluit van 23 oktober 2001 : het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest);
[1 9� expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygi�ne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.]1
----------
```

### wellbeing-at-work-code-2017 p-7fd27f0124239f38da31999f (cited by lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627)

```text
(1)<KB 2025-12-19/29, art. 4, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-2.TOEKOMSTIG_RECHT.
Voor de toepassing van deze titel wordt verstaan onder :
1� asbest : [1 de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld]1 :
a) actinoliet, CAS-nummer 77536-66-4**;
b) [1 amosiet (bruine asbest), CAS-nummer 12172-73-5*;]1
c) anthofylliet, CAS-nummer 77536-67-5**;
d) chrysotiel, CAS-nummer 12001-29-5**;
e) crocidoliet, CAS-nummer 12001-28-4**;
f) tremoliet, CAS-nummer 77536-68-6**;
2� hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;
3� losgebonden asbest : alle andere asbesthoudende materialen;
4� [1 grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
[1 4/1� [2 ...]2]1
5� werknemer blootgesteld aan asbest : werknemer die tijdens zijn werk wordt of kan worden blootgesteld aan vezels afkomstig van asbest of van asbesthoudende materialen;
6� blootstelling aan asbest : blootstelling aan vezels afkomstig van asbest of van asbesthoudende materialen;
7� meting : de monsterneming, de analyse en de berekening van het resultaat;
8� koninklijk besluit van 23 oktober 2001 : het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest);
[1 9� expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygi�ne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.]1
----------
```

### wellbeing-at-work-code-2017 p-6342c91d40bd3aaa9f4d9369 (cited by lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627)

```text
(1)<KB 2025-12-19/29, art. 4, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 59, 033; Inwerkingtreding : 21-12-2029>
```

### wellbeing-at-work-code-2017 p-6b06288c2c8d04321d5c69e3 (context by lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627)

```text
Art. VI.3-3.De bepalingen van boek VI, titel 2 zijn van toepassing op werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, [1 wanneer zij een betere bescherming bieden voor het welzijn van de werknemers op het werk]1.
----------
(1)<KB 2025-12-19/29, art. 5, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK II. - Inventaris
```

### unemployment-royal-decree-1991 p-802d8a2c3579759f255d3d20 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Art. 65.§ 1. De werkloze die aanspraak kan maken op een volledig pensioen kan geen uitkeringen genieten.
§ 2. (De werkloze die een onvolledig pensioen of een overlevingspensioen geniet kan uitkeringen genieten binnen de beperkingen van artikel 130. [1 De werkloze die een overgangsuitkering geniet kan uitkeringen genieten, zonder toepassing van de beperking van artikel 130.]1
[1 Het genot van de uitkeringen wordt evenwel slechts toegekend op voorwaarde dat de werkloosheid haar oorzaak niet vindt in de stopzetting of de vermindering van de arbeid omwille van de ontvangst van het pensioen of de overgangsuitkering en op voorwaarde dat het stelsel op grond waarvan het pensioen wordt toegekend :]1
1° de cumulatie van het pensioen met de uitkeringen niet verbiedt;
2° het genot van het pensioen of het bedrag van het pensioen niet afhankelijk stelt van voorwaarden die de beschikbaarheid voor de arbeidsmarkt beperken.
De voorwaarden van het tweede lid gelden eveneens indien de werkloze vrijstelling geniet van de vereiste beschikbaar te zijn voor de arbeidsmarkt.) <KB 2007-06-03/36, art. 1, 165; Inwerkingtreding : 01-01-2007>
(§ 2bis. In afwijking van § 2, tweede lid, 2°, kan de werknemer die een overlevingspensioen geniet, waarvan het genot of het bedrag afhankelijk is van voorwaarden die de beschikbaarheid voor de arbeidsmarkt beperken uitkeringen genieten gedurende een eenmalige periode van twaalf al dan niet opeenvolgende kalendermaanden indien navermelde voorwaarden gelijktijdig worden vervuld :
1° de werkloosheid vindt niet haar oorsprong in de stopzetting of de vermindering van de arbeid met het oog op het verkrijgen van het overlevingspensioen;
2° de regeling op grond waarvan het overlevingspensioen wordt toegekend, voorziet een beperking van het pensioenbedrag in geval van cumulatie met uitkeringen.
Het dagbedrag van de uitkering wordt, in geval van toepassing van deze paragraaf, niet verminderd in toepassing van artikel 130.
Deze paragraaf doet geen afbreuk aan de verplichtingen opgelegd in dit besluit, inzonderheid de verplichting om, behoudens vrijstelling, beschikbaar te zijn voor de arbeidsmarkt, actief te zoeken naar werk en ingeschreven te zijn als werkzoekende.) <KB 2007-06-03/36, art. 1, 165; Inwerkingtreding : 01-01-2007>
(§ 2ter. Deze paragraaf regelt het recht op de werkhervattingstoeslag bedoeld in artikel 129bis of van de activeringsuitkering bedoeld in artikel 7, § 1, derde lid, m, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De werknemer die op het tijdstip van de aanvraag van het voordeel bedoeld in het eerste lid, een overlevingspensioen in de zin van § 2bis, eerste lid, geniet, kan dit voordeel slechts verkrijgen indien hij zich op dat tijdstip bevindt in de periode van 12 kalendermaanden bedoeld in § 2bis, eerste lid. In dit geval kan het voordeel, binnen de perken van de betreffende regelgeving, toegekend worden tot het einde van zijn tewerkstelling.
De toekenning van een overlevingspensioen in de zin van § 2bis, eerste lid, aan een werknemer die op het tijdstip waarop het voordeel bedoeld in het eerste lid werd toegekend, geen dergelijk overlevingspensioen genoot, leidt niet tot het verlies van voordeel. Het voordeel kan, binnen de perken van de betreffende regelgeving, toegekend worden tot het einde van zijn tewerkstelling.) <KB 2007-06-03/36, art. 1, 165; Inwerkingtreding : 01-01-2007>
§ 3. Voor de toepassing van dit artikel worden als pensioen aangemerkt de ouderdoms-, rust-, anciënniteits- of overlevingspensioenen en andere als dusdanig geldende voordelen toegekend:
1° door of krachtens een Belgische of buitenlandse wet;
2° door een Belgische of een buitenlandse instelling van sociale zekerheid, een openbaar bestuur, een openbare instelling of een instelling van openbaar nut.
----------
(1)<KB 2014-07-08/13, art. 3, 233; Inwerkingtreding : 01-01-2015>
Afdeling 5. - Andere voorwaarden.
```

### unemployment-royal-decree-1991 p-fca3a89962f381bf747ad5e6 (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Art. 66. Om uitkeringen te genieten moet de werkloze zijn (hoofdverblijfplaats) in België hebben; hij moet bovendien effectief in België verblijven. <KB 2003-02-06/37, art. 2, 122; Inwerkingtreding : 01-04-2003>
De Minister bepaalt na advies van het beheerscomité de gevallen waarin en de voorwaarden waaronder uitkeringen toegekend kunnen worden aan de werkloze die niet effectief in België verblijft.
```

### unemployment-royal-decree-1991 p-b67ce3658126f025243170a6 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Art. 66bis.<Ingevoegd bij KB 2006-03-05/36, art. 6; Inwerkingtreding : 01-04-2006> § 1. De Rijksdienst kan inzonderheid door middel van het opvragen van een verblijfsbewijs overeenkomstig de navermelde regelen, nagaan of de volledig werkloze die onderworpen is aan de vereisten van artikel 66, eerste lid, werkelijk aan deze vereisten voldoet.
De vraag om een verblijfsbewijs in te dienen, wordt aan de werkloze overgemaakt door middel van een gewone brief bevattende een formulier-verblijfsbewijs, goedgekeurd door het beheerscomité, en de mededeling dat de werkloze het verblijfsbewijs moet laten invullen uiterlijk de [1 zevende]1 kalenderdag volgend op de datum van de verzending van de brief. De uitbetalingsinstelling wordt via elektronische weg op de hoogte gesteld van de vraag en van de datum vanaf dewelke het recht op uitkeringen afhankelijk is van de toevoeging van het ingevulde verblijfsbewijs.
De werkloze moet zich met het formulier persoonlijk aanmelden bij de gemeente van zijn hoofdverblijfplaats, bij het werkloosheidsbureau bevoegd voor zijn hoofdverblijfplaats, of bij een instelling die door de minister, na advies van het beheerscomité, werd aanvaard. De attesterende overheid controleert de identiteit en bevestigt op het formulier vastgesteld te hebben dat de werkloze zich op de betreffende datum persoonlijk heeft aangemeld.
Het verblijfsbewijs wordt door de werkloze ingediend via de uitbetalingsinstelling samen met de controlekaart. Het verblijfsbewijs wordt beschouwd als een verantwoordingsstuk in de zin van artikel 160, § 1.
§ 2. In geval van laattijdige aanmelding mag de uitbetalingsinstelling geen uitkeringen betalen vanaf de dag volgend op in § 1, tweede lid, vermelde [1 zevende]1 kalenderdag tot de dag voorafgaand aan de dag waarop de werkloze :
1° ofwel zich blijkens het verblijfsbewijs laattijdig heeft aangemeld;
2° ofwel een uitkeringsaanvraag indient na een onderbreking van zijn uitkeringen gedurende ten minste vier weken, ten gevolge van een werkhervatting als loontrekkende of een vergoede periode van arbeidsongeschiktheid.
Het voormelde beletsel geldt evenwel niet :
1° voor de ononderbroken periode waarin de werkloze krachtens artikel 66, tweede lid, vrijgesteld is van de verplichting effectief in België te verblijven, voor zover de in § 1, tweede lid, vermelde [1 zevende]1 kalenderdag zich in deze periode situeert;
2° indien de laattijdige aanmelding het gevolg is van de onmogelijkheid zich tijdig aan te melden ingevolge een opleiding aanvaard door de directeur;
3° indien de directeur vaststelt dat de laattijdige aanmelding het gevolg is van overmacht.
----------
(1)<KB 2013-10-24/03, art. 1, 221; Inwerkingtreding : 01-12-2013>
```

### unemployment-ministerial-decree-1991 p-05496d590511a6486a63bd8d (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Art. 38bis.
<Opgeheven bij MB 2014-06-26/03, art. 2, 102; Inwerkingtreding : 01-07-2014>
HOOFDSTUK VIII. - Bepalingen ter uitvoering van artikel 66 van het koninklijk besluit, betreffende de voorwaarden waaronder uitkeringen toegekend kunnen worden aan de werkloze die niet effectief in België verblijft.
```

### unemployment-ministerial-decree-1991 p-dd5bfa3ae394f4a5c55fe2fc (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Art. 39. De werkloze die niet effectief in België verblijft kan uitkeringen genieten :
1° voor de periode die hij op de controlekaart aanduidt als jaarlijkse vakantie, gedurende een periode van maximaal vier weken per kalenderjaar;
2° voor de periode van ten hoogste twee weken indien de directeur erkent dat het verblijf in het buitenland gewettigd is voor het zoeken naar een dienstbetrekking;
3° indien hij een grensarbeider is, woonachtig in het buitenland, die in België tijdelijk werkloos wordt gesteld;
4° (voor een periode van ten hoogste vier weken per kalenderjaar indien hij, anders dan als toeschower, op onbezoldigde wijze deelneemt aan een culturele manifestatie ingericht door een instantie, erkend door een Belgische, buitenlandse of internationale overheid, voor zover hij geen beroep meer kan doen op het voordeel van punt 1° en voor zover de directeur de vrijstelling verleent. De vraag om vrijstelling moet voorafgaandelijk op het werkloosheidsbureau toekomen, gestaafd met een attest uitgaande van de inrichtende instantie;) <MB 1995-11-30/32, art. 2, 028; Inwerkingtreding : 01-01-1996>
(5° voor een peiode van ten hoogste vier weken per kalenderjaar indien hij op onbezoldigde wijze deelneemt aan een sportmanifestatie of een oefenkamp, voor zover hij geen beroepssportbeoefenaar is en geen beroep meer kan doen op het voordeel van punt 1° en voor zover de directeur de vrijstelling verleent. De vraag om vrijstelling moet voorafgaandelijk op het werkloosheidsbureau toekomen, gestaafd met een attest uitgaande van het voor de betrokken sporttak door de overheid erkende comité. Betreft het een oefenkamp, dan moet het attest onder meer de reden vermelden waarom dit in het buitenland doorgaat;
6° voor de periode aangeduid bij ministeriële beslissing, genomen na advies van het beheerscomité.) <MB 1995-11-30/32, art. 2, 028; Inwerkingtreding : 01-01-1996>
(Lid 2 opgeheven) <MB 2006-03-05/37, art. 4, 074; Inwerkingtreding : 15-12-2005>
HOOFDSTUK IX. - (Bepalingen ter uitvoering van artikel 71 van het koninklijk besluit, betreffende de aangifte en de controle van de werkloosheidsperiodes.) <MB 2006-03-05/37, art. 5, § 1, 074; Inwerkingtreding : 15-12-2005>
(NOTA : De onderverdeling van hoofdstuk IX van hetzelfde besluit in afdelingen wordt opgeheven bij <MB 2006-03-05/37, art. 5, § 2, 074; Inwerkingtreding : 15-12-2005>
```

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomité vastgesteld.
```

### regulation-883-2004-consolidated-2026-11-01 p-cdff051562632dc2a5465a0f (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 64 bis
Bijzondere regels voor werklozen die naar een andere lidstaat verhuizen zonder te voldoen aan de voorwaarden vastgelegd in artikel 61, lid 1, en in artikel 64
1.
In de in artikel 61, lid 2, bedoelde situatie kent de lidstaat die bevoegd wordt, overeenkomstig zijn wetgeving de werkloosheidsuitkering toe gedurende de in artikel 64, lid 1, punt c), vastgestelde periode, als de werkloze zich ter beschikking stelt van de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst en zich houdt aan de uit hoofde van de wetgeving van die lidstaat vastgestelde voorwaarden. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft hetzelfde rechtsgevolg als de inschrijving bij de diensten voor arbeidsvoorziening van de bevoegde lidstaat. Artikel 64, leden 2, 3 en 4, is van overeenkomstige toepassing.
2.
Indien de in lid 1 bedoelde werkloze werk wenst te zoeken in een andere lidstaat dan de lidstaat die bevoegd is voor de werkloosheidsuitkering of dan de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, is artikel 64 van overeenkomstige toepassing. Daartoe wordt artikel 64, lid 1, punt a), gelezen als een verwijzing naar de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst.
▼M10
```

### regulation-883-2004-consolidated-2026-11-01 p-c380a56c74e81815ad672869 (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 65
Werklozen die in een andere lidstaat dan de bevoegde lidstaat woonden
1.
Een persoon die volledig, gedeeltelijk of met tussenpozen werkloos is en die tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, stelt zich ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, of, in het geval van personen die gedeeltelijk of met tussenpozen werkloos zijn, indien van toepassing, van de werkgever voor wie hij of zij beschikbaar blijft.
Die persoon ontvangt een uitkering overeenkomstig de wetgeving van de bevoegde lidstaat, alsof hij of zij in die lidstaat woonde, en is onderworpen aan de rechten en plichten die door die wetgeving zijn vastgelegd. Die uitkering wordt door het orgaan van de bevoegde lidstaat verstrekt.
2.
In afwijking van lid 1 stelt een volledig werkloze zich ter beschikking van de diensten voor arbeidsvoorziening in de lidstaat van de woonplaats, mits:
a)
die persoon tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere lidstaat woonde dan de bevoegde lidstaat;
b)
die persoon blijft wonen in of is teruggekeerd naar de lidstaat van de woonplaats, en
c)
die persoon niet een ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van 22 weken uitsluitend uit hoofde van de wetgeving van de bevoegde lidstaat heeft vervuld.
De in de eerste alinea bedoelde volledig werkloze ontvangt een uitkering overeenkomstig de wetgeving van de lidstaat van de woonplaats, alsof hij of zij alle tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst uit hoofde van de wetgeving van die lidstaat had vervuld. Die uitkering wordt verstrekt door het orgaan van de lidstaat van de woonplaats.
Een in dit lid bedoelde volledig werkloze die recht zou hebben op een werkloosheidsuitkering uitsluitend uit hoofde van de nationale wetgeving van de bevoegde lidstaat zonder de toepassing van artikel 6 van deze verordening, kan zich, bij wijze van alternatief, ter beschikking stellen van de diensten voor arbeidsvoorziening van die lidstaat en ontvangt een uitkering overeenkomstig de wetgeving van die lidstaat alsof hij of zij daar woonde.
3.
Lid 2 van dit artikel is niet van toepassing op een volledig werkloze die tijdens het verrichten van zijn of haar laatste werkzaamheden alvorens werkloos te worden, tijdvakken van verzekering voor werkzaamheden anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die zijn erkend met het oog op het recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat waar hij of zij woont, en van wie de lidstaat van de woonplaats op grond van artikel 9 een kennisgeving heeft ingediend waarin wordt verklaard dat geen enkele categorie personen die werkzaamheden anders dan in loondienst verrichten, gedekt is door een stelsel van werkloosheidsuitkeringen van die lidstaat.
4.
Als een in lid 1, in de derde alinea van lid 2, of in lid 3 van dit artikel bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, na zich daar eerder te hebben ingeschreven, en besluit werk te zoeken in de lidstaat van de woonplaats, is artikel 64, met uitzondering van lid 1, punt a), van overeenkomstige toepassing.
5.
```

### regulation-883-2004-consolidated-2026-11-01 p-b21d95d9780883c0d20abe15 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Indien een in lid 4 bedoelde volledig werkloze besluit werk te zoeken in de lidstaat van de woonplaats en hij of zij eerder tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld uit hoofde van de wetgeving van die lidstaat, samengeteld met tijdvakken die vervuld zijn in de lidstaat waar hij of zij het laatst werkzaamheden heeft verricht en in andere lidstaten waar hij of zij eerder werkzaamheden heeft verricht, kan hij of zij na afloop van het tijdvak waarin hij of zij op grond van lid 4 een werkloosheidsuitkering ontvangt van het orgaan van de bevoegde lidstaat, aanspraak maken op een werkloosheidsuitkering uit hoofde van de wetgeving van de lidstaat van de woonplaats alsof hij of zij alle tijdvakken in die lidstaat had vervuld. Het bevoegde orgaan van de lidstaat van de woonplaats verstrekt een werkloosheidsuitkering overeenkomstig de wetgeving van die lidstaat. Het tijdvak waarin de werkloze uit hoofde van de wetgeving van de bevoegde lidstaat een uitkering heeft ontvangen, wordt in mindering gebracht op het overeenkomstige tijdvak waarin uit hoofde van de wetgeving van de lidstaat van de woonplaats recht op een uitkering bestaat.
6.
Een in dit artikel bedoelde volledig werkloze die zich ter beschikking stelt van de diensten voor arbeidsvoorziening van de lidstaat die de uitkering uit hoofde van lid 1 of lid 2 verstrekt, kan zich aanvullend ter beschikking stellen van de diensten voor arbeidsvoorziening van de bevoegde lidstaat of de lidstaat van de woonplaats.
▼M10 —————
▼C1
HOOFDSTUK 7
Uitkeringen bij vervroegde uittreding
```

### regulation-883-2004 p-06f6f4e7c6fcd6fcdf1585e4 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 64
Werklozen die zich naar het grondgebied van een andere lidstaat begeven
1. De volledig werkloze die voldoet aan de bij de wetgeving van de bevoegde lidstaat gestelde voorwaarden om recht te hebben op uitkeringen die zich naar een andere lidstaat begeeft om daar werk te zoeken, behoudt het recht op werkloosheidsuitkering onder de hieronder aangegeven voorwaarden en beperkingen:
a) vóór vertrek dient de werkloze gedurende ten minste vier weken na de aanvang van zijn werkloosheid als werkzoekende ingeschreven te zijn geweest en ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat te zijn gebleven. De bevoegde diensten of organen kunnen hem evenwel toestemming geven vóór het verstrijken van deze termijn te vertrekken;
b) de werkloze dient zich als werkzoekende in te schrijven bij de diensten voor arbeidsvoorziening van de lidstaat waar hij heen is gegaan, zich te onderwerpen aan de daar georganiseerde controle en zich aan de voorwaarden krachtens de wetgeving van die lidstaat te houden. Deze voorwaarde wordt als vervuld beschouwd voor het tijdvak dat aan de inschrijving voorafgaat, indien de inschrijving plaatsvindt binnen zeven dagen na de datum waarop hij niet meer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten. In uitzonderingsgevallen kunnen de bevoegde diensten of organen deze termijn verlengen;
c) het recht op uitkering wordt gehandhaafd gedurende een tijdvak van drie maanden vanaf de datum waarop de werkloze niet langer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten, zonder dat de totale duur waarover uitkering wordt verleend, de totale duur mag overschrijden waarover hij krachtens de wetgeving van bedoelde lidstaat recht op uitkeringheeft. De periode van drie maanden kan door de bevoegde dienst of het bevoegde orgaan tot maximaal zes maanden worden verlengd;
d) de uitkering wordt door en voor rekening van het bevoegde orgaan verleend volgens de door dit orgaan toegepaste wetgeving.
2. Indien de betrokkene bij of vóór het verstrijken van het tijdvak waarover hij krachtens lid 1, onder c), recht op uitkering heeft, naar de bevoegde lidstaat terugkeert, behoudt hij het recht op uitkeringovereenkomstig de wetgeving van deze lidstaat; hij verliest elk recht op uitkering krachtens de wetgeving van de bevoegde lidstaat, indien hij niet bij of vóór het verstrijken van dit tijdvak naar deze staat terugkeert, behoudens gunstiger bepalingen in die wetgeving. In uitzonderingsgevallen kunnen de bevoegde diensten of organen de betrokken persoon toestaan op een latere datum terug te keren met behoud van zijn recht op uitkering.
3. Behoudens gunstiger wetgeving van de bevoegde lidstaat, bedraagt het totale tijdvak tussen twee tijdvakken van arbeid waarin het recht op uitkeringen op grond van lid 1 wordt gehandhaafd ten hoogste drie maanden. Deze periode kan door de bevoegde diensten of het bevoegde orgaan tot maximaal zes maanden worden verlengd.
4. De wijze van uitwisseling van informatie, samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de bevoegde lidstaat en die van de lidstaat waarheen de betrokkene zich begeeft om werk te zoeken, wordt vastgesteld in de toepassingsverordening.
```

### regulation-883-2004 p-982b17d48e7c0eaa396f3d53 (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 65
Werklozen die tijdens het verrichten van hun laatste werkzaamheden in een andere dan de bevoegde lidstaat woonden
1. De gedeeltelijke of door onvoorziene omstandighedenwerkloos geraakte werkloze die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen. Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde. Deze uitkering wordt door het orgaan van de bevoegde lidstaat verleend.
2. De volledig werkloze, die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde en in die lidstaat blijft wonen of ernaar terugkeert, stelt zich ter beschikking van de arbeidsvoorzieningsdiensten van de lidstaat waar hij woont. Onverminderd de toepassing van artikel 64 mag een volledig werkloze zich daarnaast ter beschikking stellen van de arbeidsvoorzieningsdiensten van de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht.
Een werkloze die geen grensarbeider is en die niet terugkeert naar de lidstaat van zijn woonplaats, stelt zich ter beschikking te stellen van de arbeidsvoorzieningsdiensten van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was.
3. De in lid 2, eerste zin, bedoelde werkloze registreert zich als werkzoekende bij de bevoegde diensten voor arbeidsvoorziening van de lidstaat waar hij woont, wordt onderworpen aan de daar georganiseerde controles, en houdt zich aan de door de wetgeving van die lidstaat gestelde voorwaarden. Indien hij zich tevens als werkzoekende wenst in te registreren in de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht, voldoet hij volledig aan de in die lidstaat geldende verplichtingen.
4. De uitvoering van lid 2, tweede zin, en van lid 3, tweede zin, alsmede de regelingen voor de uitwisseling van informatie, de samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de lidstaat van de woonplaats en de lidstaat waar de betrokkene het laatst werkzaamheden heeft verricht, worden vastgesteld in de toepassingsverordening.
5.
a) De in lid 2, eerste en tweede zin, bedoelde werkloze heeft recht op uitkering volgens de wetgeving van de lidstaat waar hij woont, alsof hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst aan die wetgeving onderworpen was. Deze prestaties worden verleend door het orgaan van de woonplaats.
b) Een werknemer die geen grensarbeider is, en aan wie uitkering is verleend voor rekening van het bevoegde orgaan van de lidstaat aan welks wetgeving hij het laatst onderworpen was, heeft echter bij zijn terugkeer naar de lidstaat van de woonplaats, eerst recht op uitkering overeenkomstig artikel 64, waarbij het recht op uitkering krachtens onderdeel a) geschorst wordt, zolang hij recht op uitkering heeft krachtens de wetgeving waaraan hij het laatst onderworpen was.
6. De door het orgaan van de woonplaats verleende uitkeringen krachtens lid 5 blijven ten laste van dit orgaan. Onverminderd lid 7 vergoedt het bevoegde orgaan van de lidstaat aan welks wetgeving de betrokkene het laatst onderworpen was, echter het orgaan van de woonplaats volledig voor de uitkeringen die gedurende ten hoogste de eerste drie maanden door laatstgenoemd orgaan zijn verstrekt. De vergoeding over dit tijdvak mag niet hoger zijn dan de werkloosheidsuitkeringen krachtens de wetgeving van de bevoegde lidstaat. In het in lid 5, onder b), bedoelde geval wordt het tijdvak waarin er uitkeringen uit hoofde van artikel 64 worden verleend, afgetrokken van het in de tweede zin van dit lid bedoelde tijdvak. De bijzonderheden betreffende de vergoeding worden vastgesteld in de toepassingsverordening.
7. Het in lid 6 bedoelde tijdvak van vergoeding wordt evenwel op vijf maanden gebracht wanneer de betrokkene tijdens de voorafgaande 24 maanden gedurende tijdvakken van ten minste twaalf maanden al dan niet in loondienst heeft gewerkt in de lidstaten aan welks wetgeving hij het laatst onderworpen was, indien die tijdvakken in aanmerking komen voor de vaststelling van het recht op werkloosheidsuitkering.
8. Voor de toepassing van de leden 6 en 7 kunnen twee of meer lidstaten of hun bevoegde autoriteiten andere wijzen van vergoeding vaststellen of van iedere vergoeding tussen de onder hun bevoegdheid vallende organen afzien.
▼M3
```

### regulation-883-2004 p-dd1dc295ae6c1ddbd42b21de (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 65 bis
Bijzondere bepalingen voor volledig werkloze grensarbeiders anders dan in loondienst indien personen anders dan in loondienst werkzaam in de lidstaat waar zij wonen niet onder een werkloosheidsverzekeringsstelsel vallen
1. In afwijking van artikel 65 schrijft de volledig werkloze die als grensarbeider het laatst tijdvakken van verzekering anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die worden erkend voor het verlenen van recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat van zijn woonplaats en wiens lidstaat van woonplaats ervan kennis heeft gegeven dat er voor geen enkele categorie van personen anders dan in loondienst werkzaam een mogelijkheid bestaat om in die lidstaat van woonplaats onder een werkloosheidsuitkeringsstelsel te vallen, zich in bij, en stelt hij zich ter beschikking van de diensten voor arbeidsvoorziening van de lidstaat waar hij zijn laatste werkzaamheid anders dan in loondienst heeft uitgeoefend en voldoet hij, wanneer hij om uitkeringen verzoekt, zonder onderbreking aan de voorwaarden die in de wetgeving van deze lidstaat zijn vastgesteld. De volledig werkloze kan zich aanvullend tevens ter beschikking stellen van de diensten voor arbeidsvoorziening in de lidstaat van zijn woonplaats.
2. De in lid 1 bedoelde volledig werkloze ontvangt uitkeringen van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was overeenkomstig de wetgeving van die lidstaat.
3. Indien de in lid 1 bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de lidstaat waar hij het laatst werkzaam was, nadat hij zich daar heeft ingeschreven, en werk wenst te zoeken in de lidstaat van zijn woonplaats, is artikel 64, behalve, lid 1, onder a), van overeenkomstige toepassing. Het bevoegde orgaan kan het in de eerste zin van artikel 64, lid 1, onder c), genoemde tijdvak verlengen tot het einde van de periode waarin een recht op uitkering bestaat.
▼C1
HOOFDSTUK 7
Uitkeringen bij vervroegde uittreding
```

### regulation-883-2004-consolidated-2026-11-01 p-7943c0c8239173ab9072e8db (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
artikel 72, punt e bis);
d)
de artikelen 75 bis en 86;
e)
```

### regulation-883-2004-consolidated-2026-11-01 p-c3019c50cb1f82a14f370770 (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
artikel 87 bis, lid 2;
f)
de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;
g)
de bijlagen I, II, III, IV, VI, VIII, IX, X en XI.
2)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:
a)
```

### regulation-883-2004-consolidated-2026-11-01 p-5c992ead1d3f6b9f4849a013 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
artikel 1, punt i), 1), ii), punt v bis), i), punt v bis), i bis), en punt v ter);
b)
```

### regulation-883-2004-consolidated-2026-11-01 p-d257f9df01f0d3ae077499f6 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
artikel 32, lid 3;
k)
de artikelen 33 bis, 34, 60 bis, 61, 62 en 63;
l)
```

### regulation-883-2004-consolidated-2026-11-01 p-18087896aa9e69187edb21c4 (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
artikel 64, lid 1, punt c), en artikel 64, lid 3;
m)
de artikelen 64 bis, 65 en 65 bis;
n)
```

### regulation-883-2004-consolidated-2026-11-01 p-1454e0ade794f5a011b74df3 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
artikel 68, leden 2 en 2 bis;
o)
```

### regulation-883-2004 p-d7ea572abd5b675cd7f9026d (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 90
Intrekkingen
1. Verordening (EEG) nr. 1408/71 wordt met ingang van de toepassingsdatum van deze verordening ingetrokken.
Verordening (EEG) nr. 1408/71 blijft evenwel van kracht en de rechtsgevolgen ervan worden gehandhaafd voor:
a) Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen ( 2 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
b) Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland ( 3 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
c) de Overeenkomst betreffende de Europese Economische Ruimte ( 4 ), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen ( 5 ) alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 1408/71, zulks zolang genoemde overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 1408/71 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen ( 6 ) moeten worden gelezen als verwijzingen naar deze verordening.
```

### regulation-883-2004 p-53660ddec1f167ee7169e9b6 (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 91
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHOTTEN OP ONDERHOUDSVERPLICHTINGEN, BIJZONDERE UITKERINGEN BIJ GEBOORTE OF ADOPTIE
(artikel 1, onder z))
I. Voorschotten op onderhoudsverplichtingen
▼M1
BELGIË
▼C1
Voorschotten op onderhoudsgelden als bedoeld in de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën.
▼M1
BULGARIJE
Onderhoudsbetalingen door de staat uit hoofde van artikel 92 van het Gezinswetboek.
▼M1
DENEMARKEN
▼C1
Voorschotbetaling voor kinderalimentatie uit hoofde van de Wet betreffende prestaties voor kinderen.
```

### regulation-883-2004 p-3e63b912f51ab4ff9d2c1799 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Voorschotbetaling voor kinderalimentatie geconsolideerd door Wet nr. 765 van 11 september 2002.
▼M1
DUITSLAND
▼C1
Voorschotten op de onderhoudsverplichtingen uit hoofde van de Duitse wet inzake voorschotten op onderhoudsverplichtingen (Unterhaltungsvorschussgesetz) van 23 juli 1979.
▼M1
ESTLAND
Onderhoudsuitkeringen uit hoofde van de Wet inzake onderhoudsuitkeringen van 21 februari 2007.
SPANJE
Voorschotten op onderhoudsbetalingen uit hoofde van Koninklijk Decreet nr. 1618/2007 van 7 december 2007.
▼M1
FRANKRIJK
▼C1
Gezinssteuntoelage voor een kind van wie een van de ouders of beide ouders in gebreke blijven of niet in staat zijn hun onderhoudsverplichtingen te voldoen of de door een rechter opgelegde onderhoudsbetalingen te verrichten.
▼M5
KROATIË
Door de sociale diensten uitgekeerde voorschotten op de onderhoudsverplichtingen uit hoofde van de gezinswet (Staatsblad 116/03, als gewijzigd)
▼M1
LITOUWEN
Betalingen van het fonds voor het onderhoud van kinderen uit hoofde van de Wet inzake kinderonderhoud.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a)
Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen (6), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b)
Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland (7), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c)
de Overeenkomst betreffende de Europese Economische Ruimte (8), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (9), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen (10), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 16 september 2009.
Voor het Europees Parlement
De voorzitter
J. BUZEK
Voor de Raad
De voorzitster
C. MALMSTRÖM
(1) PB L 166 van 30.4.2004, blz. 1.
(2) PB C 324 van 30.12.2006, blz. 59.
(3) Advies van het Europees Parlement van 9 juli 2008 (nog niet bekendgemaakt in het Publicatieblad), gemeenschappelijk standpunt van de Raad van 17 december 2008 (PB C 38 E van 17.2.2009, blz. 26) en standpunt van het Europees Parlement van 22 april 2009. Besluit van de Raad van 27 juli 2009.
(4) PB L 150 van 10.6.2008, blz. 28.
(5) PB L 74 van 27.3.1972, blz. 1.
(6) PB L 124 van 20.5.2003, blz. 1.
(7) PB L 160 van 20.6.1985, blz. 7.
(8) PB L 1 van 3.1.1994, blz. 1.
(9) PB L 114 van 30.4.2002, blz. 6.
```

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-515f8f92-9d98-4e2c-a968-c3f3d09e8241)

```text
(10) PB L 209 van 25.7.1998, blz. 46.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
BELGIË — IERLAND
Briefwisseling van 19 mei 1981 en 28 juli 1981 betreffende artikel 36, lid 3, en artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (wederzijds afzien van vergoeding van de kosten van verstrekkingen en werkloosheidsuitkeringen uit hoofde van de hoofdstukken 1 en 6 van titel III van Verordening (EEG) nr. 1408/71) en artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (wederzijds afzien van vergoeding van de kosten van administratieve en medische controles)
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a)
Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b)
Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c)
Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d)
```

### programme-act-2006-12-27 p-5b614de046625d0b072833fa (context by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
Art. 52. Artikel 1 van het koninklijk besluit nr 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, gewijzigd bij de koninklijke besluiten van 27 december 1977, 19 juni 1981, 29 juli 1981, 16 november 1982, 17 maart 1992, 21 december 1993 en 20 oktober 1995, wordt vervangen als volgt :
" Artikel 1. - Het normale tarief van de belasting over de toegevoegde waarde voor goederen en diensten bedoeld in het Wetboek bedraagt 21 pct.
In afwijking van het eerste lid wordt de belasting geheven tegen het verlaagd tarief van :
a) 6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit. Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;
b) 12 pct. voor de goederen en diensten opgenomen in tabel B van de bijlage bij dit besluit. "
```

### programme-act-2006-12-27 p-52798aee038caddda7d29100 (cited by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
Art. 53. In artikel 1bis, � 1, van hetzelfde besluit, opgeheven bij het koninklijk besluit van 30 december 1999, hersteld bij het koninklijk besluit van 18 januari 2000 en gewijzigd bij de koninklijke besluiten van 19 december 2002, 14 januari 2004 en 19 januari 2006, worden de woorden " tot en met 31 december 2010 " ingevoegd tussen de woorden " vanaf 1 januari 2000 " en de woorden ", het werk in onroerende staat ".
```

### programme-act-2006-12-27 p-6c72e64c1326ee0e10bdf345 (cited by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
Art. 54. In artikel 1ter, van hetzelfde besluit, vervangen bij het koninklijk besluit van 18 januari 2000 en gewijzigd bij de koninklijke besluiten van 19 december 2002, 14 januari 2004 en 19 januari 2006, worden de woorden " tot en met 31 december 2010 " ingevoegd tussen de woorden " vanaf 1 januari 2000 " en de woorden " onderworpen aan het tarief van 6 pct. "
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### vat-rates-royal-decree-20-coordinated p-d916d78f32747bf92642d3da (context by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-royal-decree-20-coordinated p-a7b3c0f4cca1db3790779f83 (cited by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
XXXVIII. Renovatie en herstel van privéwoningen.
(De tekst van KB nr. 20, Tabel A, Rubriek XXXVIII, werd opgeheven met ingang van 03.11.2022 (Art. 25, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779))
[historiek]
[Top]
XXXIX. Kleine hersteldiensten.
(KB nr. 20, Tabel A, rubriek XXXIX, werd ingevoegd met ingang van 01.07.2011 (Art. 28, W 04.07.2011, B.S. 19.07.2011))
1. De herstelling van ﬁetsen.
2. De herstelling van schoeisel en lederwaren.
3. De herstelling en het vermaken van kleding en huishoudlinnen.
[Top]
XL. Gebouwen bestemd voor onderwijs en leerlingenbegeleiding.
(De tekst van KB nr. 20, Tabel A, rubriek XL, 3°, werd gewijzigd met ingang van 10.07.2021 (Art. 25, W 27.06.2021, B.S. 30.06.2021, Ed. 3, pg. 66732))
[historiek]
Het verlaagd tarief van zes pct. is van toepassing op :
1° de leveringen van gebouwen, bestemd voor het school- of universitair onderwijs dat op grond van artikel 44, § 2, 4°, a), van het Wetboek is vrijgesteld, alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
2° de levering van gebouwen bestemd voor de psycho-medisch-sociale centra en de centra voor leerlingenbegeleiding, die op grond van artikel 44, § 2, 2°, tweede lid, zesde streepje, van het Wetboek zijn vrijgesteld alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
```

### vat-rates-royal-decree-20-coordinated p-317e21ca38b329df651fe1da (context by lk-66c4611f-8901-4d11-821f-6eb84cd86d86)

```text
3° het werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van de reiniging, en de andere handelingen bedoeld in rubriek XXXI, § 3, 3° tot 6°, met betrekking tot de onder 1° en 2° genoemde gebouwen;
4° de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder 1° en 2° bedoelde gebouwen.
[Top]
TABEL B
Goederen en diensten onderworpen aan het tarief van 12 pct.
I. Restaurant- en cateringdiensten.
(De tekst van KB nr. 20, Tabel B, I, werd hersteld met ingang van 01.01.2010 (Art. 4, KB 09.12.2009, B.S. 14.12.2009, bekrachtigd bij art. 14, W 19.05.2010, B.S. 28.05.2010);
Een tijdelijke afwijking (6% pct.) was voorzien bij artikel 1ter/1 van dit KB voor de periode van 08.06.2020 t.e.m. 31.12.2020 (art. 1, KB 08.06.2020, B.S. 12.06.2020) en de periode van 08.05.2021 t.e.m. 30.09.2021 (Art. 1, KB 27.04.2021, B.S. 30.04.2021))
[historiek]
Restaurant- en cateringdiensten, met uitsluiting van het verschaffen van dranken.
[Top]
II. (opgeheven bij KB 29.12.1992)
[Top]
III. Fytofarmacie.
Opgeheven met ingang van 01.03.2026 (historiek)
[Top]
IV. Hotels, camping
Hersteld met ingang van 01.03.2026 (historiek)
1. Het verschaffen van gemeubeld logies met of zonder ontbijt.
2. De terbeschikkingstelling van plaats om te kamperen.
```

### pc124-cao-2022-05-12-basic-safety p-03770896fc3d27b981ffc195 (context by lk-768f278b-7864-45fe-bcca-b0b9298182d3)

```text
besluiten de basisveiligheidsopleiding te erkennen une formation à la sécurité de base comme
als gelijkwaardig aan de opleiding die is ontwikkeld équivalente à la formation développée sur la base
op basis van artikel 9 van deze overeenkomst. de l'article 9 de cette convention.
Artikel11. Het Beheerscomité bedoeld in artikel23 Article 11. Le comité de gestion visé à l'article 23
van de statuten van Constructiv is gemachtigd alle des statuts de Constructiv est habilité à prendre
aanvullende maatregelen te nemen die niet in deze toutes les mesures complémentaires qui n'auraient
overeenkomst zijn vastgesteld, of deze nader te pas été fixées dans cette convention ou à les
omschrijven. préciser.
In het bijzonder is het aan dit Comité om aan te II lui appartient notamment de préciser comment le
geven hoe de voltooiing van deze suivi de cette formation à la sécurité de base devra
basisveiligheidsopleiding zal moeten worden être attesté.
aangetoond.
Hoofdstuk 5 - Overgangs- en Chapitre 5 - Dispositions transitoires et
slotbepalingen finales
```

### pc124-cao-2022-05-12-basic-safety p-7e8e1fcdf379eb6302e309f5 (cited by lk-768f278b-7864-45fe-bcca-b0b9298182d3)

```text
Artikel 12. Deze overeenkomst wordt gesloten Article 12. Cette convention est conclue pour une
voor onbepaalde duur met dien verstande dat ze te durée indéterminée, étant entendu qu'elle peut, en
allen tijde kan worden aangepast aan bepalingen tout temps, être mise en concordance avec les
van andere in het Paritair Comité voor het dispositions d'autres CCT conclues au sein de la
bouwbedrijf gesloten cao's. Zij treedt in werking op Commission paritaire de la construction. Elle entre
1 april 2022. en vigueur le 1er avril 2022.
Ze kan worden opgezegd door één der partijen Elle peut être dénoncée par une des parties,
met inachtneming van een opzeggingstermijn van moyennant un préavis de 6 mois. La dénonciation
6 maanden. De opzegging wordt betekend bij est signifiée par lettre recommandée, adressée au
aangetekend schrijven, gericht aan de Voorzitter Président de la Commission paritaire de la
van het Paritair Comité voor het bouwbedrijf. construction.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 6
Artikel13. Om alle personen op wie de bepalingen Article 13. Afin de donner la possibilité à toutes les
van deze overeenkomst van toepassing zijn de personnes concernées par les dispositions de
gelegenheid te geven aan deze nieuwe cette convention de se mettre en règle avec cette
verplichting te voldoen, geldt een nouvelle obligation, une période transitoire de 6
overgangsperiode van 6 maanden vanaf de mois à compter de l'entrée en vigueur de cette
inwerkingtreding van deze overeenkomst. convention est d'application.
Indien het om objectieve en/of praktische Si, pour des raisons objectives et/ou d'organisation
organisatorische redenen voor de betrokkenen niet pratique, il n'est pas possible pour les personnes
```

### pc124-cao-2022-05-12-basic-safety p-9cb1eaad4f7c6e38afeb1a0e (cited by lk-768f278b-7864-45fe-bcca-b0b9298182d3)

```text
mogelijk is uiterlijk binnen de 6 maanden zoals concernées de se mettre en règle au plus tard dans
bedoeld in vorig lid aan de overeenkomst te les 6 mois visés à l'alinéa précédent, il est permis
voldoen, kan deze termijn in overleg met de de reporter cette échéance de maximum 6 mois
syndicale afvaardiging met maximaal 6 maanden moyennant accord avec la délégation syndicale.
worden verlengd. Voor bedrijven die niet over een Pour les entreprises qui n'ont pas de délégation
syndicale afvaardiging beschikken, kan deze syndicale, il est permis de reporter cette échéance
termijn mits melding aan Constructiv met maximaal de maximum 6 mois moyennant notification à
6 maanden worden verlengd. Dit uitstel mag in Constructiv. En aucun cas, ce report ne peut
geen gevallanger duren dan tot 31 maart 2023. dépasser le 31 mars 2023.
Artikel14. Het Beheerscomité bedoeld in artikel23 Article 14. Le Comité de gestion prévu à l'article
van de statuten van Constructiv wordt belast met 23 des statuts de Constructiv est chargé de
de evaluatie van de opleidingen die door deze l'évaluation des formations organisées par cette
overeenkomst worden georganiseerd. convention.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 7
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-dd2879d87bdfeadaf9b78fa6 (context by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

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
Dossiernummer : 2012092023
Naar boven
Naar boven
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-167348023427a3cf703009b7 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Titel
2012204986
20 SEPTEMBER 2012. - Koninklijk besluit tot uitvoering van Hoofdstuk 2 van Titel 4 van de programmawet van 22 juni 2012
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 4 oktober 2012
Nummer: 2012204986
bladzijde: 60974
Dossiernummer: 2012-09-20/23
Inwerkingtreding : 1 oktober 2012
Deze tekst heeft de volgende teksten gewijzigd:
2011200610 2011205647
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-54f8269b87e24bd6cb4fc540 (context by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Inhoudstafel
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-07ea18f8b6775de36db3fe6c (context by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Tekst
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-beea7ca68d37595900f81359 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Artikel 1. In het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, wordt artikel 1 vervangen als volgt :
" Artikel 1. De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de gewone activiteitsdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de gewone activiteitsdag die voorafgaat aan de voormelde eerste dag.
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis ".
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-45184e3b57c06a97c47f0a82 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 2. In hetzelfde besluit wordt een artikel 1bis ingevoegd, luidende :
" Art. 1bis. De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de gewone activiteitsdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de gewone activiteitsdag die voorafgaat aan de voormelde eerste dag.
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden ".
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-93acf1e3734afad9e035ad45 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 3. In hetzelfde besluit wordt een artikel 1ter ingevoegd, luidende :
" Art. 1ter. De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de gewone activiteitsdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de gewone activiteitsdag die voorafgaat aan de voormelde eerste dag.
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben ".
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-5333e897a53719ddc5f587c0 (context by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 4. In artikel 2, eerste lid, van hetzelfde besluit, worden de woorden " vierde en vijfde lid " vervangen door " § 1, vierde en vijfde lid, en § 2, eerste lid ".
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-cb0a4d615f797411e7b73f28 (context by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 5. In artikel 3, § 2, van hetzelfde besluit, worden de woorden " op de mededeling bedoeld in artikel 50 van de voormelde wet van 3 juli 1978 " opgeheven.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-e394a853d1b4101fa69f29bc (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 6. Het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, wordt opgeheven.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-38f684ecab8236f9d7563090 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 7. Op 1 oktober 2012 treden in werking :
1° Hoofdstuk 2 van Titel 4 van de programmawet van 22 juni 2012;
2° dit besluit.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-dc7a9dc33bbf7e97198f1e58 (context by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### rva-first-day-notice-royal-decree-2014-02-03 p-a58f6f3ea0c46bc44dc4907e (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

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
Inhoudstafel van 13 maart 2014
Numac : 2014200559
2014200559
```

### rva-first-day-notice-royal-decree-2014-02-03 p-810522306311c6ccc674cd1b (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 FEBRUARI 2014. - Koninklijk besluit tot wijziging van het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 49, § 2, eerste lid, ingevoegd bij de wet van 22 juni 2012, 50, derde lid, vervangen bij de wet van 4 juli 2011 en 51, § 3quater, eerste lid, ingevoegd bij de wet van 26 maart 1999 en gewijzigd bij de wet van 22 juni 2012;
Gelet op het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft;
Gelet op het advies van het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening, gegeven op 7 maart 2013;
Gelet op het advies nr. 1.878 van de Nationale Arbeidsraad, gegeven op 26 november 2013;
Gelet op advies 54.770/1 van de Raad van State, gegeven op 13 januari 2014, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### rva-first-day-notice-royal-decree-2014-02-03 p-b1d5783cf41b932077064294 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Artikel 1. In artikel 1 van het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, vervangen bij het koninklijk besluit van 20 september 2012, wordt het eerste lid vervangen als volgt :
" De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."
```

### rva-first-day-notice-royal-decree-2014-02-03 p-dba39893f0091c200714ddf2 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 2. In artikel 1bis van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 20 september 2012, wordt het eerste lid vervangen als volgt :
« De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag. ».
```

### rva-first-day-notice-royal-decree-2014-02-03 p-e9961f4647ddb527360b0167 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 3. In artikel 1ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 20 september 2012, worden de volgende wijzigingen aangebracht :
1° het eerste lid wordt vervangen als volgt :
« De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag. »;
2° een lid wordt ingevoegd na het tweede lid, luidende :
« De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt. ».
```

### rva-first-day-notice-royal-decree-2014-02-03 p-e78a55482818a6a8dfe866b5 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 4. In hetzelfde besluit wordt een artikel 3bis ingevoegd, luidende :
« De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3. ».
```

### rva-first-day-notice-royal-decree-2014-02-03 p-cfbc13262f5023df27efac4f (context by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 februari 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 3 juli 1978, Belgisch Staatsblad van 22 augustus 1978.
Wet van 26 maart 1999, Belgisch Staatsblad van 1 april 1999.
Wet van 22 juni 2012, Belgisch Staatsblad van 28 juni 2012.
Koninklijk besluit van 14 november 2011, Belgisch Staatsblad van 30 november 2011.
Koninklijk besluit van 20 september 2012, Belgisch Staatsblad van 4 oktober 2012.
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (context by lk-7c821843-028c-41f9-a81f-43ee4a858532, lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-7c821843-028c-41f9-a81f-43ee4a858532)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### vat-rates-table-a-xxxvii p-6b3b8fadb75c50a8892461a4 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.
(1) Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
(Zie § 8, van deze rubriek)
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)) (1)
```

### vat-rates-table-a-xxxvii p-659b3f3e422d094f306443db (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, van tabel A van de bijlage bij dit besluit, die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-035072352fdfc8d4e810dfcf (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 2. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, van tabel A van de bijlage bij dit besluit, die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur in het kader van het sociaal beleid en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of dat als woning wordt verhuurd in het kader van een door de bouwheer aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting toegekend beheersmandaat;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-4bb3181ba79c6e94a9c768be (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 3. Het verlaagd tarief van zes pct. is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van een woning werd ingediend bij de bevoegde overheid vóór 1 juli 2023;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
b) hetzij door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting wordt verhuurd of wordt verhuurd in het kader van een door de verkrijger aan hen toegekend beheersmandaat;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbaar feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt dat het gebouw dat de leverancier heeft laten afbreken en heroprichten en het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, hetzij om door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties.
```

### vat-rates-table-a-xxxvii p-a9436590a45de88e261eaa81 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 4. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in de bepaling onder 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
```

### vat-rates-table-a-xxxvii p-8db0cd77f7f8c8a186d68a22 (context by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 5. De voorwaarden bedoeld in paragraaf 2, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, b), blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning. Die minimumverhuurtermijn wordt, al naargelang het geval, vastgelegd in de met het sociaal verhuurkantoor dan wel met de door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting afgesloten verhuurovereenkomst of overeenkomst inzake het beheersmandaat.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, b), niet meer vervuld zijn:
1° maakt de bouwheer of de verkrijger daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer of de verkrijger, binnen de termijn bedoeld in de bepaling onder 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar.
De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht dat de bouwheer of de verkrijger definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, b).
```

### vat-rates-table-a-xxxvii p-47578d261dea07277fbd690a (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-7e4ed2a4c9278733c35df008 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 2. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-03767a9a47c6bb7494214784 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 3. Het verlaagd tarief van zes pct. is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van een woning werd ingediend bij de bevoegde overheid vóór 1 juli 2023;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
b) hetzij door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting wordt verhuurd of wordt verhuurd in het kader van een door de verkrijger aan hen toegekend beheersmandaat;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbaar feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt dat het gebouw dat de leverancier heeft laten afbreken en heroprichten en het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, hetzij om door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties.
```

### vat-rates-table-a-xxxvii p-bbef5482799ad2483b773633 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 4. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot zes°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-a42613b066eadb82e46d4475 (context by lk-874b6806-1bae-4cb2-95ec-35eddef1c943)

```text
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
```

### vat-rates-table-a-xxxvii p-08b051d2252324dd76323251 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels. (*)
(*) De wet van 10.12.2024 (B.S. 24.12.2024) tot verlenging van de overgangsregeling tot uiterlijk 30.06.2025 liet bij vergetelheid na sommige data voorzien in § 9 van de vernieuwde rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 aan te passen aan de verlengde toepassing van bedoelde overgangsmaatregelen.
Ten einde betrokkenen voldoende tijd te geven om de nodige formaliteiten te vervullen werd beslist dat § 9, van rubriek XXXVII, als volgt moet gelezen worden:
'§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.'
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.’
Zie Circulaire 2025/C/2 van 08.01.2025 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied, verlenging overgangsmaatregelen
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 114, W 12.05.2024, B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422) met ingang van 01.06.2024 (Art. 115, W 12.05.2024)) (1)
```

### vat-rates-table-a-xxxvii p-3d5ec7e845a78e77ef4af0f5 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 8. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
```

### vat-rates-table-a-xxxvii p-b3bd2d8d368c707aac5e4c8f (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 8. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 30 juni 2025 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
```

### programme-act-2023-12-22 p-48a67aeb930b1840d26f6667 (context by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
Art. 59. In artikel 1quater van hetzelfde besluit, ingevoegd bij koninklijk besluit van 10 februari 2009, vervangen bij de programma-wet van 20 december 2020 en laatstelijk gewijzigd bij de wet van 21 december 2022, wordt paragraaf 7 opgeheven.
```

### programme-act-2023-12-22 p-6621b0a850f5142829d299f3 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
Art. 60. Artikel 58 treedt in werking op 1 januari 2024.
```

### programme-act-2023-12-22 p-44934c1f2db8b0318bb4b54d (context by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
Artikel 59 heeft uitwerking met ingang van 1 juli 2023.
Afdeling 2. - Verlaagd btw-tarief met betrekking tot de installatie van warmtepompen
```

### various-fiscal-provisions-act-2024-05-12 p-7002e7077c3644ddf68c8ea2 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
1° maakt de bouwheer of de verkrijger daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer of de verkrijger, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren, tot beloop van een vijftiende per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht dat de bouwheer of de verkrijger definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b), en paragraaf 4, tweede lid, 1°.
§ 7. Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkanten van de opgaande muren.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle vlakke delen van woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
§ 8. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.".
```

### various-fiscal-provisions-act-2024-05-12 p-7107ed97ed79b2cf52546de2 (cited by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 115. Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad.
```

### various-fiscal-provisions-act-2024-05-12 p-b12107b3bb72318a71a42fcb (context by lk-874b6806-1bae-4cb2-95ec-35eddef1c943, lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K55-3865 Integraal verslag: 25 april en 2 mei 2024.
```

### vat-rates-table-a-xxxvii p-0fbf841d0cc8e881d1159ab9 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 6. Voor de toepassing van dit artikel, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkanten van de opgaande muren.
Voor de toepassing van dit artikel, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle vlakke delen van woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van dit artikel, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van vier m2 en een minimumhoogte boven de vloer van twee meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-40703b340a7502454fc8c3e9 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
§ 7. Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkanten van de opgaande muren.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle vlakke delen van woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-167eb7e63be23f8743573824 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c44d3879-4c08-4cbc-b938-ed6a4091997e)

```text
§ 7. Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkanten van de opgaande muren.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle vlakke delen van woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-b0a7e93d117c83ee1dab1887 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-a1e53191d248ed92eec8613e (cited by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(1. De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024). 2. Bij beslissing, opgenomen in de Circulaire 2025/C/2 van 08.01.2025, werden bepaalde data welke zijn vermeld in § 9 van deze rubriek, eveneens verder in de tijd geplaatst)
```

### vat-rates-table-a-xxxvii p-d586ff676d760f603ca6d074 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-circular-2025-c-2 p-54adcc0dc17840640a0982b6 (cited by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Deze commentaar handelt over de verlenging van de overgangsmaatregelen voor de afbraak en heropbouw van woningen in het hele Belgische grondgebied.
verlaagd btw-tarief ; afbraak en heropbouw van woningen in het hele Belgische grondgebied ; verlenging overgangsmaatregelen
FOD Financiën, 08.01.2025
Algemene Administratie van de Fiscaliteit – Belasting over de toegevoegde waarde
Zie ook:
Circulaire 2025/C/44 van 10.07.2025 betreffende een tolerantie voor de btw geheven over leveringen in het kader van de regeling afbraak en heropbouw van woningen vanaf 01.07.2025
De overgangsmaatregelen beoogd in § 3 en § 8 van rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 inzake btw-tarieven werden oorspronkelijk voorzien tot en met 31.12.2024.
Door de uitzonderlijke regenval sinds oktober 2023, zowel qua hoeveelheid als aantal dagen, hebben heel wat bouwwerven vertraging opgelopen.
Voor de bouwprojecten met betrekking tot de afbraak en de heropbouw van een woning die onder de overgangsregelingen voor de toepassing van het verlaagd btw-tarief van 6 % vallen, verlengt om die reden de wet van 10.12.2024, bijgevolg de toepassing ervan van 31.12.2024 tot uiterlijk 30.06.2025 (BS van 24.12.2024).
Deze verlenging brengt geen wijziging aan in de voorwaarden van de overgangsmaatregelen. Er dient geen bijkomende verklaring nr. 111/3 of nr. 111/4 ingediend te worden (in het geval een van deze verklaringen reeds eerder zou zijn ingediend).
Het gaat evenwel niet om nieuwe projecten onder het toepassingsgebied van deze maatregel te brengen, deze verlenging geldt énkel voor projecten die reeds binnen het toepassingsgebied van de overgangsmaatregel in 2024 vielen.
Voorbeeld 1
Op 05.01.2025 dient een gehuwd koppel de omgevingsvergunning in voor de afbraak van een oude woning en de heropbouw van hun gezinswoning in Gent (een van de 32 stadsgebieden). De afbraak- en heropbouwwerken zullen niet in aanmerking komen voor de toepassing van de verlengde overgangsmaatregel, gelet op de datum van de ingediende omgevingsvergunning (zijnde ná 01.01.2024). Deze werken dienen aldus te gebeuren aan 21 %.
Voorbeeld 2
Een bouwpromotor diende in de eerste helft van 2023 een omgevingsvergunning in voor de afbraak en de heropbouw van een appartementsgebouw. De bouwpromotor vindt moeilijk kopers voor deze nieuwbouwappartementen die eind 2024 volledig zijn afgewerkt. Zolang er geen kopers zijn (en er bijgevolg geen uitgaande btw opeisbaar wordt) dient hij uiteraard geen verklaring nr. 111/3 in.
In januari 2025 sluit hij een overeenkomst met een eerste koper. Voor zover alle voorwaarden terzake vervuld zijn, kan de bouwpromotor in 2025 vanaf de indiening van de verklaring nr. 111/3-1 januari 2025 (1) het verlaagd btw-tarief van 6 % toepassen voor de levering van het opgericht appartement en dit tot uiterlijk 30.06.2025.
(1) Zodra het technisch mogelijk is moet men deze verklaring via MyMinfin indienen. Tot dan vraagt de bouwpromotor een papieren verklaring nr. 111/3-1 januari 2025 bij het bevoegde btw-kantoor. Hij stuurt deze ingevuld en voorzien van de nodige bijlagen tijdig naar het bevoegd scanningscentrum.
Voorbeeld 3
In december 2023 werd de omgevingsvergunning voor de afbraak en de heropbouw van een woning in een van de beoogde 32 stadsgebieden aan een bouwheer verleend. Door persoonlijke redenen kon hij echter in 2024 niet starten met de werken. Hij dient in de eerste week van januari 2025 voor het eerst een verklaring nr. 111/4-1 januari 2025 in (op papier, zie vorige opmerking) want hij zal de werken vanaf dan effectief laten aanvatten. Vanaf de indiening van die verklaring tot uiterlijk 30.06.2025 kan de bouwheer het verlaagd btw-tarief genieten.
De circulaire 2024/C/73 van 27.11.2024 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied vanaf 01.06.2024 dient in het licht van wat voorafgaat te worden gelezen.
```

### vat-circular-2025-c-2 p-06a4128360d2b22fa20d814c (cited by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Opmerking
Voornoemde wet van 10.12.2024 liet bij vergetelheid na sommige data voorzien in § 9 van de vernieuwde rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 aan te passen aan de verlengde toepassing van bedoelde overgangsmaatregelen.
Ten einde betrokkenen voldoende tijd te geven om de nodige formaliteiten te vervullen werd beslist dat § 9, van rubriek XXXVII, voormeld, als volgt moeten gelezen worden:
'§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.'
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.’
Voor een toelichting bij draagwijdte deze bepalingen verwijzen we naar punt 5.1. van de circulaire 2024/C/73 van 27.11.2024 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied vanaf 01.06.2024.
Interne ref.: 141.728
```

### vat-circular-2025-c-44 p-1c48848de71b27af9e2932b8 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
Deze commentaar handelt over de toepassing van het verlaagd btw-tarief van 6 % voor de leveringen van woningen in het kader van de regeling afbraak en heropbouw van woningen op het Belgisch grondgebied vanaf 01.07.2025.
verlaagd btw-tarief ; afbraak en heropbouw van gebouwen ; leveringen
FOD Financiën, 10.07.2025
Algemene Administratie van de Fiscaliteit – Belasting over de toegevoegde waarde
Het ontwerp van programmawet ingediend bij de Kamer op datum 27 mei 2025 (document nr. 56 0909/001) voorziet, overeenkomstig het regeerakkoord, in de invoering van een permanente maatregel dat de toepassing, onder bepaalde voorwaarden, van een verlaagd btw-tarief van 6 % mogelijk maakt in geval van levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, alinea 2, 2°, van het Btw-Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Btw-Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw.
```

### vat-circular-2025-c-44 p-824715abafdfc84628ab3336 (cited by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
Artikel 53 van dat ontwerp van programmawet vervangt integraal rubriek XXXVII van tabel A van de bijlage bij het koninklijk besluit nr. 20 inzake btw-tarieven dat voorziet in een verlaagd btw-tarief van 6 % in het geval van werk in onroerende staat dat strekt tot de afbraak van een gebouw en de heropbouw van een woning of in het geval van de levering van een heropgerichte woning, onder bepaalde voorwaarden.
De definitieve regeling inzake afbraak en heropbouw, opgenomen in de nieuwe rubriek XXXVII van tabel A bij het koninklijk besluit nr. 20, bestaat uit 4 maatregelen (3 bestaande en 1 nieuwe):
1. De afbraak van een gebouw en heropbouw van een woning door een bouwheer natuurlijk persoon die zelf de nieuwe woning zal bewonen (in dit geval gelden gedurende minstens 5 jaar sociale criteria inzake oppervlakte (bewoonbare oppervlakte van ten hoogste 200 m2), eigen woning, enige woning en domicilie) – deze maatregel is reeds vanaf 01.01.2024 ongewijzigd van toepassing.
2. De afbraak van een gebouw en heropbouw van een woning door een bouwheer rechtspersoon of natuurlijke persoon die de nieuwe woning zal verhuren gedurende minstens 15 jaar aan een sociaal verhuurkantoor, dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk of laat het door een van voornoemden verhuren in het kader van een aan hen toegekend beheersmandaat (niet onderworpen aan een voorwaarde inzake bewoonbare oppervlakte) – sinds 01.01.2024 bestaande maatregel waarvan het toepassingsgebied echter was gewijzigd met ingang 01.06.2024 en die thans ongewijzigd van toepassing blijft.
3. De afbraak van een gebouw en heropbouw van een woning door een bouwheer rechtspersoon of natuurlijke persoon die de nieuwe woning rechtstreeks gedurende minstens 15 jaar zal verhuren aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en de woning heeft een bewoonbare oppervlakte van ten hoogste 200 m2 – deze maatregel is vanaf 01.06.2024 ongewijzigd van toepassing.
4. Een nieuwe maatregel met ingang van 01.07.2025: de levering van een woning na afbraak en heropbouw door een leverancier/bouwheer die rechtspersoon is of natuurlijke persoon die de woning zal verkopen:
- hetzij aan een natuurlijk persoon die de nieuwe woning zelf zal bewonen (in dat geval gelden sociale criteria inzake oppervlakte (max bewoonbare oppervlakte 175 m2), eigen woning, enige woning en domicilie);
- hetzij aan een natuurlijk persoon of rechtspersoon die de nieuwe woning langdurend (minstens 15 jaar) sociaal zal verhuren (niet onderworpen aan een voorwaarde inzake bewoonbare oppervlakte);
- hetzij aan een natuurlijk persoon of rechtspersoon die de nieuwe woning langdurend (minstens 15 jaar) privé zal verhuren aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en de woning heeft een bewoonbare oppervlakte van niet meer dan 175 m2.
De overgangsmaatregelen – onder meer besproken in punt 5.1. en 5.2. van de circulaire 2024/C/73 van 27.11.2024 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen op het hele Belgische grondgebied vanaf 01.06.2024 en de verlenging ervan becommentarieerd in de circulaire 2025/C/2 van 08.01.2025 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied, verlenging overgangsmaatregelen – zijn uitgedoofd op 30.06.2025.
We vestigen er de aandacht op dat bovendien de beoordeling van het criterium 'enige woning' en het zogenaamd 'verhinderend bezit', wanneer meerdere personen samen een woning heropbouwen of kopen, vanaf 01.07.2025 anders zal gebeuren.
Wat de werken in onroerende staat betreft zal de nieuwe rubriek naadloos aansluiten op de bestaande regeling ter zake.
Wat de leveringen betreft is het zo dat op basis van de oude regeling de toepassing van een verlaagd btw-tarief niet meer mogelijk is voor de belasting die opeisbaar wordt na 30.06.2025.
De parlementaire goedkeuring van deze maatregel kon niet tijdig gebeuren waardoor in principe vanaf 01.07.2025 tot de datum van inwerkingtreding ervan tijdelijk opnieuw het normale btw-tarief van toepassing was voor alle leveringen van woningen na afbraak van een gebouw.
De regelgeving voorziet evenwel uitdrukkelijk in de toepassing ervan vanaf 01.07.2025 wat de leveringen betreft.
Om die reden hebben de minister en zijn administratie besloten een administratieve tolerantie toe te passen voor de belasting op deze handelingen die tussen 01.07.2025 en de datum van inwerkingtreding van deze maatregel opeisbaar zou zijn geworden.
Deze tolerantie luidt als volgt:
Niettegenstaande de datum van publicatie in het Belgisch Staatsblad voorziet § 3 van rubriek XXXVII (nieuwe maatregel) uitdrukkelijk dat de nieuwe bepalingen van toepassing zijn op de btw die opeisbaar is geworden vanaf 01.07.2025.
In principe moest vanaf 01.07.2025 tot de inwerkingtreding van deze programmawet het tarief van 21 % worden toegepast op de leveringen van heropgerichte gebouwen, met de mogelijkheid om deze belasting op een later tijdstip te regulariseren van zodra dit besluit in werking treedt (van 21 % naar 6 %). In dat geval zouden verkopers aan hun klanten een verbeterend stuk moeten uitreiken waarin de terugwerkende kracht van het verlaagd tarief van 6 % wordt vermeld en, indien van toepassing, deze regularisatie in hun periodieke btw-aangifte moeten doorvoeren.
Gezien de omstandigheden, en met name de wens van de regering om de effecten van de toepassing van deze tarifaire maatregel vanaf 01.07.2025 te behouden en om ongewenste administratieve lasten te vermijden, aanvaardt de administratie de 'proactieve' toepassing van dit besluit met betrekking tot deze handelingen.
```

### vat-circular-2025-c-44 p-97e62cdd7e416e581e7856a0 (context by lk-87eca3cb-f1a8-4866-b652-f33cd08f3571)

```text
Met andere woorden, de administratie staat de mogelijkheid toe om het verlaagd btw-tarief van 6 % vanaf 01.07.2025 toe te passen, mits uiteraard aan de voorwaarden van de programmawet wordt voldaan.
Het is nog niet mogelijk een verklaring nr. 111/3 in te dienen via de website MyMinfin.
Het is daarom noodzakelijk dat de verkoopovereenkomsten en/of de authentieke akten volgende meldingen bevatten:
'Toepassing van het btw-tarief van 6 % voor afbraak en heropbouw van een woning overeenkomstig rubriek XXXVII, § 3, tweede lid, 1°, (a), (b) of (c), van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 inzake btw, zoals opgenomen in artikel 53 van de programmawet (document Kamer nr. 56 0909/001)' alsook: 'De verklaring zoals bedoeld in voormelde rubriek XXXVII, § 3 zal zonder uitstel worden ingediend via MyMinfin van zodra die mogelijkheid ter beschikking is.'
De administratie publiceert binnenkort een volledige commentaar bij de nieuwe regeling.
Interne ref.: 141.983
```

### vat-rates-table-a-xxxi p-82ce7fa7a2c474343f4a40b3 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, § 2, werd gewijzigd met ingang van 01.01.2009 (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009))
```

### vat-rates-table-a-xxxi p-3b8363ce32308907003556d1 (cited by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-e391cce40c9bf3f6df40641e (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-c4a37fedc88148e3329036f9 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, § 1, 3°, werd gewijzigd met ingang van 01.11.1995 (Art. 2, A t/m C, KB 20.10.1995))
```

### vat-rates-table-a-xxxi p-27f7582253ac5e4d3ab13526 (cited by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-79869f3f446665a7d4cbbaf2 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen en personen in moeilijkheden, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
```

### vat-rates-table-a-xxxi p-03ad52474f1282ba2b56aaf9 (cited by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, is van toepassing met ingang van 01.01.1993 (Art. 2, A t/m O, KB 29.12.1992))
```

### vat-rates-table-a-xxxi p-cdfb5e0ea71e38329ccca51f (cited by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld :
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste twintig jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-d575a45a7a115e7629e94baa (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen en personen in moeilijkheden, de publiekrechtelijke of privaatrechtelijke personen die beheren :
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
```

### vat-rates-table-a-xxxi p-741684f4b6ac0f174d04a67f (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, 4°, werd gewijzigd met ingang van 17.06.2010 (Art. 3, KB 02.06.2010, B.S. 07.06.2010))
```

### vat-rates-table-a-xxxi p-0bbfd53a625ca88e2b786387 (cited by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker […];
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-cc022031cc1ec265321bcdf7 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-02740017e0d7acb82b1d6a76 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-8f708916146447fc63d156cd (cited by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
Historiek van de wijzigingen
Tabel A, Rubriek XXXI, met ingang van 29.07.2025 (actuele versie) [§ 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2024 [§ 2, werd gewijzigd (Art. 30, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)]
Tabel A, Rubriek XXXI, met ingang van 03.11.2022 [§ 1, eerste lid, werd gewijzigd (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2022 [§ 1, 3° en 5°, werden vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2020 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021)]
Tabel A, rubriek XXXI, met ingang van 01.01.2013 [§ 1, werd gewijzigd (Art. 24, KB 30.04.2013, B.S. 08.05.2013)]
Tabel A, rubriek XXXI, met ingang van 17.06.2010 [§ 1, 4°, werd gewijzigd (Art. 3, KB 02.06.2010, B.S. 07.06.2010)]
Tabel A, rubriek XXXI, met ingang van 01.01.2009 [§ 2, werd gewijzigd (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009)]
Tabel A, rubriek XXXI, met ingang van 01.11.1995 [§ 1, 3°, werd gewijzigd (Art. 2, A t/m C, KB 20.10.1995)]
Tabel A, rubriek XXXI, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 2, A t/m O, KB 29.12.1992)]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen. (actuele versie)
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxi p-b8234317afcb46006e975329 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-99ba0d13c0d7014f955c9cd2 (context by lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### flemish-foreign-workers-amendment-2025-10-24 p-1ff8ba31df6de1d43363d572 (cited by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63, lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
Artikel 79/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt vervangen door wat volgt:
“Art. 79/2. De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-df35b6ce57769d8b2c0785d8 (cited by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63, lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
Aan hoofdstuk 11/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een artikel 79/3 toegevoegd, dat luidt als volgt:
“Art. 79/3. Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-24e2c76e5a7c6a910761d0bf (cited by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63, lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-10-24 p-93b5afb094bb53ead2422728 (cited by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, vierde lid, ingevoegd bij het decreet van 23 december 2016 en vervangen bij het decreet van 27 oktober 2023, en zesde lid, ingevoegd bij het decreet van 27 oktober 2023 en gewijzigd bij het decreet van 27 juni 2025;
- het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 5, 15°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 8 juli 2025.
- De SERV heeft advies gegeven op 24 juli 2025 en 28 juli 2025.
- De Raad van State heeft advies nr. 78.161/16 gegeven op 1 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 en het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren voorziet in een optimalisering van de bepalingen over ketenaansprakelijkheid, om constructies die als doel hebben de verantwoordelijkheid bij illegale tewerkstelling van buitenlandse werknemers te ontlopen, tegen te gaan. Met het voormelde decreet is een zorgvuldigheidsplicht ingevoerd, waarbij een onderneming een aantal documenten moet laten aanbrengen door zijn rechtstreekse (onder)aannemer. Met het decreet van 27 juni 2025 tot wijziging van artikel 12/3 en 12/4 van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers en artikel 13/6 van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 is bepaald om het toepassingsgebied van die zorgvuldigheidsplicht initieel te beperken tot de risicosectoren, en ook uit te breiden naar de professionele opdrachtgever.
Met dit besluit worden de bepalingen in het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers daarmee in overeenstemming gebracht en worden de risicosectoren bepaald. Daarnaast worden er wijzigingen aangebracht over de bepalingen over de wijze waarop de gegevens moeten worden aangebracht en wordt bepaald hoe de melding aan inspectie moet gebeuren.
- Op verzoek van de sectorfederatie worden er ook een aantal bepalingen toegevoegd aan de gedragscode uitzendactiviteiten, die is opgenomen als bijlage 4 in het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet betreffende de private arbeidsbemiddeling. De sectorfederatie had in het verleden haar eigen gedragscode, maar deze is momenteel niet meer geldig. In de plaats van opnieuw de gelijkwaardigheid aan te vragen voor een eigen gedragscode, wordt de vraag gesteld om enkele bepalingen toe te voegen aan de algemene gedragscode, opgenomen in voormeld besluit. Na de goedkeuring van voorliggend ontwerp van besluit dat deze gedragscode wijzigt, zal de sectorfederatie dan ook met de algemene gedragscode werken.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2025-10-24 p-51bf827e066fae7a8796759e (context by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63)

```text
In bijlage 4 van het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij het besluit van de Vlaamse Regering van 25 januari 2019, worden de volgende wijzigingen aangebracht:
1° in punt 14° worden de woorden “moet daarbij gesloten worden” opgeheven;
2° in punt 15° worden de woorden “dient daarvan vooraf op de hoogte gebracht” vervangen door de woorden “wordt de uitzendkracht daarvan vooraf op de hoogte gebracht”;
3° punt 17° wordt vervangen door wat volgt:
“17° Als het uitzendbureau ook andere vormen van arbeidsbemiddelingsactiviteiten uitoefent, is het voor uitzendkrachten, kandidaat-uitzendkrachten en werkgevers duidelijk welke activiteit wordt aangeboden. Dat impliceert dat juiste, tijdige en volledige informatie verstrekt wordt over welke activiteit, namelijk arbeidsbemiddeling of terbeschikkingstelling, aangeboden wordt.”;
4° er worden een punt 22° tot en met 26° toegevoegd, die luiden als volgt:
“22° Het bureau verbindt zich ertoe alle personeelsleden een degelijke vorming over de toepasselijke regelgeving aan te bieden en geregeld te controleren of ze op de hoogte zijn van de verplichtingen die uit de reglementering voortvloeien.
23° Het bureau beoogt een dienstverlening van hoogstaande kwaliteit ten aanzien van de gebruiker en brengt de belangen van de personeelsleden van de gebruiker niet in het gedrang.
24° Het bureau selecteert zijn uitzendkrachten rekening houdend met hun vorming, beroepsbekwaamheid, beroepsverleden, eventuele referenties in overeenstemming met de geldende regelgeving, en attitude, zodat hun profiel aansluit bij de behoefte en bedrijfscultuur van de gebruiker.
25° Het bureau waakt erover dat al zijn personeelsleden op geen enkele manier misbruik maken van vertrouwelijke informatie waarvan ze kennis krijgen als gevolg van de relatie tussen het bureau en de gebruiker.
26° Het bureau gedraagt zich loyaal, open en respectvol ten aanzien van andere bureaus en concurreert op een eerlijke manier. Het bureau onthoudt er zich van om de reputatie van andere bureaus aan te tasten en om foutieve informatie te verstrekken over die andere bureaus ten aanzien van de gebruiker. Het bureau leeft hierbij de regels uit hoofdstuk 2 van Titel 4 van Boek IV van het Wetboek van economisch recht na.".
```

### flemish-foreign-workers-amendment-2026-09-04 p-9947f33c55b16efd6543dbf0 (context by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63)

```text
In artikel 79/1 van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:
1° het eerste lid, punt 1° wordt vervangen door wat volgt:
“1° in geval van de dienstverrichting, vermeld in artikel 16, § 2, eerste lid, 2°, van dit besluit, of artikel 2, § 2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;”;
2° het eerste lid, punt 2° wordt vervangen door wat volgt:
“2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
a) het bewijs van het wettig verblijf;
b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.”;
3° in het tweede lid, wordt het letterpunt “d)” telkens vervangen door het letterpunt “c)”.
```

### flemish-foreign-workers-amendment-2026-09-04 p-3bf9b0d4b847b8a67d89ca2b (cited by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63)

```text
In artikel 79/3, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:
1° aan punt 1° wordt de zinsnede “die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten” toegevoegd;
2° aan punt 4° wordt de zinsnede “, met uitzondering van de pakketdistributiediensten die verricht worden met een voertuig waarop het verplicht gebruik van een tachograaf en de naleving van de rij- en rusttijden van toepassing zijn conform verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad” toegevoegd.
```

### flemish-foreign-workers-amendment-2026-09-04 p-eb433e28e1afc5f13f6b8593 (context by lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### various-fiscal-provisions-act-2024-05-12 p-883bf4e7b90558fe629fcce1 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
b) hetzij door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting wordt verhuurd of wordt verhuurd in het kader van een door de verkrijger aan hen toegekend beheersmandaat;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbaar feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt dat het gebouw dat de leverancier heeft laten afbreken en heroprichten en het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, hetzij om door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties.
§ 4. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
```

### various-fiscal-provisions-act-2024-05-12 p-507318d8cc1f76ad25c4bf8c (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
§ 6. De voorwaarden bedoeld in paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b), en paragraaf 4, tweede lid, 1°, blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning. Die minimumverhuurtermijn wordt, al naargelang het geval, vastgelegd in de met het sociaal verhuurkantoor dan wel met de door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk afgesloten verhuurovereenkomst of overeenkomst inzake het beheersmandaat, of vloeit voort uit de geregistreerde huurovereenkomst of de opeenvolgende geregistreerde huurovereenkomsten, gesloten met de huurder(s).
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b), of paragraaf 4, tweede lid, 1°, niet meer vervuld zijn:
```

### various-fiscal-provisions-act-2024-05-12 p-f569f5b9083047b408544d26 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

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
Dossiernummer : 2024051211
Naar boven
Naar boven
```

### various-fiscal-provisions-act-2024-05-12 p-2e52c0e755d75f1cb22e805e (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Titel
2024004641
12 MEI 2024. - Wet houdende diverse fiscale bepalingen(NOTA : Raadpleging van vroegere versies vanaf 29-05-2024 en tekstbijwerking tot 27-02-2026)
Bron: Financiën
Publicatie: 29 mei 2024
Nummer: 2024004641
bladzijde: 65677
Dossiernummer: 2024-05-12/11
Inwerkingtreding :
1 januari 2021 (Art.68-Art.69)
27 december 2021 (Art.64)
1 januari 2023 (Art.18) (Art.22)
31 december 2023 (Art.29) (Art.29-Art.45) (Art.30) (Art.31) (Art.32) (Art.33) (Art.34) (Art.35) (Art.36) (Art.37) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.44) (Art.45)
1 januari 2024 (Art.23) (Art.24-Art.26) (Art.47-Art.50) (Art.52-Art.54) (Art.56-Art.60) (Art.74-Art.75)
1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)
8 juni 2024 (Art.108) (Art.109) (Art.81) (Art.82)
1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)
1 januari 2026 (Art.51)
1 januari 2028 (Art.100) (Art.101) (Art.102) (Art.103) (Art.104) (Art.105) (Art.106) (Art.107) (Art.83) (Art.83-Art.107) (Art.84) (Art.85) (Art.86) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.92) (Art.93) (Art.94) (Art.95) (Art.96) (Art.97) (Art.98) (Art.99)
Erratum :Publicatie van 8 juli 2024, nummer 2024006422, bladzijde 81276, Rechtzetting beeld van de officiële publicatie
```

### various-fiscal-provisions-act-2024-05-12 p-9f30eebd9ceed97e322bcf61 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Deze tekst heeft de volgende teksten gewijzigd:
1970072012 2024004641 1936033102 2021043625 1927030201 2004021170 2023048529
3 gearchiveerde versies
1 uitvoeringbesluit
```

### programme-act-2025-07-18 p-10c4cbbb5dddf19c2154d80e (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 52. Rubriek XXXI, § 4, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij het koninklijk besluit van 18 juli 1986 en vernummerd bij het koninklijk besluit van 17 maart 1992, wordt aangevuld met een bepaling onder 3°, luidende:
"3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.".
```

### programme-act-2025-07-18 p-b5b8e06bad644db1dd7f71dd (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:
"XXXVII. Afbraak en heropbouw van woningen
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
```

### programme-act-2025-07-18 p-72304fae201085ab103f1699 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
§ 3. Het verlaagd tarief is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025.
```

### programme-act-2025-07-18 p-616d332f59edda6873008295 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 54. Rubriek VIII van tabel B van de bijlage bij hetzelfde besluit, ingevoegd bij het koninklijk besluit van 28 maart 1992 bekrachtigd bij de wet van 28 juli 1992, wordt opgeheven.
Afdeling 2. - Inwerkingtreding
```

### programme-act-2025-07-18 p-d52fa8469d04d41c6a755c85 (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 55. Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad.
HOOFDSTUK 7. - HERINVOERING VAN EEN PERMANENT SYSTEEM SOCIALE REGULARISATIE
```

### programme-act-2025-07-18 p-d5d9fd25260ed5518fef12e2 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 56. § 1. De aangever in de zin van artikel 40, 8°, kan middels een definitieve betaling zonder enig voorbehoud van een aanvullende sociale heffing, zijn regularisatieaangifte bedoeld in artikel 40, 2°, uitbreiden met het oog op het bekomen van een sociaal regularisatieattest dat de beroepsinkomsten dekt die onderworpen hadden moeten worden aan de betaling van verschuldigde niet verjaarde sociale bijdragen met toepassing van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 2. De niet verjaarde sociale bijdragen in de zin van het voormelde koninklijk besluit nr. 38 verschuldigd op deze beroepsinkomsten worden echter enkel als geregulariseerd beschouwd na de definitieve betaling zonder enig voorbehoud van een aanvullende sociale heffing die overeenkomt met 20 pct. van deze beroepsinkomsten.
§ 3. Als de regularisatieaangifte werd gedaan conform de voorwaarden voorzien in dit hoofdstuk, heeft de betaling van de heffing vermeld in dit artikel tot gevolg dat de geregulariseerde beroepsinkomsten niet meer onderworpen kunnen worden aan de betaling:
- van de bijdragen bepaald bij het voormelde koninklijk besluit nr. 38;
- van de verhogingen bedoeld in artikel 11bis van het voormelde koninklijk besluit nr. 38;
- van de verhogingen bedoeld in de artikelen 44, § 1, en 44bis van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het voormelde koninklijk besluit nr. 38; en
- van de administratieve boetes bedoeld in artikel 17bis van het voormelde koninklijk besluit nr. 38.
De betaling van de heffing bedoeld in dit artikel opent geen rechten op de uitkeringen bedoeld in artikel 18 van het voormelde koninklijk besluit nr. 38.
```

### programme-act-2025-07-18 p-ac2e5e63234db8287739051c (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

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
Dossiernummer : 2025071806
Naar boven
Naar boven
```

### programme-act-2025-07-18 p-0d003ee94f4f6f0ed99a152e (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Titel
2025005578
18 JULI 2025. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-07-2025 en tekstbijwerking tot 04-08-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 29 juli 2025
Nummer: 2025005578
bladzijde: 63555
Dossiernummer: 2025-07-18/06
Inwerkingtreding : 8 augustus 2025
Opheffing : 31 december 2029 (ART. 220
Erratum :Publicatie van 29 augustus 2025, nummer 2025202568, bladzijde 68663, Rechtzetting. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1945020701 1971080201 1977030101 1996022170 2023042642 2023042860 2018011529 2016022135 1970072012 2023044881 1939113002 2022043127 1981001048 1927030201 2006022888 1944122850 2011022356 1978080501 2017012146 2002021488 1967072702 1992013272
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### programme-act-2025-07-18 p-56981f4faa6bf8bea1de7147 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a, lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### programme-act-2025-07-18 p-5da9a6ce4983c666e23e7700 (context by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a)

```text
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
b) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 2, tweede lid, 1° ;
c) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 4, tweede lid, 1°, a) en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbare feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle verkopers en kopers van het heropgerichte gebouw, de respectievelijke aandelen van de kopers in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, hetzij door de verkrijger aan een sociaal verhuurkantoor, dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, hetzij te worden verhuurd als woning aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op:
1° zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
2° de specifieke elementen van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
§ 4. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
```

### programme-act-2025-07-18 p-a99d797a0b53dc61ca4baf7b (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a)

```text
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2 en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1° en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
```

### programme-act-2025-07-18 p-9e9ebce6968650137099d80b (cited by lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a)

```text
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
§ 6. De voorwaarden bedoeld in paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b) en c), en paragraaf 4, tweede lid, 1°, blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning. Die minimumverhuurtermijn wordt, al naargelang het geval, vastgelegd in de met het sociaal verhuurkantoor dan wel met de door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of een andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk afgesloten verhuurovereenkomst of overeenkomst inzake het beheersmandaat, of vloeit voort uit de geregistreerde huurovereenkomst of de opeenvolgende geregistreerde huurovereenkomsten, gesloten met de huurder(s).
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b) en c), of paragraaf 4, tweede lid, 1°, niet meer vervuld zijn:
1° maakt de bouwheer of de verkrijger daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer of de verkrijger, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht dat de bouwheer of de verkrijger definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b) en c), en paragraaf 4, tweede lid, 1°.
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.".
```

### various-fiscal-provisions-act-2024-05-12 p-dd629b951f50fab694354daa (context by lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 113. Een staatsrekening kent de identificatiecode "679", zijnde de eerste drie cijfers van een Belgisch IBAN-nummer, en is toegekend aan een financiële instelling zoals opgenomen in de codelijst van financiële instellingen bij de Nationale Bank van België.
Deze identificatiecode kent het principe van overdraagbaarheid. Dit wil zeggen dat de opdrachtnemer de identificatiecode na de duur van deze opdracht kosteloos overdraagt aan de nieuwe opdrachtnemer. De Nationale Bank van België stelt hiertoe dan de identificatiecode ter beschikking aan de nieuwe opdrachtnemer en past in die zin de codelijst aan.
De identificatiecode maakt integraal deel uit van het IBAN-nummer. Aldus draagt de opdrachtnemer, het IBAN-nummer, na de duur van deze opdracht, kosteloos over aan de nieuwe opdrachtnemer, om redenen van continuïteit van de openbare dienst.
TITEL 10. - VERLAAGD BTW-TARIEF MET BETREKKING TOT DE AFBRAAK EN DE HEROPBOUW VAN WONINGEN
```

### various-fiscal-provisions-act-2024-05-12 p-d23af7f9f94c5d4a3b1295a4 (cited by lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
Art. 114. Rubriek XXXVII van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en diensten bij die tarieven, ingevoegd bij de programmawet van 27 december 2006 en vervangen bij de programmawet van 22 december 2023, wordt vervangen als volgt:
"XXXVII. Afbraak en heropbouw van woningen
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
```

### various-fiscal-provisions-act-2024-05-12 p-0b0a317b49c3e22af6059964 (context by lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b, lk-c495fe5e-5d15-4c6f-be20-ea779e508492)

```text
3° gehele of gedeeltelijke reiniging van een woning.
§ 2. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
§ 3. Het verlaagd tarief van zes pct. is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van een woning werd ingediend bij de bevoegde overheid vóór 1 juli 2023;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek.
```

### vat-code-art-60 p-44be5dddf7e4df5bf58e58bb (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 2. In afwijking van § 1, begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren.
```

### vat-code-art-60 p-1b8c82ee4fbc97c0cf66e210 (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 3. Alle door belastingplichtigen hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, uitgereikte facturen en alle door hen ontvangen facturen dienen op het Belgische grondgebied te worden bewaard. Facturen die worden bewaard langs elektronische weg die in België een volledige on-line toegang tot de betrokken gegevens waarborgt, mogen evenwel in een andere lidstaat van de Gemeenschap worden bewaard op voorwaarde dat de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft hiervan op voorhand wordt in kennis gesteld.
De authenticiteit van de herkomst en integriteit van de inhoud van de facturen, alsmede de leesbaarheid ervan, moeten gedurende de volledige bewaringstermijn worden gewaarborgd.
De facturen moeten worden bewaard in de oorspronkelijke vorm, papier of elektronisch, waarin zij werden ontvangen. Voor de facturen die langs elektronische weg worden bewaard, dienen de gegevens die de authenticiteit van de herkomst en de integriteit van de inhoud van elke factuur waarborgen, eveneens te worden bewaard.
Onder het elektronisch bewaren van een factuur wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
```

### vat-code-art-60 p-1dc505e90a0ed12cf48a02d6 (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 4. In de gevallen waarin het bewaren van boeken, facturen of andere stukken aanleiding geeft tot ernstige moeilijkheden, kan door of vanwege de Minister van Financiën, in afwijking van de §§ 1 en 3, aan door hem aan te duiden personen of groepen van personen, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de boeken, facturen of andere stukken worden toegestaan en de wijze van bewaren worden bepaald.
[Top]
```

### vat-code-art-60 p-3f9e0fa4564f9b62086a8e8d (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 2. In afwijking van § 1, begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren.
```

### vat-code-art-60 p-0219e3ffbaf6c4a4afbbcc6a (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 3. Alle door belastingplichtigen hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, uitgereikte facturen en alle door hen ontvangen facturen dienen op het Belgische grondgebied te worden bewaard. Facturen die worden bewaard langs elektronische weg die in België een volledige on-line toegang tot de betrokken gegevens waarborgt, mogen evenwel in een andere lidstaat van de Gemeenschap worden bewaard op voorwaarde dat de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft hiervan op voorhand wordt in kennis gesteld.
De authenticiteit van de herkomst en integriteit van de inhoud van de facturen, alsmede de leesbaarheid ervan, moeten gedurende de volledige bewaringstermijn worden gewaarborgd.
De facturen die elektronisch werden ontvangen worden in hun oorspronkelijke vorm bewaard, met inbegrip van de gegevens die de authenticiteit van de herkomst en de integriteit van de inhoud van elke factuur waarborgen. Onder het elektronisch bewaren van een factuur wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De facturen die in papieren vorm werden ontvangen worden ofwel in hun oorspronkelijke vorm ofwel digitaal bewaard. In geval van digitale bewaring moeten de gebruikte technologieën of procesmatige middelen de authenticiteit van de herkomst en de integriteit van de inhoud van de facturen waarborgen.
```

### vat-code-art-60 p-452d695428fdb2e11284e380 (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 4. In de gevallen waarin het bewaren van boeken, facturen of andere stukken aanleiding geeft tot ernstige moeilijkheden, kan door of vanwege de Minister van Financiën, in afwijking van de §§ 1 en 3, aan door hem aan te duiden personen of groepen van personen, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de boeken, facturen of andere stukken worden toegestaan.
[Top]
```

### vat-code-art-60 p-022e1960720ce437a978f53e (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Artikel 60
(De tekst van art. 60, werd vervangen met ingang van 01.01.2013 (Art. 36, W 17.12.2012 (I), B.S. 21.12.2012 – Ed. 2, erratum B.S. 22.01.2013))
```

### vat-code-art-60 p-b1c6c0eb625fefbd0c1da51b (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 1. Iedere belastingplichtige is ertoe gehouden de kopieën te bewaren van de facturen die door hemzelf, door zijn afnemer of zijn verkrijger of, in zijn naam en voor zijn rekening, door een derde worden uitgereikt.
Eenieder is gehouden zijn ontvangen facturen te bewaren.
```

### vat-code-art-60 p-7fb20cfed20aab85f52f65f1 (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 2. De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen op voorwaarde dat hij deze op ieder verzoek en zonder onnodig uitstel ter beschikking stelt van de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft.
In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt.
```

### vat-code-art-60 p-b17f2c0392facf447cb3193f (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 3. De facturen en kopieën van facturen bedoeld in paragraaf 1 dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking.
```

### vat-code-art-60 p-351c90fa5e97f3b07011d66a (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-74fef7298610040c0ac8c17e (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
[Top]
```

### vat-code-art-60 p-eb15022a14cef4e61f68fbda (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Artikel 60
(De tekst van art. 60, § 1, eerste lid, §§ 3 en 4, werd gewijzigd met ingang van 09.01.2006 (Art. 32, W 27.12.2005, B.S. 30.12.2005))
```

### vat-code-art-60 p-33ee1ce89660bf55680647fa (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-1816958d6e695e44b24ac67a (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Art. 60, met ingang van 09.01.2006 [§ 1, eerste lid, §§ 3 en 4, werden gewijzigd (Art. 32, W 27.12.2005, B.S. 30.12.2005)]
```

### vat-code-art-60 p-4d1e11f9b881591a0878d6cc (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Art. 60, met ingang van 01.01.2004 [§ 1, eerste lid, §§ 3 en 4, werden gewijzigd (Art. 11, W 28.01.2004, B.S. 10.02.2004)]
```

### vat-code-art-60 p-b3ad7f0e33a58b27eb7f2377 (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Art. 60, met ingang van 01.01.1995 [het artikel werd gewijzigd (Art. 7, KB 23.12.1994)]
```

### vat-code-art-60 p-9540554057bb5ae8b91de7c6 (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Art. 60, met ingang van 16.05.2014 [§ 2, eerste lid, werd gewijzigd (Art. 42, W 25.04.2014, B.S. 16.05.2014, pg. 39621)]
```

### vat-code-art-60 p-9506db20334ac2711a741e8d (cited by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
Art. 60, met ingang van 01.01.2013 [het artikel werd vervangen (Art. 36, W 17.12.2012 (I), B.S. 21.12.2012 – Ed. 2, erratum B.S. 22.01.2013)]
```

### vat-code-art-60 p-35a3d94986cbd5e3d5ee947a (context by lk-c4de1075-bd16-4ecb-967a-326464ee1cca)

```text
§ 1. De boeken, facturen en andere stukken, waarvan dit wetboek of de ter uitvoering ervan gegeven regelen het houden, het opmaken of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat facturen of andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
```

### limosa-rsz-instructions-introduction p-ee5b35669ece242756771454 (context by lk-e538e99d-32a1-400a-b9d1-b32695636658)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### limosa-rsz-instructions-introduction p-70b52691d590240346e5a911 (cited by lk-e538e99d-32a1-400a-b9d1-b32695636658)

```text
Algemeen
Vanaf 1 april 2007 moeten gedetacheerde werknemers die tijdelijk of gedeeltelijk in België komen werken (en die hetzij gewoonlijk op het grondgebied van een of meerdere andere landen dan België werken, hetzij in een ander land dan België in dienst worden genomen) bij de Rijksdienst voor sociale zekerheid worden gemeld (programmawet van 27 december 2006 houdende diverse bepalingen (I), artikel 137 en volgende). Kort gezegd gaat het in principe om werknemers die niet aan de Belgische sociale zekerheid zijn onderworpen.
De wetgeving schrijft gelijkaardige verplichtingen voor gedetacheerde zelfstandigen voor. In dit geval moet de melding evenwel worden gedaan bij het RSVZ (Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen).
Deze melding bij de RSZ of het RSVZ vormt de eerste stap van het project met de naam LIMOSA (Landenoverschrijdend Informatiesysteem ten behoeve van MigratieOnderzoek bij de Sociale Administratie).
De meldingen voeden, samen met andere gegevens, het kadaster « LIMOSA » dat beoogt een centrale gegevensbron te bieden voor de buitenlandse tewerkstelling in België .
Dit project geeft België de mogelijkheid om
een zicht te krijgen op de impact van de tewerkstelling van buitenlandse werknemers op de Belgische economie,
garantie te scheppen voor het vrije verkeer van diensten en werknemers,
de gedetacheerde werknemers hun rechten en bescherming te verzekeren,
een legale tewerkstelling in België te garanderen, met respect voor de Europese regels,
een stevige basis te leggen voor de administratieve vereenvoudiging.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### limosa-rsz-instructions-introduction p-b0701f0359e0523dd56c60d4 (context by lk-e538e99d-32a1-400a-b9d1-b32695636658)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-e538e99d-32a1-400a-b9d1-b32695636658)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-e538e99d-32a1-400a-b9d1-b32695636658)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-e538e99d-32a1-400a-b9d1-b32695636658)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### flemish-foreign-workers-amendment-2024-04-26 p-996932aeb8594ca30626d756 (cited by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 12/4, §1, vierde lid, ingevoegd bij het decreet van 23 december 2016 en vervangen bij het decreet van 27 oktober 2023;
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15, eerste lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 20 april 2023.
- De SERV heeft advies gegeven op 31 mei 2023.
- De Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens heeft advies nr. 2023/054 gegeven op 16 mei 2023.
- De Gegevensbeschermingsautoriteit heeft advies gegeven op 9 juni 2023.
- De Raad van State heeft advies nr. 74.907/1 gegeven op 11 december 2023, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- In het kader van de optimalisatie van de ketenaansprakelijkheid voor illegale tewerkstelling moet een (intermediaire) aannemer voldoen aan een gepaste zorgvuldigheidsplicht als hij een beroep doet op een rechtstreekse (onder)aannemer, om niet aansprakelijk te worden gesteld voor illegale tewerkstelling door de rechtstreekse (onder)aannemer. De onderneming is verplicht een aantal elementen te laten aanbrengen met betrekking tot zijn rechtstreekse contractant. In dit besluit worden de gegevens vastgelegd die aangebracht moeten worden, alsook de nadere modaliteiten over de wijze waarop die gegevens aangebracht moeten worden.
Initiatiefnemers
Dit besluit wordt voorgesteld door de Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-04-26 p-cff6e523b84a916ed8bdb3dd (cited by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
In het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, gewijzigd bij de besluiten van de Vlaamse Regering van 27 maart 2020 en 8 januari 2021, wordt een hoofdstuk 11/1, dat bestaat uit artikel 79/1 tot en met 79/2, ingevoegd, dat luidt als volgt:
“Hoofdstuk 11/1. Bepalingen over de gegevens die aangebracht moeten worden bij onderaanneming
Art. 79/1. Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse onderaannemer:
1° in geval van de dienstverrichting, vermeld in artikel 16, §1, eerste lid, 7°, van dit besluit, of artikel 2, §2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van een geldig paspoort of een daarmee gelijkgestelde reistitel van alle onderdanen van derde landen die worden tewerkgesteld door de rechtstreekse onderaannemer of die zelfstandige beroepsactiviteiten uitoefenen in opdracht van de rechtstreekse onderaannemer. Als de rechtstreekse onderaannemer een natuurlijke persoon betreft die onderdaan is van een derde land, wordt ook een bewijs van zijn geldige paspoort of een daarmee gelijkgestelde reistitel aangebracht;
b) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
c) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
d) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;
2° in geval van de tewerkstelling van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse onderaannemer:
a) het gegeven, vermeld in punt 1°, a);
b) het bewijs van het wettig verblijf;
c) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
d) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
In het geval het document, vermeld in punt 1°, d), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, punt 1°, volstaat het dat het ontvangstbewijs van de aanvraag van voormeld document aangebracht wordt door de rechtstreekse onderaannemer.
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie, vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°, a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, §2, 1° en 2° van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26 p-94695c74fea9c5629d42f6c6 (cited by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
De volgende regelgevende teksten treden in werking op 1 januari 2026:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26 p-e17a667ea6a931b334f1d51f (context by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-amendment-2025-10-24 p-f0288165fbfaeb1d607c4a55 (context by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
In hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 maart 2020, 8 januari 2021, 8 maart 2024 en 26 april 2024, wordt het opschrift van hoofdstuk 11/1 vervangen door wat volgt:
“Hoofdstuk 11/1. Bepalingen over de zorgvuldigheidsplicht in het kader van ketenaansprakelijkheid”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-4f291f190a193d62d74858cf (cited by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
In artikel 79/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden “de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse onderaannemer” vervangen door de zinsnede “de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren”;
2° in het eerste lid, punt 1°, wordt de zinsnede “artikel 16, §1, eerste lid, 7°” vervangen door de zinsnede “artikel 16, §2, eerste lid, 2°”;
3° in het eerste lid, punt 1°, a) wordt het woord “onderaannemer” telkens vervangen door de woorden “aannemer of onderaannemer”;
4° in het eerste lid, punt 2°, worden tussen het woord ‘tewerkstelling’ en het woord ‘van’ de woorden ‘bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is’ ingevoegd;
5° in het eerste lid, punt 2°, wordt het woord “onderaannemer” vervangen door de zinsnede “aannemer of onderaannemer, die behoort tot de risicosectoren”;
6° aan het eerste lid, punt 2°, d), wordt de zinsnede “, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.” toegevoegd.
7° het tweede lid wordt vervangen door wat volgt:
“In het geval het document, vermeld in het eerste lid, 1°, d), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, 1°, volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, d), aangebracht wordt door de rechtstreekse aannemer of onderaannemer.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-61192a52ebb98aa7acc054ab (context by lk-f0c4e8d9-b254-4b95-8dc0-064b0dfbaa80)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-55984d81235f1030631f69e0 (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 MAART 2011. - Koninklijk besluit waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, artikel 51, § 3quater, ingevoegd bij de wet van 26 maart 1999;
Gelet op het koninklijk besluit van 3 mei 1999 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 18 november 2010;
Gelet op het advies 49.109/1 van de Raad van State, gegeven op 13 januari 2011, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-eacdd6aefb9520adadf08bc7 (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-b773abc0e2296a577a06ce7c (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 2. De bij artikel 1 bedoelde werkgevers zijn verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten in elke kalendermaand mede te delen aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening.
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-1736148401d4666772e026de (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 3. De bij artikel 2 bedoelde mededeling geschiedt met een ter post aangetekend schrijven of bij telefaxbericht aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is en vindt plaats de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de gewone activiteitsdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de gewone activiteitsdag die voorafgaat aan de voormelde eerste dag.
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het RSZ-nummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer, zoals vermeld op de sociale identiteitskaart, alsmede het postnummer van diens woonplaats;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben.
De mededeling kan op elektronische wijze worden verricht, in welk geval toepassing wordt gemaakt van de regelen die door Ons werden vastgesteld ter uitvoering van artikel 51, § 1, derde lid, en § 2, vijfde lid van de voormelde wet van 3 juli 1978.
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-3cd1c4f2e4f5d73b731d9123 (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 4. Het koninklijk besluit van 3 mei 1999 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, wordt opgeheven.
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-6462d1c68e3c9eee452dbe72 (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 5. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te 13 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 3 juli 1978, Belgisch Staatsblad van 22 augustus 1978.
Wet van 26 maart 1999, Belgisch Staatsblad van 1 april 1999.
Koninklijk besluit van 3 mei 1999, Belgisch Staatsblad van 23 juni 1999.
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-c2b4a63e0c2d0bf2160597fc (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 4. In artikel 3 van het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, worden de woorden "geschiedt met een ter post aangetekend schrijven of bij telefaxbericht aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is en" opgeheven;
2° in het tweede lid, 1°, worden de woorden "het RSZ-nummer" vervangen door de woorden "het ondernemingsnummer";
3° in het tweede lid, 2°, worden de woorden "zoals vermeld op de sociale identiteitskaart, alsmede het postnummer van diens woonplaats" opgeheven;
4° het derde lid wordt opgeheven.
```

### rva-communications-royal-decree-2011 p-fee328b92d7c5a5035965fb8 (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 5. Opgeheven worden :
1° het koninklijk besluit van 20 november 2002 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de elektronische wijze van mededeling betreft;
2° het koninklijk besluit van 3 mei 1999 tot uitvoering van artikel 50, derde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij het koninklijk besluit van 20 november 2002.
```

### rva-communications-royal-decree-2011 p-b1bfffb7a7b5e088efa6abf5 (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
Voor de toepassing van artikel 3, § 1, eerste lid, 1° wordt geen rekening gehouden met de mededelingen verzonden voor de inwerkingtreding van dit besluit.
```

### rva-communications-royal-decree-2011 p-3a3dbcd594f92ad947f4fee2 (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### rva-communications-royal-decree-2011 p-713c6184f191a935599c90f4 (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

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
Dossiernummer : 2011111406
Naar boven
Naar boven
```

### rva-communications-royal-decree-2011 p-7207acb34779fd684049f3ff (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Titel
2011205647
14 NOVEMBER 2011. - Koninklijk besluit tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft(NOTA : Raadpleging van vroegere versies vanaf 30-11-2011 en tekstbijwerking tot 20-07-2016)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 november 2011
Nummer: 2011205647
bladzijde: 70783
Dossiernummer: 2011-11-14/06
Inwerkingtreding : 30 november 2011
Deze tekst heeft de volgende teksten gewijzigd:
2002013333 1999012345 2011200610
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### rva-communications-royal-decree-2011 p-edad90725cd8ffb85a807f43 (context by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

```text
Inhoudstafel
```

### pc124-economic-unemployment-notice-royal-decree-2011-03-13 p-a794dfa4bfc226e5782f416b (cited by lk-f3313f0f-9669-470b-8c32-3079d474ae23)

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
Inhoudstafel van 28 maart 2011
Numac : 2011200610
2011200610
```

### chamber-doc-51-2773-001 p-37b61881c5f95b467495281b (context by lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 144 Art. 144
Lorsque l’occupation des travailleurs détachés en Wanneer de tewerkstelling van de naar België gede-
Belgique dépasse la période déterminée par le Roi, l’em- tacheerde werknemers de door de Koning vastgestelde
ployeur est tenu d’établir les documents sociaux belges. periode overschrijdt, moet de werkgever de Belgische
sociale documenten opstellen.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/001 103
Sous-sous-section 3 Onderonderafdeling 3
Modification de la loi du 12 avril 1965 relative Wijziging van de wet van 12 april 1965 betreffende de
à la protection de la rémunération des travailleurs bescherming van het loon der werknemers
```

### chamber-doc-51-2773-001 p-f4550c4b76a1c751dd6bba10 (cited by lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 145 Art. 145
Le nouvel article 15bis introduit, dans la loi du 12 avril In de wet van 12 april 1965 betreffende de bescher-
1965 sur la protection de la rémunération des travailleurs, ming van het loon der werknemers voert het nieuw arti-
un système de dispense (basé sur la tenue de docu- kel 15bis een systeem van vrijstelling in (gebaseerd op
ments équivalents) pour la tenue du décompte de paie. het bijhouden van vergelijkbare documenten) voor het
Ce système est identique à celui prévu pour le compte bijhouden van de betalingsafrekening. Dit systeem is
individuel par le nouvel article 6quinquies de l’arrêté royal identiek aan hetgeen bepaald is voor de individuele re-
n° 5, introduit par l’article 142 du présent chapitre. kening door het nieuw artikel 6quinquies van het konink-
lijk besluit nr 5, ingevoerd door artikel 142 van dit hoofd-
stuk.
Sous-sous-section 4 Onderonderafdeling 4
Modification de la loi du 4 août 1978 Wijziging van de wet van 4 augustus 1978 tot
de réorientation économique economische heroriëntering
```

### chamber-doc-51-2773-001 p-1792318561f48016563af7c4 (context by lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 146 Art. 146
Étant donné que les articles 138 et 154 du présent Aangezien de artikelen 138 en 154 van dit hoofdstuk
chapitre contiennent un mécanisme de sanctions qui een sanctiemechanisme bevatten dat geïnspireerd is op
s’inspire des dispositions de l’article 69 de la loi de 1978 artikel 69 van de wet van 1978 en een breder toepas-
et a un champ d’application plus large, l’article 69 est singsgebied heeft, vervalt het artikel 69 integraal.
supprimé dans son intégralité.
Sous-sous-section 5 Onderonderafdeling 5
Modification de la loi du 30 juin 1971 relative aux Wijziging van de wet van 30 juni 1971 betreffende
amendes administratives applicables en cas de administratieve geldboeten toepasselijk in geval
d’infraction à certaines lois sociales van inbreuk op sommige sociale wetten
```

### programme-act-2006-limosa p-49df01af1fb17a71ec06f1d4 (context by lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot Art. 166. L’article 3, alinéa 1er, de la loi du 8 août 1983 organisant un
regeling van een Rijksregister van de natuurlijke personen, gewijzigd Registre national des personnes physiques, modiﬁé par les lois des
bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als 24 mai 1994 et 25 mars 2003, est complété comme suit :
volgt :
« 14° de verblijfstoestand voor de vreemdelingen bedoeld in arti­ « 14° la situation de séjour pour les étrangers visés à l’article 2. »
kel 2. »
```

### programme-act-2006-limosa p-a8aaa511758bab8c341dd6af (cited by lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007. Art. 167. Le présent chapitre entre en vigueur le 1er avril 2007.
HOOFDSTUK IX. — Gezinbijslag CHAPITRE IX. — Prestations familiales
Afdeling 1. — Bevestiging van koninklijke besluiten Section 1re. — Conﬁrmation d’arrêtés royaux
```

### programme-act-2006-limosa p-c08ceece61861858f938ae1f (context by lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de Art. 168. L’arrêté royal du 20 juillet 2006 instituant une majoration
leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samenge­ des suppléments d’âge visés aux articles 44 et 44bis des lois coordon­
ordende wetten betreffende de kinderbijslag voor loonarbeiders en het nées relatives aux allocations familiales pour travailleurs salariés et
koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijsla­ l’arrêté royal du 20 juillet 2006 instituant une majoration des supplé­
gen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten ments d’âge visés aux articles 44 et 44bis des lois coordonnées relatives
betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van aux allocations familiales pour travailleurs salariés et modiﬁant l’arrêté
het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van royal du 25 octobre 1971 portant exécution de la loi du 20 juillet 1971
20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden instituant des prestations familiales garanties, sont conﬁrmés par la
bevestigd bij deze wet. présente loi.
```

