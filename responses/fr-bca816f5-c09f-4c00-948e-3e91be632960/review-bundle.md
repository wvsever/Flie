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
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-9f9b860f-684f-4c3c-a814-8a698180cfdf

- inputSha256: `a1111efa83442a250a30d7907b1401703bfafb85d62d0588666ae2dd0c8684fc`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (context), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (cited), royal-decree-2007-12-27/p-c239040729e2b95b2c9be4ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f9b860f-684f-4c3c-a814-8a698180cfdf","kind":"deadline","title":"Royal decree of 27 December 2007, article 24: RSZ allocates a paid social withholding (30bis/30ter, § 4) to the (sub)contractor's debts within ten working days","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"Die aanrekening geschiedt op de schulden tot en met\nhet kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"binnen de tien werkdagen volgend op de ontvangst door de"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"uitgevoerd en aan de betrokken aannemer of\nonderaannemer medegedeeld."},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de\nStaatsrekening]2 van de Rijksdienst gecrediteerd is."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"op basis van de inlichtingen verstrekt door de opdrachtgever,\naannemer of onderaannemer overeenkomstig artikel 23."},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e1"]},"action":{"text":"Allocates the withholding paid under articles 30bis, § 4, and 30ter, § 4, of the Act of 27 June 1969 to the debts of the contractor or subcontractor concerned, up to and including the quarter before the quarter in which the amounts are paid, and informs that contractor or subcontractor of the allocation.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The allocation is based on the information that the principal, contractor or subcontractor supplied under article 23.","evidenceIds":["e6"]}],"timing":[{"text":"Within ten working days after RSZ receives the information referred to in article 23, third paragraph.","evidenceIds":["e3","e4"]},{"text":"The allocation to each contractor or subcontractor is booked on the date RSZ's State account is credited.","evidenceIds":["e5"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026 (Justel copy dated 18-02-2026). Only the Dutch text was read; the authentic Gazette publications of the amending decrees and the French text were not checked; current applicability after 12 February 2026 unverified.","The ten-working-day term runs from receipt of the article 23, third-paragraph information (wording from royal decree 2013-07-17/22, in force 1 September 2013); 'Staatsrekening' replaces the earlier account wording under royal decree 2026-02-04/02, recorded in force 15 December 2025 (footnotes in the same passage). The text does not say what happens if RSZ misses the term.","For Flie this is RSZ's own processing; a payer's duty to send the allocation information is in article 23 (lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56). The RSVZ counterpart for the self-employed withholding is royal-decree-2024-07-17 (lk-c0967449). Whether RSZ guidance describes allocation differently was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61

- inputSha256: `7bba8340fc48b759d6c1c17ceeb366a3997d2ab4e3504e4656312ab03b325624`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61","kind":"definition","title":"Royal decree of 27 December 2007, article 26, § 3: residual list of an employer's own social debts (referring §§ 1 to 2/1 repealed; not the art. 30bis definition)","actor":{"text":"Employer whose own social debts are listed in article 26, § 3, of the royal decree; the paragraphs of article 26 that used this list (§§ 1, 2 and 2/1) are repealed from 1 April 2019.","evidenceIds":["e1"]},"action":{"text":"For the decree, an employer's own social debts consist of social security contributions; the contribution surcharge, fixed indemnities and late-payment interest under the Act of 27 June 1969 (articles 28, 29, 29bis and 30); the fixed indemnity of article 38, § 3quater, of the Act of 29 June 1981; and any judicial costs. This list covers only RSZ items and is not the statutory definition used for withholding and joint liability under article 30bis of the Act of 27 June 1969.","evidenceIds":["e1","e2","e3"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","Article 26, §§ 1, 2 and 2/1, to which § 3 originally related, are shown as repealed by the Act of 21 December 2018 (in force 1 April 2019). Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 3 (p-2e81f493b150b2b7a3791242) itself defines 'eigen sociale schulden' as sums that may be due to the NSSO or a subsistence fund in the capacity of employer, and § 3 and § 3/1, as amended by that Act, set the debtor criteria (declarations up to the penultimate quarter, EUR 2,500, PC 124 provisions, EUR 70 for loyalty and bad-weather stamps). Which provisions still rely on this decree's § 3 list was not established.","LR5 improvement 2026-12-12: reframed as a residual decree list. Article 26, §§ 1, 2 and 2/1 are repealed by W 2018-12-21/49, art. 47 (in force 1 April 2019; Justel note (3) in passage p-145561728582102427be2593). For the withholding and joint-liability scheme, art. 30bis, § 3, of the Act of 27 June 1969 (passage p-2e81f493b150b2b7a3791242, recorded in lk-779d3696-bfdc-4084-9c84-e2ecd192aafc) defines own social debts as sums that may be due to RSZ or to a Fonds voor bestaanszekerheid (Act of 7 January 1958) in the capacity of employer, so debts to the construction subsistence fund count there although this list omits them. Do not use this list to decide whether a (sub)contractor has own social debts.","LR5 improvement 2026-12-12: article 29bis of the Act of 27 June 1969, cited in the list, is repealed by L 2015-07-20/13, art. 5, in force 1 September 2015 (French consolidated Act, passage p-5a18c123b674269dd345d29d); that reference is spent."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"- de socialezekerheidsbijdragen;\n- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;\n- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene\nbeginselen van de sociale zekerheid voor werknemers;\n- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;\n- de eventuele gerechtelijke kosten."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b

- inputSha256: `2d9be86dd83ef8806bfe75445b642e573abbd7b932d0dc0099d925636d8a9a64`
- dependencyDigests: `{"lk-35dba91e-200a-4627-ae4d-00bff61477f4": "36d32b59a78087373cbd96544966d19d24384aeda8f2dae73c5ec26a38488683"}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, first sentence: on registration-scope sites (works of at least EUR 500,000 excl. VAT), each person of Welfare Act art. 31sexies § 2 contractually informs its co-contractor of the registration means that may be used on the site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Art. 16. Elke in artikel 31sexies"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"}],"actor":{"text":"Each person referred to in art. 31sexies § 2 of the Welfare Act, that is the persons responsible for delivering the registration means: the employer (for its employees); the construction management in charge of execution, the contractor or the subcontractor that engages a self-employed person (for that person); and, for other persons, whoever the King designates.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Informs its co-contractor, by contract, of the types of registration means referred to in art. 3 that may be used on the site.","evidenceIds":["e1"]},"conditions":[{"text":"Only on temporary or mobile construction sites where works with a total amount excluding VAT of at least EUR 500,000 are executed (Welfare Act art. 31bis, § 2; the King can change the amount). Art. 16 executes art. 31sexies, § 2, which belongs to that section; on a site below the threshold the section, and so this duty, does not apply.","evidenceIds":["e6","e2"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Item numbers in the quote are partly lost to character encoding in the archived extraction; read from the visible text. Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Carried over from the original record (Opus review 2026-12-10): from 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4 after independent review: this record keeps only the duty to inform co-contractors (art. 16, first sentence); the requirement on the registration device is lk-79d6267b-5dee-412a-9b15-7b8944f007d2. The persons of art. 31sexies § 2 are named from the archived consolidated Welfare Act; the Welfare Act text read is from the consolidation updated to 1 June 2026.","LR5 improvement 2026-12-15: added the EUR 500,000 scope condition (Welfare Act art. 31bis, § 2, e6) to the conditions and title, with a DEPENDS_ON edge to lk-35dba91e-200a-4627-ae4d-00bff61477f4, as for the sibling art. 15 record lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a. Whether the Programme Act of 30 May 2026 or its implementing decree changes the threshold from 2027 was not checked (see lk-35dba91e)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e2"],"note":"Atomic successor holding the first sentence of art. 16 (duty to inform co-contractors of the usable registration means); the device requirement is split off as lk-79d6267b-5dee-412a-9b15-7b8944f007d2."},{"type":"DEPENDS_ON","target":"lk-35dba91e-200a-4627-ae4d-00bff61477f4","evidenceIds":["e6"],"note":"Art. 16 executes art. 31sexies, § 2 of the Welfare Act, whose presence-registration section applies only to sites within the EUR 500,000 threshold of art. 31bis, § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e7","e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 31sexies, Art. 16, Art. 31bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fff87989-8275-4cd8-a142-e807c5cdade3

- inputSha256: `c8f09f4e8c51c257788adaf95fa8232c7da7000b28d112a3f776ccdc363694b6`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-85048cb9293701581ed907fe (context), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (cited), royal-decree-2014-02-11/p-776dd9685320bc18838c81e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fff87989-8275-4cd8-a142-e807c5cdade3","kind":"obligation","title":"Royal decree 11 February 2014 art. 12: contractual reminder to subcontractors of the registration duty","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"de artikelen 28 en 32 van de Verordening (EU) 2016/679"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>"}],"actor":{"text":"Each contractor or subcontractor that engages a subcontractor on a site within the scope of presence registration.","evidenceIds":["e1","e5"]},"action":{"text":"Contractually point out to its subcontractors their duty to register all presence data actually and correctly and transmit them to the database, referring to arts. 28 and 32 GDPR, and itself undertake to register and transmit its own presence data.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The site falls within the scope of presence registration by its size.","evidenceIds":["e5"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","GDPR reference inserted by the royal decree of 22 November 2022 (in force 29 December 2022) per the Justel note. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'hun aanwezigheid': art. 12 has the contractor undertake 'alle gegevens betreffende hun aanwezigheid' to be registered and forwarded; this record reads it as the contractor's own presence data, but 'hun' echoes the earlier 'hun' that refers to the subcontractors, so the undertaking could also concern the subcontractors' presence data. The French text, which could settle it, is not archived. The text also names the database of the Federal Public Service Employment, Labour and Social Dialogue, while art. 6 has RSZ keep the data; the action says only 'the database'."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-29","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-35e6632a-8382-4615-93ea-23d3f29f188b

- inputSha256: `df21d61d9ef4bb3da57a36eb7c0c65adf680689d4740a52f0f82ca9becf5470b`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-3607327f989652af0f0cda81 (context), rsz-withholding-contractors-clients-notice/p-45b42e3806f7a33108c54560 (cited), rsz-withholding-contractors-clients-notice/p-85f1c8ef13552b5c7be1d1cf (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e6632a-8382-4615-93ea-23d3f29f188b","kind":"obligation","title":"Data that must accompany a withholding transfer to RSVZ: enterprise number, invoice date, number, amount excluding VAT and an invoice copy","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;"},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- een afschrift van de factuur waarop de inhouding betrekking heeft."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Vermeld deze gestructureerde mededeling bij de betaling van de inhouding"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,"},{"id":"e9","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"}],"actor":{"text":"The party that must apply the withholding (art. 53bis/2, second paragraph).","evidenceIds":["e1"]},"action":{"text":"Provides RSVZ with the information needed to allocate the transfer: the contractor's or subcontractor's enterprise number, the invoice date, number and amount excluding VAT, and a copy of the invoice.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"RSVZ may, where appropriate, ask for additional information or documents showing that the withholding was applied correctly (third paragraph).","evidenceIds":["e5"]},{"text":"Guidance (RSZ notice, INSTRUCTION; differs from this law text): for the social part, which in the notice includes RSVZ debts, the payer prepares the payment in Check Inhoudingsplicht or BillRetainment and states the structured communication obtained with the payment; the notice does not mention sending invoice data or an invoice copy to RSVZ.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Simultaneously with the transfer of the withheld amount.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 3 of the decree (not cited here) ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, while the Justel header states 1 July 2024; the date from which withholding toward RSVZ applies in practice was not verified (the regulatory register still records the RSVZ start as unfound).","The decree states no channel or format for sending this information. RSZ guidance (`rsz-withholding-contractors-clients-notice`, INSTRUCTION) routes the RSVZ part through RSZ's payment preparation and structured communication (new condition). The OpenAPI description v2.1 (`rsz-withholding-billretainment-rest-openapi-v2`, INSTRUCTION) is archived but its YAML member is not indexed, so it cannot be quoted; read directly, it describes a search for 1 to 200 enterprise identifiers and a payment preparation that takes the orderer, the contractor and invoice data (identifier, date, amount in eurocents) and returns a structured communication with the social withholding percentage. No saved text says that this preparation fulfils art. 53bis/2, and none mentions the invoice copy. RSVZ's own guidance was not checked for the channel.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: RSZ's notice and the (unquoted) BillRetainment OpenAPI v2.1 were read for the channel; they cover invoice number, date and amount through the payment preparation but not the invoice copy, and they send the payment to RSZ's account (register conflict 24). The RSVZ start date (register conflict 4) stays open. Claims from the decree unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1

- inputSha256: `b72b702ca56e1ed932f02e432e07122762cb1a34693a09266881ee1407b4677e`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (cited), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (cited), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), social-penal-code-2010/p-f4655a331c9706d5497f381e (context), social-penal-code-2010/p-2f3cf7a65a691c3402f999da (cited), social-penal-code-2010/p-23188aa46b3355190fdeb038 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1","kind":"prohibition","title":"Royal decree no. 213 arts. 3-4: PC 124 manual workers may not be employed on the rest days fixed under art. 2, second paragraph (literally the 1987-1992 dates; whether later statutory rest days are covered is open), except where Sunday work is allowed by art. 12 of the Labour Act or for customer service at building-materials traders; workers who do work get compensatory rest within six weeks","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen."},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;"},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen."},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"hebben recht op inhaalrust"},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Art. 156.Werkverbod op rustdagen"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Employers under Joint Committee 124 employing manual workers.","evidenceIds":["e1"]},"action":{"text":"May not employ those workers on the rest days fixed under art. 2, second paragraph (see conditions for the scope question).","evidenceIds":["e1"]},"conditions":[{"text":"Workers employed on a rest day under these exceptions are entitled to compensatory rest.","evidenceIds":["e4"]},{"text":"Scope question: art. 3 refers to the days fixed under art. 2, second paragraph (the 1987-1992 dates); the entitlement to six rest days for every year after 2000 was inserted in art. 2 by the Act of 12 August 2000 without a matching change to arts. 3-4. Social Penal Code art. 156 ('Werkverbod op rustdagen') punishes making a worker work 'op een rustdag' in breach of this decree, which presupposes a ban, but penal law is read strictly. Whether the ban covers the post-2000 statutory rest days is not settled by the texts.","evidenceIds":["e1","e7","e8","e9","e10"]}],"exceptions":[{"text":"Work on those days is allowed when Sunday work is permitted by art. 12 of the Labour Act of 16 March 1971, or for workers assigned to customer service at building-materials traders.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The compensatory rest day must be granted within the six weeks following the day worked.","evidenceIds":["e5"]},{"text":"The decree applies from 1 January 1983.","evidenceIds":["e6"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passages p-a6b99715eb9397849c7d7684 (art. 3) and p-ec7a6f5d7af3d6827faa1955 (art. 4).","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","Arts. 3 and 4 refer only to the dates fixed under art. 2, second paragraph (1987-1992). The Act of 12 August 2000 inserted the post-2000 entitlement (cited by the annual decrees as art. 2, sixth paragraph) without amending arts. 3-4, and the annual decrees of 18 May 2022, 19 December 2025 and 4 October 2026 only fix dates and contain no ban. Social Penal Code art. 156 ('Werkverbod op rustdagen', level 2 sanction; lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5) punishes making a worker work 'op een rustdag' in breach of royal decree no. 213, which presupposes a ban, but penal law is read strictly. Whether the ban covers the post-2000 statutory days is therefore not settled by the texts: an open question for the company's advisor, not a conflict between sources, and no company-set value depends on it. The six conventional rest days have their own express ban in the PC 124 working-time agreements, which state that they apply without prejudice to the rest days of royal decree no. 213: the CAO of 10 February 2022, art. 3 (generally binding by royal decree of 8 January 2023), and the CAO of 2 July 2026, art. 7 (binding status not checked). Their exceptions differ from arts. 3-4 (they add a usual period of intense activity and exclude transport from the customer-service exception) and compensatory rest is due within 7 months in the intense-activity case (art. 4 and art. 8 respectively).","For Flie: planning or check-in on a statutory construction rest day for a PC 124 manual worker could be flagged to the office as possibly prohibited ('may be prohibited: royal decree no. 213 art. 3, Social Penal Code art. 156'), with the two exceptions shown; Flie must not block a worker on this basis.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e11","e12","e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 156, Art. 3, Art. 4, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0745d4b2-4a64-4082-a7e4-e1139f45080e

- inputSha256: `47c2c710bd4d29d2eeb20a823f90b87741b5a1459bd546d7573a464203b118d0`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (context), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (cited), rsz-royal-decree-1969/p-9a4cf5427c1de6606bdf70f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0745d4b2-4a64-4082-a7e4-e1139f45080e","kind":"financial","title":"RSZ royal decree 1969 art. 34bis: a PC 124 construction employer with no contributions in K-4 and/or K-2 pays an advance of EUR 700 by the 5th of each month from the third manual worker employed at the end of the second-to-last month for whom the art. 34 EUR 450 is not due (the text does not say per worker); one paying percentage advances pays an extra EUR 700 a month per additional manual worker from the third when its manual workforce grows by at least three between K-4 and K","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"worden deze prioritair toegerekend op de procentuele voorschotten."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"die ressorteert onder het Paritair Comit"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"[2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>"}],"actor":{"text":"Employer under the joint committee for construction (PC 124).","evidenceIds":["e5"]},"action":{"text":"Para. 1: pays an advance of EUR 700 by the 5th of each month, from the third manual worker it employs at the end of the second-to-last month for whom the EUR 450 of art. 34, second paragraph, is not due; the text names one amount ('een voorschot van 700,00 euro') and, unlike para. 2, does not say it is due per worker. Para. 2: on top of its percentage advances, pays a monthly flat-rate advance of EUR 700 per additional manual worker, from the third.","evidenceIds":["e1","e8","e2"]},"conditions":[{"text":"Para. 1: no contributions were due for K-4 and/or K-2; the manual workers counted are those employed at the end of the second-to-last month for whom the EUR 450 of art. 34, second paragraph, is not due.","evidenceIds":["e1","e8"]},{"text":"Para. 2: the employer owes percentage advances under art. 34 and its manual workforce grew by at least three workers between K-4 and K.","evidenceIds":["e2"]}],"exceptions":[{"text":"RSZ calculates and communicates the advances; payments are first applied to percentage advances.","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force since 1 January 2010; the count at the end of the second-to-last month and the EUR 450 qualifier of para. 1 in their current wording since 1 April 2013; the Minister may adapt the amount by 30 June each year, within indexation, for the following year.","evidenceIds":["e6","e9","e7"]}],"quantities":[{"text":"Para. 1: EUR 700 a month from the third manual worker counted (one amount; not stated to be per worker). Para. 2: EUR 700 a month per additional manual worker from the third; growth of at least three workers between K-4 and K.","evidenceIds":["e1","e8","e2"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-8f327d75a41e1d939a376f21 is art. 34bis. 'Paritair Comit[e] voor het bouwbedrijf' is quoted only up to the U+FFFD character.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: headcount of manual workers per quarter is visible in Flie, but the advance is calculated by RSZ; context only.","LR5 improvement 2026-12-11: title, action, conditions, timing and quantities corrected: only para. 2 says 'per bijkomende arbeider'; para. 1 says 'een voorschot van 700,00 euro ... vanaf de derde arbeider' and counts the manual workers employed at the end of the second-to-last month for whom the art. 34 EUR 450 is not due. Para. 1 is stated as the text reads; whether RSZ applies it as one amount or per worker was not checked against RSZ instructions, which are not archived (unknown).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 34bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ea5cea5f-95d7-4333-8c60-11acd4743d89

- inputSha256: `192625280faae51d9730ca3423271fb47c3f9e9ca390647c676fc80abd6eb1af`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-14a03fda7d9a74a4cb1b8277 (context), social-penal-code-2010/p-c63ce8e5dfff20fd10536aa3 (cited), social-penal-code-2010/p-1dfb05b9d6901aeac6ccbb7a (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea5cea5f-95d7-4333-8c60-11acd4743d89","kind":"prohibition","title":"Social Penal Code, article 138: work beyond eight hours a day or 40 hours a week (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"1° een werknemer of een jeugdige werknemer meer dan acht uur per dag of meer dan 40 uur per week werk"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"heeft doen of laten verrichten of die de kortere maximumduur bepaald door de wet of door een bij koninklijk"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"2° wanneer hij zich bevindt in een hypothese waarin de wet de overschrijding van de dagelijkse duur van acht"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"3° nalaat de werknemer of de jeugdige werknemer de inhaalrust toe te kennen waarin de wet voorziet bij"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"(1)<W 2022-04-01/08, art. 5, 052; Inwerkingtreding : 07-05-2022>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for having a worker or young worker work more than eight hours a day or 40 hours a week, or beyond a shorter maximum set by law or by a collective agreement made binding by royal decree.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Also covered: exceeding the limits that apply where the law allows the eight-hour day or 40-hour week to be exceeded, and not granting the compensatory rest the law provides.","evidenceIds":["e4","e5"]}],"timing":[{"text":"One amendment by the Act of 1 April 2022 is in force from 7 May 2022 (which words it changed was not mapped).","evidenceIds":["e7"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-c63ce8e5dfff20fd10536aa3).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The applicable PC 124 limits and exceptions are in the Labour Act and sector agreements, not here. Flie relevance: Flie time records may warn an office user when recorded time exceeds limits the company configured; Flie must not block a worker on this basis.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 138."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a93c4693-b249-4546-8700-a35d53b47d5e

- inputSha256: `136108797397191f4b794290705393de31b81c160ca8bf7e1b94de03954c1ab7`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (cited), presence-registration-act-2013-12-08/p-542d885a357180b4099052f8 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a93c4693-b249-4546-8700-a35d53b47d5e","kind":"reference","title":"Welfare Act art. 31septies, third paragraph: the King sets, after the Data Protection Authority's advice and by decree deliberated in the Council of Ministers, the conditions under which the presence-registration database can be consulted by each person in scope for own work, the client for its site, the public administration for a public contract, the execution and execution-control management and the safety coordinator during the works","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"1,eerste lid : voor zijn eigen prestaties;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de opdrachtgever : voor zijn bouwplaats;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"het openbaar bestuur : bij een overheidsopdracht;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e11","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996"},{"id":"e12","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e14","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e15","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014"}],"actor":{"text":"The King, by decree deliberated in the Council of Ministers, after the advice of the Data Protection Authority.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the conditions and detailed rules under which the data in the presence-registration database can be consulted by the listed persons, each for a stated purpose.","evidenceIds":["e2"]},"conditions":[{"text":"1°: each person of art. 31bis, § 1, first paragraph (employers, workers, self-employed contractors and the other listed persons), for his or her own work.","evidenceIds":["e3"]},{"text":"2°: the client, for its site; 3°: the public administration, for a public contract.","evidenceIds":["e4","e5"]},{"text":"4° to 6°: the execution management, the execution-control management and the safety and health coordinator during the works, for their tasks on the site.","evidenceIds":["e6","e7","e8"]},{"text":"The King used this power in chapter 5 (art. 17) of the royal decree of 11 February 2014 (see lk-cea26ca9-4014-4808-8dcc-7624a5cd845b).","evidenceIds":["e11"]}],"timing":[{"text":"Inserted by the Act of 8 December 2013, in force 1 April 2014, which already required the advice of the Commission for the Protection of Privacy; the Act of 26 December 2022, in force 25 February 2023, replaced that by the advice of the Data Protection Authority under art. 36(4) GDPR (Justel annotations).","evidenceIds":["e9","e10","e12"]}],"limitations":["Archived Justel consolidated text of the Welfare Act of 4 August 1996 (updated to 1 June 2026). The first paragraph (inspectors' and social security institutions' access, replaced wording in force 1 January 2027) is covered by lk-d952d541-6347-4755-81a0-72dac444becd; the second paragraph (sharing with foreign inspection services) by the bill-text proposition lk-20919dea-8500-4819-9a2e-71005602170c. Neither is repeated here.","The accented letters and section signs in the archived HTML are damaged; the 1° quote starts after 'art. 31bis, §' for that reason. The text of the DPA-advice amendment cites the GDPR and the Act of 30 July 2018; whether the 2014 decree was re-adopted after advice under that amendment was not checked.","The paragraph grants a power to the King and creates no consultation right by itself; the actual access route for each category depends on the implementing decree (art. 17 of the royal decree of 11 February 2014, which as archived names no route for the client) and on RSZ's access rules. Whether a client's access exists in practice is not settled by any archived law text (see lk-d952d541 for RSZ's 2026 notice, guidance only).","For Flie: a company's own consultation of official presence registrations is limited to the purpose stated for its category (own work for a contractor or employer; its site for a client); Flie should not offer cross-company views of official data (product inference, no block).","Second-reader check 2026-12-09: the timing said the advice requirement was added in 2022; the article as inserted by the Act of 8 December 2013 (archived Gazette text, art. 12) already required the advice of the Commission for the Protection of Privacy, and the 2022 Act only replaced the advising body. Timing corrected and quote e12 added.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31septies, Art. 16, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0048ee3a-e913-4bc0-8b63-905b3aff4370

- inputSha256: `ab4e2f7ea93f51807b1e03758940f6127e082f670f4bb95fd7c128e811abcbe1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b8e4aea47d81629084f67a13 (context), wellbeing-at-work-code-2017/p-515f4055cdc4a8686fc6d6ed (cited), wellbeing-at-work-code-2017/p-b8a154c1c369f0be9f0a79bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0048ee3a-e913-4bc0-8b63-905b3aff4370","kind":"obligation","title":"Codex on well-being at work art. VII.1-70: workers moved to another post in the same company are referred without delay to the occupational physician if the change requires the prescribed tuberculosis vaccination","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"moeten zonder verwijl naar de"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"worden verwezen indien zij, ingevolge die werkverandering, de voorgeschreven inenting tegen tuberculose moeten ondergaan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"De werknemers die in eenzelfde onderneming aan een andere post worden verbonden"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Not named in the text (workers 'must be referred'); read here as the employer moving a worker within the company.","evidenceIds":["e3"]},"action":{"text":"Refer the worker to the occupational physician.","evidenceIds":["e1","e2"]},"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-515f4055cdc4a8686fc6d6ed.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The vaccination and tuberculin-test duties of this subsection (art. VII.1-69, read as context) concern the companies and workers listed in annex VII.1-6 and companies where the risk analysis shows a chance of exposure to the tuberculosis bacillus; the annex is an image not included in the archived text, so which companies it lists is unknown here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-70. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194

- inputSha256: `d282716f0d73c9a795ddc6527380b5b21c3028c87a2cc412d953cae6db5273fd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9b050df0d528bca5f9bbb969 (cited), wellbeing-at-work-code-2017/p-2fcae9958bcfc8e2d636f7c2 (cited), wellbeing-at-work-code-2017/p-8704336d2f9d51d15d0b2191 (cited), wellbeing-at-work-code-2017/p-e70a1865380e215119dee0af (context), wellbeing-at-work-code-2017/p-dfb9ab5a79c742c3ac01f163 (cited), wellbeing-at-work-code-2017/p-a308f2d651a0b23d89f4a21a (cited), wellbeing-at-work-code-2017/p-836a02cbd6f57e985bee5f73 (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194","kind":"obligation","title":"Code on well-being at work art. VII.1-80: an employer that has notified the general TWW directorate in advance of the first use of biological agents of group 2, 3 or 4 (arts. VII.1-77 to VII.1-79) notifies again when substantial changes in processes or procedures that may affect the workers' well-being make the earlier notification outdated; art. VII.1-18 applies this also to activities with possible unintentional exposure unless the risk assessment shows it is not necessary","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2fcae9958bcfc8e2d636f7c2","quote":"De kennisgeving moet opnieuw plaatsvinden wanneer er in de proced"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2fcae9958bcfc8e2d636f7c2","quote":"procedures wezenlijke veranderingen plaatsvinden die gevolgen kunnen hebben voor [1 het welzijn]1 van de werknemers en waardoor de eerdere kennisgeving wordt achterhaald."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dfb9ab5a79c742c3ac01f163","quote":"De werkgever meldt vooraf aan de algemene directie TWW, het gebruik, voor de eerste maal, van:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dfb9ab5a79c742c3ac01f163","quote":"Deze kennisgeving vindt ten minste dertig dagen v"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a308f2d651a0b23d89f4a21a","quote":"Er wordt ook vooraf kennis gegeven aan de algemene directie TWW van het gebruik voor de eerste maal van elk opeenvolgend biologisch agens van groep 4."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9b050df0d528bca5f9bbb969","quote":"Laboratoria die diagnostisch werk verrichten dat betrekking heeft op biologische agentia van groep 4, behoeven slechts een eerste kennisgeving van hun geplande werkzaamheden te doen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8704336d2f9d51d15d0b2191","quote":"De in de artikelen VII.1-77 tot VII.1-80 bedoelde kennisgeving omvat:"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in vuilverwerkingsbedrijven;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in installaties voor de zuivering van afvalwater."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2fcae9958bcfc8e2d636f7c2","quote":"<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An employer that made a prior notification to the general TWW directorate under arts. VII.1-77 to VII.1-79 (first use of group 2, 3 or 4 agents, each successive group 4 agent, or a diagnostic group 4 laboratory's initial notification).","evidenceIds":["e3","e5","e6"]},"action":{"text":"Makes the notification again; the notification contains the items listed in art. VII.1-81 (employer name and enterprise number, prevention advisers, risk-analysis results, group of the agent, intended protective and preventive measures).","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Substantial changes in the processes or procedures take place that may affect the workers' well-being and make the earlier notification outdated.","evidenceIds":["e1","e2"]},{"text":"The notification renewed is one under arts. VII.1-77 to VII.1-79: the prior notification of first use of group 2, 3 or 4 agents, made at least thirty days before the work starts (VII.1-77), and the prior notification of each successive group 4 agent (VII.1-78).","evidenceIds":["e3","e4","e5","e7"]}],"exceptions":[{"text":"Activities whose risk analysis shows no deliberate intention to work with or use a biological agent but possible unintentional exposure of the workers (indicative list in art. VII.1-18, second paragraph, including work in waste-processing undertakings and in waste-water treatment installations): art. VII.1-18 (version in force from 31 October 2024) applies arts. VII.1-33 to VII.1-81, which include this renewal, unless the risk assessment shows that this is not necessary. How a notification of first use under arts. VII.1-77 to VII.1-80 applies to unintentional exposure is not settled by the text and is left unknown.","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["Split in LR5 from lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e; passages: p-2fcae9958bcfc8e2d636f7c2 (art. VII.1-80), p-dfb9ab5a79c742c3ac01f163 (VII.1-77), p-a308f2d651a0b23d89f4a21a (VII.1-78), p-9b050df0d528bca5f9bbb969 (VII.1-79), p-8704336d2f9d51d15d0b2191 (VII.1-81).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 15 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VII.1-79 says laboratories doing diagnostic work with group 4 agents need make only an initial notification of their planned work; whether this also relieves them of renewal under art. VII.1-80, or only of the notification of each successive group 4 agent under art. VII.1-78, is not settled by the text and is left unknown. 'Substantial change' is not defined in the articles read. No deadline for the renewed notification is stated.","Art. VII.1-18 brings activities with possible unintentional exposure, such as some construction-related work in waste processing or waste-water treatment, within arts. VII.1-33 to VII.1-81 unless the risk assessment shows this is not necessary, so the text does not exclude construction work as such. Not triggered: exposure linked only to a group 1 agent without identifiable health risk, for which art. VII.1-17 requires good occupational safety and hygiene practice; the renewal presupposes a notification under arts. VII.1-77 to VII.1-79, which concern group 2, 3 or 4 agents. Flie must not send such notices.","LR5 improvement 2026-12-15: split from the compound record lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled two duties with different triggers and recipients; this record states the renewal of the prior notification (art. VII.1-80). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): after blind final review run-lr5-opus-w5-abe9-fin-a (SCOPE, MAJOR), replaced the statement that prior notification concerns only deliberate use by the scope rule of art. VII.1-18 (passage p-edf28d32bf0df7f72e2dab72, in force 31 October 2024) with its risk-assessment exception, and cited art. VII.1-17 (passage p-ee077b1b70ee34f7e9520e45) for the group 1 scenario.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e","evidenceIds":["e1","e2"],"note":"Atomic successor: renewal of the prior notification after substantial changes (Codex art. VII.1-80)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-18, Art. VII.1-80, Art. VII.1-77, Art. VII.1-78, Art. VII.1-79, Art. VII.1-81. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0983d77f-6ce9-482c-9faf-28788e2d2239

- inputSha256: `14d266d0a05b0739df9512191436ec86a69b6bce222b8c09017b43fa8bf9ced8`
- dependencyDigests: `{"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6": "a102bc07f72c2b3418a9898443a204fb6a1fcea3b348544e3d432d51c64e882b", "lk-bcaf6025-1641-4d12-b51f-371bb2d70d05": "d3168d83ced1c31f14879f99e75ad16ed74d2edf63136fe5d862bc40561f5964"}`
- passages: wellbeing-at-work-code-2017/p-6b06288c2c8d04321d5c69e3 (context), wellbeing-at-work-code-2017/p-a46095c2e8cf0a7d7c82e7fc (cited), wellbeing-at-work-code-2017/p-6597dcf2955fd98eab96b849 (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (context), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (cited), wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (context), wellbeing-at-work-code-2017/p-d615debec3475752ed0d3d80 (context), wellbeing-at-work-code-2017/p-fa52c603c05858f286806d95 (cited), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (context), fps-asbestos-faq/p-90de5414319118468b365f02 (cited), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0983d77f-6ce9-482c-9faf-28788e2d2239","kind":"reference","title":"Asbestos FAQ (guidance, not law), read with Codex arts. VI.3-4, VI.3-11 and VI.3-36: an asbestos-cement roof that is not visibly damaged need not, in the FPS's reading, be removed at once, but the binding duties apply: the employer lists it in the asbestos inventory, which is updated yearly (art. VI.3-4, § 1), and includes it in the management programme with a visual inspection at least once a year and planned measures where the material is in bad condition or may be disturbed (art. VI.3-11); the FAQ adds that workers must know asbestos is present and that some handling causes exposure","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Deze inventaris wordt jaarlijks geactualiseerd"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa52c603c05858f286806d95","quote":"waarbij de werknemers tijdens hun werk worden blootgesteld aan asbest krijgen deze werknemers en het Comit"},{"id":"e7","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"Dergelijk dak moet niet onmiddellijk verwijderd worden."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak."},{"id":"e9","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer with an asbestos-cement roof (corrugated sheets or slates) on a building of its undertaking.","evidenceIds":["e1","e3","e7"]},"action":{"text":"Binding: includes the roof in the asbestos inventory of all parts of its buildings, updated yearly (art. VI.3-4, § 1), and, where the inventory shows asbestos, keeps a management programme with a regular assessment at least once a year by visual inspection and the measures, with a work schedule, for material in bad condition or where it may be disturbed or damaged (art. VI.3-11). FAQ (guidance): such a roof need not be removed immediately; it must be in the inventory and inspected visually every year.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8"]},"conditions":[{"text":"FAQ (guidance): the workers must know that asbestos is present and that certain handling can cause exposure and requires prevention measures. The binding information duty of art. VI.3-36 applies before any activity in which workers are exposed to asbestos; a general duty to inform workers of the roof's presence is the FAQ's statement.","evidenceIds":["e9","e6"]}],"limitations":["Split in LR5 from lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46; Codex passages p-a46095c2e8cf0a7d7c82e7fc (art. VI.3-4), p-c900bfec86466fd81b3f7f47 (art. VI.3-11) and p-fa52c603c05858f286806d95 (art. VI.3-36); FAQ passage p-90de5414319118468b365f02.","The binding inventory and management-programme duties are stated in lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6 (art. VI.3-4, § 1) and lk-bcaf6025-1641-4d12-b51f-371bb2d70d05 (art. VI.3-11); this record only applies them to an undamaged asbestos-cement roof as the FAQ does. The exclusions of art. VI.3-4, § 1, second paragraph (hard-to-reach parts that cannot cause exposure in normal circumstances) and the other inventory update triggers are in that record.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","Negative scenario: the FAQ does not say an undamaged roof may stay indefinitely; removal keeps priority in the management programme (art. VI.3-11, § 2).","For Flie: a yearly visual-inspection reminder for the company's own buildings could sit next to the inventory document; Flie must show dates as the company's own record.","LR5 improvement 2026-12-16: new record from the split of lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46 (initial reviews run-lr5-opus-w15-9e77-a f1 and f3, run-lr5-opus-w15-9e77-b f2): the inventory, yearly update and yearly visual inspection now rest on Codex arts. VI.3-4 and VI.3-11; worker awareness is labelled as the FAQ's statement.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46","evidenceIds":["e7","e8","e9"],"note":"Atomic successor: the FAQ on undamaged asbestos-cement roofs, read with Codex arts. VI.3-4 and VI.3-11."},{"type":"DEPENDS_ON","target":"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6","evidenceIds":["e1","e2"],"note":"The binding inventory duty of art. VI.3-4, § 1 is stated in that record."},{"type":"DEPENDS_ON","target":"lk-bcaf6025-1641-4d12-b51f-371bb2d70d05","evidenceIds":["e3","e4","e5"],"note":"The binding management programme of art. VI.3-11 is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-4, Art. VI.3-11, Art. VI.3-36. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29

- inputSha256: `7f75a06df60ea22e7fcd8c374a385024a0dd02b44fa88e71d71a2b51f700cb44`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (context), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (cited), wellbeing-at-work-code-2017/p-83f0271b5b732de0792dfc63 (context), wellbeing-at-work-code-2017/p-35d2f33ec5602d6707e47a30 (context), wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (cited), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29","kind":"obligation","title":"Codex on well-being at work arts. VI.3-55 and VI.3-60: the glove-bag method may be used to remove non-bonded asbestos pipe insulation only where all eight § 1 conditions are met (a single, easily reachable pipe of at most 60 cm total diameter and at most 30 °C, hardly damaged insulation whose small damage can be sealed with tape, without hard casing or structures incompatible with the bag, the bag fits around the pipe without problems, and air concentration at most one tenth of the limit value); this suffices in the open air, while in closed spaces two additional conditions apply (the risk analysis shows it protects better than any other method, and the derogation and incident measures are stated and justified in the notification); emergency measures are set before the work and work may not start or continue if the § 1 conditions are not met","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de temperatuur van de leiding bedraagt zowel intern als extern maximum 30"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de isolatie is niet omgeven door een harde mantel;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"tiende van de grenswaarde"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-296fdba47166381747822a1e","quote":"de maatregelen vast die zullen genomen worden in noodsituaties."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-296fdba47166381747822a1e","quote":"Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-575b3a7fbd7b03203d831793","quote":"<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers removing non-bonded asbestos pipe insulation with the glove-bag method.","evidenceIds":["e11"]},"action":{"text":"Use the glove-bag method only where all § 1 conditions are met: in the open air, or in closed spaces only where the two additional § 2 conditions are also met; set emergency measures before the works.","evidenceIds":["e1","e16","e9"]},"conditions":[{"text":"In all cases (§ 1): a single, easily reachable pipe; insulation hardly or not significantly damaged or with few visible fibres, small damage sealable with adhesive tape; no hard casing; no structures incompatible with smooth use of the bag; the bag can be fitted around the pipe without problems.","evidenceIds":["e3","e12","e13","e5","e14","e15"]},{"text":"In closed spaces, in addition to the § 1 conditions (§ 2): the risk analysis of arts. VI.3-15 and VI.3-16 shows the method gives better guarantees for the workers' well-being than any other method, and the derogation, with the measures planned in case of an incident, is stated and fully justified in the art. VI.3-27 notification.","evidenceIds":["e16","e7","e8"]}],"timing":[{"text":"Work may not start or continue when the § 1 conditions are not met.","evidenceIds":["e10"]}],"quantities":[{"text":"In all cases: total pipe diameter including insulation at most 60 cm; pipe temperature at most 30 °C inside and outside; asbestos fibre concentration in the ambient air at most one tenth of the limit value.","evidenceIds":["e2","e4","e6"]}],"limitations":["Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-296fdba47166381747822a1e, p-575b3a7fbd7b03203d831793.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","\"One tenth of the limit value\" and the incident-measures wording were inserted by the royal decree of 19 December 2025; the degree sign after 30 is lost in the extraction.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Reading, not certified: § 2 derogates from § 1 only as to the open-air restriction and calls its two conditions 'bijkomende' (additional), so the eight § 1 conditions are read as applying in closed spaces too; art. VI.3-60 forbids starting or continuing whenever the § 1 conditions are not met, without limiting this to the open air.","Not stated here: art. VI.3-56 puts the conditions and detailed rules of the method in annex VI.3-3, which the archived consolidation holds only as an image not included (p-4b7bbc387644019d4d3ea1e5), so the annex was not read; art. VI.3-59 (p-35d2f33ec5602d6707e47a30, as amended with effect from 22 December 2025) requires the approved laboratory to take at least one representative personal and one ambient measurement per eight-hour working day, the employer to fix in advance the measures for a result above one tenth of the limit value, and the supervising official to be informed of any exceedance; no record covers it yet.","LR5 improvement 2026-12-12: the § 1 conditions are now stated as applying in all cases and the § 2 conditions as additional for closed spaces; conditions 4° (second limb), 6° and 7° added with quotes, after two blind Opus initial reviews (run-lr5-opus-w3-0439-a and -b)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-55, Art. VI.3-60. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-100b766f-8a76-4127-8099-a83883f2299d

- inputSha256: `bb0d0e8c42211d27eb942f623b20aceb072fb7781b20095e159da4add7aa82a3`
- dependencyDigests: `{"lk-92ff03ca-5948-4b56-991a-df9ad8c525c9": "ae4da76cfb3e1fba864d8a4e28e2228f7d24f8139038c27c7c9262491340fcb3"}`
- passages: wellbeing-at-work-code-2017/p-a5fd3ec382825d0f223e9879 (context), wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (cited), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-100b766f-8a76-4127-8099-a83883f2299d","kind":"obligation","title":"Codex on well-being at work art. VI.1-48, §§ 3-4: where the assessment shows that chemical-agent limit values are complied with, control measurements follow at appropriate intervals set in consultation with the Committee and the internal or external prevention service, more often the closer the measured concentration is to the limit value; the frequency may be reduced where compliance is long-term given the work process and no substantial change has occurred, provided it is checked regularly that the assessment still holds and the reduction follows art. VI.1-18, second paragraph","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"Indien uit de beoordeling blijkt dat de grenswaarden worden nageleefd, moeten daarna met passende tussenpozen, bepaald in overleg met het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"en met de interne of externe dienst, controlemetingen worden verricht."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"Hoe dichter de gemeten concentratie bij de grenswaarde ligt, hoe vaker deze controlemetingen plaats moeten hebben."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"Indien uit de beoordeling blijkt dat de grenswaarden, gezien het soort arbeidsproces, op langere termijn worden nageleefd en een ingrijpende wijziging van de omstandigheden op de arbeidsplaats die tot een verandering van de blootstelling van de werknemers zou kunnen leiden, niet werd aangebracht, dan kan de frequentie van de controlemetingen om na te gaan of de grenswaarden worden nageleefd, worden verminderd."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"In dit geval dient regelmatig te worden nagegaan of de resultaten van deze beoordeling nog steeds gelden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"De vermindering van de frequentie van de controlemetingen gebeurt volgens de regels vastgesteld in artikel VI.1-18, tweede lid."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer (the article is worded impersonally).","evidenceIds":["e1"]},"action":{"text":"Carry out control measurements at appropriate intervals determined in consultation with the Committee and the internal or external service.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The assessment shows that the limit values are complied with.","evidenceIds":["e1"]}],"exceptions":[{"text":"The frequency of control measurements may be reduced if the assessment shows that, given the type of work process, the limit values are complied with in the longer term and no substantial change in workplace conditions that could change exposure has been made; in that case it is checked regularly whether the assessment results still hold, and the reduction follows the rules of art. VI.1-18, second paragraph (the latest edition of standard NBN EN 689).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"The closer the measured concentration is to the limit value, the more often control measurements take place.","evidenceIds":["e3"]}],"limitations":["Split on 2026-12-12 from lk-9db82bad-aa33-483d-8429-5f8ce5d09115 (research package rq-ae302a8c337df511aeab04d3ce98a31b).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Scope: book VI title 1 applies wherever chemical agents that present risks are or may be present at the workplace or an occupational activity involving chemical agents is carried out (art. VI.1-1, passage p-47958023bd3d7e37e64a6fc3); unlike book III title 1 it does not exclude temporary or mobile construction sites.","Art. VI.1-18, second paragraph (passage p-2400559655e178cf2df27867) refers to the rules of the latest edition of NBN EN 689, which is not archived; its rules are not stated here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db82bad-aa33-483d-8429-5f8ce5d09115","evidenceIds":["e1"],"note":"Atomic successor: control measurements and their frequency under art. VI.1-48, §§ 3-4."},{"type":"DEPENDS_ON","target":"lk-92ff03ca-5948-4b56-991a-df9ad8c525c9","evidenceIds":["e1"],"note":"Triggered by the result of the assessment recorded in the target ('Indien uit de beoordeling blijkt')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-48."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-12876869-2618-4a65-aa22-7713c85a11f2

- inputSha256: `672af4d6213326df74aba1b7c453f67754b9baf8aba706692026fbff43384878`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-4e7c387f5baf555b3ceff307 (context), wellbeing-at-work-code-2017/p-588799bebcab0eb6f45cbffd (cited), wellbeing-at-work-code-2017/p-e3834f1f5f8ceafa92884b1c (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12876869-2618-4a65-aa22-7713c85a11f2","kind":"obligation","title":"The employer must, through appropriate organisational measures, make the internal or external prevention service sufficiently available to night and shift workers to give them health protection suited to their work and equivalent to other workers, and take the measures needed to give them appropriate first aid (Codex art. X.1-6)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"dat de interne of externe dienst in voldoende mate beschikbaar zijn voor de nachtarbeiders en de werknemers in ploegendienst"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"De werkgever moet er via gepaste organisatorische maatregelen voor zorgen"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"om die werknemers een graad van bescherming van hun gezondheid te garanderen die is afgestemd op de aard van hun werk en gelijkwaardig is aan die van de andere werknemers"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"Hij moet eveneens de nodige maatregelen nemen om die werknemers de passende eerste hulpverlening te verschaffen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers do night work or shift work.","evidenceIds":["e1","e2"]},"action":{"text":"Through appropriate organisational measures, ensure that the internal or external prevention service is sufficiently available to night and shift workers to guarantee them a level of health protection suited to the nature of their work and equivalent to that of other workers; also take the measures needed to provide them with appropriate first aid.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The duty does not depend on the result of the art. X.1-2 risk analysis.","Arts. X.1-5 (prior health assessment before night or shift work; periodic assessment; targeted examinations added where the X.1-2 analysis showed special risks or strain) and X.1-7 (information to night and shift workers on the risks, the X.1-3 measures and how the service and first aid are organised) were read as context and are separate duties not recorded here. Art. X.1-4 and annex X.1-1 were not read. Night work is unusual for small construction firms but occurs on road and rail works.","LR5 improvement 2026-12-12: split from the compound record lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.1-6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a

- inputSha256: `6e46daabe33920a3e18df22944e088b8000e362b10e83ef7656ec867b631874b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (context), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (cited), wellbeing-at-work-code-2017/p-b86184b8f8d5e1edc8249485 (context), wellbeing-at-work-code-2017/p-3d318244f777fa2aef748ae0 (context), wellbeing-at-work-code-2017/p-8dd9b31d16f11672b1396068 (cited), wellbeing-at-work-code-2017/p-9c4ca5166393446c3050cd98 (context), wellbeing-at-work-code-2017/p-de3a89441c9c9081c213697a (context), wellbeing-at-work-code-2017/p-aef756fd49661ab3563aaa0f (cited), wellbeing-at-work-code-2017/p-6fac31ca15e05925591276a7 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a","kind":"obligation","title":"Asbestos demolition or removal (Codex art. VI.3-51): for every asbestos demolition or removal job the employer draws up a work plan which, besides the data of art. VI.3-43, second paragraph, b) to f) (nature, sequence and probable duration of the works; a layout of the place and the collective measures; the methods; the PPE; the characteristics of the protection and decontamination equipment), lays down removal before demolition unless removal would be the greater risk for the workers and the procedure establishing after the works that no exposure risk remains when work resumes; the plan is followed strictly and any deviation for technical or safety reasons is justified in detail in an addendum","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"het verstrekken van de PBM bedoeld in artikel VI.3-47;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de bescherming en ontsmetting van de met de werkzaamheden belaste werknemers;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de bescherming van de andere personen die zich op of nabij de arbeidsplaats bevinden;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"Dit werkplan wordt nauwgezet gevolgd."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aef756fd49661ab3563aaa0f","quote":"Onverminderd het toepassingsgebied bedoeld in artikel I.1-2, is deze titel eveneens van toepassing op de erkende ondernemingen bedoeld in artikel 6bis van de wet [1 en op de ondernemingen opgenomen in de lijst bedoeld in artikel VI.4-23]1."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aef756fd49661ab3563aaa0f","quote":"<KB 2025-12-19/29, art. 3, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-411569aeacdc4f6bc15666f7","quote":"<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer carrying out asbestos demolition or removal work; title 3 also applies to the recognised undertakings of art. 6bis of the Welfare Act and to the undertakings on the list of art. VI.4-23 (art. VI.3-1).","evidenceIds":["e1","e14"]},"action":{"text":"Draws up a work plan for every demolition or removal of asbestos or asbestos-containing materials, stating, besides the data of art. VI.3-43, second paragraph, b) to f) (nature, sequence and probable duration of the works; a layout of the work place and of the collective prevention measures of art. VI.3-44; the methods used; the PPE of art. VI.3-47; the characteristics of the equipment for protecting and decontaminating the workers and for protecting other persons on or near the work place): (a) that the asbestos is removed before demolition, unless removal would be a greater risk for the workers than leaving it; (b) the procedure to be followed after the works to establish that no risk of asbestos exposure remains at the work place when work resumes. Follows the plan strictly; where a deviation proves necessary during the works for technical or safety reasons, justifies it in detail in an addendum to the plan.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"exceptions":[{"text":"Removal before demolition is not required where removal would be a greater risk for the workers than not removing the asbestos.","evidenceIds":["e10"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Split in LR5 from lk-cb91a56d-c94c-49b7-8435-434980794716; passages: p-411569aeacdc4f6bc15666f7 (art. VI.3-51), p-8dd9b31d16f11672b1396068 (art. VI.3-43, second paragraph b) to f), read only for the content that art. VI.3-51 imports), p-aef756fd49661ab3563aaa0f (art. VI.3-1).","The last paragraph of art. VI.3-51 (strict compliance and addendum) was inserted by the royal decree of 12 February 2023, in force 9 March 2023 (Justel note). Art. VI.3-51 itself states no moment for drawing up the plan; the 'before the start' rule, the copy to inspectors and the on-site availability of art. VI.3-43 belong to chapter IX and are not imported by the reference to b) to f); unknown whether they apply here.","Related rules not modelled here: art. VI.3-64 adds the description of the sealed-zone measures of annex VI.3-4, 1.A to 1.D to this work plan (p-6f6d3ef237452751611baaf4); art. VI.3-10, § 2, forbids an outside contractor to resume work after finding uninventoried asbestos until, among other things, the work plan of arts. VI.3-43 and VI.3-51 is adapted where needed (p-2d82f22ddfead13acfa39e12, lk-c540342e-c816-474f-8acf-6721fad9dec0); art. VI.3-52 states that the chapter X techniques do not set aside the other provisions of title 3 unless chapter X provides specifically (p-b86184b8f8d5e1edc8249485). Annexes VI.3-2 and VI.3-4 were not read.","Not triggered: repair or maintenance work under chapter IX (its own work plan in art. VI.3-43, lk-d9b41498-aa06-4f37-8ef4-eab575e7c804). For Flie: a work-order attachment may hold the plan, but Flie must not present the attachment as a compliant plan.","LR5 improvement 2026-12-15 (run-lr5-opus-w5-6966-imp): split from the compound record lk-cb91a56d-c94c-49b7-8435-434980794716, which two blind Opus initial reviews (run-lr5-opus-w5-6966-a and -b, package lp-69667dde4af361e4767cb279) found joined the restriction on who may carry out asbestos demolition or removal (art. VI.3-50) and the employer's work-plan duty (art. VI.3-51), with different actors, triggers and amending decrees (ATOMICITY, MAJOR). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cb91a56d-c94c-49b7-8435-434980794716","evidenceIds":["e1"],"note":"Atomic successor: the employer's work-plan duty of art. VI.3-51."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-1, Art. VI.3-51, Art. VI.3-43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (context by lk-9f9b860f-684f-4c3c-a814-8a698180cfdf)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (cited by lk-9f9b860f-684f-4c3c-a814-8a698180cfdf)

```text
Art. 24.De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding, bedoeld in[1 de
voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 op basis van de inlichtingen verstrekt door de opdrachtgever,
aannemer of onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt op de schulden tot en met
het kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort.
De aanrekening bedoeld bij het eerste lid wordt, binnen de tien werkdagen volgend op de ontvangst door de
Rijksdienst [1 van de inlichtingen bedoeld bij artikel 23, derde lid]1, uitgevoerd en aan de betrokken aannemer of
onderaannemer medegedeeld.
De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de
Staatsrekening]2 van de Rijksdienst gecrediteerd is.
----------
(1)<KB 2013-07-17/22, art. 5, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-c239040729e2b95b2c9be4ce (context by lk-9f9b860f-684f-4c3c-a814-8a698180cfdf)

```text
Art. 25. § 1. In de mate dat het gestorte bedrag niet wordt aangewend voor de aanzuivering van de
gerechtskosten, bijdragen, bijdrageopslagen, vaste vergoedingen, verwijlintresten en buitenlandse
schuldvorderingen inzake sociale zekerheidsbijdragen, verschuldigd door de aannemer of onderaannemer in
wiens hoofde het werd aangerekend, wordt het op zijn aanvraag door de Rijksdienst voor Sociale Zekerheid ten
spoedigste en uiterlijk binnen een termijn van drie maanden terugbetaald. Deze termijn vangt aan op het einde
van het kwartaal tijdens hetwelk de aanvraag tot terugbetaling bij de Rijksdienst toekomt.
Deze termijn kan evenwel niet aanvangen vóór de eerste dag van de maand volgend op de datum waarop de
Rijksdienst in het bezit werd gesteld van alle gegevens betreffende de door de aannemer of onderaannemer
tewerkgestelde werknemers en hun prestaties, of, in voorkomend geval, volgend op de dag waarop een
rechterlijke uitspraak nopens een geschil omtrent de door de aannemer of onderaannemer aan de Rijksdienst
verschuldigde bijdragen kracht van gewijsde gekregen heeft.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek loopt, een strafprocedure
werd ingezet (pro justitia), of een inspectieonderzoek naar bijkomende aangiften lopend is.
```

### royal-decree-2007-12-27 p-6f651bd6c8bdf5b4baa2fc55 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 2. [3 ...]3
[2 § 2/1. [3 ...]3]2
```

### royal-decree-2007-12-27 p-145561728582102427be2593 (cited by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- de socialezekerheidsbijdragen;
- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;
- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene
beginselen van de sociale zekerheid voor werknemers;
- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de eventuele gerechtelijke kosten.
----------
(1)<KB 2010-01-22/02, art. 4, 002; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-07-17/22, art. 6, 005; Inwerkingtreding : 01-09-2013>
(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>
HOOFDSTUK IV. - Vermindering van de boete.
Afdeling 1. - Belastingen.
```

### royal-decree-2007-12-27 p-efce68638d8b2517ee5cf7e4 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek opgelegde storting niet is verricht, wordt de in
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (cited by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (context by lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 11. De aanwezigheidsregistraties die worden uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats :
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de FOD Informatie- en Communicatietechnologie;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;
3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 7, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender.
HOOFDSTUK 3. - Uitvoering van artikel 31quinquies, vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-824bdc24b496b64eb80dec5e (cited by lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 12.De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt, dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren alsook op hun verplichting om deze gegevens naar de gegevensbank door te sturen, en dit door hen te wijzen op [1 de bepalingen van de artikelen 28 en 32 van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG]1 en door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren en deze door te sturen naar de gegevensbank van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
----------
(1)<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-776dd9685320bc18838c81e8 (context by lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 13. Wanneer de registratie gebeurt via beveiligde applicaties die een voorafgaande identificatie volgens de identificatieprocedures van voornoemde Rijksdienst of van de Federale Overheidsdienst Informatie- en Communicatietechnologie vereisen, dient dit te gebeuren met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
```

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-3607327f989652af0f0cda81 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
volgnummer voor het contract) de onderaannemers via de webapplicatie kunnen toevoegen.
Een handleiding voor het aanmaken, invullen, of raadplegen van de ‘Aangifte van Werken’ is
beschikbaar op de portaalsite van de Sociale Zekerheid.
b. Sancties bij het niet of laattijdig aangeven van werken
De aannemer die de verplichting om werken te melden niet naleeft, is aan de RSZ een som verschuldigd
die gelijk is aan 5% van het totale bedrag van de werken, exclusief btw, die niet gemeld werden.
De onderaannemer die nalaat om aan de aannemer schriftelijk te signaleren dat hij een beroep doet
op één of meerdere onderaannemers is zelf aan de RSZ een som verschuldigd die gelijk is aan 5% van
het totale bedrag van de werken, exclusief btw, die hij toevertrouwd heeft aan de eigen
onderaannemer(s).
Indien de som die van de aannemer gevorderd wordt, veroorzaakt werd door een fout van een
onderaannemer, wordt deze som verminderd met het bedrag dat door de betrokken onderaannemer
voor deze fout daadwerkelijk betaald werd aan de RSZ.
4Indien het om werken gaat die oorspronkelijk aan de voorwaarden voor de vrijstelling van melding beantwoordden maar in de loop van de uitvoering van
de werken één van de voorwaarden voor de uitzondering aangeduid in punt II) niet meer wordt nageleefd, moet de aannemer de RSZ onmiddellijk van het
bestaan van deze werken op de hoogte brengen. De elektronische aangifte biedt de mogelijkheid om aan te duiden dat bij de aanvang der werken de
beide voorwaarden om van de aangifte der werken te worden vrijgesteld, vervuld waren. Deze procedure zal het mogelijk maken om de aangifte van
werken niet te beschouwen als zijnde te laat gebeurd.
3
III. Verplichting tot inhouding op factuur
```

### rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
1. Begrippen
a. Verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de geviseerde activiteiten (laten) uitvoeren,
moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,
of RSVZ) of fiscale schulden (bij FOD Financiën). Als dat het geval is, moeten zij een bepaald
percentage van het bedrag van hun facturen inhouden en storten, respectievelijk, op de daarvoor
bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor
bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
b. Sociale schulden
Er is sprake van ‘sociale schulden’:
➢ Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
• De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het
voorlaatste afgelopen kwartaal (30bis en 30ter);
en/of
• De onderneming is de RSZ een bedrag van meer dan 2.500 euro schuldig in de vorm van
bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten (30bis en 30ter);
en/of
• De werkgever die onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124)
valt en die in het overeenkomstig kwartaal van het voorgaande kalenderjaar geen bijdragen
verschuldigd was, heeft de voorschotten, voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit
```

### rsz-withholding-contractors-clients-notice p-85f1c8ef13552b5c7be1d1cf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
van 28 november 1969, niet correct betaald5 (30bis – bouw);
en/of
• De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk
gesteld in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter en heeft de
gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende
ingebrekestelling (30bis en 30ter).
➢ Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels
(PDOK)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC
124)
• voor dewelke niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot
en met het voorlaatste vervallen kwartaal in het bezit zijn van het PDOK;
en/of
• die meer dan € 70,00 aan bijdragen verschuldigd is in het stelsel van weerverlet- en
getrouwheidszegels.
• Een buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die
een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt
wat betreft de betaling van een bijdrage voor weerverlet – en de getrouwheidszegels.
➢ Ten aanzien van het Fonds voor Bestaanszekerheid van de Bewaking (FBZB)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudstafel
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### social-penal-code-2010 p-f4655a331c9706d5497f381e (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 155. Minimale arbeidsduur
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die een werknemer
nachtarbeid heeft doen of laten verrichten volgens een dagelijks werkrooster dat minder werkuren telt dan een
volledig werkrooster in de onderneming of dat minder dan zes uur telt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 5. - Bouwsector
```

### social-penal-code-2010 p-2f3cf7a65a691c3402f999da (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 156.Werkverbod op rustdagen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het
paritair comité voor het bouwbedrijf ressorteren :
1° een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;
2° geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag
was tewerkgesteld;
3° [1 ...]1
----------
(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-23188aa46b3355190fdeb038 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 157.Dagelijks en wekelijks werkverbod
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 6 april 1960 betreffende de uitvoering van bouwwerken :
1° [1 ...]1;
2° bouwwerken heeft doen of laten uitvoeren op zaterdag of gedurende het gedeelte van de zaterdag tijdens
hetwelk aan de werknemers van de bouwnijverheid of een tak ervan rust is toegestaan, behalve in de wettelijk
toegestane gevallen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2026-05-18/09, art. 11, 074; Inwerkingtreding : 01-06-2026>
Afdeling 6.
<Opgeheven bij W 2024-05-15/19, art. 71, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1, lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1, lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (context by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34.Het bedrag van de bijdragen is door de werkgever aan de Rijksdienst voor maatschappelijke zekerheid verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december.
[1 [4 De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal.]4 Voor het eerste, tweede en derde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde verschuldigde voorschot gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. Voor het vierde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde te betalen voorschot gelijk aan respectievelijk, 30, 35 en 15 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. [3 [4 Als de bedoelde werkgever geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of de werkgever geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of de betrokken werkgever geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4,]4 is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand. Deze som van 450 euro]3 is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels moeten worden meegedeeld. Wanneer het bedrag van de percentages berekend ten aanzien van de verschuldigde bijdrage van het overeenstemmende kwartaal van het vorige kalenderjaar, het bedrag van de percentages van de vermoedelijke bijdragen van het lopende kwartaal overschrijdt, kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen, onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is.]1
(Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken de bedragen van [1 [5 4.000,00]5 euro]1 en [3 450 euro]3, bedoeld bij het vorige lid, aanpassen. De nieuwe, aldus vastgestelde bedragen, worden in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.) [5 Het bedrag van de voorschotten bedoeld in de voorgaande leden wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]5 <KB 1994-07-25/39, art. 1, 056; Inwerkingtreding : 01-10-1994>
(Vierde lid opgeheven) <KB 2005-10-14/39, art. 1, 125; Inwerkingtreding : 01-10-2005>
(lid opgeheven) <KB 1993-01-25/31, art. 1, 048; Inwerkingtreding : 01-01-1993>
De bijdragen die voor het verstreken kwartaal verschuldigd zijn, alsook het saldo van die bijdragen, wanneer het een bij het tweede lid beoogde werkgever betreft, dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald [7 , of, als de werkgever een provinciaal of plaatselijk bestuur is, voor wie de betaling van het saldo via automatische inning wordt geregeld, uiterlijk de laatste dag van de tweede maand na dit kwartaal]7.
De erkende sociale secretariaten van werkgevers beschikken over een termijn van zes werkdagen, te rekenen van het verstrijken van de bij het tweede lid beoogde termijnen, en van [2 veertien]2 werkdagen, te rekenen van het verstrijken van [1 de bij het vierde lid beoogde termijnen, om de Rijksdienst]1 voor maatschappelijke zekerheid de bijdragen te doen geworden die zij binnen die termijnen van hun aangeslotenen hebben bekomen.
[6 De erkende sociale secretariaten beschikken over een termijn tot 24 april 2020 om de bijdragen die zij van hun aangeslotenen hebben ontvangen voor het derde voorschot voor het eerste kwartaal 2020 van hun aangeslotenen hebben ontvangen, aan de Rijksdienst voor Sociale Zekerheid door te storten.]6
----------
(1)<KB 2010-01-22/02, art. 1, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-07-02/01, art. 2, 156; Inwerkingtreding : 01-06-2012>
(3)<KB 2013-03-20/06, art. 1, 158; Inwerkingtreding : 01-04-2013>
(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>
(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>
(6)<KB 2020-04-09/09, art. 1, 209; Inwerkingtreding : 20-03-2020>
(7)<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>
```

### rsz-royal-decree-1969 p-8f327d75a41e1d939a376f21 (cited by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34bis.[1 § 1. In afwijking van artikel 34, is de werkgever, die ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde [2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
§ 2. De werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf, die procentuele voorschotten verschuldigd is in toepassing van artikel 34, is bovenop deze procentuele voorschotten gehouden een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
[3 § 2/1. Het bedrag van de voorschotten bedoeld in de voorgaande paragrafen wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]3
§ 3. Indien betalingen worden ontvangen zowel in het kader van procentuele als van forfaitaire voorschotten, worden deze prioritair toegerekend op de procentuele voorschotten.]1
----------
(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>
(3)<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>
```

### rsz-royal-decree-1969 p-9a4cf5427c1de6606bdf70f0 (context by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34ter.[1 § 1. [2 In afwijking van artikel 34 is het provinciaal of plaatselijk bestuur aan de Rijksdienst voor Sociale Zekerheid het bedrag van de bijdragen, waarvan de berekeningsbasis vóór het eerste kwartaal van 2022 ligt, verschuldigd op de vervaldatum vermeld in de maandelijkse factuur.]2
§ 2. [2 In afwijking van artikel 34, kan de voornoemde Rijksdienst, voor de voorschotten die voor de kwartalen van het jaar 2022 verschuldigd zijn, en voor zover het provinciaal of plaatselijk bestuur geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4, de maandelijkse voorschotten voor dat jaar vastleggen op basis van de geraamde bijdragen voor het lopende jaar.]2]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 2, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2022-01-26/02, art. 2, 226; Inwerkingtreding : 01-01-2022>
```

### social-penal-code-2010 p-14a03fda7d9a74a4cb1b8277 (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 137/5. [1 Het gebruik van het geregistreerde kassasysteem
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die het
geregistreerde kassasysteem zoals bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van
Pagina 77 van 130 Copyright Belgisch S taatsblad 10-09-2026
de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, niet
of niet correct heeft gebruikt, terwijl de fiscale bepalingen dit vereisen.
Wanneer de inbreuk [3 opzettelijk]3 is gepleegd, wordt ze met een sanctie [2 van niveau 4]2 bestraft.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 89, 063; Inwerkingtreding : 08-01-2024>
(2)<W 2024-05-15/19, art. 64, 068; Inwerkingtreding : 01-07-2024>
(3)<W 2026-03-16/16, art. 37, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 2. - De inbreuken met betrekking tot de arbeidstijd
Afdeling 1. - Arbeids- en de rusttijden
```

### social-penal-code-2010 p-c63ce8e5dfff20fd10536aa3 (cited by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 138.De dag- en weekgrens van de arbeidstijd
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de arbeidswet van 16 maart 1971 [1 ...]1 :
1° een werknemer of een jeugdige werknemer meer dan acht uur per dag of meer dan 40 uur per week werk
heeft doen of laten verrichten of die de kortere maximumduur bepaald door de wet of door een bij koninklijk
besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst heeft doen of laten overschrijden;
2° wanneer hij zich bevindt in een hypothese waarin de wet de overschrijding van de dagelijkse duur van acht
uren of de wekelijkse duur van veertig uren toestaat, werk heeft doen of laten verrichten boven de maximale
dagelijkse of wekelijkse duur toegestaan door de afwijkende bepaling;
3° nalaat de werknemer of de jeugdige werknemer de inhaalrust toe te kennen waarin de wet voorziet bij
overschrijding van de maximaal toegestane arbeidsduur.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2022-04-01/08, art. 5, 052; Inwerkingtreding : 07-05-2022>
```

### social-penal-code-2010 p-1dfb05b9d6901aeac6ccbb7a (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 139.
<Opgeheven bij W 2022-04-01/08, art. 6, 052; Inwerkingtreding : 07-05-2022>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (cited by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-542d885a357180b4099052f8 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 13. In dezelfde afdeling 4 wordt een artikel 31octies ingevoegd luidende :
"Art. 31octies. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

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

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### wellbeing-at-work-code-2017 p-b8e4aea47d81629084f67a13 (context by lk-0048ee3a-e913-4bc0-8b63-905b3aff4370)

```text
Art. VII.1-69.� 1. Behalve in het geval van contra-indicatie mogen in de ondernemingen waarvan de lijst is gegeven in bijlage VII.1-6, de in de tweede kolom van die lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, zelfs maar gedeeltelijk of met tussenpozen, als zij een tuberculinetest ondergaan en, indien deze test een negatief resultaat oplevert, jaarlijks opnieuw een tuberculinetest ondergaan.
Bij tuberculine-omslag neemt de [1 preventieadviseur-arbeidsarts]1 contact op met de behandelende arts van de werknemer om zich van een follow-up te vergewissen.
� 2. In diezelfde ondernemingen kunnen, op voorstel van de [1 preventieadviseur-arbeidsarts]1, gerechtvaardigd door een bijzondere epidemiologische toestand en na advies van het Comit�, de werknemers alleen aan het werk blijven indien zij een tuberculinetest met positief resultaat hebben ondergaan of indien zij in het bezit zijn van een geneeskundige verklaring waaruit blijkt dat zij sinds drie jaar tegen tuberculose zijn inge�nt.
� 3. De bepalingen van de � 1 en � 2 zijn ook van toepassing in de ondernemingen en instellingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan de bacil mycobacterium tuberculosis.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-515f4055cdc4a8686fc6d6ed (cited by lk-0048ee3a-e913-4bc0-8b63-905b3aff4370)

```text
Art. VII.1-70.De werknemers die in eenzelfde onderneming aan een andere post worden verbonden, moeten zonder verwijl naar de [1 preventieadviseur-arbeidsarts]1 worden verwezen indien zij, ingevolge die werkverandering, de voorgeschreven inenting tegen tuberculose moeten ondergaan.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Onderafdeling 3.-. Inenting tegen hepatitis B
```

### wellbeing-at-work-code-2017 p-b8a154c1c369f0be9f0a79bf (context by lk-0048ee3a-e913-4bc0-8b63-905b3aff4370)

```text
Art. VII.1-71. Behalve in geval van contra-indicatie, mogen in de ondernemingen waarvan de lijst is gegeven in bijlage VII.1-6, de in de tweede kolom van die lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:
1� ofwel aan de hand van een geneeskundige verklaring kunnen aantonen dat zij over voldoende immuniteit tegen hepatitis B beschikken;
2� ofwel, indien zij dit bewijs niet kunnen leveren, een inenting tegen hepatitis B ondergaan.
De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan het hepatitis B-virus.
```

### wellbeing-at-work-code-2017 p-9b050df0d528bca5f9bbb969 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-79. Laboratoria die diagnostisch werk verrichten dat betrekking heeft op biologische agentia van groep 4, behoeven slechts een eerste kennisgeving van hun geplande werkzaamheden te doen.
```

### wellbeing-at-work-code-2017 p-2fcae9958bcfc8e2d636f7c2 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-80.De kennisgeving moet opnieuw plaatsvinden wanneer er in de proced�s of procedures wezenlijke veranderingen plaatsvinden die gevolgen kunnen hebben voor [1 het welzijn]1 van de werknemers en waardoor de eerdere kennisgeving wordt achterhaald.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-8704336d2f9d51d15d0b2191 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-81.De in de artikelen VII.1-77 tot VII.1-80 bedoelde kennisgeving omvat:
1� de naam en [2 het ondernemingsnummer bij de Kruispuntbank van Ondernemingen]2 van de werkgever of de onderneming;
2� de naam van de bevoegde preventieadviseur en de naam van de [1 preventieadviseur-arbeidsarts]1;
3� de resultaten van de risicoanalyse bedoeld in de artikelen VII.1-3 en VII.1-4;
4� de soort waartoe het biologische agens behoort;
5� de voorgenomen beschermende en preventieve maatregelen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 124, 029; Inwerkingtreding : 20-06-2024>
BOEK VIII.-[1 Ergonomie op het werk en preventie van MSA]1
----------
(1)<KB 2024-03-19/08, art. 2, 027; Inwerkingtreding : 25-05-2024>
Titel 1. [1 Algemene bepalingen]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
Hoofdstuk 1. [1 Risicoanalyse en preventiemaatregelen]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-e70a1865380e215119dee0af (context by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-76. De werkgever moet de plaatselijke directie TWW onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens en dat een infectie of ernstige ziekte bij de mens kan veroorzaken.
```

### wellbeing-at-work-code-2017 p-dfb9ab5a79c742c3ac01f163 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-77. De werkgever meldt vooraf aan de algemene directie TWW, het gebruik, voor de eerste maal, van:
1� biologische agentia van groep 2;
2� biologische agentia van groep 3;
3� biologische agentia van groep 4.
Deze kennisgeving vindt ten minste dertig dagen v��r de aanvang van de werkzaamheden plaats.
```

### wellbeing-at-work-code-2017 p-a308f2d651a0b23d89f4a21a (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-78. Er wordt ook vooraf kennis gegeven aan de algemene directie TWW van het gebruik voor de eerste maal van elk opeenvolgend biologisch agens van groep 4.
```

### wellbeing-at-work-code-2017 p-836a02cbd6f57e985bee5f73 (context by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VIII.1-1. [1 � 1. Bij het ontwerp, de inrichting en de aanpassing van de werkposten houdt de werkgever rekening met de ergonomie op het werk, teneinde MSA of andere gezondheidsproblemen die door musculoskeletale risico's op het werk worden veroorzaakt of verergerd, te voorkomen.
� 2. Daartoe voert de werkgever een risicoanalyse uit van de musculoskeletale risico's op het werk overeenkomstig artikel I.2-6, waarbij hij inzonderheid rekening houdt met de volgende biomechanische risicofactoren:
1� het gebruik van kracht, inzonderheid bij grijpen, samendrukken, torsie, druk, vastgrijpen, tillen of laten zakken, duwen of trekken, dragen of verplaatsen;
2� repetitieve bewegingen;
3� de duur en de frequentie van de bewegingen of taken;
4� de werkhoudingen, inzonderheid extreme, ongemakkelijke, ongunstige of statische houdingen;
5� de werkbewegingen, inzonderheid bereik, hoek en snelheid van de beweging;
6� de kracht van het contact, inzonderheid bij het vastgrijpen van gereedschap, of plaatselijke druk.
Bij deze risicoanalyse houdt de werkgever eveneens rekening met andere risicofactoren die verband houden met de werkpost en met de resultaten van de risicoanalyses uit de andere domeinen van het welzijn op het werk die de musculoskeletale risico's op het werk rechtstreeks of onrechtstreeks kunnen be�nvloeden.
� 3. De werkgever gaat regelmatig, en in elk geval ��n keer per jaar, na of de risicoanalyse geactualiseerd moet worden, alsook bij elke wijziging die de blootstelling van werknemers aan musculoskeletale risico's op het werk kan be�nvloeden. Indien nodig werkt hij de risicoanalyse bij.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-ee077b1b70ee34f7e9520e45 (context by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-17. Indien de resultaten van de risicoanalyse aantonen dat de blootstelling of de eventuele blootstelling verband houdt met een biologisch agens van groep 1 zonder identificeerbaar risico voor de gezondheid van de werknemers, inclusief de levende, verzwakte vaccins, is de werkgever ertoe gehouden de principes voor een goede arbeidsveiligheid en -hygi�ne na te leven.
```

### wellbeing-at-work-code-2017 p-edf28d32bf0df7f72e2dab72 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-18.[1 Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen, zoals bij de werkzaamheden van de indicatieve lijst bedoeld bij het volgende lid, is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is.]1
De in het eerste lid bedoelde werkzaamheden zijn inzonderheid:
1� werk in de voedingsindustrie;
2� werk in de landbouw;
3� werkzaamheden waarbij sprake is van contact met dieren of producten van dierlijke oorsprong;
4� werk in de gezondheidszorg, met inbegrip van werk in isolatie- en post-mortem-eenheden;
5� werk in klinische, veterinaire en diagnoselaboratoria, met uitsluiting van microbiologische diagnoselaboratoria;
6� werkzaamheden in diensten voor sociale hulp, noodhulp en in strafinrichtingen;
7� werk in vuilverwerkingsbedrijven;
8� werk in installaties voor de zuivering van afvalwater.
----------
(1)<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-0983d77f-6ce9-482c-9faf-28788e2d2239, lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29, lk-100b766f-8a76-4127-8099-a83883f2299d, lk-12876869-2618-4a65-aa22-7713c85a11f2, lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-0983d77f-6ce9-482c-9faf-28788e2d2239, lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29, lk-100b766f-8a76-4127-8099-a83883f2299d, lk-12876869-2618-4a65-aa22-7713c85a11f2, lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-0983d77f-6ce9-482c-9faf-28788e2d2239, lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29, lk-100b766f-8a76-4127-8099-a83883f2299d, lk-12876869-2618-4a65-aa22-7713c85a11f2, lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-6b06288c2c8d04321d5c69e3 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-3.De bepalingen van boek VI, titel 2 zijn van toepassing op werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, [1 wanneer zij een betere bescherming bieden voor het welzijn van de werknemers op het werk]1.
----------
(1)<KB 2025-12-19/29, art. 5, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK II. - Inventaris
```

### wellbeing-at-work-code-2017 p-a46095c2e8cf0a7d7c82e7fc (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-4.� 1. De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen (met inbegrip van de eventuele gemeenschappelijke delen), en in de arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats. Indien nodig vraagt hij hiertoe alle nuttige informatie op bij de eigenaren [2 en uit andere bronnen, waaronder relevante registers waarvan een lijst ter beschikking is op de website van de FOD Werkgelegenheid]2.
De bepaling, bedoeld in het eerste lid, is niet van toepassing op de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. Intact materiaal dat in normale omstandigheden niet wordt beroerd, mag door monsternemingen, bedoeld om de inventaris op te stellen, niet beschadigd worden.
[1 Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal, [2 na inkapseling van asbesthoudend materiaal,]2 en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld.]1
� 2. [1 Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in � 1 bedoelde inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. In dat geval mag intact materiaal dat in normale omstandigheden niet wordt beroerd, beschadigd worden door monsternemingen.]1
----------
(1)<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6597dcf2955fd98eab96b849 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-5.[1 De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie.
Wanneer in het kader van de opmaak, de actualisering of de uitbreiding van deze inventaris monsters moeten worden genomen, wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5.
[3 Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]3]1
----------
(1)<KB 2023-02-12/02, art. 2, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2d82f22ddfead13acfa39e12 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-10.[1 � 1. De werkgever van een onderneming van buitenaf die bij een werkgever, een zelfstandige of een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vatten, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten.
Wanneer hij deze werken voor een werkgever uitvoert vraagt hij aan deze werkgever de delen van de inventaris, bedoeld in artikel VI.3-4, die relevant zijn voor het vermijden van de blootstelling aan asbest van de personen die de werken uitvoeren, en van andere personen die zich in de nabijheid van deze werkzaamheden bevinden.
Het is hem verboden de werkzaamheden aan te vatten, zolang de relevante delen van de inventaris hem niet ter beschikking zijn gesteld.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in een materiaal of constructie, past hij de bepalingen van deze titel toe.
� 2. Indien tijdens de uitvoering van de werkzaamheden bedoeld in � 1, de aanwezigheid wordt vastgesteld van mogelijk asbesthoudend materiaal dat niet in de inventaris is vermeld, meldt de werkgever van de onderneming van buitenaf dit onmiddellijk aan de opdrachtgever.
De werkgever van de onderneming van buitenaf legt de werkzaamheden stil in alle zones waar, op basis van deze vaststelling, mogelijk niet ge�nventariseerd asbesthoudend materiaal kan voorkomen, en in alle mogelijk gecontamineerde zones. Deze zones worden duidelijk aangegeven en afgebakend overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, en er worden gepaste maatregelen genomen om de toegang aan niet bevoegde personen te ontzeggen.
Het is hem verboden de werkzaamheden te hervatten tot dit materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt [2 , het werkplan, zoals bedoeld in de artikelen VI.3-43 en VI.3-51, indien nodig, is aangepast, en de ter bescherming van de betrokken werknemers adequate maatregelen zijn genomen]2.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in dit materiaal, past hij de bepalingen van deze titel toe.]1
----------
(1)<KB 2023-02-12/02, art. 5, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 9, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK III. - Beheersprogramma
```

### wellbeing-at-work-code-2017 p-c900bfec86466fd81b3f7f47 (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-11.� 1. De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op.
Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden.
Dit programma wordt regelmatig bijgewerkt.
� 2. Het beheersprogramma omvat :
1� een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;
2� de toe te passen preventiemaatregelen;
3� de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden.
[1 Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.]1
----------
(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>
Art.VI.3-12 .Na advies van de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1 wordt het beheersprogramma aangepast aan de evolutie van de toestand en wordt het voor advies voorgelegd aan het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-f7374c7f111037c04ec86788 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-13. Onder voorbehoud van de toepassing van de bepalingen van bijlage XVII van Verordening (EG) nr. 1907/2006 en van het koninklijk besluit van 23 oktober 2001 zijn de activiteiten die de werknemers aan asbestvezels blootstellen bij de winning van asbest, de vervaardiging en de verwerking van asbestproducten, dan wel de vervaardiging en de verwerking van producten die doelbewust toegevoegde asbest bevatten, verboden.
In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten.
```

### wellbeing-at-work-code-2017 p-d615debec3475752ed0d3d80 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-35. Het gezondheidsdossier wordt gedurende ten minste veertig jaar na het einde van de blootstelling bewaard.
Afdeling 4. - Informatie aan de werknemers
```

### wellbeing-at-work-code-2017 p-fa52c603c05858f286806d95 (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-36. V��r elke werkzaamheid waarbij de werknemers tijdens hun werk worden blootgesteld aan asbest krijgen deze werknemers en het Comit� de gepaste voorlichting over :
1� de mogelijke risico's voor de gezondheid van blootstelling aan asbest;
2� de grenswaarde en de noodzaak van toezicht op het asbestgehalte in de lucht;
3� de voorschriften betreffende hygi�nische maatregelen, met inbegrip van het rookverbod;
4� de te nemen voorzorgsmaatregelen voor het dragen en gebruiken van beschermingsmiddelen en -kledij;
5� de bijzondere voorzorgsmaatregelen om de blootstelling aan asbest zo laag mogelijk te houden.
Ingeval van werkzaamheden uitgevoerd op tijdelijke of mobiele bouwplaatsen, wordt het Comit� regelmatig ingelicht.
Afdeling 5. - Opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-c91c062c823529c83049891d (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-37.[1 � 1. Onverminderd de toepassing van de specifieke bepalingen van de artikelen VI.3-67 tot VI.3-72, verschaft de werkgever een passende theoretische en praktische opleiding aan alle werknemers die aan asbest worden of kunnen worden blootgesteld.
Deze opleiding wordt verstrekt voorafgaand aan de eerste mogelijke blootstelling en vervolgens jaarlijks, alsook wanneer aanvullende opleidingsbehoeften worden vastgesteld. De preventieadviseur-arbeidsarts en het Comit� geven een voorafgaand advies over het opleidingsprogramma en zijn uitvoering.
De duur van deze opleiding wordt afgestemd op de taken van de betrokken werknemers.
� 2. De inhoud van deze opleiding is voor de werknemers gemakkelijk te begrijpen. Zij wordt afgestemd op de kenmerken van het beroep van de werknemers en de specifieke taken en werkmethoden die met het beroep gepaard gaan. Zij verschaft hun de nodige actuele kennis en vaardigheden inzake preventie en veiligheid, met name met betrekking tot:
1� de eigenschappen van asbest en de effecten van asbest op de gezondheid bij blootstelling aan asbest, met inbegrip van het synergetische effect van roken;
2� de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
3� de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
4� de vereisten en voorschriften inzake het gezondheidstoezicht;
5� de veilige werkmethoden, beschermingsmiddelen en meettechnieken;
6� het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen;
7� de noodprocedures, met inbegrip van eerste hulp op de bouwplaats;
8� de ontsmettingsprocedures;
9� de verwijdering van afvalstoffen;
10� de reglementering inzake de bescherming van werknemers tegen de blootstelling aan asbest.
� 3. Deze opleiding wordt gegeven door een lesgever met aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest ingevolge de werkzaamheden van de werknemers waarvoor de opleiding bedoeld is.
Het gebruikte les- en cursusmateriaal, en de documentatie die aantoont dat de lesgever voldoet aan deze voorwaarden, worden ter beschikking gehouden van de met het toezicht belaste ambtenaar.
� 4. Iedere werknemer die de opleiding heeft gevolgd, krijgt een bewijs van deelname waarop de datum, duur, taal en inhoud van de opleiding worden vermeld, evenals de naam en kwalificatie van de lesgever.]1
----------
(1)<KB 2025-12-19/29, art. 19, 033; Inwerkingtreding : 22-12-2025>
Afdeling 6. - Algemene technische preventiemaatregelen
```

### fps-asbestos-faq p-a7d0cc0dfef8d6f3972b62e3 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Indien u als zelfstandige loodgieter/elektricien/bouwvakker/klusjesman/ ... in een bedrijf een opdracht gaat uitvoeren, is de werkgever van dat bedrijf verplicht u te informeren over de risico’s, en over de maatregelen die in dat bedrijf genomen worden om het welzijn van de werknemers te beschermen. U moet rekening houden met deze risico’s en de in het bedrijf geldende beschermingsmaatregelen ook naleven.
De werken mogen niet gestart worden zolang de relevante delen van de inventaris niet ter beschikking zijn gesteld.
Inventaris en beheersprogramma
Moet er altijd een inventaris worden opgemaakt? Wie moet dat doen?
Inventaris
De werkgever is verplicht een inventaris te laten opmaken van al het asbest en alle asbesthoudende materialen in alle delen van de gebouwen, met uitzondering van de moeilijk bereikbare gedeelten die onder normale omstandigheden geen blootstelling aan asbest kunnen veroorzaken. Daarnaast worden ook de asbestbevattende arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats in deze inventaris vermeld. De asbestinventarisverplichting voor werkgevers bestaat sinds 1995.
Voor het opstellen of uitbreiden van de inventaris moet de werkgever een beroep doen op een expert-asbestinventariseerder, namelijk:
een bevoegd persoon van een laboratorium dat erkend is voor de identificatie van asbestvezels in materialen, met actuele en grondige kennis van asbestmaterialen, toepassingen in gebouwen en technische installaties, en risicobeheersmaatregelen bij monsterneming;
een preventieadviseur gespecialiseerd in arbeidshygiëne, met dezelfde vereiste kennis en expertise;
een persoon die op basis van andere regelgeving, waaronder gewestelijke regelgeving (bijvoorbeeld een OVAM-asbestdeskundige), bevoegd is om asbest te inventariseren.
Een asbestinventaris mag intern worden opgesteld, op voorwaarde dat de inventariseerder onder één van bovenstaande categorieën valt.
Inventarissen die werden opgesteld vóór het in werking treden van het KB van 19 december 2025, blijven geldig.
Voor gebouwen die na 2001 zijn gebouwd, volstaat doorgaans een correcte vermelding van het bouwjaar om aan te tonen dat er bij de constructie geen asbesthoudende materialen werden gebruikt. Indien zich in het gebouw ook geen asbestverdachte arbeidsmiddelen of objecten bevinden, is geen verdere actie vereist.
In de thematische toelichting vindt u meer informatie over het beheer en de opvolging van de inventaris, en de bouwjaargebonden proportionaliteit.
Beheersprogramma
Wanneer uit deze inventaris blijkt dat er asbest in de onderneming aanwezig is, stelt de werkgever een beheersprogramma op. Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden. Het beheersprogramma omvat: een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal; de toe te passen preventiemaatregelen; de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden (b.v. verwijderen, fixeren, inkapselen, onderhouden, herstellen of). De prioriteit moet liggen bij verwijdering.
Ik ben aannemer en ga een privéwoning renoveren. Mogen mijn werknemers de werken zonder meer starten?
Neen. Een werkgever die bij een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vangen, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten. Het gaat dan wel enkel over de materialen die blootstelling voor de werknemers kunnen veroorzaken (bijvoorbeeld: bij de verwijdering van een asbestdak hoeft geen inventaris van het hele gebouw te worden opgesteld).
Er zijn twee mogelijkheden:
Duidelijk afgebakende werkzaamheden aan welomlijnde structuren, uitgevoerd door vakmensen die gespecialiseerd zijn in die structuren . Voorbeeld: verwijdering van een asbestverdacht dak.
```

### fps-asbestos-faq p-90de5414319118468b365f02 (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Men kan ook nagaan of er een post-interventie-dossier bouw ter beschikking is en of hier informatie m.b.t. asbest in terug te vinden is (Koninklijk Besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, artikelen 34 t.e.m. 36 (en 36bis).
Men kan aannemen dat een aantal particulieren die (nog) niet over een asbestinventaris beschikken het dak vooraf laten analyseren (bij een erkend asbestlaboratorium) om zekerheid te krijgen over de aard van het materiaal, gezien de hogere kost van asbestverwijdering.
ndien er geen twijfel is:
omdat het overduidelijk om een asbesthoudende toepassing gaat, dan wordt het als asbesthoudend verwijderd;
omdat het gebouw dateert van na 2001 en geen asbest bevat, dan zijn er geen asbestmaatregelen nodig.
In geval van twijfel dan dienen de betrokken toepassingen geïnventariseerd worden door een expert inventariseerder. De aannemer kan voor deze identificatie zelf een beroep doen op een erkend laboratorium voor de analyse van asbest in materialen (opgenomen in definitie expert-inventariseerder).
Grotere of complexere renovaties/afbraakwerken waarbij meerdere structuren of uiteenlopende materialen worden beroerd .
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Indien niet, moet voorafgaand aan de werken een erkend asbestinventariseerder aangesteld worden om de delen van het gebouw waar interventies zullen gebeuren te inventariseren.
Vallen ook monsternemers (als deeltaak van de asbestinventariseerders) onder de bepalingen van de eenvoudige handelingen en de desbetreffende maatregelen?
Neen. Een monstername in het kader van een asbestinventaris heeft uitsluitend tot doel vast te stellen of het betrokken materiaal al dan niet asbest bevat. Het betreft een diagnostische handeling waarbij slechts zeer beperkte hoeveelheden materiaal worden verwijderd. Dit vormt geen verwijderingsactiviteit in de zin van hoofdstuk X van titel 3 van boek VI van de codex. De algemene bepalingen van deze titel zijn wél van toepassing op werkzaamheden die dergelijke monsternames omvatten.
Verbodsbepalingen
Mag mos verwijderd worden van daken met asbestcementen golfplaten of leien?
Veel asbesthoudende daken op basis van asbestcement golfplaten of leien hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd. Zelfs het gebruik van water met een gewone tuinslang bij het reinigen kan leiden tot het vrijstellen van zeer kleine druppeltjes van de spuitnevel die asbestvezels bevatten en dit kan ook leiden tot contaminatie van oppervlakken in de omgeving met asbestvezels.
Asbestcementdaken zijn vaak begroeid met mos en korstmossen. Mos- en korstmosgroei kan ook de vezelvrijgave beperken. Door laboratoriumanalyses worden regelmatig vezels in mos aangetroffen. Het verwijderen van mos kan juist vezels losmaken en verspreiden. Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden. De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating. Immers, bij het beheer van asbesthoudende materialen dient prioriteit gegeven te worden aan verwijdering, zoals bepaald in artikel VI.3-11 van de codex.
Moet een dak van asbestcement (golfplaten/leien) dat niet zichtbaar beschadigd is verwijderd worden?
Dergelijk dak moet niet onmiddellijk verwijderd worden. Echter, veel asbestcementen daken (golfplaten of leien) hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd.
Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak. De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen.
In het beheersplan moeten maatregelen worden vermeld die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden. Hierbij wordt prioriteit toegekend aan de verwijdering van asbesthoudend materiaal.
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (context by lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (cited by lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29)

```text
Art. VI.3-55.� 1. Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft en voor zover de volgende voorwaarden vervuld zijn :
1� de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;
2� het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;
3� de temperatuur van de leiding bedraagt zowel intern als extern maximum 30 � C;
4� de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar en kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;
5� de isolatie is niet omgeven door een harde mantel;
6� de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;
7� de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;
8� de concentratie aan asbestvezels in de omgevingslucht is niet hoger dan [1 ��n tiende van de grenswaarde]1.
� 2. In afwijking van het bepaalde in � 1, mag de couveusezak-methode voor het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan :
1� uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de toepassing van enige andere methode;
2� de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27 [1 , alsook de voorziene maatregelen in geval zich een incident zou voordoen]1.
----------
(1)<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-83f0271b5b732de0792dfc63 (context by lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29)

```text
Art. VI.3-56. De voorwaarden en nadere regels voor de toepassing van de couveusezak-methode zijn vervat in bijlage VI.3-3.
```

### wellbeing-at-work-code-2017 p-35d2f33ec5602d6707e47a30 (context by lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29)

```text
Art. VI.3-59.[1 Tijdens het werken met couveusezakken voert het laboratorium bedoeld in artikel VI.3-18 per achturige werkdag minstens ��n representatieve persoonlijke meting per representatieve blootstellingsgroep en minstens ��n omgevingsmeting uit.]1
De werkgever bepaalt vooraf welke maatregelen zullen genomen worden wanneer het resultaat van de meting van de concentratie aan asbestvezels in de omgevingslucht hoger is dan [1 ��n tiende van de grenswaarde]1.
Indien een overschrijding van deze concentratie wordt vastgesteld, wordt de met het toezicht belaste ambtenaar hiervan op de hoogte gesteld evenals van de meetresultaten en de maatregelen die door de werkgever werden genomen.
----------
(1)<KB 2025-12-19/29, art. 29, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (cited by lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (context by lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a5fd3ec382825d0f223e9879 (context by lk-100b766f-8a76-4127-8099-a83883f2299d)

```text
Art. VI.1-47. Indien de aanwezigheid van ��n of meer agentia in de vorm van gas, damp of deeltjes in suspensie in de lucht op de arbeidsplaats niet kan worden uitgesloten, moet er een beoordeling van de situatie worden uitgevoerd om vast te stellen of de grenswaarden worden nageleefd.
Bij deze beoordeling moeten er zorgvuldig gegevens worden verzameld over alle factoren die van invloed kunnen zijn op de blootstelling, bijvoorbeeld :
1� de gebruikte of voortgebrachte agentia;
2� de activiteiten, de technische uitrustingen en de fabricageproc�d�s;
3� de verdeling in de tijd en in de ruimte van de concentraties van de agentia.
```

### wellbeing-at-work-code-2017 p-2279e403a9e7a055543df986 (cited by lk-100b766f-8a76-4127-8099-a83883f2299d)

```text
Art. VI.1-48. � 1. Een grenswaarde wordt nageleefd indien uit de beoordeling blijkt dat de blootstelling de grenswaarde niet overschrijdt.
Indien de verzamelde gegevens niet volstaan om op betrouwbare wijze vast te stellen of de grenswaarden worden nageleefd, moeten zij worden aangevuld met metingen op de arbeidsplaats.
� 2. Blijkt uit de beoordeling dat een grenswaarde niet wordt nageleefd, dan :
1� moeten de oorzaken van de overschrijding onverwijld worden vastgesteld en dienen er onmiddellijk maatregelen te worden uitgevoerd om verbetering te brengen in de situatie;
2� moet de situatie vervolgens opnieuw worden beoordeeld.
� 3. Indien uit de beoordeling blijkt dat de grenswaarden worden nageleefd, moeten daarna met passende tussenpozen, bepaald in overleg met het Comit� en met de interne of externe dienst, controlemetingen worden verricht.
Hoe dichter de gemeten concentratie bij de grenswaarde ligt, hoe vaker deze controlemetingen plaats moeten hebben.
� 4. Indien uit de beoordeling blijkt dat de grenswaarden, gezien het soort arbeidsproces, op langere termijn worden nageleefd en een ingrijpende wijziging van de omstandigheden op de arbeidsplaats die tot een verandering van de blootstelling van de werknemers zou kunnen leiden, niet werd aangebracht, dan kan de frequentie van de controlemetingen om na te gaan of de grenswaarden worden nageleefd, worden verminderd.
In dit geval dient regelmatig te worden nagegaan of de resultaten van deze beoordeling nog steeds gelden.
De vermindering van de frequentie van de controlemetingen gebeurt volgens de regels vastgesteld in artikel VI.1-18, tweede lid.
```

### wellbeing-at-work-code-2017 p-0ccc508d59411d40ac3c8ec4 (context by lk-100b766f-8a76-4127-8099-a83883f2299d)

```text
Art. VI.1-49. De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58.
```

### wellbeing-at-work-code-2017 p-4e7c387f5baf555b3ceff307 (context by lk-12876869-2618-4a65-aa22-7713c85a11f2)

```text
Art. X.1-5.� 1. De werkgever onderwerpt de nachtarbeiders en de werknemers in ploegendienst aan een voorafgaande gezondheidsbeoordeling, zoals bedoeld in artikel I.4-25, alvorens zij voor nacht- of ploegenarbeid worden ingezet, waarbij hij nagaat of de individuele eigenschappen van de werknemer verenigbaar zijn met alle risico's waarmee nachtarbeid of ploegenarbeid gepaard gaat.
� 2. De nachtarbeiders en de werknemers in ploegendienst bij wie de in artikel X.1-2 bedoelde risicoanalyse geen andere risico's heeft aangetoond dan die waarmee nachtarbeid of ploegenarbeid gepaard gaat, worden [1 ...]1, aan een periodieke gezondheidsbeoordeling onderworpen, overeenkomstig de bepalingen van artikel I.4-29.
[1 ...]1
� 3. Wanneer de in artikel X.1-2 bedoelde risicoanalyse bijzondere risico's of lichamelijke of geestelijke spanningen heeft aangetoond, zoals bedoeld in artikel X.1-2, � 2, wordt de periodieke gezondheidsbeoordeling [1 ...]1 met gerichte onderzoeken aangevuld.
Die gerichte onderzoeken bestaan in de opsporing van de vroegtijdige en omkeerbare effecten van de met nacht- en ploegenarbeid gepaard gaande schade zoals slaapstoornissen, neuropsychologische stoornissen, gastro-intestinale aandoeningen, cardiovasculaire aandoeningen en fysieke vermoeidheid.
----------
(1)<KB 2019-05-14/07, art. 20, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-588799bebcab0eb6f45cbffd (cited by lk-12876869-2618-4a65-aa22-7713c85a11f2)

```text
Art. X.1-6. De werkgever moet er via gepaste organisatorische maatregelen voor zorgen dat de interne of externe dienst in voldoende mate beschikbaar zijn voor de nachtarbeiders en de werknemers in ploegendienst om die werknemers een graad van bescherming van hun gezondheid te garanderen die is afgestemd op de aard van hun werk en gelijkwaardig is aan die van de andere werknemers.
Hij moet eveneens de nodige maatregelen nemen om die werknemers de passende eerste hulpverlening te verschaffen.
```

### wellbeing-at-work-code-2017 p-e3834f1f5f8ceafa92884b1c (context by lk-12876869-2618-4a65-aa22-7713c85a11f2)

```text
Art. X.1-7. De werkgever zorgt ervoor dat aan de nachtarbeider en de werknemer in ploegendienst informatie wordt verstrekt over :
1� de risico's waarmee nacht- of ploegenarbeid gepaard gaat, en over de bijzondere risico's of lichamelijke of geestelijke spanningen, bedoeld in artikel X.1-2, � 2;
2� de maatregelen genomen bij toepassing van artikel X.1-3;
3� de wijze waarop de beschikbaarheid van de interne of externe dienst alsook de verstrekking van de eerste hulp wordt georganiseerd.
TITEL 2. - UITZENDARBEID
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (context by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (cited by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### wellbeing-at-work-code-2017 p-b86184b8f8d5e1edc8249485 (context by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-52. De toepassing van de technieken bedoeld in dit hoofdstuk doet geen afbreuk aan de toepassing van de andere bepalingen van deze titel, tenzij er in hoofdstuk X van deze titel specifieke bepalingen zijn vastgesteld.
```

### wellbeing-at-work-code-2017 p-3d318244f777fa2aef748ae0 (context by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-42.V��r het uitvoeren van de eigenlijke werkzaamheden en voor zover dit technisch mogelijk is, bij werken aan installaties, machines, ketels, enz., onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden [1 behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling]1.
Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe.
----------
(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8dd9b31d16f11672b1396068 (cited by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-43.V��r de aanvang van de werkzaamheden stelt de werkgever een werkplan op.
Dit werkplan vermeldt de maatregelen die worden genomen en de informatie die wordt verstrekt om [2 het welzijn]2 van de werknemers te waarborgen, inzonderheid :
a) het asbest of het asbesthoudend materiaal verwijderen voordat herstel- of onderhoudswerkzaamheden worden uitgevoerd, behalve wanneer deze verwijderingswerken voor de werknemers een groter risico zouden inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;
c) de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;
d) de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;
e) het verstrekken van de PBM bedoeld in artikel VI.3-47;
f) de opgave van de kenmerken van de apparatuur die gebruikt wordt voor :
1� de bescherming en ontsmetting van de met de werkzaamheden belaste werknemers;
2� de bescherming van de andere personen die zich op of nabij de arbeidsplaats bevinden;
g) de opgave van de procedure die zal worden gevolgd wanneer de herstelwerkzaamheden of onderhoudswerkzaamheden be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn.
De met het toezicht belaste ambtenaren ontvangen op hun verzoek en v��r aanvang van de werkzaamheden een kopie van het werkplan.
Dit werkplan bevindt zich op de plaats waar de werkzaamheden worden uitgevoerd en kan door de werknemers, het Comit� en de met het toezicht belaste ambtenaren worden ingezien.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 9, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-9c4ca5166393446c3050cd98 (context by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-44. De werkgever neemt collectieve preventiemaatregelen zoals de isolering, ventilatie, afzuiging, bevochtiging, onderhoud van de lokalen, keuze van de technieken, apparatuur en gereedschap, en het ter beschikking stellen van sanitaire installaties.
```

### wellbeing-at-work-code-2017 p-de3a89441c9c9081c213697a (context by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.2-15.In afwijking van artikel I.4-89, wordt het gezondheidsdossier van een werknemer blootgesteld aan een [1 kankerverwekkend, mutageen of [2 reprotoxisch agens of agens met hormoonontregelende eigenschappen]2]1 bedoeld in artikel VI.2-2, gedurende veertig jaar na het einde van de blootstelling, bijgehouden door het departement of de afdeling van de interne of externe dienst, belast met het medisch toezicht.
----------
(1)<KB 2017-07-21/40, art. 5, 002; Inwerkingtreding : 21-09-2017>
(2)<KB 2023-07-02/02, art. 6, 024; Inwerkingtreding : 28-07-2023>
TITEL 3. - ASBEST
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-aef756fd49661ab3563aaa0f (cited by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

```text
Art. VI.3-1.Onverminderd het toepassingsgebied bedoeld in artikel I.1-2, is deze titel eveneens van toepassing op de erkende ondernemingen bedoeld in artikel 6bis van de wet [1 en op de ondernemingen opgenomen in de lijst bedoeld in artikel VI.4-23]1.
----------
(1)<KB 2025-12-19/29, art. 3, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6fac31ca15e05925591276a7 (context by lk-17dc527c-4ba0-46e3-a9df-ed4afaa0f45a)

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

