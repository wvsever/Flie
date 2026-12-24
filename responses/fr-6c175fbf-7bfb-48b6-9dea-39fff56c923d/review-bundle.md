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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-3642b7cf-be2f-4b7a-af7c-c09294afad29

- inputSha256: `41fbace4678d75c77715c8061448c8d3fd2f4e5a81998603b7c443a1d90b98c3`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-898952e792fb026a51b9d2c7 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e73b13cfd96eeeb6f8c4bba6 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-57200b9ccafdb4d5dc6ab68c (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e4ddcc05045f1f43fe4ef40f (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-b6db89496f98da9b83db858d (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3642b7cf-be2f-4b7a-af7c-c09294afad29","kind":"deadline","title":"PC 124 stamp contributions: paid quarterly by the last day of the month after the quarter; 10% surcharge and late interest","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"Artikel 7. De in de artikelen 2 en 3 bedoelde Article 7. Les cotisations visées aux articles 2 et 3"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"plus tard le dernier jour du mois qui suit le"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"exclusivement par versement ou virement au crédit"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"in de loop van de 3e maand van elk kwartaal aan de chaque trimestre aux employeurs visés à"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"inningsorganisme geldt ais betalingsdatum. perception."},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-57200b9ccafdb4d5dc6ab68c","quote":"l'employeur d'une majoration de cotisation de 10%"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-57200b9ccafdb4d5dc6ab68c","quote":"verwijlintrest is verschuldigd vanaf het verstrijken des cotisations."},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"Artikel 9. De erkende sociale secretariaten van Article 9. Les secrétariats sociaux agréés des"},{"id":"e9","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"werkgevers beschikken over een termijn van 20 employeurs disposent d'un délai de 20 jours"},{"id":"e10","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"werkdagen vanaf het verstrijken van de in artikel 7, ouvrables à partir de l'expiration du délai fixé à"},{"id":"e11","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"die zij binnen die termijn van hun aangeslotenen ont reçus de leurs affiliés dans ce délai."},{"id":"e12","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"tewerkstellingen van personen met een s'applique pas aux occupations des personnes"},{"id":"e13","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"avec un contrat d'occupation d'étudiants, visé au"},{"id":"e14","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e16","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e17","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e18","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e19","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur"},{"id":"e20","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e21","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e22","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e23","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"PC 124 employers and temporary work agencies owing fidelity and bad-weather stamp contributions.","evidenceIds":["e1"]},"action":{"text":"Must pay the contributions quarterly to the collection body by the last day of the month following the quarter, only by deposit or transfer to its account using the transfer form it sends during the third month of each quarter; the payment date is the date of crediting to the collection body's account.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Late payment gives rise to a 10% contribution surcharge and late-payment interest at the social security rate from the end of the payment period until payment.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Approved social secretariats of employers have 20 working days from the expiry of the Art. 7 period to pass on to the collection body the contributions they received from their affiliated employers within that period (Art. 9); for contributions paid in time through such a secretariat the date credited to the collection body may therefore fall after the Art. 7 deadline. Art. 9 does not state how this affects the Art. 8 surcharge; not determined here.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Art. 1 § 1: the agreement does not apply to persons employed under a student employment contract (Title VII of the Act of 3 July 1978), so no contributions under Art. 7 are owed for that employment.","evidenceIds":["e12","e13"]},{"text":"From 1 January 2019 (Art. 1 § 2 as replaced by the PC 124 agreement of 14 February 2019): the provisions on payment of contributions and on the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium.","evidenceIds":["e14","e15","e16","e21"]},{"text":"From 1 January 2019 (same paragraph): the provisions on payment of contributions and on the issue and valuation of fidelity stamps do not apply to a foreign employer established in an EU Member State, and the workers it employs temporarily in Belgium, where those workers already receive for their period of work in Belgium benefits comparable to fidelity stamps; under Art. 1 § 3 the collection body's finding that the provisions do not apply holds only subject to the Social Law Inspection not finding that no comparable premium is paid.","evidenceIds":["e14","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Last day of the month following each quarter; payment date = date credited.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Late surcharge 10% of the amount due, plus interest.","evidenceIds":["e6"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Art. 8 (p-57200b9ccafdb4d5dc6ab68c) is outside the assigned passages and cited as context. Art. 6 (p-898952e792fb026a51b9d2c7) charges the non-profit association Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK) / Office patronal d'organisation et de contrôle des régimes de sécurité d'existence (OPOC) with collection on behalf of the Fund; current collection practice and payment channels may differ; not verified.","LR5 improvement 2026-12-11: Art. 9 (p-e4ddcc05045f1f43fe4ef40f), the 20-working-day period for approved social secretariats, added as an exception, so that the crediting-date rule is read together with the secretariat period; its effect on the Art. 8 surcharge is left unknown.","LR5 improvement 2026-12-11: the student-contract exclusion of Art. 1 § 1 (p-4559eda960173cb7f0cdb102) and the foreign-employer exclusions of Art. 1 § 2 as replaced from 1 January 2019 by Art. 2 of the PC 124 agreement of 14 February 2019, with the Art. 1 § 3 Inspection reservation, added as exceptions, with the same evidence as companion records lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab and lk-125c40eb-b386-405a-9584-104d13e65065. Before 1 January 2019 the original Art. 1 § 2 (p-206e94735a37712e7e019199, p-7c2331d36f16420c62f5465e) excluded from the payment provisions an EU-established foreign employer whose workers already received benefits equivalent to both bad-weather and fidelity stamps; that earlier version is not quoted here. The flexi-job exclusion of uncertain binding status is recorded in lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab and not repeated here.","LR5 improvement 2026-12-11: the stale note that the collection body of Art. 6 was not re-read replaced by its identity as named in Art. 6.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e22","e23"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 7, Art. 8, Art. 9, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9a4b9d71-d7be-4442-a816-9feda8d5a654

- inputSha256: `2281a010ead6a6bd16cb7c614476ad1131f07144b2076699cbec9100a63c4f9c`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (context), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4b9d71-d7be-4442-a816-9feda8d5a654","kind":"obligation","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 4): employer informs the PC 124 chair in writing, copy to the union delegation","actor":{"text":"PC 124 employer that wishes to employ students on Saturdays under art. 53bis of the working-time CAO of 22 December 2005 (a derogation from art. 4, 2° of the Act of 6 April 1960 on the execution of construction works).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Informs the chair of the Joint Committee for Construction in writing; a copy of the letter goes to the union delegation where the company has one.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"The CAO entered into force on 1 September 2014 for an indefinite period; the agreement sets no deadline for the letter beyond it being a prior formality (chapter heading 'Voorafgaande formaliteiten').","evidenceIds":["e6","e1"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; no royal decree declaring it generally binding is archived in the repo, so binding force for non-member employers is unverified. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","Students remain subject to the general rules on student employment (contract, Dimona, student quota) and youth protection, which are not covered here.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise."},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'\" d'occuper des"},{"id":"e6","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e8","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e7","e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a8218031-50cb-4526-a771-1e9c6f7c786a

- inputSha256: `0acbbb3a7fd3038ced6e336d3ede5b7d7950ef26dc55c75294cbf596d8321582`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (context), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (cited), pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a8218031-50cb-4526-a771-1e9c6f7c786a","kind":"prohibition","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 5): no activities forbidden for young workers under the royal decree of 3 May 1999","actor":{"text":"PC 124 employer employing students on Saturdays.","evidenceIds":["e1","e2"]},"action":{"text":"May not employ students on activities that are not allowed under the well-being code (royal decree of 3 May 1999 on the protection of young people at work).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Context: art. 6 requires a risk analysis based on the job description (toolbox meeting) before the first employment, evidenced by a document signed by the student.","evidenceIds":["e5"]}],"timing":[{"text":"Since 1 July 2023, art. 8bis of the basic safety training CAO of 12 May 2022 (inserted by art. 7 of the agreement of 26 June 2023) requires Saturday students to follow basic safety training within the 5 working days as determined by the student's work regime, without prejudice to the royal decree of 7 April 2023; art. 8bis inserted in this CAO by art. 6 of the same agreement only states that this chapter does not affect those basic safety training rules.","evidenceIds":["e6"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; no royal decree declaring it generally binding is archived in the repo, so binding force for non-member employers is unverified. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","The CAO only refers to the royal decree of 3 May 1999, which is itself not archived; its rules are now in book X title 3 of the Code on well-being at work, archived as wellbeing-at-work-code-2017 (see the follow-up below).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Follow-up 2026-12-09: the royal decree of 3 May 1999 is not archived, but the provisions that took its place, book X title 3 (young people at work) of the Code on well-being at work, are archived as wellbeing-at-work-code-2017 (Justel consolidated text updated to 3 June 2026) and arts. X.3-2 and X.3-8 to X.3-11/1 were read; that title 3 reproduces the 1999 decree was not verified against the decree. The Code confirms that there is a list of forbidden work for young people at work, a term that includes student-workers under a student employment contract (art. X.3-2, 1°, e)): art. X.3-8 (p-99eee061294d1ca3cbfbc025) forbids work regarded as dangerous and in any case the agents, processes, works and places of annex X.3-1. A reviewer should note that the ban is not absolute for students: art. X.3-11 (p-62176f84d4d93e814357c1a1, as replaced from 30 June 2019) lifts it for student-workers who are at least 18, follow a course of study matching the work, where the employer takes the prevention measures of art. X.3-10, § 1, 3° and 4° and first asks the opinion of the committee and the prevention adviser, and art. X.3-11/1 forbids student-workers to operate motorised handling equipment, with a conditional exception from 18 for a platform truck or pallet truck. Annex X.3-1 itself was not read. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"bescherming van jongeren op het werk). des jeunes au travail)."},{"id":"e5","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-cf18eb95d7fe5f774b8531f3","quote":"Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e8","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e7","e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d6d2ae58-4d1d-4c9f-8282-304368beccba

- inputSha256: `c23fd7e853fef52e96f3902d0aa7f1301357aa3deb326923e0d4be3c93e0e8f3`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d6d2ae58-4d1d-4c9f-8282-304368beccba","kind":"prohibition","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 7): no students on a Saturday when economic temporary unemployment applies in that week or the next","actor":{"text":"PC 124 employer employing students on Saturdays.","evidenceIds":["e1"]},"action":{"text":"Must not employ students on a Saturday when there is effective temporary unemployment for economic reasons.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The relevant period is the week of that Saturday and the following week ('in de week van en volgend op die zaterdag').","evidenceIds":["e4"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; no royal decree declaring it generally binding is archived in the repo, so binding force for non-member employers is unverified. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","The text does not say whether the economic unemployment must concern the same workers, the same site or any worker of the company; read literally it refers to effective economic temporary unemployment in the company. Interpretation unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"economische reden is in de week van en durant la semaine et celle qui suit ce samedi."},{"id":"e5","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-946a6365-1058-49c3-a086-cb79f17fd260

- inputSha256: `cd8b0fa72fbe1fea45672939adece65827c33d0c7a4d8efee1733ac01ff7299e`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (context), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (cited), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (context), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-946a6365-1058-49c3-a086-cb79f17fd260","kind":"obligation","title":"PC 124 stamps: the collection body assesses whether a foreign scheme is comparable; finding subject to inspectorate findings (CAO 14 February 2019 art. 3)","actor":{"text":"Foreign employer established in an EU Member State that posts workers to Belgium in PC 124 activities and invokes a scheme comparable to the fidelity stamps, and the collection body.","evidenceIds":["e1","e2","e8"]},"action":{"text":"The collection body judges whether the scheme is comparable and communicates its findings to the foreign employer; on request the employer provides the necessary additional information.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The assessment concerns the fidelity-stamp exemption of art. 1 § 2 of the 2013 CAO as replaced by art. 2 of this CAO: the provisions on contributions and on issuing and valuing fidelity stamps do not apply to a foreign employer established in an EU Member State, and to the workers it temporarily employs in Belgium, when those workers already receive, for their period of employment in Belgium, benefits comparable to the fidelity stamps.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"A finding that the fidelity-stamp contribution provisions do not apply holds only as long as the Social Laws Inspectorate makes no findings showing that the employer does not in fact pay a comparable premium.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-38a404d93d62da4f2b3ca7e81434bffb (batch P1-039).","Source is the deposited PC 124 collective agreement of 14 February 2019 (151099/CO/124) with the registry's erratum. It was declared generally binding by royal decree of 23 June 2019 (archived as pc124-stamps-cao-binding-2019-06-23, Belgian Official Gazette table of contents of 11 July 2019), which reproduces the agreement. Art. 4 (context): in force 1 January 2019, same duration and termination as the CAO of 12 September 2013 it amends (indefinite). Later amendments of the 2013 stamps CAO after 2019 were not searched.","No deadline or form for the assessment or the additional information is set in the passage.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-12: actor narrowed and a condition added from art. 2 (art. 1 § 2 of the 2013 CAO as replaced): the fidelity-stamp exemption that the comparability finding concerns exists only for a foreign employer established in an EU Member State. Art. 3 itself does not restrict who may invoke a comparable scheme; it is an inference that a finding cannot exempt a non-EU employer. Negative scenario: an employer established outside the EU that invokes a comparable home-country premium gets no fidelity-stamp exemption under art. 1 § 2, so the contribution and stamp provisions are not displaced by this assessment."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime"},{"id":"e2","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception"},{"id":"e3","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"niet vergelijkbaar is overeenkomstig het non conformément à l'alinéa précédent, et"},{"id":"e4","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"voorgaande lid, en deelt zijn bevindingen mee aan communique ses constatations à l'employeur"},{"id":"e5","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"bezorgt de buitenlandse werkgever aan het fournit des informations nécessaires"},{"id":"e6","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e7","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"toch geen vergelijkbare premie betaalt.\" tout pas de prime comparable.\""},{"id":"e8","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3

- inputSha256: `e140b4848438364b4ed7bdf383271ef0f315ebd4b7e0d7e3255e07168aa7336c`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (cited), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3","kind":"amendment","title":"PC 124 travel CAO 2019 art. 12 §§ 1-3: in force 1 December 2019 for an indefinite period, replaces the CAO of 12 June 2014; arts. 1 and 10 from 1 January 2019","actor":{"text":"Parties to the PC 124 travel-cost agreement of 30 September 2019 and the employers and workers it covers.","evidenceIds":["e1"]},"action":{"text":"The agreement enters into force on 1 December 2019 for an indefinite period, may be adapted to other PC 124 agreements, and replaces the travel-cost CAO of 12 June 2014 (123377/CO/124).","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"Arts. 1 (scope incl. dual-learning youth) and 10 (mobility day) take effect from 1 January 2019; art. 5 § 5 has a deferred effect (separate proposition).","evidenceIds":["e5"]}],"timing":[{"text":"Termination by any party with six months' notice by registered letter to the PC 124 chair.","evidenceIds":["e3"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-6e8c6c669f9a0f79208290ac","quote":"artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c

- inputSha256: `17622c6c3cb89a287788aa1b0a824204094ebb082a2ce0032fe0df5ee8f74a19`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (context), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (cited), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c","kind":"definition","title":"PC 124 travel CAO 2019 art. 3: allowances based on actual kilometres; method agreed at company level, train-card distance for rail, Google Maps on dispute","actor":{"text":"PC 124 employer calculating travel-cost reimbursement and mobility allowance.","evidenceIds":["e1"]},"action":{"text":"The amounts are calculated on the actual number of kilometres travelled; the method and arrangements for measuring the distance are set in consultation at company level.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For train travel the actual distance is always the number of kilometres on the train card or the NMBS/SNCB website.","evidenceIds":["e4"]}],"exceptions":[{"text":"If no method is set at company level, or in case of dispute, the kilometres are determined with the Google Maps route planner, taking account of the route actually travelled.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Flie mileage features must not assume a single calculation method; the company-level method governs, with the Google Maps fallback only absent agreement or on dispute.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"worden met het reëel afgelegde traject. compte du trajet réellement parcouru."},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9747ec07-467f-4889-8ef5-66d5a5dcd787

- inputSha256: `394b6516c3eac5b38e313141898e6ba16b3886463c216057c046e55b7ac7ff64`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (cited), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (context), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (cited), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9747ec07-467f-4889-8ef5-66d5a5dcd787","kind":"financial","title":"PC 124 travel CAO 2019 art. 4: travel-cost reimbursement from the first kilometre under scale A (train) or B (other means), combined modes calculated separately","actor":{"text":"PC 124 employer reimbursing blue-collar workers' travel costs.","evidenceIds":["e1"]},"action":{"text":"Reimburses travel costs from the first kilometre: scale A gives the weekly amount per train-card distance for train travellers; scale B gives the weekly amount for the actual total daily distance for other means of transport.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"When several means of transport are used, the contribution is calculated separately for the train part (scale A) and the other part (scale B) and added up.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of the travel-cost reimbursement of art. 4 and the mobility allowance (art. 6, in the 2019 wording and as replaced from 1 September 2023 and 1 October 2026, which keep this substitution).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Scales A and B are adapted at each change in railway tariffs; each new scale is deposited at the FPS Employment registry after agreement of the signatory parties.","evidenceIds":["e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","The scale amounts are in separately deposited scale documents (archived scale sources pc124-barema-a-2026-02-01 and pc124-barema-b-2026-02-01 were not read for this proposition).","LR5 improvement 2026-12-11: added the bicycle allowance (art. 6) as an exception to the art. 4 reimbursement.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre."},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"totale afstand die per dag wordt afgelegd. réellement parcourue par jour."},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e14","e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 4, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c065dfa8-d7d3-4033-aba4-daff86430744

- inputSha256: `dc162d8b0d68f2d578b97fc58f8913b5a76aa1e3abc0aebfb1b33a448fcfee46`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-b0370f71ff5bf31e05189b19 (context), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (cited), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c065dfa8-d7d3-4033-aba4-daff86430744","kind":"obligation","title":"PC 124 travel CAO 2019 art. 9: mobility allowance on the payslip and a monthly written per-day kilometre detail, unless the worker or union delegation dispenses","actor":{"text":"PC 124 employer paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"States the mobility allowance amount on the payslip and gives the worker each month a written detail listing per day the actual kilometres (per the art. 3 method applied) and the amount granted, together with the payslip.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The worker individually or the union delegation collectively can dispense the employer from the monthly detail; existing company-level arrangements on the distance calculation method are not affected.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Differs from the quarterly detail in the 2011 working-conditions CAO (existing proposition lk-94d596fb-056f-43bc-9cf3-7ff96b214452), which may have been superseded by the 2014 and 2019 travel-cost agreements; check which rule applies to the period concerned.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire."},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-940116fc-c2fe-44fd-b947-c654e43af560

- inputSha256: `9e98aaa004466ccf6c3fe2922d8ba614f01f3200af52030b39925f2a3f778b18`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-4ecb9ec4a302af2a5bdaebec (cited), pc124-cao-2019-09-30-travel/p-52cfe2e7cc6b5001e5b36441 (cited), pc124-cao-2019-09-30-travel/p-8262e0ee12922336ba6a91dc (context), pc124-cao-2019-09-30-travel/p-046873c5553234bdf81b9b70 (cited), pc124-cao-2019-09-30-travel/p-1da68a93dc586a20c53ab09c (cited), pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (cited), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2026-02-05-travel/p-a371ed733b548acf050c5e94 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (cited), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-940116fc-c2fe-44fd-b947-c654e43af560","kind":"obligation","title":"PC 124 travel CAO 2019 art. 2: employer contributes to home-work travel by reimbursing travel costs and paying a mobility allowance, also when it provides a vehicle","actor":{"text":"PC 124 employers and their blue-collar workers (art. 1; mobility allowance provisions also cover young people in dual learning).","evidenceIds":["e9"]},"action":{"text":"Workers travel between home and the registered office or workplace by their own means unless the employer provides a vehicle; the employer must contribute to the worker's costs by reimbursing travel costs calculated on railway tariffs when the worker travels by own means, supplemented by a mobility allowance that is also due when travelling in an employer-provided vehicle. From 1 January 2026 art. 1 also provides that trips to and from places where planned winter training is given give rise to these contributions (travel-cost reimbursement and mobility allowance) under the agreement's rules and conditions (amending agreement of 5 February 2026, 198496/CO/124, art. 3; its generally binding decree is not archived).","evidenceIds":["e1","e2","e3","e4","e5","e6","e10","e11","e12"]},"conditions":[{"text":"With an employer vehicle, the worker receives travel-cost reimbursement for any trip between home and the agreed pick-up point and the mobility allowance for the whole route; the pick-up point is agreed at company level.","evidenceIds":["e8"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of travel-cost reimbursement and mobility allowance.","evidenceIds":["e7"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Related older reading: existing propositions on the 2011 working-conditions CAO (e.g. lk-23236fa4-f425-4b38-80bf-a78114252b06) describe the predecessor rules; this proposition reflects the 2019 text.","LR5 improvement 2026-12-11: added the extension of art. 1 to trips to and from planned winter training, from 1 January 2026 (198496/CO/124 arts. 3 and 6).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4ecb9ec4a302af2a5bdaebec","quote":"Tegemoetkoming in de Intervention dans les frais de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-046873c5553234bdf81b9b70","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-046873c5553234bdf81b9b70","quote":"gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-c2ba45ddbf2eeb0f0158a3b2","quote":"het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-52cfe2e7cc6b5001e5b36441","quote":"Artikel 1. Deze cao is van toepassing op de Article 1er• Cette CCT s'applique aux employeurs"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"geprogrammeerde winteropleidingen worden formations hivernales planifiées sont"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 6, the agreement, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4

- inputSha256: `2f0254cd646ebdd167abedbe21f6f3373b3a3fee87d536ae60c101c0b57a6574`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (cited), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (context), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (cited), pc124-cao-2019-09-30-travel/p-c88d93ec392b712f2f892b8f (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4","kind":"threshold","title":"PC 124 mobility day: one day off after a yearly mobility allowance for 30,000 km (from 1 September 2023), lowered to 28,500 km from 1 January 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"ArtikelS. Artikell0, le lid van de voormelde cao"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"De arbeider die op jaarbasis (januari-december)"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"30.000 km of meer, heeft recht op een"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"akkoord met de werkgever.\""},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"Artikel 5. Artikel 10, 1e lid van de voormelde"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"voor in totaal 28.500 km of meer, heeft recht op"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"een \"mobiliteitsdag\", op te nemen in onderling"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever betaalt voor de \"mobiliteitsdag\" het"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"normaal loon, berekend conform het KB van 18"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"de werkgever opgenomen uiterlijk op 31 maart"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"verschuldigd indien de \"mobiliteitsdag\" effectief"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"voor in totaa143.000 km of meer, heeft recht op een"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"actor":{"text":"PC 124 worker who, over a calendar year (January-December), receives a mobility allowance for the threshold number of kilometres or more.","evidenceIds":["e2","e3","e7"]},"action":{"text":"Is entitled to one \"mobility day\", taken by mutual agreement with the employer; the employer pays the normal wage for it (unchanged second paragraph of art. 10 of the 2019 CAO).","evidenceIds":["e3","e4","e8","e10","e11"]},"conditions":[{"text":"The normal wage is due only if the mobility day is actually taken; it is taken by agreement at the latest on 31 March of the following year (2019 CAO, art. 10, not amended by the passages read).","evidenceIds":["e12","e13"]}],"timing":[{"text":"30,000 km threshold from 1 September 2023 (2023 amendment of art. 10, first paragraph).","evidenceIds":["e1","e5"]},{"text":"28,500 km threshold from 1 January 2026 (2026 amendment of the same paragraph).","evidenceIds":["e6","e9"]}],"quantities":[{"text":"Threshold: 30,000 km per calendar year (from 1 September 2023); 28,500 km per calendar year (from 1 January 2026). The original 2019 wording used 43,000 km (context; OCR \"totaa143.000\").","evidenceIds":["e3","e7","e14"]}],"limitations":["Research packages rq-d1350639728522e18d84143ddce8e7eb (p-e5851a9e49adc33f11df431f) and rq-9a8ae15894fef6bcaab9384b3947c926 (p-b408f177a0c7fc3829e14a26, p-d8aa833bce7307c9268be136). Context from the 2019 CAO, art. 10 (p-1afff080f2d15a104b222dca).","How the 30,000 km threshold applies to calendar year 2023 (amendment effective 1 September 2023) and the transition between thresholds were not resolved in the text.","For Flie this matters if mobility-allowance kilometres are totalled per worker per calendar year (E3 mileage data); the payroll provider remains responsible for the allowance.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 30 September 2019 (156421/CO/124) was declared generally binding by royal decree of 6 September 2020 (archived as pc124-travel-cao-2019-binding-2020-09-06, Official Gazette 7 October 2020) and the amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025); for the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so its binding force for non-signatory employers was not verified. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e16","e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-626f9514-9255-4ffa-bcc1-726b7479ea6b

- inputSha256: `5f7c621cbe421302f4d56185eed7b0213ba998a555759690917920ec1b12421c`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-f42b2432d458aa550b1caf99 (cited), pc124-cao-2023-06-26-travel/p-c0c94abef20616faad8ff87c (context), pc124-cao-2023-06-26-travel/p-67358ca5d03f89bd103065c0 (cited), pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (cited), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (context), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (context), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-626f9514-9255-4ffa-bcc1-726b7479ea6b","kind":"financial","title":"PC 124 mobility allowance base amounts for a worker travelling alone to the site in a company vehicle (CAO 26 June 2023, from 1 September 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-f42b2432d458aa550b1caf99","quote":"CAO van 26 juni 2023"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"Artikel3. In artikelS, § 4 van de voormelde cao van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"mobiliteitsvergoeding voor de arbeider die op"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"vraag van de werkgever met een bedrijfsvoertuig"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"zich alleen verplaatst naar de werf en voor wie"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"geen collectiefvervoer mogelijk is, vervangen door"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"a tot 59 km € 0,1000"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"60 tot 77 km € 0,1060"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"78 tot 103 km € 0,1085"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"104 tot 129 km € 0,1110"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"130 tot 155 km € 0,1162"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"156 tot 207 km € 0,1209"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"208 tot 259 km € 0,1236"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"260 km en meer € 0,1261"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"basis bed rag te vermenigvuldigen met het totaal"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"opzegmodaliteiten als de voormelde cao van 30"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"afstand die per dag wordt afgelegd minstens 10 km"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"bedraagt, is de mobiliteitsvergoeding verschuldigd"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."},{"id":"e21","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"actor":{"text":"PC 124 employer of a worker who, at the employer's request, travels alone to the site with a company vehicle and for whom collective transport is not possible.","evidenceIds":["e3","e4","e5","e6"]},"action":{"text":"Pays the mobility allowance using the replaced table of base amounts in art. 5 § 4 of the travel-cost CAO of 30 September 2019.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Band chosen by the actual total distance travelled per day (outward and return); the daily amount is the base amount multiplied by the total kilometres actually travelled (rule of the 2019 CAO).","evidenceIds":["e7","e14","e15"]},{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km; it is then due for all kilometres actually travelled (art. 5 § 1 of the 2019 CAO, not amended in 2023). The first band of the table (0 to 59 km) therefore only pays from 10 km per day.","evidenceIds":["e18","e19"]}],"timing":[{"text":"Applies from 1 September 2023; same validity and notice terms as the 2019 CAO it amends.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Base amount per km (outward and return) by actual total daily distance: 0-59 km EUR 0.1000; 60-77 km EUR 0.1060; 78-103 km EUR 0.1085; 104-129 km EUR 0.1110; 130-155 km EUR 0.1162; 156-207 km EUR 0.1209; 208-259 km EUR 0.1236; 260 km and more EUR 0.1261.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-d1350639728522e18d84143ddce8e7eb (passages p-f42b2432d458aa550b1caf99, p-67358ca5d03f89bd103065c0, p-b0402e8414bda4cacbce3074). Rows from 104 km onwards are on the next extracted passage p-8a6f3caa73d093cb06cb5991 (context).","Table geometry checked: each extracted line holds one band with the Dutch amount and the identical French amount; the first band reads \"a tot 59 km\" in the extraction, an OCR error for \"0 tot 59 km\" (the 2019 table reads \"o tot 59 km\").","These are 2023 base amounts. The CAO of 5 February 2026 (198496/CO/124) amends arts. 1, 6 and 10 of the 2019 CAO but, as read, not art. 5 § 4; later indexation or replacement of these base amounts by other agreements was not verified. Do not use as current rates without checking.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 30 September 2019 (156421/CO/124) was declared generally binding by royal decree of 6 September 2020 (archived as pc124-travel-cao-2019-binding-2020-09-06, Official Gazette 7 October 2020) and the amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025); the Gazette annex of the latter confirms the table, including the first band 0 to 59 km. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e20","e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of the agreement, Art. 2, Art. 6, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47

- inputSha256: `1e9d01359fbf44468b1f8d6e22e9901630cf166dc3a0114bfe42a4b60df3108e`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-travel/p-a371ed733b548acf050c5e94 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (cited), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47","kind":"obligation","title":"PC 124 travel to and from scheduled winter training gives rise to travel-cost reimbursement and mobility allowance (CAO 5 February 2026, from 1 January 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"(registratienummer: 156421/CO/124) te"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"Artikel3. Artikel 1 van de voormelde collectieve"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"\"De verplaatsingen van en naar de plaats waar"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"geprogrammeerde winteropleidingen worden"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"gegeven, geven aanleiding tot tussenkomsten"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"(terugbetaling reiskosten en mobiliteits-"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"vergoeding) overeenkomstig de regels en"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"voorwaarden zoals bepaald in deze collectieve"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"De geldigheidsduur en opzegmodaliteiten van"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."}],"actor":{"text":"PC 124 employer of a worker travelling to and from the place where scheduled winter training (geprogrammeerde winteropleidingen) is given.","evidenceIds":["e3","e4"]},"action":{"text":"Grants the travel-cost reimbursement and the mobility allowance for those journeys under the rules and conditions of the travel-cost CAO of 30 September 2019 (new fourth paragraph of its art. 1).","evidenceIds":["e1","e2","e5","e6","e7","e8"]},"timing":[{"text":"In force from 1 January 2026; validity and notice terms identical to the 2019 CAO it amends.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-9a8ae15894fef6bcaab9384b3947c926 (p-5b1e1b74edfb9dc667719693, p-d8aa833bce7307c9268be136).","The CAO does not define \"scheduled winter training\" in the passages read; whether the employer or a sector fund bears the final cost was not checked.","For Flie, journeys to winter training would need to be recorded as mobility-allowance trips even though no site work is done.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. For the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so its binding force for non-signatory employers was not verified. The supplementary unemployment allowance CAO of the same date cited as context (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Context, not a condition of the travel entitlement (not quoted here): under the supplementary unemployment allowance CAO of the same date, construction allowances paid during scheduled winter training do not reduce the 60 credit days (art. 5 § 2); that rule belongs to another agreement and has its own source and binding decree.","Initial review: the inserted paragraph is passive ('geven aanleiding tot tussenkomsten ... overeenkomstig de regels en voorwaarden zoals bepaald in deze collectieve arbeidsovereenkomst') and names no payer. That the employer pays follows, according to both reviewers, from arts. 2 § 2 to 5 of the 2019 travel CAO, which are not cited in this record; the action text therefore rests on the 2019 rules by reference only. Art. 6, second paragraph of the amending agreement delays only art. 4 (bicycle allowance) to 1 October 2026; art. 3, the subject here, applies from 1 January 2026 as stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-506b6c2c-6180-44c1-8489-fe60bf28ba48

- inputSha256: `6e7559dcf8263016641a6a6772d6daf0c6966ab5e102419d7bd129454aa3e9ac`
- dependencyDigests: `{"lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906": "00434fabc7ba69da201b30aff80553669422d7805cc325aa78dfe8a6f44e42ad", "lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a": "7fe5df1773dbfe8dbca7a74daa812fcd4fcbe177ac1a289b383c42bc8ab9dd5e"}`
- passages: fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (context), fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (context), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (context), posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-506b6c2c-6180-44c1-8489-fe60bf28ba48","kind":"exception","title":"Posted workers in PC 124, for work in the first 12 months of the actual posting (18 after a timely motivated notification): travel, board and lodging allowances due only for travel to or from the usual Belgian workplace or between workplaces (from 30 July 2020), not for travel from the home country","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"On the other hand, they may not apply to travel between the country of origin and the workplace in"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in Belgi"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:"},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen."},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren."},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"A foreign employer posting workers to Belgium in PC 124.","evidenceIds":["e1","e4"]},"action":{"text":"For work performed in Belgium during the first twelve months of the actual posting (or the first eighteen months after a timely motivated notification), owes the sector's generally binding travel, board and lodging allowances to posted workers only under article 5 § 1, second subparagraph, of the Act of 5 March 2002: when they must travel to or from their usual workplace in Belgium, or are temporarily sent from it to another workplace.","evidenceIds":["e1","e2","e4","e6","e7","e8"]},"conditions":[{"text":"The limitation is a derogation from art. 5 § 1, first subparagraph, of the Act of 5 March 2002 ('In afwijking van het eerste lid') and covers only generally binding collective-agreement provisions on travel, meal and lodging costs. It governs work performed before the actual posting in Belgium exceeds twelve months, or eighteen months where the employer or its agent gave the designated officials a motivated notification before the end of the twelfth month (art. 5 § 2, fourth and fifth subparagraphs). When a posted worker is replaced by another doing the same task at the same place, the periods of the successive workers are added together (art. 5 § 2, second subparagraph).","evidenceIds":["e6","e7","e8","e11","e12","e13"]}],"exceptions":[{"text":"The allowances do not apply to travel between the country of origin and the workplace in Belgium.","evidenceIds":["e3","e5"]},{"text":"Long-term posting (art. 5 § 2 of the Act of 5 March 2002, from 30 July 2020): for work performed after the actual posting exceeds twelve months (eighteen after a timely motivated notification), the employer must comply with the generally binding collective-agreement provisions, except those on the conclusion and termination of the employment contract (including the non-compete clause) and those on supplementary pension contributions; § 2 does not repeat the travel-cost limitation of § 1, second subparagraph. How the PC 124 agreements' own travel, board and lodging conditions then apply to a posted worker (including travel from the home country) is not settled by the sheet or the Act and stays unknown. Negative scenario: for work in the fourteenth month of a posting for which no motivated notification was given, this record's limitation is not the applicable rule.","evidenceIds":["e8","e9","e10","e11","e12","e14"]}],"timing":[{"text":"From 30 July 2020 (art. 5 of the Act of 5 March 2002 as replaced by the Act of 12 June 2020, in force 30 July 2020).","evidenceIds":["e1","e4","e14"]},{"text":"Applies to work in the first twelve months of the actual posting, or eighteen months after a motivated notification given before the end of the twelfth month.","evidenceIds":["e8","e11","e12"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Reflects Directive (EU) 2018/957 as transposed into the Act of 5 March 2002; verify article 5 of the Act.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-12: after review run-lr5-opus-fullctx-w9p92-a (EXCEPTIONS), the record now cites the archived Act of 5 March 2002, art. 5 (posting-act-2002, p-0dce7d590b38522112e11886), not the FPS sheet alone. The travel-cost limitation of § 1, second subparagraph, is a derogation from § 1 only; § 2 (long-term posting, after twelve months or eighteen with a motivated notification) does not repeat it. Title, action, conditions, timing and exceptions are limited to the first twelve (or eighteen) months, with a long-term posting exception whose effect on the PC 124 allowances stays unknown, and DEPENDS_ON links to lk-4aae1a0a (art. 5 § 1) and lk-735d44a9 (art. 5 § 2). The underlying PC 124 board/lodging and travel agreements were not re-read for this change."],"relationships":[{"type":"DEPENDS_ON","target":"lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906","evidenceIds":["e1","e6","e7"],"note":"The sheet applies to PC 124 the limitation of art. 5 § 1, second subparagraph, of the Act of 5 March 2002, recorded in lk-4aae1a0a."},{"type":"DEPENDS_ON","target":"lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a","evidenceIds":["e8","e11"],"note":"The limitation holds only until the long-term posting rule of art. 5 § 2 (twelve or eighteen months), recorded in lk-735d44a9, takes over."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7b2e814c-591b-4a46-bced-9e38f8baa645

- inputSha256: `81e0511f7c3af53a53b3bc467ace7cbe3a93f0fd568c52292c8414d199fa30f6`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-c1f67ce899a0c795fb0eb277 (context), posting-act-2002/p-f4c8bf998245631c246f1b98 (cited), posting-act-2002/p-03860e821d471c882af66ff6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b2e814c-591b-4a46-bced-9e38f8baa645","kind":"obligation","title":"Posting Act 2002 art. 7/1: posting employers provide on request a copy of the employment contract or equivalent, currency and repatriation information, time records showing start, end and duration of daily work, and proof of wage payment, with a translation, until one year after the posting","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"De werkgevers moeten aan de ambtenaren aangewezen door de Koning, op hun verzoek, bezorgen :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"een kopie van de arbeidsovereenkomst van de gedetacheerde werknemer of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de informatie met betrekking tot de vreemde valuta die dienst doet als betaling van het loon"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd van de gedetacheerde werknemer aangeven;"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de betalingsbewijzen van de lonen van de gedetacheerde werknemer."},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"een vertaling bezorgen, hetzij in "},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"n van de landstalen, hetzij in het Engels"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"zijn de werkgevers ertoe gehouden gedurende een periode van "},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"n jaar aan de ambtenaren aangewezen door de Koning, op hun vraag, de documenten te bezorgen"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"kunnen op papieren drager of in elektronische vorm worden bezorgd."},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"Het huidig artikel is niet van toepassing op de werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in Belgi"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"rekening houdende met de beperkte duur van hun activiteiten in Belgi"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 8, 004; Inwerkingtreding : 30-12-2016>"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"<W 2022-06-19/01, art. 10, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Employer of workers posted to Belgium.","evidenceIds":["e1"]},"action":{"text":"Provides to the inspectors designated by the King, at their request: a copy of the posted worker's employment contract or an equivalent document with the main aspects of the employment relationship (at least parties, employer's seat, work description, start date and any duration or end date, starting pay and other pay elements, payment method and frequency, normal daily or weekly working time); information on the foreign currency used for pay, cash or in-kind benefits linked to the posting and repatriation conditions; time records showing the start, end and duration of the posted worker's daily working time; and proof of payment of wages; plus a translation into a national language or English.","evidenceIds":["e1","e2","e14","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Documents may be supplied on paper or electronically.","evidenceIds":["e10"]}],"exceptions":[{"text":"The King may exempt employers, on conditions He sets, taking into account the limited duration or special nature of their activities in Belgium.","evidenceIds":["e12"]},{"text":"Not applicable to employers employing a driver in road-transport sector activities in Belgium (they fall under arts. 7/1/1 to 7/1/3).","evidenceIds":["e11"]}],"timing":[{"text":"On request during the posting and for one year after the employment of the posted workers in Belgium ends. Art. 7/1 inserted by the Act of 11 December 2016, in force 30 December 2016; § 1, 1° and § 6 from the Act of 19 June 2022 (in force 11 July 2022).","evidenceIds":["e8","e9","e13"]}],"quantities":[{"text":"One year after the posting.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-f4c8bf998245631c246f1b98 (art. 7/1).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The translation duty derogates from art. 36 of the Social Criminal Code. Infringements are investigated and sanctioned under the Social Criminal Code (art. 9/1). Exemption decrees under § 3 and the King's additions to the § 1 list were not checked.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, this is the clearest link to time recording: inspectors can ask a posting employer for records showing start, end and duration of each posted worker's daily working time, and for one year after the posting. A foreign subcontractor that uses Flie could export such records; Flie records attendance, not legal compliance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-94ad8a63-4a81-46ca-8477-2859624c323b

- inputSha256: `d80f4f8de20d11fae4f29dc26164d41436f6642a68c15f0e198836c0b3faa052`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (context), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (cited), procurement-execution-rules-2013/p-94cd42a1a71ea52b01e0aabf (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94ad8a63-4a81-46ca-8477-2859624c323b","kind":"obligation","title":"Royal decree of 14 January 2013, art. 12/2: the contracting authority may check exclusion grounds for the contractor's direct subcontractors (and further down the chain), and must do so without delay in fraud-sensitive contracts at or above the European thresholds; it requests replacement of a subcontractor found in an exclusion ground of arts. 67 or 68 of the Act, and may do so for art. 69; the contractor has fifteen days from the report to show replacement; failure to replace is penalised at 0.2 percent of the initial contract amount per day, capped at EUR 5,000 or EUR 10,000 per day","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"In de loop van de uitvoering mag slechts"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"het oorspronkelijke opdrachtbedrag"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"loopt tot en met de dag waarop aan de inbreuk een einde is gesteld."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"gelijk is aan of hoger is dan 10.000.000 euro."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht in een fraudegevoelige sector:"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority of a public contract (checks exclusion grounds and requests replacement) and the contractor (replaces the subcontractor or has it replaced).","evidenceIds":["e1","e2"]},"action":{"text":"The contracting authority may check whether the contractor's direct subcontractors are in an exclusion ground of arts. 67 to 69 of the Act, and may check subcontractors further down the chain. It requests that the contractor replace a subcontractor found in an exclusion ground of arts. 67 or 68 of the Act (for subcontractors further down the chain: take the measures needed to replace it or have it replaced); for an optional exclusion ground of art. 69 it may do the same, and the contractor is then equally bound. The finding and request are recorded in a report sent to the contractor.","evidenceIds":["e1","e2","e3","e7","e5"]},"conditions":[{"text":"In a contract in a fraud-sensitive sector whose estimated value equals or exceeds the European publication thresholds, the authority must carry out the check without delay once the subcontractor data of art. 12/1 have been provided.","evidenceIds":["e4"]},{"text":"A contract in a fraud-sensitive sector is defined in art. 2, 25° of the same decree as (a) a works contract, or (b) a services contract for the activities referred to in art. 35/1 of the Act of 12 April 1965 on the protection of wages that fall within the joint and several liability for wage debts; every public works contract is therefore one in a fraud-sensitive sector. Art. 2, 25° was inserted by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e21","e22","e23","e24"]}],"exceptions":[{"text":"During the fifteen-day period, proof may still be given that the subcontractor's tax or social debts have been regularised.","evidenceIds":["e6"]},{"text":"A subcontractor in an exclusion situation may prove that the measures it has taken suffice to show its reliability despite the exclusion ground; it may also regularise its social and tax debts, but only once during performance. This paragraph does not apply to contracts under the defence and security Act.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"The contractor has fifteen days from the date the report is sent to show that the subcontractor has been replaced; the period may be shortened under art. 44.","evidenceIds":["e5","e12"]},{"text":"The daily penalty runs from the fifteenth day after the date of the registered sending, or of an electronic sending that equally guarantees the exact date, referred to in art. 44, up to and including the day the breach ends.","evidenceIds":["e15","e16"]},{"text":"Art. 12/2 was inserted by royal decree of 22 June 2017, in force 30 June 2017; the base 'initial contract amount' was set by royal decree of 15 April 2018, in force 28 April 2018.","evidenceIds":["e19","e20"]}],"quantities":[{"text":"Without prejudice to ex officio measures, any breach of the duty to replace, or of the duty to take the measures needed for replacement further down the chain, gives rise to a daily penalty of 0.2 percent of the initial contract amount, capped at EUR 5,000 per day for a contract whose initial amount is below EUR 10,000,000 and at EUR 10,000 per day for one of EUR 10,000,000 or more.","evidenceIds":["e13","e14","e17","e18"]}],"limitations":["LR5 improvement 2026-12-10: added the definition of a contract in a fraud-sensitive sector from art. 2, 25° of the same decree (passage p-4189327186275384cdffaeff) as a condition: any works contract, or a services contract for the activities of art. 35/1 of the Act of 12 April 1965.","Split from lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2 (LR5 improvement 2026-12-10, review package lp-788601829000ddb756548a6a). The original record held arts. 12/2, 12/3 and 13 of the royal decree of 14 January 2013 as one bundle with different actors and consequences; it stays as history and its earlier review binds only that original. This record states art. 12/2 (exclusion check, replacement and the replacement penalty) only.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The exclusion grounds themselves (arts. 67 to 69 of the Public Procurement Act of 17 June 2016, art. 63 of the royal decree on defence and security) and art. 44 § 2 are not stated here. The text also gives corrective measures within the fifteen-day period unless the contract documents require subcontractor data in the European single procurement document (UEA) under art. 12/1; that detail was read but not stated as a claim. The penalty cap for contracts below EUR 10,000,000 refers to the 'oorspronkelijke aannemingssom', the other cap and the base to the 'oorspronkelijke opdrachtbedrag'; both are read here as the initial contract amount.","For Flie: Flie does not check exclusion grounds; it may show the company's own recorded subcontractor relationships per site.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2","evidenceIds":["e1","e2","e4","e5","e6"],"note":"Atomic successor: art. 12/2 only (exclusion check, replacement duty and its daily penalty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e25","e26"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 12/2, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a

- inputSha256: `628e6427d9019788857ca348d2294d5aff39a061c9936dfabdecb8e1e5802002`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (context), procurement-execution-rules-2013/p-94cd42a1a71ea52b01e0aabf (cited), procurement-execution-rules-2013/p-7395662c4aeb2fd583ec1204 (cited), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-595fd861f69752e3d9d379a7 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (cited), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), social-penal-code-2010/p-ca8ab964f76e25f7b00311ac (context), social-penal-code-2010/p-cb5d25fba466333dc76c201f (cited), social-penal-code-2010/p-7ef1d5d5bb39d0117b6ed12a (cited), social-penal-code-2010/p-5722fff3851f343155f22b92 (cited), social-penal-code-2010/p-6e733b3694634c28b98fb2bd (context), procurement-execution-rules-2013/p-c0c73a3fc3b838cfec5c04fe (context), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a","kind":"prohibition","title":"Royal decree of 14 January 2013, art. 12/3: a subcontractor may not subcontract the whole of its share or keep only the coordination; in fraud-sensitive contracts placed by contracting authorities the subcontracting chain is limited to three levels (works classified in a category), two levels (works classified in a subcategory) or two levels (fraud-sensitive services), with one extra level for unforeseeable circumstances notified in writing within thirty days or with the authority's prior written agreement; members of a combination without legal personality, pure suppliers, inspection or certification bodies and temporary-work agencies do not count as subcontractors; any breach gives rise to a daily contractual penalty imposed on the contractor of 0.2 percent of the initial contract amount, capped at EUR 5,000 or EUR 10,000 per day; since 21 July 2024 a subcontractor (or its appointee or agent) that passes on the whole share, keeps only the coordination or subcontracts beyond the chain limits also risks a level 4 criminal sanction under art. 184/1/3 of the Social Penal Code","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Het is verboden voor een onderaannemer om het geheel van de opdracht dat hem werd toegewezen in onderaanneming te geven aan een andere onderaannemer."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Het is eveneens verboden voor een onderaannemer om alleen de co"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"wordt de keten van onderaanneming voor de opdrachten in een fraudegevoelige sector die worden geplaatst door aanbestedende overheden als volgt beperkt:"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"die volgens zijn aard in een categorie wordt ingedeeld overeenkomstig artikel 4 van het koninklijk besluit van 26 september 1991"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"die volgens zijn aard in een ondercategorie wordt ingedeeld"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"als het een opdracht voor diensten betreft in een fraudegevoelige sector mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Onverminderd artikel 78/1 is in de volgende gevallen echter"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"voor zover deze omstandigheden schriftelijk kenbaar gemaakt worden aan de aanbestedende overheid binnen de dertig dagen nadat ze zich hebben voorgedaan; of"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"mits voorafgaandelijk schriftelijk akkoord van de aanbestedende overheid."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"voegt hij een attest toe waaruit blijkt dat de betreffende onderaannemer over de erkenning beschikt."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Worden niet beschouwd als onderaannemer voor de toepassing van dit artikel"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke handelsvennootschap;"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"leveranciers van goederen, zonder bijkomende plaatsings- of installatiewerken;"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"de organismen of instellingen die controle of certificatie uitvoeren;"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"uitzendkantoren in de zin van wet van 24 juli 1987"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"het oorspronkelijke opdrachtbedrag"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"gelijk is aan of hoger is dan 10.000.000 euro."},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"loopt tot en met de dag waarop aan de inbreuk een einde is gesteld."},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht in een fraudegevoelige sector:"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e27","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e28","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e29","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten"},{"id":"e30","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"mag niet worden afgeweken van de bepalingen van"},{"id":"e31","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de artikelen 12/1, 12/3, 37 tot 38/6"},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-cb5d25fba466333dc76c201f","quote":"Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber"},{"id":"e33","sourceId":"social-penal-code-2010","passageId":"p-cb5d25fba466333dc76c201f","quote":"in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie"},{"id":"e34","sourceId":"social-penal-code-2010","passageId":"p-7ef1d5d5bb39d0117b6ed12a","quote":"Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer"},{"id":"e35","sourceId":"social-penal-code-2010","passageId":"p-7ef1d5d5bb39d0117b6ed12a","quote":"buiten de door de Koning toegestane situaties"},{"id":"e36","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het tweede niveau, elke"},{"id":"e37","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"Ingevoegd bij W 2024-05-15/19, art. 176, 068; Inwerkingtreding : 21-07-2024"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"W 2026-03-16/16, art. 48, 073; Inwerkingtreding : 11-04-2026"},{"id":"e40","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"de artikelen 106 en 107 uitspreken."},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-7ef1d5d5bb39d0117b6ed12a","quote":"2, 1°, van het voormelde koninklijk besluit, bedoelde werken, toegewezen door de aanbestedende overheid aan"},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"niveau, de in artikel 12/3, § 2, 2° of 3°, van het voormelde koninklijk besluit, bedoelde werken of diensten,"},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"<W 2026-03-16/16, art. 48, 073; Inwerkingtreding : 11-04-2026>"},{"id":"e44","sourceId":"procurement-execution-rules-2013","passageId":"p-7395662c4aeb2fd583ec1204","quote":"<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e45","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e46","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Subcontractors in public contracts (ban on passing on the whole share or keeping only coordination); contractors and subcontractors in fraud-sensitive contracts placed by contracting authorities (chain limits). The decree's daily penalty is imposed on the contractor (opdrachtnemer); the criminal sanction of art. 184/1/3 of the Social Penal Code targets the subcontractor concerned, its appointee or its agent.","evidenceIds":["e1","e3","e29","e32"]},"action":{"text":"A subcontractor may not subcontract the whole of the share of the contract assigned to it to another subcontractor, nor keep only the coordination of the contract. In fraud-sensitive contracts placed by contracting authorities, the subcontracting chain may not exceed the levels set by the article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chain limits: works classified by nature in a category under art. 4 of the royal decree of 26 September 1991: at most three levels (the contractor's direct subcontractor, the second-level and the third-level subcontractor); works classified in a subcategory: at most two levels; services in a fraud-sensitive sector: at most two levels.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"For a works contract, a contractor that asks the authority's prior written agreement to an extra level adds a certificate showing that the subcontractor concerned holds the recognition, or else a copy of the decision that it meets the recognition conditions or the equivalence requirements; the authority checks it.","evidenceIds":["e12"]},{"text":"For applying this article, the following do not count as subcontractors: the parties in a combination without legal personality, including a temporary trading company; suppliers of goods without additional placing or installation work; bodies or institutions that carry out inspection or certification; and temporary-work agencies within the meaning of the Act of 24 July 1987.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"A contract in a fraud-sensitive sector is defined in art. 2, 25° of the same decree as (a) a works contract, or (b) a services contract for the activities referred to in art. 35/1 of the Act of 12 April 1965 on the protection of wages that fall within the joint and several liability for wage debts; every public works contract is therefore one in a fraud-sensitive sector. Art. 2, 25° was inserted by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e25","e26","e27","e28"]},{"text":"Where the decree applies under arts. 5, 6, §§ 1 to 3, and 7, the contract documents may not derogate from art. 12/3 (art. 9, § 1, first paragraph, 2° of the same decree).","evidenceIds":["e30","e31"]}],"exceptions":[{"text":"Without prejudice to art. 78/1, one extra subcontracting level is possible where circumstances arise that were reasonably unforeseeable when the offer was submitted, could not be avoided and whose consequences could not be remedied, provided they are notified in writing to the contracting authority within thirty days after they occurred; or with the contracting authority's prior written agreement.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The daily penalty runs from the fifteenth day after the date of the registered sending, or of an electronic sending that equally guarantees the exact date, referred to in art. 44, up to and including the day the breach ends.","evidenceIds":["e20","e24"]},{"text":"Art. 12/3 was inserted by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e23"]}],"quantities":[{"text":"Without prejudice to ex officio measures, any non-compliance with art. 12/3 gives rise to a daily penalty (straf) of 0.2 percent of the initial contract amount, capped at EUR 5,000 per day for a contract whose initial amount is below EUR 10,000,000 and at EUR 10,000 per day for one of EUR 10,000,000 or more. Under art. 2, 12° of the same decree a straf is a financial sanction against the contractor (opdrachtnemer), so this penalty is imposed on the contractor in the public contract, also where the breach is committed further down the chain.","evidenceIds":["e18","e19","e21","e22","e29"]},{"text":"Separately, art. 184/1/3 of the Social Penal Code (inserted by the Act of 15 May 2024, art. 176, in force 21 July 2024) punishes with a level 4 sanction: (§ 1) the subcontractor, its appointee or its agent that, contrary to the royal decree of 14 January 2013, subcontracts the whole of the execution of its contract with its own co-contractor to another subcontractor or keeps only the coordination of that execution; (§ 2) the third-level subcontractor, any later subcontractor in the chain, their appointee or agent that subcontracts the works referred to in art. 12/3, § 2, 1° (works classified in a category) outside the situations the King allows; (§ 3) the second-level subcontractor, any later subcontractor, their appointee or agent that subcontracts the works or services referred to in art. 12/3, § 2, 2° or 3° outside those situations. A § 4, added by the Act of 16 March 2026 (art. 48, in force 11 April 2026), lets the court also impose the penalties of arts. 106 and 107 for the offences of 'paragraphs 2, 3 and 4' (as the archived text reads; it does not name § 1). The amounts of a level 4 sanction (art. 101) and the content of arts. 106 and 107 are not stated here.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42"]}],"limitations":["LR5 improvement 2026-12-15: stated that the daily penalty (straf) is a financial sanction against the contractor (art. 2, 12°), and added the separate level 4 criminal sanction of art. 184/1/3 of the Social Penal Code (archived consolidated PDF, page 104) against the subcontractor, its appointee or its agent, in force 21 July 2024, with the § 4 added in force 11 April 2026. No existing proposition states art. 184/1/3, so no relationship was added; the 'situations the King allows' in §§ 2 and 3 are read as the extra-level exceptions of art. 12/3 but this link is not stated in the Code.","LR5 improvement 2026-12-15: art. 12/3 cannot be derogated from in the contract documents: art. 9, § 1, first paragraph, 2° of the same decree (passage p-5c2d4a798845aba6825096cd) lists art. 12/3 among the provisions from which no derogation is allowed, where the decree applies under arts. 5, 6, §§ 1 to 3, and 7. The general remark below that many provisions may be derogated from under art. 9 does not apply to this article.","LR5 improvement 2026-12-10: added the definition of a contract in a fraud-sensitive sector from art. 2, 25° of the same decree (passage p-4189327186275384cdffaeff) as a condition: any works contract, or a services contract for the activities of art. 35/1 of the Act of 12 April 1965.","Split from lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2 (LR5 improvement 2026-12-10, review package lp-788601829000ddb756548a6a). The original record held arts. 12/2, 12/3 and 13 of the royal decree of 14 January 2013 as one bundle with different actors and consequences; it stays as history and its earlier review binds only that original. This record states art. 12/3 (ban on passing on the whole share, chain limits and the penalty for non-compliance) only.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The chain limits apply without prejudice to art. 2 § 3bis of the Act of 10 April 1990 on private and special security (not read). Art. 78/1, to which the extra level is subject, and the royal decree of 26 September 1991 classifying works into categories and subcategories are not in this bundle and were not read. The activities of art. 35/1 of the Act of 12 April 1965 that the definition of art. 2, 25°, b) refers to are not stated here. The base of the penalty in the archived text was amended by royal decree of 15 April 2018 (the bracketed 'het oorspronkelijke opdrachtbedrag'); the footnote giving that amendment's date lies outside this passage.","For Flie: Flie does not count subcontracting levels; it may show the company's own recorded subcontractor relationships per site.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2","evidenceIds":["e1","e5","e8","e10","e11","e12"],"note":"Atomic successor: art. 12/3 only (whole-share ban, chain limits, non-subcontractors and the daily penalty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-11","evidenceIds":["e43","e44","e45","e46"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 184/1/3, Art. 12/3, Art. 2, Art. 9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9

- inputSha256: `9fbe6b5ad0db55cd275930c1f2aa9df6c9c4a5706202259e3c1b6c7edb590eed`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-ce581678b0f3378542596c53 (context), procurement-execution-rules-2013/p-923296e35a741f9d43760a8d (cited), procurement-execution-rules-2013/p-dd7b29189fe7b1fd1a325b20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9","kind":"obligation","title":"Royal decree of 14 January 2013, art. 78/1: in works contracts awarded by a contracting authority, subcontractors at any place in the chain must, in proportion to the part of the contract they perform, meet the legislation on the recognition of works contractors; for works contracts awarded by a public company the contract documents may impose this too; this does not affect the contractor's liability towards the authority under art. 12, § 1","actor":{"text":"Subcontractors at any place in the subcontracting chain of a works contract awarded by a contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"Meet the provisions of the legislation on the recognition of works contractors, in proportion to the part of the contract they perform. This does not affect the contractor's liability towards the contracting authority referred to in art. 12, § 1.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Works contracts awarded by a contracting authority.","evidenceIds":["e1"]}],"exceptions":[{"text":"Works contracts awarded by a public company: the duty applies only if the contract documents impose it.","evidenceIds":["e3"]}],"timing":[{"text":"Annotated as inserted by the royal decree of 22 June 2017, art. 39, in force 30 June 2017; the annotation is not itself the instrument.","evidenceIds":["e5"]}],"limitations":["Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The recognition legislation itself (classes and categories of recognition) is not read here.","Research proposition split from lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: atomic successor of lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa for art. 78/1 (recognition of subcontractors); the compound original bundled art. 78, §§ 1 to 5 and art. 78/1, which have different actors, triggers and amendment histories."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij de opdrachten voor werken geplaatst door een aanbestedende overheid"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"De onderhavige bepaling doet geen afbreuk aan in artikel 12"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"}],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 78/1, which the original stated as part of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 78/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb

- inputSha256: `314cff51e2acc3ff26044fbe8ec53d58463f37d9f8c52965242c62f51a3d24b5`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-1430a8f80e4bea84dc4ec71f (context), programme-act-2006-12-27/p-3f2fc78f822792bc2c4349c8 (cited), programme-act-2006-12-27/p-a6460b53895144fd756df581 (cited), programme-act-2006-12-27/p-9f4c5e55e6b42a2435ece281 (cited), programme-act-2006-12-27/p-a690e7c4c6308bb6105d4bc2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb","kind":"obligation","title":"Programme Act (I) 2006 arts. 338-338/2 (Labour Relations Act): parties may ask the Administrative Commission for an advice or binding ruling on the nature of their relationship before or within one year of its start; advice not binding, decisions binding on social security institutions; appeal within one month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"hebben tot taak adviezen uit te brengen of beslissingen te nemen betreffende de aard van een bepaalde arbeidsrelatie op vraag van"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"van zodra het beoogde statuut van zelfstandige of werknemer onzeker is."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"ofwel voorafgaand aan de aanvang van de arbeidsrelatie, ofwel binnen een termijn van "},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"wanneer op het ogenblik van de indiening van het verzoek de bevoegde diensten van de instellingen van sociale zekerheid een onderzoek hebben geopend of een strafrechtelijk onderzoek betreffende de aard van de arbeidsrelatie werd geopend;"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"wanneer de aard van de betrokken arbeidsrelatie bij een arbeidsrechtbank aanhangig werd gemaakt of deze zich er reeds over uitgesproken heeft."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-a6460b53895144fd756df581","quote":"De adviezen zijn niet bindend voor de instellingen die in de administratieve commissie vertegenwoordigd zijn"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-a6460b53895144fd756df581","quote":"de andere partij van de arbeidsrelatie hiervan kennis te geven binnen een termijn van 30 dagen door een aangetekende brief"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-9f4c5e55e6b42a2435ece281","quote":"De beslissingen zijn bindend voor de instellingen die in de administratieve commissie vertegenwoordigd zijn evenals voor de sociaalverzekeringsfondsen"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-9f4c5e55e6b42a2435ece281","quote":"wanneer de voorwaarden betreffende de uitvoering van de arbeidsrelatie en waarop de beslissing werd gegrond, gewijzigd worden."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-9f4c5e55e6b42a2435ece281","quote":"In dat geval wordt de beslissing geacht nooit te hebben bestaan."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-9f4c5e55e6b42a2435ece281","quote":"Er kan door elk van de partijen binnen de maand die volgt op de kennisgeving van de beslissingen via aangetekend schrijven tegen deze beslissingen voor de arbeidsrechtbanken een beroep worden aangetekend."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-a6460b53895144fd756df581","quote":"<Ingevoegd bij W 2022-10-03/06, art. 75, 044; Inwerkingtreding : 01-01-2023>"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"Deze gegevens worden bewaard gedurende een periode van drie jaar, te tellen vanaf de datum waarop het advies of de beslissing werd genomen."},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-9f4c5e55e6b42a2435ece281","quote":"kunnen de beslissingen tevens worden genomen op initiatief van een partij die in kennis werd gesteld van een advies van de commissie"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"informeren elk van de partijen bij de arbeidsrelatie op nuttige wijze over de bepalingen van titel XIII."},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"op gezamenlijk initiatief van de partijen bij de arbeidsrelatie"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"op initiatief van een enkele partij bij de arbeidsrelatie die er een aanvraag toe doet rechtstreeks bij de administratieve commissie, ofwel voorafgaand aan de aanvang van de arbeidsrelatie"},{"id":"e18","sourceId":"programme-act-2006-12-27","passageId":"p-a6460b53895144fd756df581","quote":"door een aangetekende brief of op elke andere wijze van kennisgeving bepaald door de Koning"},{"id":"e19","sourceId":"programme-act-2006-12-27","passageId":"p-3f2fc78f822792bc2c4349c8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 74, 044; Inwerkingtreding : 01-01-2023>"},{"id":"e20","sourceId":"programme-act-2006-12-27","passageId":"p-a6460b53895144fd756df581","quote":"<Ingevoegd bij W 2022-10-03/06, art. 76, 044; Inwerkingtreding : 01-01-2023>"},{"id":"e21","sourceId":"programme-act-2006-12-27","passageId":"p-9f4c5e55e6b42a2435ece281","quote":"<Ingevoegd bij W 2022-10-03/06, art. 77, 044; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"One or both parties to a labour relationship whose intended employee or self-employed status is uncertain, and the Administrative Commission for the Regulation of Labour Relations.","evidenceIds":["e1","e2"]},"action":{"text":"May ask the Administrative Commission for an advice or a decision on the nature of the relationship; a party that obtains, on its own request, an advice qualifying the relationship differently from the chosen qualification must notify the other party within 30 days by registered letter or by any other means of notification set by the King.","evidenceIds":["e1","e7","e18"]},"conditions":[{"text":"Advices do not bind the institutions represented in the commission or the self-employed social insurance funds; decisions do bind them.","evidenceIds":["e6","e8"]},{"text":"Social insurance funds and social secretariats must inform each party usefully about Title XIII.","evidenceIds":["e15"]}],"exceptions":[{"text":"No advice or decision when, at the time of the request, a social security or criminal investigation into the nature of the relationship has been opened, or when the matter is pending before or already decided by a labour court.","evidenceIds":["e4","e5"]},{"text":"A decision stops binding when the conditions of performance on which it was based change (from the day of the change), and is deemed never to have existed when the parties supplied incomplete or incorrect information.","evidenceIds":["e9","e10"]}],"timing":[{"text":"A joint request of both parties may be made before the relationship starts, or within one year of its start, of a new element, or of the entry into force of art. 337/3 or of a royal decree under art. 334, 337/1 or 337/2 that applies to the relationship; a request by one party alone may be made only before the start, within one year of the start or within one year of a new element (art. 338 § 2). A party notified of an advice may request a decision within one year of that notification.","evidenceIds":["e3","e16","e17","e14"]},{"text":"Appeal to the labour court by registered letter within one month of notification of the decision.","evidenceIds":["e11"]},{"text":"Current wording of arts. 338-338/2 in force since 1 January 2023 (Act of 3 October 2022).","evidenceIds":["e12"]},{"text":"The commission keeps the applicants' contact data for three years from the date of the advice or decision.","evidenceIds":["e13"]}],"quantities":[{"text":"30 days to notify the other party of a differing advice; one month to appeal a decision.","evidenceIds":["e7","e11"]}],"limitations":["Research package rq-657f25877a5179ca189c6a43a4add823. Real articles: art. 338 (tasks, time limits, inadmissibility, data), art. 338/1 (advices) and art. 338/2 (decisions, binding effect, appeal) of Title XIII.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. Title XIII is the 'Labour Relations Act' (arbeidsrelatiewet); it is legislation, so no generally-binding royal decree is involved.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: an engagement record for a self-employed subcontractor could store a reference to a commission advice or decision and its date, so the office knows when changed working conditions require a new assessment. Flie does not file requests.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: limited the window counted from the entry into force of art. 337/3 or a royal decree to joint requests (art. 338 § 2, first and second paragraphs) and added the notice 'by any other means of notification set by the King' (art. 338/1, third paragraph)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e19","e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 338, Art. 338/1, Art. 338/2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c

- inputSha256: `2d72c56a6f1742e854e2fabe330fd4de90d4017ae31274958abe35c8ce5a8313`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-b8ea87726c4f20cd0f5d49b5 (cited), royal-decree-2001-01-25/p-ebbae33986fe27251a586b60 (cited), royal-decree-2001-01-25/p-54e4f87b862630a24c939b9b (cited), royal-decree-2001-01-25/p-b06044e98c13158106d3f079 (cited), royal-decree-2001-01-25/p-396facc136866264919b5af9 (context), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (context), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (cited), royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (cited), royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c","kind":"deadline","title":"Royal decree of 25 January 2001 arts. 45 to 47 and annex II: the execution management gives prior notice to the labour-safety official at least 15 calendar days before works start on sites with art. 26 § 1 works lasting more than five working days or of art. 26 § 2 size, and posts a copy visibly on site at least 10 calendar days before; for unforeseen urgent works or too short a lead time, a communication by suitable means at the latest on the start day replaces it, also posted that day","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-54e4f87b862630a24c939b9b","quote":"Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"10. Vermoedelijk maximumaantal werknemers op de bouwplaats"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"11. Gepland aantal ondernemingen en zelfstandigen op de"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"12. Identificatie van de reeds geselecteerde ondernemingen"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"8. Vermoedelijke datum van aanvang der werkzaamheden op de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Execution management (bouwdirectie belast met de uitvoering); with several, each one that first carries out activities on the site.","evidenceIds":["e1","e4"]},"action":{"text":"Gives prior notice before the site opens for every site where art. 26 § 1 works are carried out with a total duration of more than five working days, and every site whose presumed size meets art. 26 § 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The notice goes to the official responsible for supervising labour safety and contains at least the annex II data, including the presumed start date, duration, maximum number of workers, planned number of undertakings and self-employed persons, and the undertakings already selected.","evidenceIds":["e6","e16","e13","e14","e15"]}],"exceptions":[{"text":"For unforeseen and urgent works, or where the time between receiving the order and starting does not allow the 15-day term, a communication to the same official by a suitable means, at the latest on the day works start, replaces the prior notice; it has the same annex II data and a copy is posted on site at the latest that day.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"At least 15 calendar days before the works start on site; a copy posted visibly at a place easily accessible to staff at least 10 calendar days before the works start.","evidenceIds":["e5","e7"]}],"quantities":[{"text":"More than 5 working days (art. 26 § 1 works); 15 and 10 calendar days.","evidenceIds":["e2","e5","e7"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned (annex II items 11-12 in the second package, the rest in the first) passages p-ebbae33986fe27251a586b60 (art. 46) and p-b06044e98c13158106d3f079 (art. 47, second part); context passages p-b8ea87726c4f20cd0f5d49b5 (art. 45), p-54e4f87b862630a24c939b9b (art. 47, start) and p-e6cbc79bc1407d213b786a00 (annex II items 1 to 10). Assigned passage p-e0d77b090b8c33697bdc9024 (annex II items 11-12, with the start of annex III) is cited for those items.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","How the prior notice is filed today was not verified here. Existing propositions describe the plan to merge it into the art. 30bis declaration of works (lk-9b7519fb-0ca3-4803-9a2d-834b0406800b, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-267340fe-3146-4f8f-91cf-41c97bdad85f); this decree text still words a separate notice. Settle the filing route with the regulatory register before any feature.","For Flie: from planned start date, duration and crew size, Flie could show the office a reminder of the 15- and 10-day dates; it must not claim that a notice was filed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 45, Art. 46, Art. 47, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-898952e792fb026a51b9d2c7 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 6. Conform artikel 20 van zijn statuten, Article 6. Conformément à l'article 20 de ses
belast het Fonds voor Bestaanszekerheid van de statuts, le Fonds de sécurité d'existence des
Werklieden uit het Bouwbedrijf de vereniging ouvriers de la construction charge l'association
zonder winstbejag "Patronale Dienst voor sans but lucratif "Office patronal d'organisation et
Organisatie en Kontrole van de Bestaans- de contrôle des régimes de sécurité d'existence"
zekerheidsstelsels" (afgekort P.D.O.K.) waarvan (en abrégé OPOC), prévu par l'article 23 des
sprake in artikel 23 van bovengenoemde statuten, statuts précités, des opérations de perception et de
met de inning en invordering van de bij de artikelen recouvrement des cotisations visées aux articles 2
2 en 3 beoogde bijdragen. et 3.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e73b13cfd96eeeb6f8c4bba6 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 7. De in de artikelen 2 en 3 bedoelde Article 7. Les cotisations visées aux articles 2 et 3
bijdragen moeten driemaandelijks en uiterlijk op de doivent être versées trimestriellement à
laatste dag van de maand die volgt op het kwartaal l'organisme de perception prévu par l'article 6 au
worden gestort bij het in artikel 6 bedoelde plus tard le dernier jour du mois qui suit le
inningsorganisme. trimestre.
De betaling van de bijdragen mag uitsluitend ge- Le paiement des cotisations doit être effectué
schieden via storting of overschrijving op het credit exclusivement par versement ou virement au crédit
van de financiêle rekening van het inningsorganis- du compte financier de l'organisme de perception,
me, waarbij gebruik moet worden gemaakt van het en utilisant le bulletin de virement que l'organisme
overschrijvingsformulier dat het inningsorganisme de perception envoie dans le courant du 3e mois
in de loop van de 3e maand van elk kwartaal aan de chaque trimestre aux employeurs visés à
de in artikel 1 bedoelde werkgevers toestuurt. De l'article 1'. La date du paiement est celle de
datum van inschrijving op de rekening van het l'inscription au compte de l'organisme de
inningsorganisme geldt ais betalingsdatum. perception.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-57200b9ccafdb4d5dc6ab68c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 8. De bijdragen die niet werden betaald Article 8. Les cotisations non payées dans le délai
binnen de door artikel 7 vastgestelde termijn geven fixé par l'article 7 donnent lieu au paiement par
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 4
aanleiding tot de betaling door de werkgever van l'employeur d'une majoration de cotisation de 10%
een bijdrageverhoging met 10 % van het verschul- du montant dû et d'un intérêt de retard dont le taux
digde bedrag en een verwijlintrest waarvan het est celui prévu pour les cotisations de sécurité
percentage overeenstemt met wat is bepaald voor sociale en application de la loi du 27 juin 1969
de sociale zekerheidsbijdragen in toepassing van révisant l'arrêté-loi du 28 décembre 1944,
de wet van 27 juni 1969 houdende herziening van concernant la sécurité sociale des travailleurs.
de besluitwet van 28 december 1944 betreffende L'intérêt de retard est dû à partir de l'expiration du
de maatschappelijke zekerheid der arbeiders. De délai fixé par l'article 7, jusqu'au jour du paiement
verwijlintrest is verschuldigd vanaf het verstrijken des cotisations.
van de door artikel 7 vastgestelde termijn, tot op de
dag waarop de bijdragen werden betaald.
De bijdrageverhogingen en de verwijlintresten Les majorations de cotisation et les intérêts de
worden door het in artikel 6 bedoelde inningsorga- retard sont perçus pour le compte du Fonds de
nisme geïnd voor rekening van het Fonds voor sécurité d'existence des ouvriers de la construction
Bestaanszekerheid van de Werklieden uit het par l'organisme de perception visé à l'article 6.
Bouwbedrijf.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e4ddcc05045f1f43fe4ef40f (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 9. De erkende sociale secretariaten van Article 9. Les secrétariats sociaux agréés des
werkgevers beschikken over een termijn van 20 employeurs disposent d'un délai de 20 jours
werkdagen vanaf het verstrijken van de in artikel 7, ouvrables à partir de l'expiration du délai fixé à
bedoelde termijn om aan het in artikel 6 bedoelde l'article 7, pour faire parvenir à l'organisme de
inningsorganisme de bijdragen te laten geworden perception visé à l'article 6, les cotisations qu'ils
die zij binnen die termijn van hun aangeslotenen ont reçus de leurs affiliés dans ce délai.
hebben bekomen.
Hoofdstuk 4 — Administratieve bepalingen Chapitre 4— Dispositions d'ordre
administratif
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-b6db89496f98da9b83db858d (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Article 10. L'organisme de perception visé à
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-87219bd53a58b6fc85c2ecfa (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereen- Article 1 er. § 1 e. La présente convention collective
komst is van toepassing op de werkgevers en de de travail s'applique aux employeurs et ouvriers
arbeiders van de ondernemingen die onder de des entreprises relevant de la compétence de la
bevoegdheid van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Deze overeenkomst is eveneens van toepassing La présente convention s'applique également aux
op de uitzendkrachten tewerkgesteld bij een intérimaires occupés chez une entreprise visée à
onderneming bedoeld in het le lid, en op het l'alinéa l&, et aux agences d'intérim qui les mettent
uitzendkantoor dat hen ter beschikking stelt. à disposition.
In overeenstemming met de bepaling van artikel 12 Conformément à la disposition de l'article 12 de la
van de wet van 24 juli 1987 betreffende de tijdelijke loi du 24 juillet 1987 sur le travail temporaire, le
arbeid, de uitzendarbeid en het ter beschikking travail intérimaire et la mise de travailleurs à la
stellen van werknemers ten behoeve van disposition d'utilisateurs, cette convention
gebruikers, is deze overeenkomst eveneens van s'applique également aux intérimaires occupés
toepassing op de uitzendkrachten tewerkgesteld bij chez une entreprise visée à l'alinéa 1, et aux
een onderneming bedoeld in het le lid, en op het agences d'intérim qui les mettent à disposition.
uitzendkantoor dat hen ter beschikking stelt.
Deze CAO is niet van toepassing op de La présente convention collective de travail ne
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-4559eda960173cb7f0cdb102 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
tewerkstellingen van personen met een s'applique pas aux occupations des personnes
arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au
Titel VII van de wet van 3 juli 1978 betreffende de Titre VII de la loi du 3 juillet 1978 relative aux
arbeidsovereenkomsten. contrats de travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-206e94735a37712e7e019199 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
§ 2. In overeenstemming met artikel 5 van de wet § 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
961711EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in Belgié werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
Getrouwheids en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 1
-
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
Belgié gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

```text
Artikel 3. Artikelivan de voormelde cao van 12 Article 3. L'article 1er de la CCT précitée du 12
september 2013 wordt aangevuld met een § 3 die septembre 2013, est complété avec un § 3 rédigé
als volgt luidt: comme suit:
"Een buitenlandse werkgever is gehouden zich in "Un employeur étranger est tenu de s'inscrire
te schrijven bij het in artikel 6 bedoelde auprès de l'organisme de perception visé à l'article
inningsorganisme. 6.
Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation
aan voormelde verplichting door het verrichten van précitée par le biais de la déclaration Limosa, en
de Limosa-aangifte, in toepassing van Hoofdstuk 8 application du Chapitre 8 du Titre IV de la Loi-
van Titel IV van de Programmawet (I) van 27 programme (I) du 27 décembre 2006, dans
december 2006, waarin "bouw" is aangeduid als laquelle il indique que la "construction" est la
aard van de diensten verricht in het kader van de nature des services effectués dans le cadre du
detachering in België en de vraag beantwoord is of détachement en Belgique et dans laquelle il
aan de arbeider een premie betaald wordt die répond également à la question de savoir si une
vergelijkbaar is met het in deze cao bedoelde prime comparable à l'avantage du timbre fidélité
voordeel van de getrouwheidszegel. visé par la présente CCT est versée à l'ouvrier.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 2
Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime
vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
```

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 25. De Patronale Dienst voor Organisatie Article 25. Dans les conditions prévues à l'article
en Kontrole van de Bestaanszekerheidsstelsels, 23 des statuts du Fonds de sécurité d'existence
vereniging zonder winstbejag, is onder de bij artikel des ouvriers de la construction, l'Office patronal
23 van de statuten van het Fonds voor d'organisation et de contrôle des régimes de
Bestaanszekerheid van de Werklieden uit het sécurité d'existence, association sans but lucratif,
Bouwbedrijf gestelde voorwaarden, belast met de est chargé de l'organisation administrative,
administratieve, boekhoudkundige en financiôle comptable et financière des opérations résultant de
organisatie van de verrichtingen welke voortvloeien l'application de la présente convention collective
uit de toepassing van deze collectieve de travail.
arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde Il se fait notamment remettre par les organismes
betalingsinstellingen, de nodige rechtvaardigings- de paiement visés à l'article 21 les états justificatifs
staten met het oog op de toekenning van de nécessaires en vue de leur faire attribuer les
bedragen die deze instellingen nodig hebben om sommes dont ces organismes ont besoin pour faire
hun verplichtingen na te komen. face à leurs obligations.
Hoofdstuk 8 — Geldigheidsduur Chapitre 8 — Durée de validité
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 24. Deze collectieve arbeidsovereenkomst Article 24. La présente convention collective de
treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les
bepalingen over het opmaken en verzenden van nouvelles dispositions concernant l'élaboration et
de documenten van de zegels zijn van toepassing l'envoi des documents des timbres s'appliquent à
voor elke uitgifte van zegels vanaf die datum, ook toutes les émissions de timbres à partir de cette
met betrekking tot voorbije dienstjaren. date, y compris celles relatives aux exercices
précédents.
Deze overeenkomst vervangt de collectieve La présente convention remplace la convention
arbeidsovereenkomst van 13 september 2007 collective de travail du 13 septembre 2007 relative
betreffende de toekenning van getrouwheidszegels à l'octroi des timbres fidélité et intempéries
en weerverletzegels (registratienummer: (numéro d'enregistrement: 87528/C0/1240000).
87528/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 9
cI
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2014-09-11-student-saturday-work p-cf18eb95d7fe5f774b8531f3 (cited by lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une
een risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de
functiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.
uitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des
bewezen door een document ondertekend door risques est attesté par un document signé par
de student. l'étudiant.
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (context by lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-c2ba45ddbf2eeb0f0158a3b2 (cited by lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit
verstaan de op ondernemingsniveau afgesproken convenu au niveau de l'entreprise à partir duquel et
plaats van waaruit en tot waar de arbeider gebruik jusqu'où l'ouvrier peut utiliser le véhicule mis à
maakt van het voertuig dat de werkgever ter disposition par l'employeur.
beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (cited by lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (cited by lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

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

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-8dbfdef2d688257b87aea9eb (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 7. De patronale tussenkomst wordt, voor Article 7. L'intervention patronale est scindée pour
wat betreft zijn berekeningswijze, in twee delen sa comptabilisation en deux parties. La première
gesplitst. Het eerste deel betreft de normale concerne le déplacement normal courant entre le
verplaatsing tussen de woonplaats en de sociale domicile et le siège social ou l'endroit de prise en
zetel of de opstapplaats. Het tweede deel betreft charge. La deuxième concerne le déplacement
de ex-sedentaire verplaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2023-06-26-travel p-8a6f3caa73d093cb06cb5991 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
104 tot 129 km € 0,1110 104 à 129 km € 0,1110
130 tot 155 km € 0,1162 130 à 155 km € 0,1162
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 1
156 tot 207 km € 0,1209 156 à 207 km € 0,1209
208 tot 259 km € 0,1236 208 à 259 km € 0,1236
260 km en meer € 0,1261 260 km et plus € 0,1261
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le
september 2023. 1er septembre 2023.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 30 dénonciation sont identiques à celles de la CCT
september 2019 betreffende de tegemoetkoming précitée du 30 septembre 2019 relative à
in de reiskosten die zij wijzigt. l'intervention dans les frais de déplacement qu'elle
modifie.
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 2
```

### pc124-cao-2019-09-30-travel p-b0370f71ff5bf31e05189b19 (context by lk-c065dfa8-d7d3-4033-aba4-daff86430744)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd als de terugbetaling van de lieu en même temps que le remboursement des
prijs van de reiskosten, die op die wijze wordt frais de déplacement, celui-ci étant ainsi complété.
aangevuld.
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (cited by lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2019-09-30-travel p-4ecb9ec4a302af2a5bdaebec (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
lJeerltigging-Dépôt: 18/10/2019
Regi!' Enregistr.: 16/01/2020
N°: 156,421/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 30 september 2019 ceT du 30 septembre 2019
Tegemoetkoming in de Intervention dans les frais de
reiskosten déplacement
```

### pc124-cao-2019-09-30-travel p-52cfe2e7cc6b5001e5b36441 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er• Cette CCT s'applique aux employeurs
werkgevers van de ondernemingen die onder het des entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf ressorteren paritaire de la construction et aux ouvriers qu'ils
en op de arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de travail
arbeidsovereenkomst voor werklieden, bedoeld in d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
```

### pc124-cao-2019-09-30-travel p-8262e0ee12922336ba6a91dc (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
artikel 2 van de wet van 3 juli 1978 betreffende de relative aux contrats de travail.
arbeidsovereenkomsten.
De bepalingen van deze cao betreffende de Les dispositions de cette CCT relatives à l'octroi
toekenning van een mobiliteitsvergoeding zijn d'une indemnité de mobilité sont également
eveneens van toepassing op de jongeren d'application aux jeunes occupés avec un contrat
tewerkgesteld met een overeenkomst in een dans le cadre d'un régime d'alternance.
stelsel van duaalleren.
```

### pc124-cao-2019-09-30-travel p-046873c5553234bdf81b9b70 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social
zetel of de plaats van tewerkstelling dienen te ou le lieu de travail par leurs propres moyens sauf
gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour
werkgever voor deze verplaatsingen een voertuig ces déplacements.
ter beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-1da68a93dc586a20c53ab09c (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten forme d'un remboursement des frais de
berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des
spoorwegvervoer wanneer de arbeider zich op chemins de fer, lorsque l'ouvrier se déplace par ses
eigen kracht verplaatst. Ze wordt aangevuld met propres moyens. Elle est complétée par une
een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie
eveneens geniet wanneer hij zich verplaatst met également lorsqu'il se déplace avec un véhicule
een voertuig dat de werkgever ter beschikking stelt. mis à disposition par l'employeur.
De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une
ontvangt een fietsvergoeding in plaats van een indemnité de déplacement à bicyclette au lieu d'un
terugbetaling van de reiskosten en de remboursement des frais de déplacement et de
mobiliteitsvergoeding. l'indemnité de mobilité.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 1
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de pour les déplacements, les travailleurs bénéficient
arbeiders van een terugbetaling van de reiskosten du remboursement des frais de déplacement tel
zoals hierna bepaald voor de eventuele que prévu ci-après pour leur déplacement éventuel
verplaatsing tussen hun woonplaats en de entre leur domicile et l'endroit de prise en charge,
opstapplaats en van de mobiliteitsvergoeding over ainsi que de l'indemnité de mobilité pour la totalité
```

### pc124-cao-2026-02-05-travel p-a371ed733b548acf050c5e94 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 1. Deze collectieve arbeidsovereen- Article 1e,. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
```

### pc124-cao-2019-09-30-travel p-c88d93ec392b712f2f892b8f (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
opnemen ingevolge schorsing of beëindiging van rupture de son contrat.
de overeenkomst.
```

### pc124-cao-2023-06-26-travel p-f42b2432d458aa550b1caf99 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Neerlegging-Dépôt: 24/07/2023
Regis!. -Enregistr.: 21/08/2023
N": 181686/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Wijziging van de cao van 30 Modification de la CCT du 30
september 2019 betreffende de septembre 2019 relative à
tegemoetkoming in de reiskosten l'intervention dans les frais de
déplacement
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2023-06-26-travel p-c0c94abef20616faad8ff87c (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de
gevers van de ondernemingen die ressorteren travail s'applique aux employeurs des entreprises
onder het Paritair Comité voor het Bouwbedrijf en ressortissant à la Commission paritaire de la
op de arbeiders die zij tewerkstellen. Construction et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een arbeids- ouvrières occupés en vertu d'un contrat de travail
overeenkomst voor werklieden, bedoeld in artikel d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
2 van de wet van 3 juli 1978 betreffende de relative aux contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2023-06-26-travel p-67358ca5d03f89bd103065c0 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 2. Deze cao heeft tot doel de cao van 30 Article 2. La présente CCTa pour but de modifier la
september 2019 betreffende de tegemoetkoming CCT du 30 septembre 2019 relative à l'intervention
in de reiskosten (registratienummer: dans les frais de déplacement (numéro
156421/CO/124) te wijzigen. d'enregistrement: 156421/CO/124).
Hoofdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. In artikelS, § 4 van de voormelde cao van Article 3. Dans l'article S, § 4 de la CCT précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, wordt de tabel les frais de déplacement, le tableau reprenant les
met de basisbedragen van de montants de base de l'indemnité de mobilité pour
mobiliteitsvergoeding voor de arbeider die op l'ouvrier qui, à la demande de l'employeur, se rend
vraag van de werkgever met een bedrijfsvoertuig seul au chantier avec un véhicule de l'entreprise et
zich alleen verplaatst naar de werf en voor wie pour qui un transport collectif n'est pas possible,
geen collectiefvervoer mogelijk is, vervangen door est remplacé par le tableau suivant:
de volgende tabel:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
per dag courue par jour
a tot 59 km € 0,1000 a à 59 km € 0,1000
60 tot 77 km € 0,1060 60 à 77 km € 0,1060
78 tot 103 km € 0,1085 78 à 103 km € 0,1085
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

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

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### fps-employment-posting-sheet-pc124-en p-978a8636a5bbd65fa3ba785a (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage
supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour.
```

### fps-employment-posting-sheet-pc124-en p-c4d553fb5bbca9df40fa5cb1 (cited by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 3. This additional salary is only granted for the time spent on work performed on the places
concerned.
2.2.9.2 Entry into force
Art.4. This CLA comes into effect on 1 April 1990 and is concluded for an indefinite period.
3 Reimbursement of Travel, Board and Lodging
expenses
As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions
mentioned in Article 5, paragraph 1, subparagraph 2, of the Act of 5 March 2002 concerning the
working, remuneration and employment conditions in case of posting of workers in Belgium and the
monitoring thereof. In other words, they will only have to be paid when the posted workers have to
move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer
from that workplace to another workplace).
On the other hand, they may not apply to travel between the country of origin and the workplace in
Belgium.
3.1 Boarding and housing costs
CLA of 12 June 2014 (123026) (R.D.21/04/2015 - B.O.G. 08/05/2015)
indexed housing allowance: EURO 16.95 (10/2026)
indexed boarding reimbursement: EURO 35.48 (10/ 2026)
3.1.1 Boarding and housing
```

### fps-employment-posting-sheet-pc124-en p-251ed14753465ac73626eff0 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4. When the blue collar worker is employed on a building site that is far away from his place of
residence and returning home daily is impossible, the employer shall provide him proper boarding and
housing.
```

### fps-employment-posting-sheet-pc124-fr p-a51072880fcf1d19696f7960 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 3. Ce supplément de salaire n’est octroyé que pour le temps consacré aux travaux exécutés sur
les lieux concernés.
2.2.9.2 Entrée en vigueur
```

### fps-employment-posting-sheet-pc124-fr p-ac99cfdccdfe9ea8d0499e3b (cited by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4. Cette CCT entre en vigueur le 1er avril 1990 et est conclue pour une durée indéterminée.
3 Remboursement des dépenses de Voyage, de
Logement et de Nourriture
A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement
dans les conditions mentionnées par l’article 5, paragraphe 1 er, alinéa 2, de la loi du 5 mars 2002
concernant les conditions de travail, de rémunération et d’emploi en cas de détachement de
travailleurs en Belgique et le respect de celles-ci. Autrement dit, elles ne devront être payées
que lorsque les travailleurs détachés doivent se déplacer vers ou depuis leur lieu de travail habituel en
CP 124 24
Dernière adaptation: 13/10/2026
Belgique, ou lorsqu’ils sont temporairement envoyés par leur employeur de ce lieu de travail vers un
autre lieu de travail).
Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le
lieu de travail en Belgique.
3.1 Nourriture et logement
CCT du 12 juin 2014 (123026) (A.R. 21/04/2015 - M.B. 08/05/2015)
Indemnité de logement indexée : 16,95 EUR (10/2026)
Indemnité de nourriture indexée: 35,48 EUR (10/2026)
3.1.1 Logement et nourriture
```

### fps-employment-posting-sheet-pc124-fr p-b34c658e79da1f0b87cb66b1 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il
ne peut rentrer journellement chez lui, l'employeur est tenu de lui fournir un logis et une nourriture
convenables
```

### posting-act-2002 p-d82efe54064af5d9954df742 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (cited by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-d9cee5c8d2c750c3d3a3215f (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 6. § 1. In geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, die noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is artikel 5 niet van toepassing, voor wat de loonvoorwaarden en de reglementering inzake jaarlijkse vakantie betreft, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt.
§ 2. Paragraaf 1 is niet van toepassing op de door de Koning bepaalde activiteiten in de bouwsector.
```

### posting-act-2002 p-c1f67ce899a0c795fb0eb277 (context by lk-7b2e814c-591b-4a46-bced-9e38f8baa645)

```text
Art. 7.De bepalingen van deze wet vormen geen beletsel voor de toepassing van arbeids-, loon- en tewerkstellingsvoorwaarden die gunstiger zijn voor de [1 gedetacheerde]1 werknemers.
----------
(1)<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-f4c8bf998245631c246f1b98 (cited by lk-7b2e814c-591b-4a46-bced-9e38f8baa645)

```text
Art. 7/1.[1 § 1. De werkgevers moeten aan de ambtenaren aangewezen door de Koning, op hun verzoek, bezorgen :
1° [2 een kopie van de arbeidsovereenkomst van de gedetacheerde werknemer of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie, waaronder minstens de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum en, in voorkomend geval, de duur of de einddatum van de arbeidsrelatie, het aanvangsbedrag en de overige bestanddelen van het loon waarop de werknemer recht heeft, de betalingswijze en frequentie van de betalingen van het loon, alsook de duur van de normale dagelijkse of wekelijkse arbeidstijd van de werknemer;]2
2° de informatie met betrekking tot de vreemde valuta die dienst doet als betaling van het loon, de voordelen in geld of in natura verbonden aan de tewerkstelling in het buitenland, de voorwaarden van de repatriëring van de gedetacheerde werknemer;
3° de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd van de gedetacheerde werknemer aangeven;
4° de betalingsbewijzen van de lonen van de gedetacheerde werknemer.
De Koning kan de lijst vermeld in deze paragraaf aanvullen.
§ 2. In afwijking van artikel 36 van het Sociaal Strafwetboek, moeten de werkgevers aan de ambtenaren aangewezen door de Koning, op hun verzoek, een vertaling bezorgen, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bepaald bij of krachtens paragraaf 1.
§ 3. De werkgevers kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in de paragrafen 1 en 2 te bezorgen.
§ 4. Na de tewerkstelling van de gedetacheerde werknemers in België zijn de werkgevers ertoe gehouden gedurende een periode van één jaar aan de ambtenaren aangewezen door de Koning, op hun vraag, de documenten te bezorgen bedoeld in de paragrafen 1 en 2.
§ 5. De documenten bedoeld in de paragrafen 1, 2 en 4 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 6. Het huidig artikel is niet van toepassing op de werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België.]2
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 8, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 10, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-03860e821d471c882af66ff6 (context by lk-7b2e814c-591b-4a46-bced-9e38f8baa645)

```text
Art. 7/1/1. [1 § 1. De werkgever, die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, heeft de verplichting om ervoor te zorgen dat de bestuurder, op papier of in elektronische vorm over de volgende documenten beschikt, en de bestuurder is verplicht om deze documenten te bewaren en ter beschikking te stellen wanneer daar bij een wegcontrole om wordt verzocht door de door de Koning aangewezen ambtenaren :
- een kopie van de detacheringsverklaring bedoeld in artikel 7/1/2;
- het bewijs dat de vervoersactiviteiten plaatsvinden in België;
- de tachograafgegevens en met name de landsymbolen van de Staten waar de bestuurder zich bevond tijdens internationaal wegvervoer of cabotage.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens.
Om zich ervan te vergewissen dat een bestuurder geacht wordt vervoersactiviteiten zoals bedoeld in artikel 4, 2° tot 4°, en 6° en 7°, te verrichten, kunnen de door de Koning aangewezen ambtenaren tijdens een wegcontrole zich enkel de documenten of gegevens bedoeld in het eerste lid, tweede en derde streepje, op papier of in elektronische vorm doen voorleggen, opsporen en onderzoeken.
§ 2. Na de detacheringsperiode is de werkgever verplicht om op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren en uiterlijk acht weken na de datum van dit verzoek, de volgende documenten te verstrekken:
- een kopie van de documenten bedoeld in paragraaf 1, eerste lid, tweede en derde streepje;
- een kopie van de arbeidsovereenkomst van de gedetacheerde bestuurder of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie, waaronder minstens de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum en in voorkomend geval de duur of de einddatum van de arbeidsrelatie, het aanvangsbedrag en de overige bestanddelen van het loon waarop de bestuurder recht heeft, de betalingswijze en frequentie van de betalingen van het loon, alsook de duur van de normale dagelijkse of wekelijkse arbeidstijd van de bestuurder;
- de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd aangeven van de gedetacheerde bestuurder met betrekking tot de detacheringsperiode;
- het betalingsbewijs van de lonen van de gedetacheerde bestuurder met betrekking tot de detacheringsperiode.
Zowel het verzoek van de door de Koning aangewezen ambtenaren als de te verstrekken documenten moeten via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, plaatsvinden. De voormelde ambtenaren hebben toegang tot de via deze verbonden openbare interface, door de werkgever meegedeelde gegevens. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de voorziene termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het tweede lid, gebeuren, indien de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, zowel het verzoek om documenten aan de werkgever van de door de Koning aangewezen ambtenaren, als het verstrekken van de documenten aan hen door de werkgever, per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 11, 006; Inwerkingtreding : 11-07-2022>
```

### procurement-execution-rules-2013 p-49626168acd18c7d4c043347 (context by lk-94ad8a63-4a81-46ca-8477-2859624c323b)

```text
Art. 12/1. [1 Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming, die bij de uitvoering van de werken of het verrichten van de diensten betrokken zijn, voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd.
De opdrachtnemer is tijdens de volledige looptijd van de in het eerste lid bedoelde opdrachten gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers die hij nadien bij de uitvoering van deze werken of verlening van deze diensten zal betrekken.
In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument, hierna UEA genoemd. In dat geval moet het UEA volledig worden ingevuld en alle informatie omtrent de betreffende onderaannemer bevatten, overeenkomstig het bepaalde in de uitvoeringsverordening nr. 2016/7 van de Commissie van 5 januari 2016 houdende een standaardformulier voor het UEA.
Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (cited by lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 12/2.[1 § 1. De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn als bedoeld in de artikelen 67 tot 69 van de wet of in artikel 63 van het koninklijk besluit defensie en veiligheid. De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden.
In afwijking van het eerste lid, wanneer het een opdracht in een fraudegevoelige sector betreft waarvan de geraamde waarde gelijk is aan of over hoger dan de drempels voor de Europese bekendmaking, is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd. De in de derde paragraaf bedoelde corrigerende maatregelen mogen eveneens nog worden aangebracht in de loop van de voormelde termijn van vijftien dagen, tenzij de opdrachtdocumenten opleggen dat de gegevens omtrent de onderaannemers worden verstrekt onder de vorm van het UEA overeenkomstig artikel 12/1, vierde lid, in welk geval de corrigerende maatregelen reeds in het UEA worden aangebracht.
De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44, § 2, derde lid.
§ 2. De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn als bedoeld in de eerste paragraaf, eerste lid. De aanbestedende overheid verzoekt dat de opdrachtnemer de nodige maatregelen neemt teneinde in de vervanging te voorzien van de onderaannemer over wie in het onderzoek een uitsluitingsgrond als bedoeld als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid, aan het licht is gekomen of hierin te laten voorzien. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer tot hetzelfde gehouden.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld, dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende de voormelde termijn van vijftien dagen mogen de in de derde paragraaf bedoelde corrigerende maatregelen nog worden aangebracht en mag het bewijs nog worden geleverd dat de fiscale en sociale schulden werden geregulariseerd.
§ 3. Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond.
De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen. In de loop van de uitvoering mag slechts één keer van deze mogelijkheid gebruik gemaakt worden.
De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.
§ 4. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-94cd42a1a71ea52b01e0aabf (cited by lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 12/3.[1 § 1. Het is verboden voor een onderaannemer om het geheel van de opdracht dat hem werd toegewezen in onderaanneming te geven aan een andere onderaannemer. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de opdracht te behouden.
§ 2. Onverminderd artikel 2, § 3bis, van de wet van 10 april 1990 tot regeling van de private en bijzondere veiligheid, wordt de keten van onderaanneming voor de opdrachten in een fraudegevoelige sector die worden geplaatst door aanbestedende overheden als volgt beperkt:
1° als het een opdracht voor werken betreft die volgens zijn aard in een categorie wordt ingedeeld overeenkomstig artikel 4 van het koninklijk besluit van 26 september 1991 tot vaststelling van bepaalde toepassingsmaatregelen van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken, mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer, de onderaannemer van het tweede niveau en de onderaannemer van het derde niveau;
2° als het een opdracht voor werken betreft die volgens zijn aard in een ondercategorie wordt ingedeeld overeenkomstig artikel 4 van het voormelde koninklijk besluit van 26 september 1991, mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau;
3° als het een opdracht voor diensten betreft in een fraudegevoelige sector mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau.
Onverminderd artikel 78/1 is in de volgende gevallen echter één bijkomend niveau van onderaanneming mogelijk:
1° wanneer zich omstandigheden voordoen die redelijkerwijze niet voorzienbaar waren bij de indiening van de offerte, die niet konden worden ontweken en waarvan de gevolgen niet konden worden verholpen door de ondernemers, niettegenstaande al het nodige daartoe werd gedaan en voor zover deze omstandigheden schriftelijk kenbaar gemaakt worden aan de aanbestedende overheid binnen de dertig dagen nadat ze zich hebben voorgedaan; of
2° mits voorafgaandelijk schriftelijk akkoord van de aanbestedende overheid.
Wanneer het een opdracht van werken betreft en de opdrachtnemer om het in tweede lid, 2°, bedoelde akkoord van de aanbestedende overheid verzoekt, voegt hij een attest toe waaruit blijkt dat de betreffende onderaannemer over de erkenning beschikt. Zoniet verschaft hij een kopij van de in artikel 6 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde beslissing dat, in hoofde van de betreffende onderaannemer, voldaan is aan de erkenningsvoorwaarden, dan wel aan de vereisten inzake gelijkwaardigheid van een erkenning. De aanbestedende overheid ziet dit attest of deze beslissing na.
Worden niet beschouwd als onderaannemer voor de toepassing van dit artikel :
1° de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke handelsvennootschap;
2° leveranciers van goederen, zonder bijkomende plaatsings- of installatiewerken;
3° de organismen of instellingen die controle of certificatie uitvoeren;
4° uitzendkantoren in de zin van wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
§ 3. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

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

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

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

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-7395662c4aeb2fd583ec1204 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-595fd861f69752e3d9d379a7 (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 8.Wanneer [1 ...]1 door het in aanmerking nemen van een [1 variante of optie]1 een opdracht voor leveringen een opdracht voor diensten is geworden of omgekeerd, blijven de volgens de opdrachtdocumenten geldende uitvoeringsbepalingen in principe toepasselijk op de opdracht. Evenwel, in de mate dat de toepassing van één of meer van die bepalingen hierdoor onmogelijk zou worden, kan dit aanleiding geven tot wijzigingen die desgevallend in een bijakte worden opgenomen.
----------
(1)<KB 2017-06-22/01, art. 8, 004; Inwerkingtreding : 30-06-2017>
Afwijkingen en onbillijke bedingen
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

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

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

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

### social-penal-code-2010 p-ca8ab964f76e25f7b00311ac (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 184/1/3.[1 De organisatie van de onderaanneming in het kader van overheidsopdrachten
```

### social-penal-code-2010 p-cb5d25fba466333dc76c201f (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in
strijd met het koninklijk besluit van 14 januari 2013 tot bepaling van de algemene uitvoeringsregels van de
overheidsopdrachten, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen
medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie
van de uitvoering van deze overeenkomst heeft behouden.
```

### social-penal-code-2010 p-7ef1d5d5bb39d0117b6ed12a (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer
in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber,
die, in strijd met het koninklijk besluit van 14 januari 2013 tot bepaling van de algemene uitvoeringsregels van de
overheidsopdrachten, in strijd met het verbod op onderaanneming op een bijkomend niveau, de in artikel 12/3, §
2, 1°, van het voormelde koninklijk besluit, bedoelde werken, toegewezen door de aanbestedende overheid aan
de aanbesteder, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.
```

### social-penal-code-2010 p-5722fff3851f343155f22b92 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
§ 3. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het tweede niveau, elke
onderaannemer in de onderaannemingsketen na de onderaannemer van het tweede niveau, hun aangestelde of
hun lasthebber, die, in strijd met het koninklijk besluit van 14 januari 2013 tot bepaling van de algemene
uitvoeringsregels van de overheidsopdrachten, in strijd met het verbod op onderaanneming op een bijkomend
niveau, de in artikel 12/3, § 2, 2° of 3°, van het voormelde koninklijk besluit, bedoelde werken of diensten,
toegewezen door de aanbestedende overheid aan de aanbesteder, in onderaanneming hebben gegeven, buiten
de door de Koning toegestane situaties.]1
[2 § 4. Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in
de artikelen 106 en 107 uitspreken.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 176, 068; Inwerkingtreding : 21-07-2024>
(2)<W 2026-03-16/16, art. 48, 073; Inwerkingtreding : 11-04-2026>
```

### social-penal-code-2010 p-6e733b3694634c28b98fb2bd (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 184/1/4.[1 De organisatie van de onderaanneming in het kader van concessieovereenkomsten
```

### procurement-execution-rules-2013 p-c0c73a3fc3b838cfec5c04fe (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 12/4. [1 De aanbesteder kan eisen dat de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de minimumeisen inzake technische en beroepsbekwaamheid die door de opdrachtdocumenten zijn opgelegd. Dit doet geen afbreuk aan de in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-ce581678b0f3378542596c53 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
§ 6. Dit artikel is van toepassing op alle aannemers en op alle personen die personeel ter beschikking stellen, ook op hen waarvan de zetel of het domicilie op het grondgebied van een andere Staat is gevestigd, en dit alles wat ook de nationaliteit en de verblijfplaats van het tewerkgesteld personeel zij.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-923296e35a741f9d43760a8d (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 78/1. [1 Bij de opdrachten voor werken geplaatst door een aanbestedende overheid, moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken. Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen.
De onderhavige bepaling doet geen afbreuk aan in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>
Organisatie van de bouwplaats
```

### procurement-execution-rules-2013 p-dd7b29189fe7b1fd1a325b20 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 79.Onverminderd de wetgeving betreffende het welzijn van de werknemers bij de uitvoering van hun werk, staat de aannemer in voor de orde op de bouwplaats tijdens de duur van de werken, en is hij verplicht, in het belang van de ambtenaren van de [1 aanbesteder]1 en van derden, zowel als in dat van zijn eigen personeel, alle nodige maatregelen te treffen om hun veiligheid te waarborgen.
De aannemer treft op zijn volle verantwoordelijkheid en op zijn kosten al de maatregelen die onontbeerlijk zijn voor de bescherming, de instandhouding en de integriteit van de bestaande constructies en werken. Hij neemt tevens alle voorzorgen die door de bouwkunst en door de bijzondere omstandigheden worden vereist om de naburige eigendommen te vrijwaren en om te vermijden dat daarin door zijn schuld stoornissen worden veroorzaakt.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### programme-act-2006-12-27 p-1430a8f80e4bea84dc4ec71f (context by lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb)

```text
HOOFDSTUK VI. [1 - De adviezen en beslissingen betreffende de kwalificatie van een arbeidsrelatie door de administratieve commissie.]1
----------
(1)<W 2022-10-03/06, art. 71, 044; Inwerkingtreding : 01-01-2023>
Afdeling 1. [1 - Algemene bepalingen.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 72, 044; Inwerkingtreding : 01-01-2023>
```

### programme-act-2006-12-27 p-3f2fc78f822792bc2c4349c8 (cited by lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb)

```text
Art. 338.[1 � 1. De kamers van de in artikel 329 bedoelde commissie hebben tot taak adviezen uit te brengen of beslissingen te nemen betreffende de aard van een bepaalde arbeidsrelatie op vraag van ��n of beide betrokken partijen, van zodra het beoogde statuut van zelfstandige of werknemer onzeker is.
� 2. Deze adviezen kunnen worden uitgebracht of de beslissingen kunnen worden genomen op gezamenlijk initiatief van de partijen bij de arbeidsrelatie, die er samen een aanvraag toe doen rechtstreeks bij de administratieve commissie, ofwel voorafgaand aan de aanvang van de arbeidsrelatie, ofwel binnen een termijn van ��n jaar vanaf de aanvang van de arbeidsrelatie, ofwel binnen een termijn van ��n jaar, te rekenen vanaf het nieuwe element dat er aanleiding toe geeft de arbeidsrelatie opnieuw te beoordelen, ofwel binnen een termijn van ��n jaar, te rekenen vanaf de inwerkingtreding van artikel 337/3, of van het in artikel 334, 337/1 of 337/2 bedoeld koninklijk besluit, voor zover dit van toepassing is op de betrokken arbeidsrelatie.
Daarnaast kunnen deze adviezen worden uitgebracht of de beslissingen kunnen worden genomen op initiatief van een enkele partij bij de arbeidsrelatie die er een aanvraag toe doet rechtstreeks bij de administratieve commissie, ofwel voorafgaand aan de aanvang van de arbeidsrelatie, ofwel binnen een termijn van ��n jaar vanaf de aanvang van de arbeidsrelatie, ofwel binnen een termijn van ��n jaar, te rekenen vanaf het nieuwe element dat er aanleiding tot geeft de arbeidsrelatie opnieuw te beoordelen.
� 3. De sociale verzekeringsfondsen bedoeld in artikel 20 van het koninklijk besluit nr. 38, alsook de sociale secretariaten, informeren elk van de partijen bij de arbeidsrelatie op nuttige wijze over de bepalingen van titel XIII.
� 4. Ieder jaar stelt de administratieve commissie een verslag op met daarin haar adviezen en beslissingen.
� 5. Geen enkel advies kan worden uitgebracht of beslissing kan worden genomen:
1� wanneer op het ogenblik van de indiening van het verzoek de bevoegde diensten van de instellingen van sociale zekerheid een onderzoek hebben geopend of een strafrechtelijk onderzoek betreffende de aard van de arbeidsrelatie werd geopend;
2� wanneer de aard van de betrokken arbeidsrelatie bij een arbeidsrechtbank aanhangig werd gemaakt of deze zich er reeds over uitgesproken heeft.
� 6. Opdat adviezen zouden kunnen worden uitgebracht en beslissingen zouden kunnen genomen worden, behandelt de administratieve commissie de volgende gegevens: de contactgegevens van de aanvrager (naam, adres, telefoonnummer, e-mailadres, rijksregisternummer), en in voorkomend geval ook de contactgegevens van de andere partij (naam, adres, telefoonnummer, e-mailadres, rijksregisternummer). Enkel de leden van de administratieve commissie hebben toegang tot deze gegevens. Deze gegevens worden bewaard gedurende een periode van drie jaar, te tellen vanaf de datum waarop het advies of de beslissing werd genomen.]1
----------
(1)<W 2022-10-03/06, art. 73, 044; Inwerkingtreding : 01-01-2023>
Afdeling 2. [1 - De adviezen.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 74, 044; Inwerkingtreding : 01-01-2023>
```

### programme-act-2006-12-27 p-a6460b53895144fd756df581 (cited by lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb)

```text
Art. 338/1. [1 De adviezen zijn niet bindend voor de instellingen die in de administratieve commissie vertegenwoordigd zijn, evenals de socialeverzekeringsfondsen bedoeld in artikel 20 van het koninklijk besluit nr. 38.
In het geval van een verzoek om advies, is de procedure voor de administratieve commissie niet tegensprekelijk.
In geval van een verzoek om advies door ��n partij, dient deze partij wanneer de administratieve commissie in haar advies de arbeidsrelatie anders kwalificeert dan de door de partijen gekozen juridische kwalificatie, de andere partij van de arbeidsrelatie hiervan kennis te geven binnen een termijn van 30 dagen door een aangetekende brief of op elke andere wijze van kennisgeving bepaald door de Koning.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 75, 044; Inwerkingtreding : 01-01-2023>
Afdeling 3. [1 - De beslissingen.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 76, 044; Inwerkingtreding : 01-01-2023>
```

### programme-act-2006-12-27 p-9f4c5e55e6b42a2435ece281 (cited by lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb)

```text
Art. 338/2. [1 � 1. In afwijking van de termijnen voorzien in artikel 338, � 2, kunnen de beslissingen tevens worden genomen op initiatief van een partij die in kennis werd gesteld van een advies van de commissie op basis van artikel 338/1, tweede lid, en die er een aanvraag toe doet binnen een termijn van ��n jaar vanaf de dag van de kennisgeving van het advies, of op initiatief van beide partijen binnen dezelfde termijn.
� 2. In geval de administratieve commissie gevat wordt in het kader van deze afdeling en de aanvraag niet kennelijk onontvankelijk is, wordt de andere partij verzocht tussen te komen in de zaak opdat de procedure voor de administratieve commissie tegensprekelijk zou zijn.
Teneinde enige bekendheid te genereren, en in voorkomend geval de mogelijkheid te geven aan personen die voor dezelfde onderneming werken en in dezelfde omstandigheden, om hun vragen te groeperen zodat zij samen kunnen worden onderzocht, brengt de administratieve commissie de Nationale Arbeidsraad op de hoogte van de aanvragen tot beslissingen, bedoeld in artikel 338, � 2, met respect voor het recht op respect voor het priv�leven. Omwille van die reden worden de namen van de werknemers en medewerkers niet vermeld. Enkel de naam van de onderneming en de relevante feiten die nodig zijn om de arbeidsrelatie te bepalen worden meegegeven. Alleen de leden van de Nationale Arbeidsraad hebben toegang tot de gegevens. De gegevens worden bewaard door de Nationale Arbeidsraad gedurende de duur van de procedure.
Indien meerdere personen onder dezelfde voorwaarden en voor eenzelfde onderneming werken kan de administratieve commissie oordelen dat verschillende aanvragen tot beslissing samen behandeld worden. In dit geval informeert de administratieve commissie onverwijld de betrokken partijen van de vraag of vragen om samen te voegen. Iedere partij van de arbeidsrelatie kan argumenten tegen of voor de samenvoeging van aanvragen overmaken aan de administratieve commissie. De administratieve commissie bezorgt in geval van samenvoeging van aanvragen de betrokken partijen de motivatie ten laatste twee maanden na het indienen van de aanvraag. In geval van samenvoegen van aanvragen neemt de administratieve commissie een individuele beslissing per afzonderlijke aanvraag.
� 3. De commissie stuurt haar beslissing naar de instellingen die in de administratieve commissie vertegenwoordigd zijn binnen een termijn van ��n maand volgend op de kennisgeving van de beslissing aan de betrokken partijen.
� 4. De beslissingen zijn bindend voor de instellingen die in de administratieve commissie vertegenwoordigd zijn evenals voor de sociaalverzekeringsfondsen bedoeld in artikel 20 van het koninklijk besluit nr. 38, behalve:
1� wanneer de voorwaarden betreffende de uitvoering van de arbeidsrelatie en waarop de beslissing werd gegrond, gewijzigd worden. In dit geval heeft de intrekking van de beslissing uitwerking vanaf de dag van de wijziging van deze voorwaarden;
2� wanneer blijkt dat de elementen betreffende de kwalificatie van de arbeidsrelatie die door de partijen werden verschaft op een onvolledige of onjuiste wijze werden verschaft. In dat geval wordt de beslissing geacht nooit te hebben bestaan.
De instellingen van sociale zekerheid blijven er dus toe gemachtigd over te gaan tot een controle van het behoud van de elementen die de beslissing van de administratieve kamer hebben gegrond
� 5. Er kan door elk van de partijen binnen de maand die volgt op de kennisgeving van de beslissingen via aangetekend schrijven tegen deze beslissingen voor de arbeidsrechtbanken een beroep worden aangetekend.
De rechter kan, alvorens ten gronde te oordelen, beslissen dat het beroep al dan niet een schorsende werking heeft ten aanzien van de partijen van de arbeidsrelatie en de instellingen van sociale zekerheid die in de schoot van de administratieve commissie zetelen. De verzoekende partij kan daartoe in elke stand van het geding de zaak voor de rechter brengen door middel van een eenvoudig, geschreven verzoek, ingediend of geadresseerd aan de griffie en in zoveel exemplaren als er partijen zijn plus ��n; de griffie roept de partijen op en in voorkomend geval hun advocaat bij eenvoudig verzoek of, wanneer de partij niet op zitting is verschenen en geen advocaat heeft, bij gerechtsbrief. Een exemplaar van het verzoek is bij de dagvaarding gevoegd.
De rechter beslist in functie van de motivering van de betwiste beslissing en de effecten die zij zou kunnen hebben wanneer de uitvoering al dan niet zou worden geschorst gedurende de procedure.
De beslissing wordt binnen de acht dagen bij gerechtsbrief meegedeeld aan de instellingen van sociale zekerheid.
De beslissing van de commissie wordt definitief wanneer er geen beroep wordt aangetekend.
De aanhangigmaking bij de hoven en rechtbanken wordt begrepen in eerste aanleg, in beroep en in cassatie.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 77, 044; Inwerkingtreding : 01-01-2023>
HOOFDSTUK VII. - Slotbepalingen.
```

### programme-act-2006-12-27 p-a690e7c4c6308bb6105d4bc2 (context by lk-13f33fdc-3eba-49c4-aeeb-a0848542bcbb)

```text
Art. 339.[1 Deze titel is van toepassing zonder dat hierbij afbreuk wordt gedaan aan de soevereine macht van hoven en rechtbanken om de aard van een welbepaalde arbeidsrelatie te beoordelen, rekening houdende met algemene criteria, en, desgevallend de specifieke criteria en/of het in hoofdstuk V/1 [2 en in hoofdstuk V/2]2 bepaalde vermoeden.
Wanneer een instelling van sociale zekerheid de aard van een arbeidsrelatie betwist, is zij ertoe gehouden voorafgaand de rechtspraak van de administratieve commissie bedoeld in artikel 329 te raadplegen.]1
----------
(1)<W 2012-08-25/07, art. 13, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2022-10-03/06, art. 16, 044; Inwerkingtreding : 01-01-2023>
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-b8ea87726c4f20cd0f5d49b5 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de
bouwplaats, wat betreft :
1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,
uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.
2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze
bedoeld in artikel 26, § 2.
Op tijdelijke of mobiele bouwplaatsen waar meerdere bouwdirecties belast met de uitvoering actief zijn, valt de in
het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats
uitvoert.
```

### royal-decree-2001-01-25 p-ebbae33986fe27251a586b60 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken
op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten
minste de in de bijlage II van dit besluit opgesomde gegevens.
Een kopie van de voorafgaande kennisgeving moet zichtbaar op de bouwplaats op een voor het personeel
gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de
werken.
```

### royal-decree-2001-01-25 p-54e4f87b862630a24c939b9b (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de
opdracht en de datum van de effectieve aanvang der werken niet toelaat om de kennisgeving binnen de door
```

### royal-decree-2001-01-25 p-b06044e98c13158106d3f079 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan
de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van
de werken bij wijze van een geschikt middel.
Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel
gemakkelijk toegankelijke plaats, ten laatste de dag zelf van het begin van de werken.
De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit.
Onderafdeling III. - De overdracht, de terbeschikkingstelling en de opvraging van het postinterventiedossier.
```

### royal-decree-2001-01-25 p-396facc136866264919b5af9 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 48. Teneinde de nieuwe eigenaar inzonderheid toe te laten zijn toekomstige verplichtingen als
opdrachtgever van eventuele latere werken aan het bouwwerk uit te oefenen, overhandigt de persoon of
overhandigen de personen, die, bij elke gehele of gedeeltelijke overdracht van het bouwwerk, het bouwwerk
afstaan of overdragen, het postinterventiedossier aan de nieuwe eigenaar.
Deze overhandiging wordt in de akte die de overdracht bevestigt, opgetekend.
(In de gevallen van een overdracht van een bouwwerk of een deel ervan op het ogenblik dat de tijdelijke of
mobiele bouwplaats voor dit bouwwerk nog niet beëindigd is, wordt in de akte die de overdracht bevestigt,
vermeld dat de persoon die het bouwwerk afstaat of overdraagt, zich ertoe verbindt het postinterventiedossier
aan de nieuwe eigenaar te overhandigen, zodra de voorlopige oplevering, of bij ontstentenis, de oplevering van
het bouwwerk heeft plaats gehad.) <KB 2006-03-22/45, art. 5, 006; Inwerkingtreding : 22-04-2006>
Tevens houdt elke eigenaar van het geheel of een gedeelte van het bouwwerk een exemplaar van het
postinterventiedossier ter beschikking van elke persoon die hierin als opdrachtgever van latere werken aan het
bouwwerk mag optreden, inzonderheid, een huurder.
```

### royal-decree-2001-01-25 p-8fe690d4d0eedaf156ac250f (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de identificatie van de gebruikte materialen.
Deel D.
Samenstelling van de coördinatiestructuur gedefinieerd in artikel 3, 9°.
De coördinatiestructuur is samengesteld uit :
1° de opdrachtgever of zijn vertegenwoordiger;
2° de coordinator-verwezenlijking;
3° de aanwezige aannemers of hun vertegenwoordigers;
4° de bouwdirectie belast met de uitvoering;
5° de bouwdirectie belast met de controle op de uitvoering;
6° een vertegenwoordiger van elk comité voor preventie en bescherming op het werk, of bij ontstentenis, van
elke syndicale afvaardiging van de op de bouwplaats aanwezige aannemers;
7° indien nodig, de preventieadviseurs van de opdrachtgever en van de op de bouwplaats aanwezige
aannemers;
8° twee vertegenwoordigers van het comité voor Preventie en Bescherming op het werk van de onderneming
van de opdrachtgever, wanneer de tijdelijke of mobiele bouwplaats gelegen is in een instelling of een site waar de
opdrachtgever personeel tewerkstelt en waarvoor hij zulk comité heeft opgericht;
9° iedere andere persoon die door de opdrachtgever wordt uitgenodigd.
```

### royal-decree-2001-01-25 p-e6cbc79bc1407d213b786a00 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
----------
(1)<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>
Art. N2. Bijlage II. - Voorafgaande kennisgeving bedoeld in artikel 45.
1. Datum van de mededeling : ............................................
2. Volledig adres van de bouwplaats : ...................................
3. Opdrachtgever(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
4. Aard van het bouwwerk : ..............................................
5. Bouwdirectie(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
6. Coordinator(en) inzake veiligheid en gezondheid tijdens de
uitwerkingsfase van het ontwerp van het bouwwerk [naam/namen,
adres(sen) en telefoon- en faxnummer(s)] : ...........................
7. Coordinator(en) inzake veiligheid en gezondheid tijdens de
verwezenlijkingsfase van het bouwwerk [naam/namen, adres(sen)
en telefoon- en faxnummer(s)] : ......................................
8. Vermoedelijke datum van aanvang der werkzaamheden op de
bouwplaats : .........................................................
9. Vermoedelijke duur van de werkzaamheden op de bouwplaats : ...........
10. Vermoedelijk maximumaantal werknemers op de bouwplaats : ............
```

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-2ac04420af2993712dc95de3 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
3. Vluchtroutes en nooduitgangen.
3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een
veiligheidszone te voeren.
Pagina 28 van 37 Copyright Belgisch S taatsblad 18-04-2023
3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden
geëvacueerd.
3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de
bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal
personen dat zich aldaar kan ophouden.
3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de
bepalingen betreffende de veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden
aangebracht.
3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen
vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt.
3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een
veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit.
4. Brandmelding en -bestrijding.
4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de
aanwezige uitrusting, de fysische en chemische eigenschappen van de aanwezige stoffen of materialen alsmede
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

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

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

