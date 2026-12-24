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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c

- inputSha256: `ee286ac9769518e314b1d736aae07806472bcc6355983254044881644d275b74`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-60c430b8dc87572d80e72ae3 (context), fps-employment-posting-sheet-pc124-en/p-6db550060d42657aa20adf7f (cited), fps-employment-posting-sheet-pc124-en/p-5ae3f9f9a390be9435344e29 (context), fps-employment-posting-sheet-pc124-fr/p-468099ae48adba3c5ff7690e (context), fps-employment-posting-sheet-pc124-fr/p-8795f01178adfceef4543460 (cited), fps-employment-posting-sheet-pc124-fr/p-f9312d0f34d49e3d22f6016d (context), fps-employment-posting-sheet-pc124-nl/p-e81c238806e675d1f7dace39 (context), fps-employment-posting-sheet-pc124-nl/p-301c3bbbf3dc6d6510838935 (cited), fps-employment-posting-sheet-pc124-nl/p-e2e822c27d997031aa10b6de (context), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d8adf89176f884dcb1eed993 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c","kind":"reference","title":"PC 124 act of accession (CLA 123050 art. 8): during the 8-day observation period the worker or his representative may also send observations to the district head of the Social Law Inspection; the worker's name may not be communicated or divulged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"to the District Head of the Social Legislation Inspectorate of the place where the company is located."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"The worker’s name may not be communicated or divulged."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-8795f01178adfceef4543460","quote":"Pendant ce même délai de 8 jours, l'ouvrier ou son représentant peut également communiquer les"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-301c3bbbf3dc6d6510838935","quote":"Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Pendant ce même délai de 8 jours, l'ouvrier ou son"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"représentant peut également communiquer les"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"observations au chef de district de l'Inspection des"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Le nom de l'ouvrier ne peut être ni communiqué, ni"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"de arbeider mag niet meegedeeld of ruchtbaar"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"Manual worker of a PC 124 firm using the act of accession, or the worker's representative.","evidenceIds":["e3","e5"]},"action":{"text":"May, during the same 8-day period, also communicate observations on the act of accession to the district head of the Social Law Inspection for the place where the firm is established. The worker's name may not be communicated or divulged.","evidenceIds":["e1","e3","e4","e5","e6","e7","e2","e8","e9"]},"timing":[{"text":"Within the 8 days from the handover of the copy of the act of accession.","evidenceIds":["e3","e5"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, arts. 7 to 11 and the annexed specimen forms) and the FPS Employment posting sheets for joint committee 124 (guidance, INSTRUCTION). The royal decree of 10 April 2015 declaring the CLA generally binding (cited by the sheet) is not archived and was not read.","Kind 'reference': the schema has no entitlement kind; the text grants the worker a possibility ('kan' / 'peut'), not a duty. The English sheet's 'shall' is a translation error (see the history of lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079); the deposited CLA reads 'peut' and 'kan'.","The sentence 'The worker's name may not be communicated or divulged' ('Le nom de l'ouvrier ne peut être ni communiqué, ni divulgué') is a confidentiality rule; it does not make the observation anonymous, and the text does not say who bears the duty. Recorded here as part of the rule, not as an obligation of the employer.","For Flie: the employer runs this procedure outside Flie; Flie must not collect or show who made observations to the inspectorate.","LR5 improvement 2026-12-11: split from the compound record lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079, where this worker entitlement was listed as a condition of the employer's obligation and the title said observations may go to the inspectorate 'anonymously'. Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found both wrong; the text is a confidentiality rule. The deposited CLA 123050 is now cited.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079","evidenceIds":["e5"],"note":"Atomic successor: the worker's possibility to write to the Social Law Inspection under CLA 123050 art. 8, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eea45eb7-203b-4829-be69-59c1fa108c52

- inputSha256: `2a6cd84871e1cbcff0c38ffa2c0119679dde95e75d657c6cef4eab27ddb4fefa`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-12-04-constructiv-information/p-719828eedf318678850d2b10 (context), pc124-cao-2014-12-04-constructiv-information/p-f9f9c844d5f6047bc41250f9 (cited), pc124-cao-2014-12-04-constructiv-information/p-49e3783bc0fd7a36fd0bd49f (cited), pc124-cao-2014-12-04-constructiv-information/p-11acb159fefcaa078e9b978a (context), pc124-cao-2014-12-04-constructiv-information/p-d06bdd954ff94ba353c9ddfd (cited), pc124-cao-2014-12-04-constructiv-information/p-ddb5190661feb992fb852c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eea45eb7-203b-4829-be69-59c1fa108c52","kind":"exception","title":"PC 124 Constructiv information duty (CAO 4 December 2014 arts. 2-3): no separate declaration to Constructiv; it takes the data from the RSZ declaration of works (art. 30bis § 7)","actor":{"text":"PC 124 companies executing works that must be declared to RSZ under art. 30bis § 7 of the Act of 27 June 1969 (declaration of works).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Need not send a specific declaration to navb-cnac Constructiv (the national safety and health action committee); Constructiv obtains the information from the RSZ declarations of works.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"Also applies where the duty to declare the works to RSZ lies with a company outside PC 124.","evidenceIds":["e7"]}],"limitations":["Research package rq-d85896140a2c2e50b840b8ce9c7cb252 (batch P1-039).","Source is the deposited PC 124 collective agreement of 4 December 2014 (125599/CO/124); a collective agreement, not legislation. The source title records a binding royal decree of 2 July 2015 that is not in the archived copy, so generally binding status was not verified from its text. Art. 5: in force 1 January 2014 (retroactive to before signature), indefinite duration, replaces the CAO of 13 October 2011; later changes not checked.","The declaration of works itself (who declares, thresholds, timing) is governed by art. 30bis § 7 and its royal decrees, not by this CAO; see the existing declaration-of-works propositions.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"Artikel 2. Het Nationaal Actiecomité voor Article 2. Le Comité National d'Action pour la"},{"id":"e2","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"werken die de in artikel 1 bedoelde ondernemingen exécutés par les entreprises visées à l'article 1 et"},{"id":"e3","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"worden in toepassing van artikel 30bis, §7 van de 30bis, §7 de la loi du 27 juin 1969 révisant I'arrêté-"},{"id":"e4","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"Artikel 3. De in artikel 1 bedoelde ondernemingen Article 3. Les entreprises visées à l'article 1 ne"},{"id":"e5","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"moeten voor de in artikel 2 bedoelde werken geen doivent pas adresser de déclaration spécifique au"},{"id":"e6","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"Navb-cnac Constructiv haalt de nodige inlichtingen Navb-cnac Constructiv obtient les informations"},{"id":"e7","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"eveneens voor de werken die de in artikel 1 valent également pour les travaux qu'exécutent les"},{"id":"e8","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6

- inputSha256: `ae8c897b59066d6a137334706090e66324a0bf79214424fadb8fcc3eb1b08ea0`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-12-04-constructiv-information/p-49e3783bc0fd7a36fd0bd49f (context), pc124-cao-2014-12-04-constructiv-information/p-11acb159fefcaa078e9b978a (cited), pc124-cao-2014-12-04-constructiv-information/p-d06bdd954ff94ba353c9ddfd (cited), pc124-cao-2014-12-04-constructiv-information/p-ddb5190661feb992fb852c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6","kind":"obligation","title":"PC 124 CAO 4 December 2014 art. 4 § 1: a PC 124 company that declares works to RSZ keeps a copy of the declaration accessible on site from start to end","actor":{"text":"PC 124 company that itself must declare the works to RSZ under art. 30bis § 7.","evidenceIds":["e1","e2"]},"action":{"text":"Makes a copy of the declaration of works available on the site at a place easily accessible to staff and other interested persons.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"From the start until the end of the works; the CAO applies from 1 January 2014 (art. 5).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-d85896140a2c2e50b840b8ce9c7cb252 (batch P1-039).","Source is the deposited PC 124 collective agreement of 4 December 2014 (125599/CO/124); a collective agreement, not legislation. The source title records a binding royal decree of 2 July 2015 that is not in the archived copy, so generally binding status was not verified from its text. Art. 5: in force 1 January 2014 (retroactive to before signature), indefinite duration, replaces the CAO of 13 October 2011; later changes not checked.","The CAO does not prescribe paper or electronic form of the copy; whether a digital display satisfies 'ter beschikking stellen' on site is unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"Artikel 4. § 1. Indien de in artikel 2 bedoelde Article 4. § 1. Si les travaux visés à l'article 2"},{"id":"e2","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"werken aan de RSZ moeten aangegeven worden doivent être déclarés à I'ONSS par une entreprise"},{"id":"e3","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"deze onderneming een kopie van de aangifte op disposition une copie de la déclaration à un endroit"},{"id":"e4","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"een voor het personeel en andere facilement accessible au personnel et aux autres"},{"id":"e5","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"op de bouwplaats ter beschikking stellen vanaf de fin des travaux."},{"id":"e6","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"ArtikelS. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de"},{"id":"e7","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc3e7770-1da7-412e-a45c-64d34b970251

- inputSha256: `fec878194baf0ae439d2c15293de6ff231b3590ced7edac8791d5bfed313c15f`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-12-04-constructiv-information/p-11acb159fefcaa078e9b978a (context), pc124-cao-2014-12-04-constructiv-information/p-d06bdd954ff94ba353c9ddfd (cited), pc124-cao-2014-12-04-constructiv-information/p-ddb5190661feb992fb852c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc3e7770-1da7-412e-a45c-64d34b970251","kind":"obligation","title":"PC 124 CAO 4 December 2014 art. 4 § 2: where a non-PC 124 company declares the works, the first PC 124 company on site receives and posts the copy","actor":{"text":"The PC 124 company named in a declaration of works filed by a company outside PC 124 and deemed to be the first PC 124 company to carry out activities on the site.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Receives a copy of the declaration and must make it available on the site at a place easily accessible to staff and other interested persons.","evidenceIds":["e3","e5","e6"]},"timing":[{"text":"From the start until the end of the works.","evidenceIds":["e6"]}],"limitations":["Research package rq-d85896140a2c2e50b840b8ce9c7cb252 (batch P1-039).","Source is the deposited PC 124 collective agreement of 4 December 2014 (125599/CO/124); a collective agreement, not legislation. The source title records a binding royal decree of 2 July 2015 that is not in the archived copy, so generally binding status was not verified from its text. Art. 5: in force 1 January 2014 (retroactive to before signature), indefinite duration, replaces the CAO of 13 October 2011; later changes not checked.","Who sends the copy (RSZ, Constructiv or the declaring company) and how 'deemed first company' is determined are not stated in the passage; unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"§ 2. Indien de in artikel 2 bedoelde werken aan de § 2. Si les travaux visés à l'article 2 doivent être"},{"id":"e2","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"RSZ moeten aangegeven worden door een déclarés à I'ONSS par une entreprise qui n'est pas"},{"id":"e3","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"onderneming niet bedoeld in artikel 1, ontvangt de visée à l'article 1, l'entreprise qui est reprise dans"},{"id":"e4","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"en die geacht wordt als eerste onderneming première entreprise visée à l'article 1 à effectuer"},{"id":"e5","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"onderneming die deze kopie ontvangt moet ze op la mettre à disposition à un endroit facilement"},{"id":"e6","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"aanvang tot het einde van de werken."},{"id":"e7","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d027672-41b9-46a9-bd9a-e68d07721508

- inputSha256: `07918295c62fde4625b177f1e2cd2f099661f5b607e82136aba2d2099abf1e88`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-02-14-stamps/p-fd6aae74a481e7fe38faf00b (cited), pc124-cao-2019-02-14-stamps/p-a566f78a4df8425b3790f178 (cited), pc124-cao-2019-02-14-stamps/p-b79ebf84e532b80336f139ee (context), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (context), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (cited), pc124-stamps-cao-binding-2019-06-23/p-f46e3b0039289c694e3cc7de (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (cited), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (context), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d027672-41b9-46a9-bd9a-e68d07721508","kind":"amendment","title":"PC 124 stamps amending CAO of 14 February 2019 (151099/CO/124): registry erratum corrects art. 2 (French fourth and Dutch fifth paragraphs); CAO declared generally binding by royal decree of 23 June 2019","actor":{"text":"Employers and workers within the scope of the PC 124 fidelity and bad-weather stamps CAO of 12 September 2013, in particular foreign employers posting workers to Belgium.","evidenceIds":["e7","e8","e10","e9"]},"action":{"text":"Art. 2 of the 2019 CAO (replacing art. 1 § 2 of the 2013 stamps CAO) must be read as corrected by the registry erratum: the French fourth paragraph (a scheme comparable to fidelity stamps obliges the employer, under its home-country rules, to pay a premium on top of normal wages) and the Dutch fifth paragraph (bad-weather stamp contributions do not apply to foreign employers and their temporarily posted workers, who remain bound by the Belgian statutory guaranteed daily wage on bad-weather interruptions) are replaced by the corrected wording.","evidenceIds":["e1","e2","e3","e4","e5","e9"]},"timing":[{"text":"Agreement registered 22 March 2019; declared generally binding by royal decree of 23 June 2019, which annexes the agreement.","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-38a404d93d62da4f2b3ca7e81434bffb (batch P1-039).","Source is the deposited PC 124 collective agreement of 14 February 2019 (151099/CO/124) with the registry's erratum. It was declared generally binding by royal decree of 23 June 2019 (archived as pc124-stamps-cao-binding-2019-06-23, Belgian Official Gazette table of contents of 11 July 2019), which reproduces the agreement. Art. 4 (context): in force 1 January 2019, same duration and termination as the CAO of 12 September 2013 it amends (indefinite). Later amendments of the 2013 stamps CAO after 2019 were not searched.","The substance of the posted-worker rules (stamps as conditions to respect, the EU-employer fidelity exemption, the bad-weather exclusion and the Limosa registration) is already covered by proposition lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c; that proposition now also records the royal decree of 23 June 2019 as read, so what this proposition adds is the registry erratum to art. 2; the generally binding status is recorded in both records. The Dutch text annexed to the royal decree (archived Dutch Gazette page) carries the corrected Dutch fifth paragraph ending in 'te respecteren'; the French Gazette text is not archived, so whether it carries the corrected French fourth paragraph ('prime de Noël') was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Initial review (Opus, Fable): the scope of the 2019 agreement (employers and workers of the construction joint committee) is art. 1 of the agreement (evidence e10); the focus on foreign employers comes from art. 2 (evidence e9). The Dutch annex of the royal decree of 23 June 2019 was read and carries the corrected fifth paragraph; the uncorrected deposited Dutch fifth paragraph was not compared, so what exactly the erratum changed in the Dutch text is not stated here."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-fd6aae74a481e7fe38faf00b","quote":"Correction du texte français : Verbetering van de Franstalige tekst:"},{"id":"e2","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-fd6aae74a481e7fe38faf00b","quote":"L'article 2, quatrième alinéa doit être corrigé Artikel 2, vierde alinea moet als volgt"},{"id":"e3","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-fd6aae74a481e7fe38faf00b","quote":"son pays, de payer en plus du salaire normal, vigueur dans son pays, de payer en plus du"},{"id":"e4","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-a566f78a4df8425b3790f178","quote":"L' article 2, cinquième alinéa doit être corrige Artikel 2, vijfde alinea moet als volgt"},{"id":"e5","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-a566f78a4df8425b3790f178","quote":"weerverletzegels zijn niet van toepassing op de weerverletzegels zijn niet van toepassing"},{"id":"e6","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-a566f78a4df8425b3790f178","quote":"Regist.-Enregistr.: 22/03/2019"},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-c2837441aa5b614180ada3f4","quote":"Artikel 1. Algemeen verbindend wordt verklaard"},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-c2837441aa5b614180ada3f4","quote":"tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-3394423aebe19728bd0da889","quote":"Artikel 1. Deze CAO is van toepassing op de"},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e11","e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of the agreement, Art. 1, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-110377b1-8485-4e3d-a7bd-856be708a419

- inputSha256: `628eaddcce2f63fd068cc5c6008bf6c2dbbe8fc5aa46401a85f57c96a8686024`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (cited), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (cited), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (cited), pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-110377b1-8485-4e3d-a7bd-856be708a419","kind":"financial","title":"PC 124 travel CAO 2019 art. 5 §§ 1-3: mobility allowance due for all kilometres when the daily distance is at least 10 km; 2019 per-km base amounts","actor":{"text":"PC 124 blue-collar worker travelling between home and work (or pick-up point).","evidenceIds":["e1"]},"action":{"text":"Receives a mobility allowance for all actually travelled kilometres when the actual total daily distance is at least 10 km.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"A worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance (art. 6).","evidenceIds":["e7","e8"]},{"text":"The § 3 base amounts do not apply where § 4 (worker travelling alone to the site in a company vehicle at the employer's request, no collective transport possible) or § 5 (worker driving staff outside working hours) sets a different amount.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"2019 text: train travellers EUR 0.0870 per km on the train card (§ 2); other means: base amount per km (return) by daily distance band, from EUR 0.0619 (0-59 km) to EUR 0.0868 (260 km and more), multiplied by total kilometres (§ 3).","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Only the 260 km row of the § 3 table (p-614438400750d4ea88618e54) and § 1 were assigned; §§ 2-3 were read as context. The amounts are the 2019 values. The amending agreements of 26 June 2023 (which replaced the § 4 table) and 5 February 2026 do not amend art. 5 §§ 1-3, and a signatory union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) applies the same § 3 rates (1 km EUR 0.0619; 60 km EUR 4.0560; 260 km EUR 22.5680). The § 2 train rate was not cross-checked against scale A, and indexation by any other text was not checked.","LR5 improvement 2026-12-11: the stale limitation narrowed: art. 5 §§ 1-3 are unchanged by the 2023 and 2026 amending agreements and the 2026 scale B applies the same § 3 rates.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus."},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-43f9ce0dcb244d3b48eab490","quote":"mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"o tot 59 km € 0,0619 o à 59 km € 0,0619"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-614438400750d4ea88618e54","quote":"260 km en meer € 0,0868 260 km et plus € 0,0868"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-264f6e03578ba20b36661db6","quote":"§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778

- inputSha256: `bc1954d5301c4a0883382299b455fa3af140310bc76973b3120a55c1b40afbf7`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (cited), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778","kind":"financial","title":"PC 124 travel CAO 2019 art. 5 §§ 5-6: corrected mobility allowance for workers driving colleagues outside working hours (EUR 0.1579 from 1 May 2020); two drivers above 2 hours","actor":{"text":"PC 124 worker who drives staff to and from the workplace outside working hours in a vehicle provided by the employer.","evidenceIds":["e1","e2"]},"action":{"text":"Is entitled, as a flat-rate compensation, to a corrected mobility allowance per kilometre actually travelled from the first kilometre, for the whole trip including the part driven alone; existing at least equivalent allowances remain. Separately, § 5 requires two drivers when the travel time per trip exceeds 2 hours; this is a staffing requirement, not a prerequisite of the allowance.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"A driver who carries no staff and does not meet the § 4 conditions (lone company-vehicle travel at the employer's request without possible collective transport) receives the passenger allowance of § 3.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"EUR 0.1579 per km in the 2019 text. Under art. 12 § 4 it took effect when the RSZ ceiling was raised to EUR 0.1579 by the royal decree of 26 March 2020, in force 1 May 2020; from 1 December 2019 to 30 April 2020 EUR 0.1316 applied (lk-4c0758e1).","evidenceIds":["e3","e9","e10"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","The deferred effect of art. 12 § 4 ended on 1 May 2020 (see quantities). The amending agreements of 26 June 2023 and 5 February 2026 do not amend art. 5 §§ 5-6 (they replace the § 4 table, art. 6 and art. 10, first paragraph, and complete art. 1). A signatory union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) still shows EUR 0.1579 per km for the driver of staff; indexation by any other text was not checked.","LR5 improvement 2026-12-11: the two-driver rule moved from conditions to the action as a separate staffing requirement of § 5; the deferred start settled at 1 May 2020 (royal decree of 26 March 2020) and the stale limitation replaced.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"zijn blijven van kracht. d'application."},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4a910bceff0f4254eb4fbd28","quote":"§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4a910bceff0f4254eb4fbd28","quote":"passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3."},{"id":"e9","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e10","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e11","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e11","e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-15dbf51a-9b06-43b8-809e-5c39be5b0916

- inputSha256: `f393bf86995540a87766815b3a8169d1c05b03a0275b39b1f0b9a8a4a3a13eed`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (context), fps-employment-posting-sheet-pc124-en/p-b32d54becb6ec94b15037052 (cited), fps-employment-posting-sheet-pc124-en/p-534c6f8dde347c1aa9361eed (cited), fps-employment-posting-sheet-pc124-fr/p-1717f8aa7ed5e577ebda13dd (context), fps-employment-posting-sheet-pc124-fr/p-5d0869da185ecb95fbb67f2c (cited), fps-employment-posting-sheet-pc124-fr/p-fd9ff3f7b8a7be2851dc4f47 (cited), fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (cited), fps-employment-posting-sheet-pc124-fr/p-4819fc22911347f3652fb298 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (cited), fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916","kind":"financial","title":"PC 124 mobility allowance (travel CLA 156421 art. 5 §§ 1-3): due for all kilometres if the actual daily total is at least 10 km; EUR 0.0870 per train-map km for train users; per-km table by daily distance for other means (EUR 0.0619 to 0.0868), from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b32d54becb6ec94b15037052","quote":"§1. Provided that the actual total distance travelled per day is at least 10 km, the mobility"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5d0869da185ecb95fbb67f2c","quote":"Art. 5. § 1er. Pour autant que la distance totale réelle parcourue par jour est d'au moins 10 kilomètres,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-534c6f8dde347c1aa9361eed","quote":"0.0870 multiplied by the number of kilometres mentioned on the train map or on the SNCB website."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-fd9ff3f7b8a7be2851dc4f47","quote":"égal à 0,0870 EUR multiplié par le nombre de kilomètres mentionné sur la carte-train ou sur le site web"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5329d98c176b1761ba1f84a","quote":"0 -59 km 0.0619 EUR"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5329d98c176b1761ba1f84a","quote":"260 km and + 0.0868 EUR"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"0 tot 59 km 0,0619 EUR"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"260 km en meer 0,0868 EUR"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the"},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"\"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e18","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf."}],"actor":{"text":"Employer of PC 124 manual workers travelling between home and work.","evidenceIds":["e1","e2","e17"]},"action":{"text":"Must pay the mobility allowance for all kilometres actually travelled provided the actual total daily distance is at least 10 km.","evidenceIds":["e1","e2","e17"]},"conditions":[{"text":"The mobility allowance is also due when the worker travels in a vehicle the employer provides; in that case it is due over the whole journey (art. 2 § 2 of the 2019 agreement).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Workers who at the employer's request travel alone to the site in a commercial vehicle and for whom collective transport is not possible (art. 5 § 4) get a separate, higher table instead of the § 3 table; recorded in lk-856f12eb-9588-4e49-8f52-cd65598edd15.","evidenceIds":["e13"]},{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle (art. 5 § 5, derogating from §§ 3 and 4) gets a corrected mobility allowance per kilometre from the first kilometre instead; its amount and effective date are recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 and lk-4c0758e1-a6d5-407f-b86e-24cff272902b.","evidenceIds":["e14"]},{"text":"A driver who carries no staff and does not meet the § 4 conditions receives the 'passenger' allowance of § 3 (art. 5 § 6).","evidenceIds":["e15"]},{"text":"A worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 (art. 6 as replaced by the agreement of 26 June 2023, made binding by royal decree of 1 September 2024); the bicycle amount is recorded in lk-1983b488-67dc-458e-af80-61a4e74a59df.","evidenceIds":["e16"]}],"timing":[{"text":"The train rate (EUR 0.0870) and the § 3 table (EUR 0.0619-0.0868) come from the agreement of 30 September 2019 (156421/CO/124), in force 1 December 2019 and made binding by royal decree of 6 September 2020.","evidenceIds":["e10","e8","e9","e5"]}],"quantities":[{"text":"Train: EUR 0.0870 x train-map kilometres per day.","evidenceIds":["e3","e4","e5"]},{"text":"Other means: per-km basic amount by total daily round-trip distance, from EUR 0.0619 (0-59 km) to EUR 0.0868 (260 km and more), multiplied by all kilometres.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Split successor of lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d (LR5 improvement 2026-12-11, package lp-59074c0295acc0f843683f16), keeping its art. 5 §§ 1-3 and art. 2 § 2 claims and their evidence; the binding text of art. 5 § 1 (royal decree of 6 September 2020, p-64c733c503a868bb4f127292) is added.","Sources: the binding text of the travel agreement of 30 September 2019 (royal decree of 6 September 2020) and the FPS Employment posting information sheet for joint committee 124 (EN and FR, latest modification 13/10/2026; official guidance, not law).","The same art. 5 §§ 1-3 rule is also recorded from the deposited agreement in lk-110377b1-8485-4e3d-a7bd-856be708a419; the two records are duplicate candidates for a later merge, which this package cannot make because that record is outside it.","The agreement of 5 February 2026 (198496, binding force requested, not a binding instrument in the archive) amends arts. 1, 6 and 10 per the posting sheet, not art. 5; its values are not the default. Amounts may be replaced by later agreements; check the current text.","Current applicability is unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d","evidenceIds":["e1","e8"],"note":"Atomic successor: art. 5 §§ 1-3 (10 km threshold, train rate, § 3 table) and the art. 2 § 2 employer-vehicle condition of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e18","e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4, Art. 5, Art. 12, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-856f12eb-9588-4e49-8f52-cd65598edd15

- inputSha256: `b8535789b437fb1f2b507a49d9b44e285e9d914d65f85c7021109c0b5fedf8b8`
- dependencyDigests: `{"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916": "f393bf86995540a87766815b3a8169d1c05b03a0275b39b1f0b9a8a4a3a13eed"}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (context), fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (context), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-856f12eb-9588-4e49-8f52-cd65598edd15","kind":"financial","title":"PC 124 mobility allowance for workers who at the employer's request travel alone to the site in a commercial vehicle without possible collective transport (travel CLA 156421 art. 5 § 4): EUR 0.0650 to 0.0911 per km from 1 December 2019, EUR 0.1000 to 0.1261 per km from 1 September 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"request of the employer, travel to the place of work alone in a commercial vehicle and for whom"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"0 - 59 km 0.1000EUR"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"260 km and + 0.1261 EUR"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"260 km en meer 0,0911 EUR"},{"id":"e6","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"260 km en meer/et plus 0,1261 EUR"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :"},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"0 tot 59 km 0,0650 EUR"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e14","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf."}],"actor":{"text":"Employer of a PC 124 manual worker who, at the employer's request, travels alone to the site in a commercial vehicle and for whom collective transport is not possible.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Must pay the mobility allowance using the § 4 table of basic amounts instead of the § 3 table, multiplied by the kilometres actually travelled.","evidenceIds":["e1","e2","e11"]},"conditions":[{"text":"As for all mobility allowances, it is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5 § 1).","evidenceIds":["e13"]}],"exceptions":[{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle gets the corrected staff-driver allowance of art. 5 § 5 instead (derogating from §§ 3 and 4); recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e10"]}],"timing":[{"text":"From 1 December 2019 to 31 August 2023 the binding § 4 table of the agreement of 30 September 2019 (156421/CO/124, made binding by royal decree of 6 September 2020) applied; from 1 September 2023 the table replaced by the agreement of 26 June 2023 (181686/CO/124, arts. 3 and 6, made binding by royal decree of 1 September 2024) applies.","evidenceIds":["e6","e5","e7","e9","e12"]}],"quantities":[{"text":"From 1 December 2019 to 31 August 2023: EUR 0.0650 (0-59 km) to EUR 0.0911 (260 km and more) per km.","evidenceIds":["e5","e12"]},{"text":"From 1 September 2023: EUR 0.1000 (0-59 km) to EUR 0.1261 (260 km and more) per km.","evidenceIds":["e3","e4","e7","e8"]}],"limitations":["Split successor of lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d (LR5 improvement 2026-12-11, package lp-59074c0295acc0f843683f16), keeping its art. 5 § 4 claims and evidence; the 2019 binding table's first band and the § 4 and § 1 binding wording (p-e44829585be2fbef060941d4, p-64c733c503a868bb4f127292) are added. Only the end bands are quoted; the intermediate bands are in the cited passages.","Sources: the binding texts of the travel agreement of 30 September 2019 (royal decree of 6 September 2020) and of the amending agreement of 26 June 2023 (royal decree of 1 September 2024), and the FPS Employment posting information sheet for joint committee 124 (EN, latest modification 13/10/2026; official guidance, not law).","The 2023 table is also recorded from the deposited 2023 agreement in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b; the two records are duplicate candidates for the period from 1 September 2023, which this package cannot merge because that record is outside it.","Current applicability is unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d","evidenceIds":["e1","e7"],"note":"Atomic successor: the art. 5 § 4 commercial-vehicle table of the compound original, with both periods."},{"type":"EXCEPTION_TO","target":"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916","evidenceIds":["e11"],"note":"Art. 5 § 4 sets its table 'in afwijking op § 3', replacing the § 3 table recorded in the target for these workers."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e14","e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3, Art. 6, Art. 5, Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b1355821-143f-4629-9d53-10aeaf1b8eb7

- inputSha256: `c5ecb3b43a9ea25f56fbc3c51521d483e1ea744c3c97cc5767b7859a6dc15abf`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-a136d7fea7a45ddb4588105c (context), presence-registration-act-2013-12-08/p-aa38bac53d8adf9100f616be (cited), presence-registration-act-2013-12-08/p-8254dc035bf2edfce7a8f664 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1355821-143f-4629-9d53-10aeaf1b8eb7","kind":"threshold","title":"Act of 8 December 2013 empowers the King to limit art. 30bis §§ 7 and 8 (declaration of works) to works above an amount without subcontractor or with one subcontractor, except prior-notice works","actor":{"text":"The King (by royal decree).","evidenceIds":["e1"]},"action":{"text":"May limit §§ 7 and 8 to works whose total amount exceeds an amount He sets where no subcontractor is used, and likewise where a single subcontractor is used; may set conditions for reducing or waiving the sum due under § 8.","evidenceIds":["e1","e2","e3","e5"]},"exceptions":[{"text":"The limitations do not apply to the § 1, 1°, b) works that require a prior notice under the Welfare Act.","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","The amounts are not in this source. Cross-check 2026-12-08: royal-decree-2007-12-27 art. 31 (passage p-2846003fe10ab52a8ea7e457, consolidated PDF dated 18 February 2026; as amended by the royal decree of 21 December 2013, in force 1 January 2014) exempts from § 7 contractors without a subcontractor for works below EUR 30,000 excluding VAT and contractors with a single subcontractor for works below EUR 5,000 excluding VAT. The version of § 9 adding that the limitation does not apply to cleaning and/or maintenance (Programme Act of 26 December 2022, art. 49) is shown as future law (passage p-af1069c8c6ad47cdba6ebd46) annotated 'Inwerkingtreding: onbepaald' (passage p-2cb6eaeb3ed75a7ea7fd01ac); the in-force version does not contain it. (archived consolidated social-security-act-1969 art. 30bis § 9 (passages p-d256381376ae461ceb970f84 and p-424476065e5497d5fae724d0, Justel text updated to 2 July 2026)). Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-85f26ca7ca897d3fea272a0f) states the exemption from 1 January 2014 (no subcontractor and a total below EUR 30,000 excluding VAT, or a single subcontractor and a total below EUR 5,000), as in royal-decree-2007-12-27 art. 31 (passage p-2846003fe10ab52a8ea7e457). It adds, as RSZ practice, that thresholds are computed per contract (the total contract amount for a fixed-term contract, the estimated annual invoicing for an open-ended one; examples in passage p-c1c796e0317a5ad8f77d655e) and that a contractor who stops meeting an exemption condition during the works must inform RSZ immediately and declare the works; these rules were not traced to an archived law text. The FAQ does not address works requiring a prior notice. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"De Koning kan de toepassing van de"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer."},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op"},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996."},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge"},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 2 tot 5 treden in werking op 1 januari 2014"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8

- inputSha256: `2aeb25073b8008d7f107ecf3111950077b215cfa7dcdf7aa298db3ff776f6a47`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","kind":"definition","title":"Scope of the presence registration regime for cleaning and/or maintenance activities (Programme Act 26 December 2022, articles 22-23)","actor":{"text":"Employees and assimilated persons (including posted workers, posted self-employed, trainees, apprentices and self-employed persons and their helpers) working for employers who act as contractor or subcontractor for cleaning and/or maintenance activities, those employers, and contractors and subcontractors.","evidenceIds":["e6","e7","e8"]},"action":{"text":"Chapter applies to these persons at every workplace (immovable property) where cleaning and/or maintenance activities are carried out; a cleaning and/or maintenance activity is one within the meaning of the 1971 joint-committee royal decree that is also work on immovable property under article 19 section 2 of the VAT Code and subject to the article 30bis section 7 declaration, regardless of the joint committee of the performing undertaking.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"'Contractor' includes anyone undertaking for a price to carry out or have carried out cleaning/maintenance activities for a principal, the contractor in article 30bis section 7 fifth paragraph a) and b) of the Law of 27 June 1969, and each subcontractor towards later subcontractors; 'subcontractor' covers any level of the chain including making workers available.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Persons providing services to obtain the remuneration under article 90, first paragraph, 1 bis of the Income Tax Code 1992 are excluded from the persons assimilated to employees.","evidenceIds":["e9"]}],"timing":[{"text":"The definition of cleaning and/or maintenance activity in article 22, 2 was replaced by the Law of 5 November 2023 (article 17), in force 3 December 2023 according to the archived annotation.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","The definition depends on external instruments not resolved here: article 1 section 1 fifth paragraph of the royal decree of 9 February 1971 (joint committees), article 19 section 2 2 third paragraph of the VAT Code and article 30bis section 7 of the Law of 27 June 1969 and its implementing decree listing activities. Whether a given construction company's work falls under this regime or under the Wellbeing Act construction regime must be checked against those texts.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Cross-check 2026-12-08: the royal decree of 9 February 1971 is archived as joint-committees-royal-decree-1971-02-09 (art. 1, cleaning joint committee, e.g. passage p-e8ae0cc866ad5ae87b0a1f9c; the fifth paragraph cited by art. 22 was not read in detail); art. 30bis § 7 of the Act of 27 June 1969 is archived in social-security-act-1969 (passage p-d256381376ae461ceb970f84); art. 19 § 2 of the VAT Code is not archived (only VAT Code arts. 48, 49, 53 and 60 are registered).","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) limits the cleaning registration to activities intended to clean immovable property for a third party whose total amount excluding VAT reaches EUR 30,000 without a subcontractor or EUR 5,000 with one subcontractor, with no threshold for two or more, and says registration is therefore mandatory when a chain declaration is required in the declaration of works; this fits art. 22, 2°, which requires the activity to be subject to a declaration under art. 30bis § 7, read with royal-decree-2007-12-27 art. 31 (passage p-2846003fe10ab52a8ea7e457). Its scope table (passages p-fe9d97a5a9be092557970fc6 and p-1121e86ae98c5c6c83ab8281) lists cleaning before or after renovation works, conventional cleaning of professional buildings and common areas, cleaning for private persons (not service vouchers), window cleaning and some sewer and drain work as in scope, and service-voucher cleaning, cleaning own premises with own staff, pipe inspection, snow clearing and emptying fuel tanks as out of scope. RSZ's classification is guidance and does not replace the definitions of art. 22. Current force not certified.","Difference (unresolved, Fable review 2026-12-08): two archived law texts point to different paragraphs of art. 1, § 1 of the royal decree of 9 February 1971 for the cleaning notion: programme-act-2022-12-26 art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) says 'artikel 1, § 1, vijfde lid', and social-security-act-1969 art. 30bis § 7, fifth paragraph, b) (passage p-d256381376ae461ceb970f84, as amended by the Act of 15 May 2024) says 'artikel 1, § 1, zesde lid'. Which paragraph is meant, and whether both refer to the same activities, is not settled by the archived texts.","Cross-check 2026-12-09 (round M): joint-committees-royal-decree-1971-02-09 art. 1, § 1 (passages p-10435762d4155c792932ce97, p-e8ae0cc866ad5ae87b0a1f9c and p-22cbb9da7165a6ebeec5af82, Justel consolidated text) has now been read for the 'vijfde lid' and 'zesde lid' references. The text does not number its paragraphs, and the cleaning committee entry itself runs over several paragraphs. § 1 opens with an introductory sentence (inserted by a later amendment) and then lists the committees; counting each committee entry as one paragraph, the cleaning committee is the fifth, after the quarrying, iron, non-ferrous metals and ceramics committees, which fits the Justel note that the royal decree of 10 February 2010 repeals 'lid 6' (the committee for 'gewoon pottengoed in potaarde', listed directly after the cleaning entry) and the '[Lid 7 opgeheven]' placeholder after it. Counting the introductory sentence as a paragraph would make the cleaning entry the sixth. Both references therefore appear to point at the same and only cleaning committee entry of § 1, but which counting each legislator used is not stated in the archived texts; the divergence about the paragraph number noted above stays open for a human reviewer. Current force not certified.","Cross-check 2026-12-09 (precision after the second Fable review): in the round M line above, 'inserted by a later amendment' is not shown by the text; the opening sentence of § 1 is only bracketed as changed by the royal decree of 22 November 2022, art. 1, in force 1 January 2023 (Justel annotation 10 of joint-committees-royal-decree-1971-02-09, passage p-10435762d4155c792932ce97), and both referring provisions are later than that date, so it does not explain the difference. The Justel note in passage p-e8ae0cc866ad5ae87b0a1f9c also says § 1 was amended by a royal decree of 20 September 2009 'waarvan Justel geen kennis heeft', so the consolidated order of paragraphs is not certain. The paragraph number stays open for a human reviewer with the Gazette texts. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 22, Art. 23. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32d255b2-eb78-4493-9f1a-b141ecd3166d

- inputSha256: `c289d7730a39b9f582e498888d2e9de9265c00992ebeeba6977f425e7bc52dd9`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "2aeb25073b8008d7f107ecf3111950077b215cfa7dcdf7aa298db3ff776f6a47"}`
- passages: programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (cited), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context), programme-act-2022-12-26/p-62be14c5f6fd6727c6ce4bb3 (context), programme-act-2022-12-26/p-3763d4943f490eacf25d3347 (cited), programme-act-2022-12-26/p-a6f1cf9efffaf50b8edbdd93 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32d255b2-eb78-4493-9f1a-b141ecd3166d","kind":"obligation","title":"Presence and rest breaks of every natural person at a workplace where cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2° are carried out must be registered electronically","actor":{"text":"Contractors and subcontractors, and their appointees or agents, at a workplace where cleaning and/or maintenance activities as defined in article 22, 2° are carried out: Social Penal Code article 137/3, 1°, inserted by article 41, punishes them for an infringement of article 24. Article 24 itself is worded passively: the natural persons within the scope of article 23 are those whose presence and rest breaks are registered, and their own duty to register is article 38.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Presence and rest breaks are registered for every workplace either through the electronic presence registration system or through another automatic registration method offering equivalent guarantees, with proof that the start and end of activities are actually registered.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative. A workplace is any immovable property where such activities are carried out (article 22, 3°).","evidenceIds":["e7","e8","e9","e10"]},{"text":"The registration system comprises a government-managed database, a registration device (or system) that registers and transmits data to the database, and a registration means each natural person must use to prove identity.","evidenceIds":["e3"]},{"text":"The King determines by deliberated royal decree the equivalent guarantees that an alternative automatic registration method must at least meet.","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","The equivalent-guarantee requirements are left to royal decree. Cross-check 2026-12-08: they are set in cleaning-attendance-royal-decree-2024 chapter I (e.g. art. 2, passage p-5970ab0a19f991b3d6ce4724: secured applications with prior RSZ or BOSA identification). Flie must not present its own time records as an equivalent registration method without RSZ acceptance and an official contract.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says that since 1 September 2024 the IN is registered when the person starts the work and the OUT at the end of the activity, and that rest breaks must also be registered, citing programme-act-2022-12-26 title 4, chapter 1 (passage p-bf2d5860fa9e4739d2bb0668). This matches the archived chapter and settles nothing beyond it. Current force not certified.","LR5 improvement 2026-12-10: the actor was each natural person within the scope of article 23; it is now the contractors and subcontractors (and their appointees or agents), because article 24 section 1 is passive ('worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd') and Social Penal Code article 137/3, 1° (inserted by article 41, passage p-3763d4943f490eacf25d3347) punishes them for breaching article 24, while the natural person's own registration duty is article 38 (passage p-5b3e6ec1dcce75a07c447afe), sanctioned separately under article 137/4.","LR5 improvement 2026-12-10: for natural persons within article 23, 2° and 3°, article 38 second paragraph (passage p-5b3e6ec1dcce75a07c447afe, as replaced by the Act of 16 March 2026, Justel annotation in force 11 April 2026) requires registration of arrival at and departure from the workplace ('zijn aankomst op en vertrek van de arbeidsplaats'), not of start, end and rest breaks; how this reads with the article 24 wording on presence and rest breaks of every natural person is not stated in the archived texts.","LR5 improvement 2026-12-15: the title, actor and a new first condition now limit the record to cleaning and/or maintenance activities as defined in article 22, 2° (passage p-c5fc14d2c5c093cce4712085, as replaced by the Act of 5 November 2023, in force 3 December 2023) and the workplace of article 22, 3°, with a DEPENDS_ON edge to the scope record; the plain words 'maintenance workplace' were broader than the defined term.","Negative scenario (LR5 improvement 2026-12-15): a construction company repairing or maintaining a building, or a field-service company servicing heating, electrical or lift installations, is not within this regime by the word 'maintenance' alone; it is within it only if the activity meets all three elements of article 22, 2°. Whether a given activity falls within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 depends on that decree, which this record does not analyse; where it is unknown, applicability is unknown, not excluded."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 24"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"relationships":[{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e7","e10"],"note":"Art. 22, 2° and 3° and art. 23 set the persons, activities and workplaces of the chapter; that scope, including the cumulative definition of a cleaning and/or maintenance activity, is recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 24, Art. 41, Art. 38, Art. 22. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc89900f-73c2-4a9a-aa86-b35699005c90

- inputSha256: `4cb5cee11148a39001681989f4534766baa5018c67775bfdc2d67a6d5d8756ba`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-6c7148898fa1096b613572df (cited), programme-act-2022-12-26/p-800d66ec6630d5f01c97a0a1 (cited), programme-act-2022-12-26/p-5e3d089523667a473a77568f (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc89900f-73c2-4a9a-aa86-b35699005c90","kind":"obligation","title":"Data elements the cleaning/maintenance presence registration must show","actor":{"text":"The electronic registration system and any equivalent automatic registration method under article 24.","evidenceIds":["e1"]},"action":{"text":"Show: identification of the natural person; address or geographic description of the workplace; the capacity in which the person is present; employer identification for employees; for self-employed persons, identification of the person on whose behalf work is done; and the time of arrival, departure and rest breaks.","evidenceIds":["e1","e8","e2","e9","e10","e3"]},"conditions":[{"text":"The data are social data of a personal nature within the meaning of the Crossroads Bank for Social Security Act and are transmitted to a database kept by the National Social Security Office (RSZ/ONSS).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The King may determine which data need not be registered when already electronically available to the government.","evidenceIds":["e6"]}],"timing":[{"text":"Detailed rules for transmission, in particular the time of transmission, are left to royal decree.","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Transmission timing and the exact field list are set by implementing royal decree. Cross-check 2026-12-08: cleaning-attendance-royal-decree-2024 art. 6 (passage p-a4a229587f45bd0443c55ec9) requires transmission and a positive receipt when the person enters the workplace, and arts. 9 and 10 (passages p-55e01744a8f9f2e5db68f3ca, p-d766a665bd65894d18c75b62) list the communicated keys and derived data. No official payload or schema can be derived from these texts.","The two 'conditions' (classification of the data as social personal data and transmission to an RSZ database) are legal characterisations and a consequence of registration, not prerequisites of the duty to show the data. The duty-bearer for registering is not named in this article: the system and method 'geven ... weer' the data."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"zijn sociale gegevens van persoonlijke aard"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-800d66ec6630d5f01c97a0a1","quote":"De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de Rijksdienst voor Sociale Zekerheid."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 25, Art. 26. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f

- inputSha256: `7ce7e7efaf74c5ee5ddd50b02ac4f356360cf647b5057b9af8ef31885ae4fd8f`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-800d66ec6630d5f01c97a0a1 (context), programme-act-2022-12-26/p-5e3d089523667a473a77568f (cited), programme-act-2022-12-26/p-36a8443e6251bdc6c9a52069 (cited), programme-act-2022-12-26/p-f3cbc17791b078651095c489 (cited), programme-act-2022-12-26/p-9ba36c733b0f14bc12229e21 (cited), programme-act-2022-12-26/p-b16239fa7e5b7dacb5f8046a (context), programme-act-2022-12-26/p-df98e0635a0002978e29035e (context), programme-act-2022-12-26/p-f456e99a9c83b409c09799f6 (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f","kind":"reference","title":"Purposes, controllers, retention and transparency for cleaning/maintenance presence registration data","actor":{"text":"The National Social Security Office (RSZ) and the FPS Employment, Labour and Social Dialogue as controllers of the presence registration data.","evidenceIds":["e1"]},"action":{"text":"Process the data to improve the safety of natural persons, combat undeclared work and social fraud and reduce contractors' administrative burden on reporting working hours; they may further process them for their other statutory enforcement and collection tasks; the King may regulate how they inform data subjects.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Natural persons can consult and correct their own data, and contractors those of their own employees on the workplace where they themselves work, under conditions set by royal decree.","evidenceIds":["e4"]}],"timing":[{"text":"Personal data are kept no longer than necessary, at most one year after the limitation of all claims within the controllers' competence and, where relevant, full payment of related amounts.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","These provisions govern the government database, not an employer's or Flie's own retention; they do not set a retention period for a company's internal time records.","Note (Fable review 2026-12-08): two retention rules for the same RSZ cleaning database are archived without a cross-reference between them: cleaning-attendance-royal-decree-2024 art. 8 (passage p-95932d6cf94cbe1ff6d35a8d) 'minstens 3 jaar en hoogstens 11 jaar in geval van fraude', and programme-act-2022-12-26 art. 28 (passage p-36a8443e6251bdc6c9a52069) 'een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen' within the controllers' competence. How they combine is not settled by the archived texts. Both concern the government database only."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-5e3d089523667a473a77568f","quote":"heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de administratieve lasten voor aannemers en onderaannemers in verband met de bekendmaking van de arbeidsuren te verlichten."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-5e3d089523667a473a77568f","quote":"de in toepassing van deze wet verwerkte gegevens verder verwerken om hun andere wettelijke bevoegdheden uit te oefenen"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-9ba36c733b0f14bc12229e21","quote":"zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-f3cbc17791b078651095c489","quote":"elke aannemer voor zijn eigen werknemers die optreden op de arbeidsplaats waar hij zelf tewerkgesteld is om onderhouds- en/of reinigingsactiviteiten uit te oefenen."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-36a8443e6251bdc6c9a52069","quote":"met een maximale bewaartermijn die ��n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 32, Art. 31, Art. 28. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887

- inputSha256: `1e2c4f083f4fd64f75a6664d7988e30e50927a409f72f38150991daab5291afd`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-b16239fa7e5b7dacb5f8046a (context), programme-act-2022-12-26/p-6db135e4eb3f35149dec6fb9 (cited), programme-act-2022-12-26/p-07c15ba6bd7cd876368ff73a (cited), programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887","kind":"obligation","title":"Contractors and subcontractors must use and pass down the presence registration system and keep the device working","actor":{"text":"Every contractor engaged by an undertaking or public service for cleaning/maintenance activities (including one performing the work personally) and every subcontractor at any level.","evidenceIds":["e1","e2"]},"action":{"text":"Use the registration system; the contractor makes it available to its subcontractors and each subcontractor uses the system made available to it and passes it on to its own subcontractors (or applies an equivalent automatic method); the persons in article 34 are responsible for delivery, installation and proper operation of the registration device at the workplace.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"Contractor and subcontractors may agree mutually to apply another equivalent registration method under article 24 section 1 first paragraph 2.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) says the 'Check in and out at work' service is for now used for certain cleaning activities; passage p-f4204a25ab33f47b40264dd8 tells employers and contractors to make a registration system available to their subcontractors or agree an alternative registration method, to ensure their own data are correctly registered and sent, to give workers a compatible registration means and to inform staff, and passage p-1a5c618601d342f94901b74c says organisations using an agency worker must make the registration means available to that worker and/or fix the registration method by contract. This restates the duties of the archived programme-act-2022-12-26 chapter and settles nothing beyond them. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"Elke aannemer op wie een onderneming of een overheidsdienst een beroep doet voor onderhouds- en/of reinigingsactiviteiten is ertoe gehouden het registratiesysteem te gebruiken."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"Dit geldt ook voor de aannemer die zelf persoonlijk onderhouds- en/of reinigingsactiviteiten verricht."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"Elke onderaannemer op wie een aannemer bedoeld in het eerste lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-07c15ba6bd7cd876368ff73a","quote":"De in artikel 34 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"tenzij er onderling werd overeengekomen dat de aannemer en zijn eventuele onderaannemers een andere gelijkwaardige registratiewijze"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 34, Art. 35. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5

- inputSha256: `ef25d42fcea610f24a253750d678a2211ca3d0e5635fa1805ee6a18e003e06c5`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-07c15ba6bd7cd876368ff73a (context), programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (cited), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5","kind":"obligation","title":"Each contractor and subcontractor must ensure correct registration and real-time start/end and break registration by its people","actor":{"text":"Each contractor and each subcontractor in the cleaning/maintenance chain.","evidenceIds":["e1"]},"action":{"text":"Ensure that the article 25 data relating to its undertaking are actually and correctly registered and transmitted to the database; take measures so that its co-contractor (subcontractor) does likewise; and ensure that every natural person working on its behalf registers the start and end of activities and rest breaks.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Registration of start, end and rest breaks must occur at the moment the activities begin and end.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Measures under the second paragraph may be further determined by royal decree after Data Protection Authority advice. Cross-check 2026-12-08: no such decree was found in the archive; cleaning-attendance-royal-decree-2024 executes only arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph (title, passage p-dbf311161c031ea68e7eb3f6).","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says that since 1 September 2024 the IN is registered when the person starts the work and the OUT at the end of the activity, and that rest breaks must also be registered, citing programme-act-2022-12-26 title 4, chapter 1 (passage p-bf2d5860fa9e4739d2bb0668). This matches the archived chapter and settles nothing beyond it. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 36. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-posting-sheet-pc124-en p-60c430b8dc87572d80e72ae3 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. The other companies shall use the ad hoc accession form labelled "joint accession agreement".
```

### fps-employment-posting-sheet-pc124-en p-6db550060d42657aa20adf7f (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8.In the companies referred to in Article 7, paragraph 2, the employer shall hand each worker a
copy of the duly completed act of accession.
During 8 days from the presentation referred to in paragraph 1, the employer shall keep a register at
the disposal of the workers in which they can record their observations.
During this period of 8 days, the worker or his representative shall also communicate his observations
to the District Head of the Social Legislation Inspectorate of the place where the company is located.
The worker’s name may not be communicated or divulged.
After the period of 8 days specified in paragraph 2:
• the employer signs and dates the act of accession;
JC 124 31
Latest modification: 13/10/2026
• the employer sends this act of accession as well as the list referred to in the same paragraph
with comments to the Chairman of the Joint Committee for the construction industry.
The documents referred to in paragraph 1 shall be sent in duplicate, in which the copy shall be
certified by the employer certified with the original.
```

### fps-employment-posting-sheet-pc124-en p-5ae3f9f9a390be9435344e29 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9.§ 1. For the companies referred to in Article 7, paragraph 3, the employer shall provide a copy of
the duly completed joint accession agreement to the union delegation.
The joint accession agreement is signed by the employer and a representative of each of the unions
sitting on the Joint Committee for the construction industry and which are represented in the trade
union delegation of the company.
In the absence of a trade union delegation in the company, the agreement referred to in paragraph 1
shall be signed by the employer and a representative of at least two trade unions sitting on the Joint
Committee for construction, and which are most representative of the blue collar workers of the
company.
```

### fps-employment-posting-sheet-pc124-fr p-468099ae48adba3c5ff7690e (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. Les autres entreprises utilisent le formulaire d'adhésion ad hoc intitulé "convention collective
d'adhésion".
```

### fps-employment-posting-sheet-pc124-fr p-8795f01178adfceef4543460 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8. Pour les entreprises visées à l'article 7, paragraphe 2, l'employeur communique à chacun de ses
ouvriers une copie de l'acte d'adhésion dûment complété.
Pendant 8 jours à dater de la communication visée à l'alinéa 1, l'employeur tient à la disposition des
ouvriers un registre où ceux-ci peuvent consigner leurs observations.
Pendant ce même délai de 8 jours, l'ouvrier ou son représentant peut également communiquer les
observations au chef de district de l'Inspection des lois sociales du lieu d'établissement de 'entreprise.
Le nom de l'ouvrier ne peut être ni communiqué, ni divulgué.
Au terme du délai de 8 jours visé au paragraphe 2, l’employeur :
• signe et date l'acte d’adhésion ;
• communique cet acte d'adhésion ainsi que le registre d'observations, visé au même alinéa, au
Président de la Commission paritaire de la construction.
La communication des documents visés à l'alinéa 1 er se fait en double exemplaire, la copie étant
certifiée conforme à l'original par l'employeur.
```

### fps-employment-posting-sheet-pc124-fr p-f9312d0f34d49e3d22f6016d (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9. § 1er. Pour les entreprises visées à l'article 7, paragraphe 3, l'employeur remet à la délégation
syndicale une copie de la convention collective d'adhésion dûment complétée.
La convention collective d'adhésion est signée par l'employeur et par un représentant de chacune des
organisations syndicales siégeant au sein de la Commission paritaire de la construction et
représentées au sein de la délégation syndicale de l'entreprise.
A défaut de délégation syndicale dans l'entreprise, la convention visée à l'alinéa 1 er est signée par
l'employeur et par un représentant d'au moins deux organisations syndicales qui siègent au sein de la
CP 124 33
Dernière adaptation: 13/10/2026
Commission paritaire de la construction et qui sont les plus représentatives du personnel ouvrier de
l'entreprise.
```

### fps-employment-posting-sheet-pc124-nl p-e81c238806e675d1f7dace39 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift
"collectieve toetredingsovereenkomst".
```

### fps-employment-posting-sheet-pc124-nl p-301c3bbbf3dc6d6510838935 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8. In de ondernemingen bedoeld bij artikel 7, paragraaf 2, overhandigt de werkgever elke arbeider
een kopie van de behoorlijk ingevulde toetredingsakte.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde overhandiging, houdt de werkgever een register ter
beschikking van de arbeiders waarin ze hun opmerkingen kunnen optekenen.
Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn
opmerkingen meedelen aan het districtshoofd van de Inspectie der Sociale Wetten van de plaats waar
de onderneming gevestigd is. De naam van de arbeider mag niet meegedeeld of ruchtbaar gemaakt
worden.
Na afloop van de bij paragraaf 2 bedoelde termijn van 8 dagen:
• tekent en dagtekent de werkgever de toetredingsakte;
• stuurt de werkgever deze toetredingsakte evenals het bij hetzelfde lid bedoelde register met
opmerkingen naar de voorzitter van het Paritair Comité voor het bouwbedrijf.
De bij lid 1 bedoelde documenten worden in twee exemplaren verstuurd waarbij de kopie door de
werkgever voor eensluidend met het origineel is verklaard.
```

### fps-employment-posting-sheet-pc124-nl p-e2e822c27d997031aa10b6de (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9. § 1. Voor de ondernemingen bedoeld in artikel 7, paragraaf 3, bezorgt de werkgever een kopie
van de behoorlijk ingevulde collectieve toetredingsovereenkomst aan de vakbondsafvaardiging.
De collectieve toetredingsovereenkomst wordt getekend door de werkgever en een vertegenwoordiger
van elk van de vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die
vertegenwoordigd zijn in de vakbondsafvaardiging van de onderneming.
Bij ontstentenis van een vakbondsafvaardiging in de onderneming, wordt de bij lid 1 bedoelde
overeenkomst getekend door de werkgever en een vertegenwoordiger van minstens twee
vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die het meest
representatief zijn voor het arbeiderspersoneel van de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### pc124-cao-2014-06-12-working-time-organisation p-e531cf2d67ec3bc7c84428b0 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 8. In de ondernemingen bedoeld bij artikel Article 8. Pour les entreprises visées à l'article 7,
7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun
arbeider een kopie van de behoorlijk ingevulde de ses ouvriers une copie de l'acte d'adhésion
toetredingsakte. dûment complété.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde Pendant 8 jours à dater de la communication visée
overhandiging, houdt de werkgever een register ter à l'alinéa 1, l'employeur tient à la disposition des
beschikking van de arbeiders waarin ze hun ouvriers un registre où ceux-ci peuvent consigner
opmerkingen kunnen optekenen. leurs observations.
Gedurende deze termijn van 8 dagen kan de Pendant ce même délai de 8 jours, l'ouvrier ou son
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —3
d.*:‹ • ey //.." /e /ffleekewe; /A: Fee.afeeigeeelMV"
arbeider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de lnspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn Au terme du délai de 8 jours visé au paragraphe 2,
van 8 dagen: l'employeur:
• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;
```

### pc124-cao-2014-06-12-working-time-organisation p-d8adf89176f884dcb1eed993 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
toetredingsakte;
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 er se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-cao-2014-12-04-constructiv-information p-719828eedf318678850d2b10 (context by lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 • La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et ouvriers des
van de ondernemingen die onder de bevoegdheid entreprises relevant de la compétence de la
van het Paritair Comité voor het Bouwbedrijf Commission paritaire de la construction.
ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
```

### pc124-cao-2014-12-04-constructiv-information p-f9f9c844d5f6047bc41250f9 (cited by lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Artikel 2. Het Nationaal Actiecomité voor Article 2. Le Comité National d'Action pour la
Veiligheid en Hygiëne in het Bouwbedrijf - navb- sécurité et l'hygiène dans la Construction - navb-
cnac Constructiv (navb-cnac Constructiv) moet cnac Constructiv (navb-cnac Constructiv) doit
beschikken over inlichtingen betreffende de disposer d'informations à propos des travaux
werken die de in artikel 1 bedoelde ondernemingen exécutés par les entreprises visées à l'article 1 et
uitvoeren en die aan de Rijksdienst voor de qui doivent être déclarés à l'Office National de
Sociale Zekerheid (RSZ) moeten aangegeven Sécurité Sociale (ONSS) en application de l'article
worden in toepassing van artikel 30bis, §7 van de 30bis, §7 de la loi du 27 juin 1969 révisant I'arrêté-
wet van 27 juni 1969 tot herziening van de loi du 28 décembre 1944 concernant la sécurité
besluitwet van 28 december 1944 betreffende de sociale des ouvriers.
maatschappelijke zekerheid der arbeiders.
Het bekomt deze inlichtingen volgens de II obtient ces informations conformément aux
modaliteiten vastgelegd in deze collectieve modalités fixées dans la présente convention
arbeidsovereenkomst. collective du travail.
```

### pc124-cao-2014-12-04-constructiv-information p-49e3783bc0fd7a36fd0bd49f (cited by lk-eea45eb7-203b-4829-be69-59c1fa108c52, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6)

```text
Artikel 3. De in artikel 1 bedoelde ondernemingen Article 3. Les entreprises visées à l'article 1 ne
moeten voor de in artikel 2 bedoelde werken geen doivent pas adresser de déclaration spécifique au
specifieke aangifte verrichten aan het navb-cnac navb-cnac Constructiv pour les travaux visés à
Constructiv. l'article 2.
Navb-cnac Constructiv haalt de nodige inlichtingen Navb-cnac Constructiv obtient les informations
uit de in artikel 2 bedoelde aangiftes aan de RSZ. nécessaires des déclarations visées à l'article 2
adressées à I'ONSS.
Het eerste en tweede lid van dit artikel gelden Les premier et deuxième alinéas du présent article
eveneens voor de werken die de in artikel 1 valent également pour les travaux qu'exécutent les
bedoelde ondernemingen uitvoeren, maar entreprises visées à l'article 1 mais pour lesquels
waarvoor de verplichting om ze aan de RSZ aan te l'obligation de les déclarer à I'ONSS incombe à
geven, berust bij een onderneming die niet une entreprise qui n'est pas visée à l'article 1.
bedoeld is in artikel 1.
Informatieplicht navb -- CAO - 04/12/2014 - CCT - Obligation d'information cnac - 1
```

### pc124-cao-2014-12-04-constructiv-information p-11acb159fefcaa078e9b978a (cited by lk-eea45eb7-203b-4829-be69-59c1fa108c52, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Artikel 4. § 1. Indien de in artikel 2 bedoelde Article 4. § 1. Si les travaux visés à l'article 2
werken aan de RSZ moeten aangegeven worden doivent être déclarés à I'ONSS par une entreprise
door een onderneming bedoeld in artikel 1, moet visée à l'article 1, cette entreprise doit mettre à
deze onderneming een kopie van de aangifte op disposition une copie de la déclaration à un endroit
een voor het personeel en andere facilement accessible au personnel et aux autres
belanghebbenden gemakkelijk toegankelijke plek personnes intéressées sur le chantier du début à la
op de bouwplaats ter beschikking stellen vanaf de fin des travaux.
aanvang tot het einde van de werken.
```

### pc124-cao-2014-12-04-constructiv-information p-d06bdd954ff94ba353c9ddfd (cited by lk-eea45eb7-203b-4829-be69-59c1fa108c52, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
§ 2. Indien de in artikel 2 bedoelde werken aan de § 2. Si les travaux visés à l'article 2 doivent être
RSZ moeten aangegeven worden door een déclarés à I'ONSS par une entreprise qui n'est pas
onderneming niet bedoeld in artikel 1, ontvangt de visée à l'article 1, l'entreprise qui est reprise dans
onderneming die in deze aangifte is opgenomen cette déclaration et qui est considérée comme
en die geacht wordt als eerste onderneming première entreprise visée à l'article 1 à effectuer
bedoeld in artikel 1 activiteiten op de bouwplaats des travaux sur le chantier, reçoit une copie de la
uit te voeren, een kopie van de aangifte. De déclaration. L'entreprise qui reçoit cette copie doit
onderneming die deze kopie ontvangt moet ze op la mettre à disposition à un endroit facilement
een voor het personeel en andere accessible au personnel et à d'autres personnes
belanghebbenden gemakkelijk toegankelijke plek intéressées sur le chantier du début à la fin des
op de bouwplaats ter beschikking stellen vanaf de travaux.
aanvang tot het einde van de werken.
ArtikelS. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de
treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle
cao van 13 oktober 2011 betreffende de remplace la CCT du 13 octobre 2011 concernant
meldingsplicht aan het navb-cnac Constructiv l'obligation d'information au navb-cnac Constructiv
(registratienummer: 106853/CO/1240000). (numéro d'enregistrement: 106853/CO/1240000).
Zij wordt gesloten voor een onbepaalde duur met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
```

### pc124-cao-2014-12-04-constructiv-information p-ddb5190661feb992fb852c09 (context by lk-eea45eb7-203b-4829-be69-59c1fa108c52, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Paritair Comité voor het Bouwbedrijf besloten d'autres conventions collectives de travail conclues
cao's. au sein de la Commission paritaire de la
construction.
Zij kan door één der partijen worden opgezegd met. Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au Président de la Commission paritaire
van het Paritair Comité voor het bouwbedrijf. de la construction.
Informatieplicht navb -- CAO - 04/12/2014 - CCT - Obligation d'information cnac - 2
```

### pc124-cao-2019-02-14-stamps p-fd6aae74a481e7fe38faf00b (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE
TRAVAIL ARBEIDSBETRE~NGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 151099/CO/124 CAO nr. 151099/C0/124
du 14/02/2019 van 14/02/2019
Correction du texte français : Verbetering van de Franstalige tekst:
L'article 2, quatrième alinéa doit être corrigé Artikel 2, vierde alinea moet als volgt
comme suit: «Un régime comparable aux verbeterd worden: «Un régime comparable
timbres fidélité implique que l'employeur est aux timbres fidélité implique que l'employeur
tenu, en application des régimes en vigueur dans est tenu, en application des régimes en
son pays, de payer en plus du salaire normal, vigueur dans son pays, de payer en plus du
une prime (prime de fin d'année, prime de Noël salaire normal, une prime (prime de fin
ou l3e mois) .... ». d'année, prime de Noël ou l3e mois) .... ».
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
```

### pc124-cao-2019-02-14-stamps p-a566f78a4df8425b3790f178 (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
L' article 2, cinquième alinéa doit être corrige Artikel 2, vijfde alinea moet als volgt
comme suit: « De bepalingen van deze verbeterd worden : «De bepalingen van deze
overeenkomst over de betaling van de bij dragen overeenkomst over de betaling van de
en de uitgifte en de valorisatie van de bijdragen en de uitgifte en de valorisatie van
weerverletzegels zijn niet van toepassing op de weerverletzegels zijn niet van toepassing
buitenlandse werkgevers en op de arbeiders die op buitenlandse werkgevers en op de
zij tijdelijk in België tewerkstellen. De arbeiders die zij tijdelijk in België
buitenlandse werkgever blijft wel gehouden de tewerkstellen. De buitenlandse werkgever
algemene Belgische wettelijke bepalingen die de blijft wel gehouden de algemene Belgische
toekenning van een volledig gewaarborgd wettelijke bepalingen die de toekenning van
dagloon garanderen bij onderbreking van de een volledig gewaarborgd dagloon
arbeidsdag wegens weerverlet te garanderen bij onderbreking van de
respecteren.". ». arbeidsdag wegens weerverlet te
respecteren.". ».
Décision du Beslissing van
Neerlegging-Dépôt: 01/03/2019
Regist.-Enregistr.: 22/03/2019
W: 151099/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
```

### pc124-cao-2019-02-14-stamps p-b79ebf84e532b80336f139ee (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
CAO van 14 februari 2019 CCT du 14 février 2019
Wijziging van de cao van Modification de la CCT du
12 septem ber 2013 betreffende de 12 septembre 2013 relative à
toekenning van l'octroi des timbres fidélité et des
getrouwheidszegels en timbres intempéries
weerverletzeg els
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-f46e3b0039289c694e3cc7de (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 juni 2019.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 14 februari 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 22 maart 2019 onder het nummer 151099/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1er. La présente CCT est applicable aux
werkgevers en de arbeiders van de employeurs et aux ouvriers des entreprises qui
ondernemingen die behoren tot het Paritair Comité ressortissent à la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
Deze cao heeft tot doel de cao van 12 september La présente CCT a pour but de modifier la CCT du
2013 betreffende de toekenning van 12 septembre 2013 relative à l'octroi des timbres
getrouwheidszegels en weerverletzegels fidélité et des timbres intempéries (numéro
(registratienummer: 117345/CO/124000) te d'enregistrement: 117345/CO/124000) afin de
wijzigen ten einde te bepalen dat buitenlandse déterminer que des employeurs étrangers satisfont
werkgevers door het verrichten van de Limosa- automatiquement à leur obligation de s'inscrire à
aangifte automatisch voldoen aan hun I'OPOC en faisant la déclaration Limosa.
inschrijvingsplicht bij POOK.
Hoofdstuk 2 ~ Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
niet vergelijkbaar is overeenkomstig het non conformément à l'alinéa précédent, et
voorgaande lid, en deelt zijn bevindingen mee aan communique ses constatations à l'employeur
de buitenlandse werkgever. In voorkomend geval étranger. Le cas échéant, l'employeur étranger
bezorgt de buitenlandse werkgever aan het fournit des informations nécessaires
voormelde inningsorganisme, op verzoek van deze complémentaires à l'organisme de perception
laatste, de nodige bijkomende inlichtingen. susmentionné, à la demande de ce dernier.
De bevinding van het voormelde inningsorganisme La constatation de l'organisme de perception
dat de bepalingen van deze overeenkomst over de susmentionné que les dispositions de la présente
betaling van de bijdragen en de uitgifte en de convention concernant le paiement des cotisations
valorisatie van de getrouwheidszegels niet van et l'émission et la valorisation des timbres fidélité
toepassing zijn op een buitenlandse werkgever, ne s'appliquent pas à un employeur étranger, vaut
geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat die buitenlandse werkgever lesquelles cet employeur étranger ne verse malgré
toch geen vergelijkbare premie betaalt." tout pas de prime comparable."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-5d027672-41b9-46a9-bd9a-e68d07721508)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé
van deze cao, wordt neergelegd op de griffie van au greffe de l'administration des relations
de administratie van de collectieve collectives de travail du Service Public Fédéral
arbeidsbetrekkingen van de Federale Emploi, Travail et Concertation sociale.
Overheidsdienst Werkgelegenheid, Arbeid en
SociaalOverleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, transport (train, autobus, véhicule personnel, etc.)
autobus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden calculée séparément pour le trajet pour lequel
voor het traject dat de arbeider per trein aflegt l'ouvrier utilise le train (barème A) et pour le trajet
(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
```

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met § 3. Pour les ouvriers qui utilisent un autre moyen
een ander vervoermiddel dan de trein verplaatsen de transport que le train, le montant de base de
is het basisbedrag van de mobiliteitsvergoeding l'indemnité de mobilité varie en fonction de la
vastgesteld in functie van de werkelijke totale distance totale réellement parcourue par jour,
afstand die per dag wordt afgelegd, conformément au tableau ci-après. Le montant
overeenkomstig de hieronder vermelde tabel. Het journalier de l'indemnité de mobilité est obtenu en
per dag verschuldigde bedrag van de multipliant le montant de base par le nombre total
mobiliteitsvergoeding wordt bekomen door het de kilomètres réellement parcourus.
basis bed rag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0619 o à 59 km € 0,0619
60 tot 77 km € 0,0676 60à 77 km € 0,0676
78 tot 103 km € 0,0700 78à103km € 0,0700
104 tot 129 km € 0,0724 104 à 129 km € 0,0724
130 tot 155 km € 0,0773 130 à 155 km € 0,0773
156 tot 207 km € 0,0818 156 à 207 km € 0,0818
208 tot 259 km € 0,0844 208 à 259 km € 0,0844
```

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### pc124-cao-2019-09-30-travel p-264f6e03578ba20b36661db6 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants
basisbedragen van de mobiliteitsvergoeding voor de base de l'indemnité de mobilité pour les
de arbeiders die op vraag van de werkgever met l'ouvriers qui, à la demande de l'employeur, se
een bedrijfsvoertuig zich alleen verplaatsen naar rendent seul au chantier avec un véhicule de
de werf en voor wie geen collectief vervoer l'entreprise et pour lesquels un transport collectif
mogelijk is, als volgt vastgesteld: n'est pas possible, sont fixés comme suit:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0650 o à 59 km € 0,0650
60 tot 77 km € 0,0710 60 à 77 km €0,0710
78 tot 103 km € 0,0735 78 à 103 km € 0,0735
104 tot 129 km € 0,0760 104 à 129 km € 0,0760
130 tot 155 km € 0,0812 130 à 155 km € 0,0812
156 tot 207 km € 0,0859 156 à 207 km € 0,0859
208 tot 259 km € 0,0886 208 à 259 km € 0,0886
260 km en meer € 0,0911 260 km et plus € 0,0911
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-8dbfdef2d688257b87aea9eb (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 7. De patronale tussenkomst wordt, voor Article 7. L'intervention patronale est scindée pour
wat betreft zijn berekeningswijze, in twee delen sa comptabilisation en deux parties. La première
gesplitst. Het eerste deel betreft de normale concerne le déplacement normal courant entre le
verplaatsing tussen de woonplaats en de sociale domicile et le siège social ou l'endroit de prise en
zetel of de opstapplaats. Het tweede deel betreft charge. La deuxième concerne le déplacement
de ex-sedentaire verplaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2019-09-30-travel p-ad7d129ea825d1542ad3d7ff (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,
arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du
vervoert, buiten de werkuren met een voertuig ter lieu de travail, en dehors des heures de travail,
beschikking gesteld door de werkgever, gelet op de avec un véhicule mis à disposition par l'employeur,
afstanden die moeten worden afgelegd en de a droit, eu égard aux distances à parcourir et aux
bijzondere onkosten eigen aan de werkgever, recht frais particuliers exposés pour compte de
ten titel van forfaitaire compensatie op een l'employeur, à une indemnité corrigée de mobilité à
gecorrigeerde mobiliteitsvergoeding. Deze is gelijk titre de compensation forfaitaire. Celle-ci est égale
aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès
vanaf de eerste kilometer. Bestaande le premier kilomètre. Les défraiements de frais
onkostenvergoedingen die minstens gelijkwaardig existants, au moins équivalents, restent
zijn blijven van kracht. d'application.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours
twee chauffeurs. dépasse 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling conduit du personnel jusqu'au lieu de travail et/ou
vervoert en/of terug met een voertuig van de retour avec un véhicule de l'employeur reçoit
werkgever, ontvangt de mobiliteitsvergoeding l'indemnité de mobilité "chauffeur" pour le trajet
chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il
traject dat hij alleen rijdt. parcourt seul.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (context by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Inhoudstafel
```

### fps-employment-posting-sheet-pc124-en p-73b71d22e5786f312ac47f5b (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 4. The reimbursement of travel expenses is effective from the first kilometre.
For manual workers who travel by train, the amount of the reimbursement of travel expenses is set out
in scale A. This scale determines the weekly amount due for the distance in kilometres mentioned on
the train card or on the SNCB website.
For manual workers who use a means of transport other than rail, the travel expense reimbursement
amount is taken from pay scale B. This scale determines the weekly amount due for the total distance
actually travelled per day.
The amount of the reimbursement of travel expenses mentioned in scales A and B shall be adjusted
each time the railway fares are changed. The new scales shall each time be the subject of a document
which, with the agreement of the signatory parties to this agreement, shall be deposited at the
Registry of the Administration of Collective Labour Relations of the Federal Public Service
Employment, Labour and Social Dialogue.
If the manual worker uses several means of transport (train, bus, private vehicle, etc.) for their journey,
the contribution must be calculated separately for the journey for which the worker uses the train
(scale A) and for the journey for which they use other means of transport (scale B), and the amounts
thus obtained are then added together.
```

### fps-employment-posting-sheet-pc124-en p-b32d54becb6ec94b15037052 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 5. §1. Provided that the actual total distance travelled per day is at least 10 km, the mobility
allowance is due for all kilometres actually travelled.
```

### fps-employment-posting-sheet-pc124-en p-534c6f8dde347c1aa9361eed (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§2. For manual workers travelling by train, the daily amount of the mobility allowance is equal to EUR
0.0870 multiplied by the number of kilometres mentioned on the train map or on the SNCB website.
```

### fps-employment-posting-sheet-pc124-fr p-1717f8aa7ed5e577ebda13dd (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le premier kilomètre.
Pour les ouvriers qui se déplacent en train, le montant du remboursement des frais de déplacement
est repris dans le barème A. Ce barème détermine le montant hebdomadaire dû pour la distance en
kilomètres mentionnée sur la carte-train ou sur le site web de la SNCB.
Pour les ouvriers qui utilisent un autre moyen de transport que le train, le montant du remboursement
des frais de déplacement est repris dans le barème B. Ce barème détermine le montant hebdomadaire
dû pour la distance totale réellement parcourue par jour.
A chaque modification des tarifs des chemins de fer, le montant du remboursement des frais de
déplacement mentionné dans les barèmes A et B est adapté. Les nouveaux barèmes feront à chaque
fois l'objet d'un document qui, après accord des parties signataires de cette convention collective de
travail, est déposé au Greffe de l'Administration des Relations collectives de travail du Service Public
Fédéral Emploi, Travail et Concertation sociale.
CP 124 26
Dernière adaptation: 13/10/2026
Dans le cas où l'ouvrier utilise plusieurs moyens de transport (train, autobus, véhicule personnel, etc.)
pour son déplacement, l'intervention doit être calculée séparément pour le trajet pour lequel l'ouvrier
utilise le train (barème A) et pour le trajet pour lequel il utilise d’autres moyens de transport (barème
B), et les montants ainsi obtenus sont ensuite additionnés.
```

### fps-employment-posting-sheet-pc124-fr p-5d0869da185ecb95fbb67f2c (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 5. § 1er. Pour autant que la distance totale réelle parcourue par jour est d'au moins 10 kilomètres,
l'indemnité de mobilité est due pour tous les kilomètres réellement parcourus.
```

### fps-employment-posting-sheet-pc124-fr p-fd9ff3f7b8a7be2851dc4f47 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 2. Pour les ouvriers qui se déplacent en train, le montant journalier de l'indemnité de mobilité est
égal à 0,0870 EUR multiplié par le nombre de kilomètres mentionné sur la carte-train ou sur le site web
de la SNCB.
```

### fps-employment-posting-sheet-pc124-en p-e5329d98c176b1761ba1f84a (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§3. For manual workers using a means of transport other than rail, the amount of the mobility
allowance varies according to the total distance actually travelled per day, as shown in the table
below. The daily amount of the mobility allowance is obtained by multiplying the basic amount by the
total number of kilometres actually travelled.
Total distance actually Mobility allowance per km
travelled per day round trip
0 -59 km 0.0619 EUR
60 - 77 km 0.0676 EUR
78 - 103 km 0.0700 EUR
104 -129 km 0.0724 EUR
130 -155 km 0.0773 EUR
156 - 207 km 0.0818 EUR
208 -259 km 0.0844 EUR
260 km and + 0.0868 EUR
```

### fps-employment-posting-sheet-pc124-fr p-4819fc22911347f3652fb298 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 3. Pour les ouvriers qui utilisent un autre moyen de transport que le train, le montant de base de
l'indemnité de mobilité varie en fonction de la distance totale réellement parcourue par jour,
conformément au tableau ci-après. Le montant journalier de l'indemnité de mobilité est obtenu en
multipliant le montant de base par le nombre total de kilomètres réellement parcourus.
Distance totale réellement Indemnité de mobilité par
parcourue par jour km aller et retour
0 - 59 km 0,0619 EUR
60 -77 km 0,0676 EUR
78 -103 km 0,0700 EUR
104 -129 km 0,0724 EUR
130 -155 km 0,0773 EUR
156 -207 km 0,0818 EUR
208 - 259 km 0,0844 EUR
260 km et plus 0,0868 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### fps-employment-posting-sheet-pc124-en p-46c8763cc0c3b461962e8f6d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the
request of the employer, travel to the place of work alone in a commercial vehicle and for whom
collective transport is not possible, are fixed as follows:
JC 124 25
Latest modification: 13/10/2026
Total distance actually Mobility allowance per km
travelled per day round trip
0 - 59 km 0.1000EUR
60 - 77 km 0.1060 EUR
78 - 103 km 0.1085 EUR
104 - 129 km 0.1110 EUR
130 - 155 km 0.1162 EUR
156 - 207 km 0.1209 EUR
208 - 259 km 0.1236 EUR
260 km and + 0.1261 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b89727b6d49ff2e7e3191202 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van een terugbetaling van de reiskosten en de mobiliteitsvergoeding.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder "opstapplaat"s wordt verstaan : de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### fps-employment-posting-sheet-pc124-en p-7ebbe87a3f17046b8c70091a (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§5. By way of derogation from §3 and §4, a manual worker who drives staff to and from the place of
work outside working hours with a vehicle provided by the employer shall be entitled, having regard to
the distances to be covered and the special costs incurred on behalf of the employer, to a mobility
allowance as lump-sum compensation. That allowance is equal to EUR 0,1579 per kilometre actually
driven from the first kilometre. Existing expenses, which are at least equivalent, shall continue to
apply.
If the travel time per trip exceeds 2 hours, there must be two drivers.
A driver who, at the employer's request, drives staff to the workplace and/or back with an employer's
vehicle shall receive the mobility allowance for driver for the entire journey, i.e. also for the journey
they make alone.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### presence-registration-act-2013-12-08 p-a136d7fea7a45ddb4588105c (context by lk-b1355821-143f-4629-9d53-10aeaf1b8eb7)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### presence-registration-act-2013-12-08 p-aa38bac53d8adf9100f616be (cited by lk-b1355821-143f-4629-9d53-10aeaf1b8eb7)

```text
Art. 2. In artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 29 maart 2012, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1, wordt de bepaling onder 1° vervangen als volgt :
" 1° werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;";
2° in paragraaf 7, wordt het vijfde lid vervangen als volgt :
"Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.";
3° paragraaf 9 wordt vervangen als volgt :
" § 9. De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### presence-registration-act-2013-12-08 p-8254dc035bf2edfce7a8f664 (context by lk-b1355821-143f-4629-9d53-10aeaf1b8eb7)

```text
Art. 3. In hoofdstuk IIbis van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet 27 december 2004, wordt een artikel 6ter ingevoegd luidende :
"Art. 6ter. De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-b1355821-143f-4629-9d53-10aeaf1b8eb7)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-b1355821-143f-4629-9d53-10aeaf1b8eb7)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-b1355821-143f-4629-9d53-10aeaf1b8eb7)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (cited by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (cited by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (context by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, lk-fc89900f-73c2-4a9a-aa86-b35699005c90, lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, lk-fc89900f-73c2-4a9a-aa86-b35699005c90, lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, lk-fc89900f-73c2-4a9a-aa86-b35699005c90, lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### programme-act-2022-12-26 p-6c7148898fa1096b613572df (cited by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 25. � 1. Het registratiesysteem bedoeld in artikel 24, � 1, eerste lid, 1�, en de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, geven de volgende gegevens weer:
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;
3� de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6� het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes.
� 2. De gegevens, bedoeld in � 1, zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
� 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid:
1� de eigenschappen van het registratiesysteem;
2� de nadere regels betreffende het bijhouden van het registratiesysteem;
3� de inlichtingen die het registratiesysteem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.
Onderafdeling 2. - Verwerkingsverantwoordelijke
```

### programme-act-2022-12-26 p-62be14c5f6fd6727c6ce4bb3 (context by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 40. De inbreuken op de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan.
Onderafdeling 2. - Wijzigingen van het Sociaal Strafwetboek
```

### programme-act-2022-12-26 p-3763d4943f490eacf25d3347 (cited by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 41. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/3 ingevoegd, luidende:
"Art. 137/3. Aanwezigheidsregistratie op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd
Met een sanctie van niveau 3 wordt bestraft:
1� de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 24, op artikel 34, op artikel 35, op artikel 36 en op artikel 37, tweede, derde en vierde lid, van de programmawet van 26 december 2022 en de uitvoeringsbesluiten;
2� de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 37, eerste lid, van de programmawet van 26 december 2022 en de uitvoeringsbesluiten.
Voor de inbreuken, bedoeld in het eerste lid, wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen.".
```

### programme-act-2022-12-26 p-a6f1cf9efffaf50b8edbdd93 (context by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 42. In dezelfde afdeling 5 wordt een artikel 137/4 ingevoegd, luidende:
"Art. 137/4. Aanwezigheidsregistratieplicht van de werknemers en van andere natuurlijke personen op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd.
Met een sanctie van niveau 1 wordt bestraft:
1� de werknemer, bedoeld in artikel 23, 1� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, eerste lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes niet registreert op het ogenblik ze beginnen en eindigen;
2� de werkgever, de aannemer, de onderaannemer, bedoeld in artikel 23, 2� en 3� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, tweede lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en zijn aankomst op en vertrek van de arbeidsplaats niet registreert op het ogenblik dat ze aankomt en de arbeidsplaats.".
Afdeling 6. - Wijzigingen van de programmawet van 22 december 1989
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-32d255b2-eb78-4493-9f1a-b141ecd3166d)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### programme-act-2022-12-26 p-800d66ec6630d5f01c97a0a1 (cited by lk-fc89900f-73c2-4a9a-aa86-b35699005c90, lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 26. De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de Rijksdienst voor Sociale Zekerheid.
De Rijksdienst voor Sociale Zekerheid en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg zijn de verwerkingsverantwoordelijken bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, � 1, van dezelfde verordening.
Onderafdeling 3. - Finaliteiten van de aanwezigheidsregistratie
```

### programme-act-2022-12-26 p-5e3d089523667a473a77568f (cited by lk-fc89900f-73c2-4a9a-aa86-b35699005c90, lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 27. De in artikel 24 bedoelde aanwezigheidsregistratie heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de administratieve lasten voor aannemers en onderaannemers in verband met de bekendmaking van de arbeidsuren te verlichten.
De Rijksdienst voor Sociale Zekerheid en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociale Overleg kunnen, in overstemming met de bepalingen van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, de in toepassing van deze wet verwerkte gegevens verder verwerken om hun andere wettelijke bevoegdheden uit te oefenen met het oog op de preventie, de vaststelling, de vervolging en de bestraffing van de inbreuken op de reglementering die tot hun respectieve bevoegdheden behoren en met het oog op de inning en invordering van de bedragen die tot hun respectieve bevoegdheden behoren.
Onderafdeling 4. - Bewaartermijn van de gegevens
```

### programme-act-2022-12-26 p-36a8443e6251bdc6c9a52069 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 28. Voor de doeleinden bedoeld in artikel 27, worden de in artikel 25 bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die ��n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onderafdeling 5. - Consultatie en meedelen van de gegevens
```

### programme-act-2022-12-26 p-f3cbc17791b078651095c489 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 31. De Koning bepaalt, na advies van de Gegevens-beschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door:
1� elke natuurlijke persoon, voor zijn eigen gegevens;
2� elke aannemer voor zijn eigen werknemers die optreden op de arbeidsplaats waar hij zelf tewerkgesteld is om onderhouds- en/of reinigingsactiviteiten uit te oefenen.
Onderafdeling 7. - Transparantie
```

### programme-act-2022-12-26 p-9ba36c733b0f14bc12229e21 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 32. De Koning kan, na het advies van de Gegevens-beschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg of de overige verantwoordelijken voor de verwerking die gegevens leveren of gebruiken, verplicht zijn om hun informatieplicht overeenkomstig artikelen 36 en 37 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Onderafdeling 8. - Veiligheid
```

### programme-act-2022-12-26 p-b16239fa7e5b7dacb5f8046a (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887)

```text
Art. 33. De verwerkingsverantwoordelijken, treffen de passende technische en organisatorische maatregelen die nodig zijn voor de bescherming van de persoonsgegevens tegen toevallige of ongeoorloofde vernietiging, tegen toevallig verlies, evenals tegen de wijziging van of de toegang tot, en iedere andere niet toegelaten verwerking van persoonsgegevens.
Deze maatregelen verzekeren een passend beveiligingsniveau, rekening houdend, enerzijds, met de stand van de techniek ter zake en de kosten voor het toepassen van de maatregelen en, anderzijds, met de aard van de te beveiligen persoonsgegevens en de potenti�le risico's.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
Onderafdeling 9. - Verplichtingen van de aannemers en onderaannemers
```

### programme-act-2022-12-26 p-df98e0635a0002978e29035e (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 30. Onverminderd de toepassing van de artikelen 182 en 183 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens mogen de sociale inspecteurs, op eigen initiatief of op verzoek, de in artikel 29 bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
Onderafdeling 6. - Recht tot toegang en rechtzetting
```

### programme-act-2022-12-26 p-f456e99a9c83b409c09799f6 (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 29. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit�, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
```

### programme-act-2022-12-26 p-6db135e4eb3f35149dec6fb9 (cited by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887)

```text
Art. 34. De aannemer stelt het registratiesysteem ter beschikking van de onderaannemers op wie hij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer en zijn eventuele onderaannemers een andere gelijkwaardige registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, toepassen.
Elke aannemer op wie een onderneming of een overheidsdienst een beroep doet voor onderhouds- en/of reinigingsactiviteiten is ertoe gehouden het registratiesysteem te gebruiken.
Dit geldt ook voor de aannemer die zelf persoonlijk onderhouds- en/of reinigingsactiviteiten verricht.
Elke onderaannemer op wie een aannemer bedoeld in het eerste lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het vierde lid, of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, toe te passen.
```

### programme-act-2022-12-26 p-07c15ba6bd7cd876368ff73a (cited by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 35. De in artikel 34 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
```

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (cited by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```

