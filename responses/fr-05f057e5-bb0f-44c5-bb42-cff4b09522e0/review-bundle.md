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
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-02af8195-9926-48d0-acc2-2a3368cb80ba

- inputSha256: `6eaa00acd73f202ea7cac215f2334f383702a22696ab157cb32ac24c6c72e399`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (context), circular-2020-c-38-withholding-exemption-construction-teams/p-58148b924d12bd322ea905a8 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-47ba75e2fcb0b5b5a7c9aba1 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-3283763616e650de594f425d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02af8195-9926-48d0-acc2-2a3368cb80ba","kind":"definition","title":"When teams perform works in immovable property 'on location' (on site)","actor":{"text":"Employer whose teams perform works in immovable property.","evidenceIds":["e3"]},"action":{"text":"Teams work on location when they perform the works on a site (werf) of a customer of the employer; works performed at the employer's head office or an establishment unit by a team that usually works there are not on location.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Per circular examples, a team working both in-house and at customers is on location only for the work at customers; a municipal team departing each morning from its depot to several municipal sites works on location.","evidenceIds":["e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Interpretation by examples in an FAQ; no general test for mixed locations is given beyond the examples.","Flie's site and assignment records could show where a team worked, but whether a site counts as 'on location' is a legal assessment for the employer.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) uses 'werken in onroerende staat verrichten op locatie' without defining 'op locatie'; the meaning rests on the circulars' examples.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page, for the overtime exemption only, defines 'bouwplaats' as every place where works in immovable property are carried out (p-7e3cb7a84497d3e45311c674) and excludes overtime worked at the employer's head office or another administrative location where no such works are carried out (p-05f37d00ace24f299db3e7ed). It does not mention team work or define 'op locatie' for art. 275/5, § 5, so it supports, without settling, the circulars' reading.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-e3caac336d74bbadc9ab94ee","quote":"- de ploegen het werk verrichten op locatie, d.w.z. op de werf;"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-47ba75e2fcb0b5b5a7c9aba1","quote":"De werken in onroerende staat uitgevoerd op de hoofdzetel of een vestigingseenheid van de werkgever door een ploeg die daar gewoonlijk werkt, zijn niet uitgevoerd op locatie."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-47ba75e2fcb0b5b5a7c9aba1","quote":"De werken in onroerende staat uitgevoerd door een ploeg op een werf bij een klant van de werkgever zijn wel uitgevoerd op locatie."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-47ba75e2fcb0b5b5a7c9aba1","quote":"In dit voorbeeld zijn de onderhoudswerkzaamheden die de ploeg bij de klanten verricht, werken in onroerende staat op locatie."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-47ba75e2fcb0b5b5a7c9aba1","quote":"Deze medewerkers vertrekken 's ochtends vanuit het magazijn van de groendienst."}]}
```

## lk-058db9fe-0956-4c07-ac48-2d51d3fc5964

- inputSha256: `d9d72817297d0ac3c91f8083e0d0d717bafbe15bc4b2ded95835256cbf83f306`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-7b5cedee616e6d70f2c66c19 (cited), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-058db9fe-0956-4c07-ac48-2d51d3fc5964","kind":"definition","title":"Basic Dimona entry data every employer communicates to the collecting institution","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"4° de datum van indiensttreding van de werknemer;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever."},{"sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;","id":"e6"}],"actor":{"text":"Every employer within the decree's scope.","evidenceIds":["e1","e4"]},"action":{"text":"Must communicate to the institution collecting social security contributions the basic data: employer registration number (or identification), employee's social security identification number or, if that number does not exist, the employee's name, first names, place and date of birth and main residence, social identity card number, date of entry into service, where applicable the joint committee number, where applicable the exit date, and where applicable proof of electronic reading of the social identity card.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The 2002 report notes the wording allows future identification of the employer by the unique enterprise number.","evidenceIds":["e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 4 (passage p-637d76a352a16fd09b16a8c4, neighbouring) read to resolve the Report to the King passage p-207bd2b3a680052df7190ed8. Whether the social identity card items remain current is not verified. For Flie: Dimona data are personal data; collect only what the official contract requires.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-1559ffd5-a45e-4195-b03e-a346a35ea557

- inputSha256: `c58990b90486e66fd6e1de71f13a5507c575a18130ae30cee669364b03e8c6e5`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-89d32cf1a1c6ec516fdee619 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-2a93c42ba04f64b9e369ae16 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-74576ec6720b900045a6828d (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb683b4f81c4023ebf6ee731 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-50068e189c17fd06c144ced6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1559ffd5-a45e-4195-b03e-a346a35ea557","kind":"exception","title":"Recognised temporary work agencies assimilated for the construction team-work exemption","actor":{"text":"Temporary work agency recognised for temporary work.","evidenceIds":["e1","e2","e3"]},"action":{"text":"As circulars 2018/C/73 and 2020/C/38 state it (the first form of § 5; the proof and user's-agreement conditions added from 2022 are in the limitations), is assimilated to the qualifying undertaking for the exemption on the taxable remuneration of temporary workers it makes available to an undertaking doing construction team work on site.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Per circular 2020/C/38, the user undertaking employs the temporary workers in a team-work system and complies with all other legal conditions.","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","For a user company, temporary workers in its teams matter for team composition and proof; whether the agency or user keeps the records is not specified beyond the shared burden of proof.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm FAQ 10 (guidance, not law; p-160812207d8973a7ffd2f535) treats the recognised agency as an undertaking doing team work in immovable property only for the period in which it places the worker with such an undertaking, and requires the one-third norm to be computed separately for each user undertaking in the month.","Contradiction: (later amendment) consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; administrative publication) assimilates recognised agencies to the user undertakings only if they can prove that all conditions of the article are met and, for agency workers' remuneration paid or granted from 1 October 2022, only if they have obtained, in the manner set by the King, the user's agreement to apply the exemption; the claim states the assimilation without these conditions, and the 2020 circular's reproduction of § 5 has neither (circular-2020-c-38-withholding-exemption-construction-teams, p-4378bc5f9a5a0216fceb0c33). various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6), applicable to remuneration from the first day of the month after its publication (p-8a973d72eaf3434e15de1e4b), only inserts 'op de door de Koning bepaalde wijze' into the agreement words already there, and calls the paragraph 'zesde lid' of § 5; the act that introduced the proof and user's-agreement conditions (with the 1 October 2022 date) is the Act of 28 March 2022, and the royal decree of 16 September 2024 setting that manner, cited in overtime-withholding-royal-decree-2026-07-22 (p-6badeb4bff1d7ded2fefee5c), is archived too (both in the lines below). Current force not certified.","Cross-check 2026-12-09: the act that introduced the proof and user's-agreement conditions is archived as labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text). Its art. 10, 8° (p-8ee59ea2849ecd2a10535bf0) replaces § 5, sixth paragraph, so that recognised temporary work agencies placing agency workers with undertakings within § 5, first paragraph, are assimilated to those undertakings for the exemption on those workers' taxable remuneration on condition that they can prove they meet all conditions of the article, and, for agency workers' remuneration paid or granted from 1 October 2022, only if they have obtained the agreement of the undertaking where the agency workers are employed to apply the exemption; art. 11 (p-2f063f58156e46bcdaf8b45b) applies the section to remuneration paid or granted from 1 April 2022. The words 'op de door de Koning bepaalde wijze' were inserted later by various-fiscal-provisions-act-2022-12-21 art. 30, 4°, as stated above. The manner is set by the royal decree of 16 September 2024 (see the line on that decree below). Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the royal decree of 16 September 2024 is archived as agency-agreement-team-work-royal-decree-2024-09-16 (Justel text; published 23 September 2024, p-4a6f1f98a93ea61d9f329ce0). Its art. 2 (p-891e7b192044f67c52e647e4) inserts art. 954/2 KB/WIB 92: a recognised temporary work agency placing agency workers with an undertaking within art. 275/5, § 5, that has them do team works in immovable property on location shows, for the work they do, that it has obtained that undertaking's agreement to apply the exemption. The agency and the user conclude a written agreement, or clauses in their commercial agreement, setting the procedure; it must at least provide that the agency applies the exemption only for work for which the user, after the work, has drawn up a declaration stating unambiguously that the agency worker actually did team works in immovable property on location and confirming that the user can prove the conditions are met; how the agency can show the tax administration in writing that the declaration exists and when it was made; the user's cooperation in providing proof; and the user's liability to the agency for damage where it declared such work but does not prove it. If the administration finds the procedure is not actually applied, the agreement is deemed not obtained. Art. 3 (p-572a05b3e164d7fb6793e897) adds to annex IIIter KB/WIB 92 that an agency keeps the agreement and the declarations available to the administration. Art. 4 (p-3058c4c742a1c9db7fdc8eda) applies arts. 2 and 3 to remuneration paid or granted from 1 January 2025 (art. 1, which amends art. 95² KB/WIB 92, applies from 1 April 2022: its points a) to d) correct the Dutch text only, replacing 'vakantiegeld' by 'dubbel vakantiegeld' in § 3, first paragraph, c), 7° to 7°/3; its point e), p-6fe2a00225364278eca4cabd, is not limited to the Dutch text and makes the exclusions in 7°/4, the return item for § 5, premiums, double holiday pay, the end-of-year bonus and arrears). Flie could at most prepare such a post-work declaration for the user company to review; it must not issue it as proof. Current force not certified.","Cross-check 2026-12-09: the claim's assimilation without conditions matches the first form of § 5: economic-growth-social-cohesion-act-2018-03-26 art. 74, 4° (p-2a1735492197e926af86c112) assimilated recognised agencies placing agency workers with the undertakings concerned, for the exemption on those workers' taxable remuneration, without a proof or agreement condition; those conditions were added later (labour-charges-reduction-act-2022-03-28, see above). Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-e3caac336d74bbadc9ab94ee","quote":"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van die ondernemingen, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid op de belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met die ondernemingen."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-89d32cf1a1c6ec516fdee619","quote":"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb683b4f81c4023ebf6ee731","quote":"- deze onderneming stelt de uitzendkrachten tewerk in een systeem van ploegenarbeid en leeft alle andere wettelijke voorwaarden na."}]}
```

## lk-2854b3fe-092b-43b2-b0d8-8599fbce8693

- inputSha256: `9de8f9ab31695fc97b2945d66e090b504e453d5c06e363c8a65abe13c7e8946d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (cited), employment-contracts-act-1978/p-8ba0eb4520ceea1dc8d2f0ea (cited), employment-contracts-act-1978/p-5878d45efb81396e09377eca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2854b3fe-092b-43b2-b0d8-8599fbce8693","kind":"obligation","title":"Security deposits from employees only as a collective agreement allows; deposited within 15 days; capped at six months' wages","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8ba0eb4520ceea1dc8d2f0ea","quote":"binnen een termijn van zes maanden die ingaat de dag waarop de werkgever gebonden is door de collectieve arbeidsovereenkomst."}],"actor":{"text":"Employer asking an employee for a security deposit.","evidenceIds":["e1"]},"action":{"text":"May only do so as provided by a collective agreement (or a generally binding NAR agreement), and must deposit it with an approved institution in the employee's name with its purpose.","evidenceIds":["e1","e2"]},"timing":[{"text":"Deposit within fifteen days after payment by the employee or withholding from wages; pre-1985 deposits to be adapted within six months of the employer being bound by the agreement.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"At most six months' wages: this is the statutory ceiling, and a deposit may be asked only as the applicable collective agreement provides.","evidenceIds":["e4","e1"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Listed depositary institutions are historical names. For Flie: do not model deposits for tools/vehicles via wage withholding without this basis.","The National Labour Council agreement that applies under art. 23 where no other collective agreement provides for deposits is not archived. Reported by secondary sources, not verified in the archive: this is agreement no. 41, which allows a deposit only for the functions it lists and sets a lower ceiling of one or three months' wages, depending on annual pay. Check its text, and the royal decree that makes it binding, before relying on the six-month ceiling.","No executable rule; empty collections do not imply absence."]}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `8100fed2fd113fed83fd3fb223f302279b70cab55da9f0d67cd18adeb32b5b71`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (cited), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (context), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (cited), employment-contracts-act-1978/p-204db68025dc91e7fa88a320 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract, where a party that ends without that notice owes only the pay for the notice period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden","id":"e5"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.","id":"e6"},{"sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.","id":"e7"},{"sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding.","id":"e8"},{"sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.","id":"e9"},{"sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>","id":"e10"},{"sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>","id":"e11"}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason.","evidenceIds":["e1"]},"action":{"text":"Owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]},{"text":"A party that ends the contract without urgent reason in that same period (first half of the agreed term, at most six months; first contract only) without observing the notice does not owe the indemnity up to the end of the term, but only the pay for the notice period or for the part of it still to run (art. 40, § 2, fourth paragraph).","evidenceIds":["e5","e6","e3"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of less than three months (or specific work that normally takes less than three months): the employer may end the contract without indemnity when the incapacity lasts more than seven days and the period in which notice is possible under art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e7","e10"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of at least three months (or specific work that normally takes at least three months): once the incapacity exceeds six months, the employer may end the contract at any time against an indemnity equal to the pay still due for the agreed term or for the time needed to complete the work, at most three months' pay, less what was paid since the incapacity began (art. 37/10).","evidenceIds":["e8","e9","e11"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40, Art. 37/9, Art. 37/10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-348de22f-1c68-4f54-96cc-fb21a2683481

- inputSha256: `8d5835ebd3d07b29df8a2a6ba5ee76899cbc06441ec11dd50fbc16c9d10016ed`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (context), circular-2020-c-38-withholding-exemption-construction-teams/p-58148b924d12bd322ea905a8 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-47ba75e2fcb0b5b5a7c9aba1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-38eced12d8a2de3ca2992734 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-639b638ae2c4040d7b96f04c (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-3ce906f3f5101a4ee59ad8fc (context), circular-2020-c-38-withholding-exemption-construction-teams/p-5882015f21569746d2604e0d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-af18d544520f525f1e235e0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-348de22f-1c68-4f54-96cc-fb21a2683481","kind":"exception","title":"Students and alternating-training learners do not count toward team size but may receive the exemption","actor":{"text":"Employer with students (title VII Employment Contracts Act) or alternating-training learners in a team.","evidenceIds":["e1"]},"action":{"text":"Must first determine whether a team of at least two persons exists without counting students and alternating-training learners; if so, may apply the exemption to all team employees including students and learners whose gross hourly wage is at least EUR 13.75 (before indexation).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"A team of one employee plus one student does not qualify; no exemption for either.","evidenceIds":["e4"]}],"timing":[{"text":"The exclusion was inserted by article 5, 6° of the law of 28.04.2019 and applies to remuneration paid or granted from 1 January 2018.","evidenceIds":["e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","FAQ 11 also says the student must be part of a team of at least two other non-student persons; the examples are consistent with this. Administrative interpretation.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm para. 13 (guidance, not law; p-089f2921d45be64da64d31bd) repeats that teams count at least two persons without counting students and alternating-training learners.","Cross-check 2026-12-08: the non-counting of students and alternating-training learners is statutory: consolidated § 5, first paragraph, first indent (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) counts teams of at least two persons 'zonder rekening te houden met studenten' under title VII of the Act of 3 July 1978 and learners under art. 1bis of the royal decree of 28 November 1969. That students may themselves receive the exemption remains the FAQ reading.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-58148b924d12bd322ea905a8","quote":"Concreet betekent dit dat er in twee stappen gewerkt wordt. In de eerste stap wordt nagegaan of er sprake is van een ploeg van minstens twee personen zonder rekening te houden met studenten en leerlingen in een alternerende opleiding."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-58148b924d12bd322ea905a8","quote":"De steunmaatregel mag toegepast worden op alle werknemers van de ploeg, met inbegrip van de studenten en leerlingen in een alternerende opleiding van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage minstens 13,75 euro (voor indexering) bedraagt."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-58148b924d12bd322ea905a8","quote":"Aangezien de ploeg slechts bestaat uit één werknemer is niet voldaan aan één van de voorwaarden om te kunnen spreken van een onderneming waarin ploegenarbeid wordt verricht."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-639b638ae2c4040d7b96f04c","quote":"6° in paragraaf 5, eerste lid, eerste streepje, worden de woorden “zonder rekening te houden met studenten"},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-5882015f21569746d2604e0d","quote":"Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."}]}
```

## lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe

- inputSha256: `fcaeb1eec577a509914526d256154844fecad5105d6ab79f58680b967ebdf8bb`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-12fd33bf1777988e6fd3f9db (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (context), circular-2020-c-38-withholding-exemption-construction-teams/p-38eced12d8a2de3ca2992734 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-639b638ae2c4040d7b96f04c (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-3ce906f3f5101a4ee59ad8fc (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7d8792875c46fbe584f8ba55 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-650cfa7ff621856bf6509bde (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b67d898f4f815b63f2a0f7e1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-1e99ee0d9dc452a2e83c011f (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-7c4da57482dac34c321a12f2 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-5882015f21569746d2604e0d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-af18d544520f525f1e235e0a (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe","kind":"threshold","title":"Gross hourly wage of at least EUR 13.75 (base amount, indexed) deemed a shift premium for construction team work","actor":{"text":"Employer claiming the construction team-work withholding exemption.","evidenceIds":["e2","e3"]},"action":{"text":"The exemption applies only insofar as the employer pays or grants the team employees concerned a gross hourly wage, before deduction of the personal social security contribution, of at least the § 5 amount (EUR 13.75 base amount, indexed); paying it is deemed payment of the shift premium required by paragraph 1; paying a shift premium on a lower hourly wage does not suffice according to the circular. Per circular 2020/C/38, FAQ 9 (guidance), not every team member must reach the amount, but the exemption applies only to the remuneration of those who do (lk-947a7889).","evidenceIds":["e1","e2","e3","e7","e11","e12"]},"conditions":[{"text":"Per circular 2020/C/38, the hourly wage excludes premiums, supplements and overtime pay, and is an absolute amount not related to a weekly working regime.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Amount indexed on 1 January each year by the smoothed health index (base September 2017 = 103.42); the King may raise it by royal decree by at most 10 per cent each time, subject to confirmation by law. The 2019 amendments (art. 5, 5° to 9°) apply to remuneration paid or granted from 1 January 2018.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"EUR 13.75 base amount (statute; linked to the smoothed health index of September 2017, 103.42).","evidenceIds":["e2","e3"]},{"text":"EUR 17.64 (indexed amount) for income 2026, per consolidated art. 275/5, § 5 (FisconetPlus administrative publication). The indexed amount for income 2027 is unknown in the archive.","evidenceIds":["e11"]},{"text":"Historical: EUR 13.99 for 2019 and EUR 14.19 for 2020 per circular 2020/C/38.","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Cross-check 2026-12-08: income-tax-code-art-275-5-income-2026 § 5 (p-8e67ee0e9ea68f8ac2f18d59) states EUR 17.64 (indexed amount) for income 2026, replacing the earlier finding that no archived source gave an amount after 2020; the income 2027 version (p-42491392f68060728172f5e4) shows only the EUR 13.75 base amount, so the indexed amount for 2027 must still be taken from the figure published by FOD Financiën. The archive does not show whether EUR 17.64 results from indexation alone or also from an increase by the King under § 5, eighth paragraph.","The 2018 circular refers to indexation under article 178, para. 4 WIB 92; the 2019 amendment replaced this with the smoothed health index. [Superseded by the 2026-12-09 cross-check below: the Act of 28 April 2019 is now archived and its art. 7 itself applies art. 5, 5° to 9° from 1 January 2018; the earlier statement that the act was not archived and that the retroactive effect rested on the circular only no longer holds.] Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) links the amount to the smoothed health index of September 2017 (103.42), adjusted on 1 January of each year, which confirms the switch to the smoothed health index.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm para. 12 (p-089f2921d45be64da64d31bd) mentions only 'een minimum bruto-uurloon' without an amount, and fisconet-commentary-art-275-5-cit92 lists no circular on this exemption after 2021/C/99 (p-0fb6adec8637d1c795c7c100); no later guidance states an amount; the statutory indexed amount for income 2026 (EUR 17.64) is now found in income-tax-code-art-275-5-income-2026 (see above).","Contradiction: (later indexed amount) the circular amounts EUR 13.75, 13.99 and 14.19 are outdated for current payroll: income-tax-code-art-275-5-income-2026 § 5, first paragraph, third indent, and second paragraph (p-8e67ee0e9ea68f8ac2f18d59) read 'minstens 17,64 euro (geïndexeerd bedrag)' for income 2026. Current force not certified.","Cross-check 2026-12-08: belcotax-on-web-brochure-income-2026 (FOD Financiën guidance on the annual 281 forms for income 2026) gives no hourly-wage amount for the team-work exemption (searches for 'ploeg', 'onroerende staat', '275/5', '2755' and '13,75'); the income 2026 amount remains the EUR 17.64 in income-tax-code-art-275-5-income-2026, and the indexed amount for income 2027 remains open.","Cross-check 2026-12-08: the new archived sources do not give the team-work hourly amount for income 2027. withholding-tax-royal-decree-2024-12-12 (royal decree of 12 December 2024, applicable to income paid or granted from 1 January 2025, art. 2, p-9fb3f1f5d5fac5b4c7af032b) replaces annex III KB/WIB 92 (art. 1, p-a5d637cd1f7eee6062f5dcbf), but the archived Justel text reproduces the annex only as an image not included (p-c83fc3f5589388ce99b2bdee), and searches for 'ploeg' and 'onroerende staat' found nothing; belcotax-on-web-preopening-brochure-2026-11-03 (guidance) has no entry for the team-work exemption (searches for 'ploegen', 'onroerende', '275/5', '2755', '13,75' and '17,64'). The income 2027 indexed amount remains open.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page gives only the overtime exemption rates of 32.19 and 41.25 pct. (p-cee9295c2cafbe296559f787) and no hourly-wage amount for the team-work exemption (it does not mention team work); the indexed § 5 amount for income 2027 remains open.","Cross-check 2026-12-08 (administrative notice, not law): fisconet-automatic-indexation-aj-2027 (FOD Financiën notice on the automatic indexation for assessment year 2027, dated 3 August 2026 and updated to the Act of 15 July 2026; administrative notice, not law) lists, in table F 'Bijzondere regel art. 275/5, § 5, zevende lid, WIB 92', the minimum gross hourly wage deemed a shift premium with base amount 13.75 and indexed amount 17.64 under the column heading 'Aj. 2026' (p-7c70926bb2d9378e4911f954, p-7e08c58e363af5664ffd56ef); the notice's special-coefficient point, 6° (p-85728979ba2f46c1af71b3eb), indexes this amount 'voor het aanslagjaar 2026' by multiplying the base amount by the smoothed health index of September 2025 (132.68) and dividing by that of September 2017 (103.42), and says the tables under VII give amounts for assessment year 2027 and, for withholding tax, assessment year 2026; 13.75 × 132.68 / 103.42 gives 17.64. The date 3 August 2026 is the catalogue's, not in the archived text. This matches the EUR 17.64 for income 2026 in income-tax-code-art-275-5-income-2026 (p-8e67ee0e9ea68f8ac2f18d59). The indexed amount for income 2027 is still not published in an archived source.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: this settles the point above that the retroactive effect to 2018 rests on the circular only: various-tax-provisions-act-2019-04-28 art. 7 (p-7b184f43cf9283808e2336ab) itself applies art. 5, 5° to 9° (the hourly-wage indent, the deemed shift premium and the smoothed-health-index link) to remuneration paid or granted from 1 January 2018, in the words quoted in e10; art. 5, 10° and 11° (the words on an increase by the King and the King's power to raise the amount) are not in that list, and the act's Justel header gives 16 May 2019 as its entry into force (p-2931da5a3843555110e48b38). The original EUR 13.75 and its indexation under art. 178, § 4, cited by the 2018 circular, are in economic-growth-social-cohesion-act-2018-03-26 art. 74, 4° (p-2a1735492197e926af86c112). Current force not certified.","Cross-check 2026-12-09 (administrative notice, not law): fisconet-automatic-indexation-aj-2026 (FOD Financiën notice on the automatic indexation for assessment year 2026, income 2025) indexes the art. 275/5, § 5 hourly amount 'voor het aanslagjaar 2025' by multiplying the base amount by the smoothed health index of September 2024 (129.88) and dividing by that of September 2017 (103.42) (point E, 4°, p-5794288d503f8f3ac665604d), and lists base amount 13.75 and indexed amount 17.27 in table VII.A under the heading 'Aj. 2025' (p-c4c681d85e119dc9b0b57ec3, p-645408be88045c2ed9092eac); point E's closing sentence says tables V, VI and VII give amounts for assessment year 2026 and, for withholding tax, assessment year 2025 (p-5794288d503f8f3ac665604d). 13.75 × 129.88 / 103.42 gives 17.27 after the cent rounding the act prescribes. Under the rule in art. 5, 9°, of the Act of 28 April 2019 (the September index of the year before the year in which the new amount applies; p-4fad49bc37918d611a6e22f7), an amount computed with the September 2024 index applies from 1 January 2025, so EUR 17.27 is the amount for remuneration paid in 2025 provided the index figure the notice uses is right (the notice is an administrative notice; it labels the September 2017 index 'basis 1996' without explanation). The indexed amount for income 2027 remains open. Current force not certified.","LR5 improvement 2026-12-10: the quantities now give the statutory EUR 17.64 (indexed amount) for income 2026 from consolidated § 5, mark the circular amounts for 2019 and 2020 as historical and state the income 2027 amount as unknown; the action states the wage as a condition of the exemption, not a duty to pay every team member (FAQ 9); the stale sentence in the limitation on the 2019 act is marked as superseded."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-4529c306344d95b0fb5d1df8","quote":"Voor werknemers die werken in onroerende staat uitvoeren is een bruto-uurloon van minstens 13,75 euro (geïndexeerd overeenkomstig artikel 178, § 4, WIB 92) gelijkgesteld met een ploegenpremie ;"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-639b638ae2c4040d7b96f04c","quote":"“- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.”;"},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7d8792875c46fbe584f8ba55","quote":"Het geïndexeerd bedrag voor 2019 bedraagt 13,99 euro en voor 2020 14,19 euro."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-1e99ee0d9dc452a2e83c011f","quote":"Hierbij wordt geen rekening gehouden met de eventuele premies en toeslagen die de werkgever zou betalen of toekennen. Ook met de eventuele betaling of toekenning van een overloon wordt geen rekening gehouden voor de bepaling van het bruto-uurloon."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-1e99ee0d9dc452a2e83c011f","quote":"Het bruto-uurloon is een absoluut bedrag en moet niet in relatie gebracht worden tot een weekstelsel."},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7c4da57482dac34c321a12f2","quote":"Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen."},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"},{"id":"e9","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Die verhoging mag telkens niet meer bedragen dan 10 pct."},{"id":"e10","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-5882015f21569746d2604e0d","quote":"Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."},{"id":"e11","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag)."},{"id":"e12","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-c4bf7784f5dbe85ee5e355b7","quote":"De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt."}]}
```

## lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb

- inputSha256: `dd927fcd508d87d7c71beee0961122f98c75f37b8573ef982ed7df7cc0120ce2`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-ad198b86d5ec869709fced76 (cited), constructiv-statutes-cao-2016/p-af848962cc9e76066b951561 (cited), constructiv-statutes-cao-2016/p-8710bd1bcf1b30a33ebc6605 (context), constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (cited), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), constructiv-statutes-cao-2016/p-20b82b7effd9930b440e4b17 (context), constructiv-statutes-cao-2016/p-40dffca648e5aec42a633ed7 (cited), constructiv-statutes-cao-2016/p-0476b09bcd8887ddf5b60c39 (context), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (context), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), pc124-stamps-cao-binding-2014-04-28/p-1a00101c8c722b916027fc0e (cited), pc124-stamps-cao-binding-2014-04-28/p-962d5137c3ab114fce2480c5 (cited), pc124-stamps-cao-binding-2014-04-28/p-cea96cc76c8a7e296a9d3b4d (context), pc124-stamps-cao-binding-2014-04-28/p-f711a89b271cdc6bee447887 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb","kind":"financial","title":"Late payment of the Constructiv contributions of statutes art. 33 (those of art. 29, 1°): 10% surcharge and late-payment interest at the social security rate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"Artikel 35. Op de bijdragen die niet werden betaald"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"de werkgever een bijdrageverhoging van 10% van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"waarvan het percentage overeenstemt met het"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"verschuldigd vanaf het verstrijken van de bij artikel"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-af848962cc9e76066b951561","quote":"bijdragen worden betaald."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"Artikel 34. De bij artikel 33 beoogde bijdragen"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"moeten worden gestort binnen de maand die volgt"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-6a63f2ab013b8268ceac5ef5","quote":"Artikel 33. De inning en de invordering van de"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e10","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e11","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e14","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e15","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e16","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"id":"e17","sourceId":"constructiv-statutes-cao-2016","passageId":"p-40dffca648e5aec42a633ed7","quote":"go de weerverletzegels en de getrouwheidszegels; go les timbres-intempéries et les timbres-fidélité;"},{"id":"e18","sourceId":"constructiv-statutes-cao-2016","passageId":"p-6a63f2ab013b8268ceac5ef5","quote":"vastgesteld bij een afzonderlijke, bij koninklijk convention collective de travail, rendue obligatoire\nbesluit algemeen verbindend verklaarde collectieve par arrêté royal.\narbeidsovereenkomst."},{"id":"e19","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels."},{"id":"e20","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e21","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e22","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-962d5137c3ab114fce2480c5","quote":"De erkende sociale secretariaten van werkgevers beschikken over een termijn van 20 werkdagen vanaf het verstrijken van de in artikel 7, bedoelde termijn om aan het in artikel 6 bedoelde inningsorganisme de bijdragen te laten geworden die zij binnen de termijn van hun aangeslotenen hebben bekomen."},{"id":"e23","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-1a00101c8c722b916027fc0e","quote":"De bijdragen die niet werden betaald binnen de door artikel 7 vastgestelde termijn geven aanleiding tot de betaling door de werkgever van een bijdrageverhoging met 10 pct. van het verschuldigde bedrag en een verwijlintrest waarvan het percentage overeenstemt met wat is bepaald voor de sociale zekerheidsbijdragen"}],"actor":{"text":"Employer that does not pay contributions within the art. 34 deadline.","evidenceIds":["e1"]},"action":{"text":"Owes a contribution surcharge of 10% of the amount and late-payment interest at the rate applicable to social security contributions under the Act of 27 June 1969.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Art. 35 refers to the term of art. 34, which covers only the contributions of art. 33: those of art. 29, 1°, collected for Constructiv by the body of art. 12, to be paid within the month after the quarter for which they are due. The contributions of art. 29, 2° to 6° are collected by the National Social Security Office under its own rules (art. 30) and are not covered by this proposition.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Recognised social secretariats of employers have 20 working days from expiry of the payment deadline to pass on to the collecting body the contributions they obtained from their members within that deadline (separate agreement referred to in art. 33, on the bad-weather and loyalty stamps, i.e. the benefits of art. 4, § 1, 9° of the statutes: agreement of 12 September 2013, art. 9, whose art. 8 sets the same 10% surcharge and interest; made generally binding by the royal decree of 28 April 2014, Gazette 19 August 2014; in effect from 1 September 2013).","evidenceIds":["e22","e23","e18","e17","e19","e20","e21","e12"]}],"timing":[{"text":"Interest runs from expiry of the art. 34 deadline until the day of payment.","evidenceIds":["e4","e5"]},{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e10","e11","e12","e9"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e13","e14","e15","e16"]}],"quantities":[{"text":"Surcharge of 10% of the amount due.","evidenceIds":["e2"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Current social-security interest rate not researched.","No executable rule; empty collections do not imply absence.","Art. 29, 1° finances the benefits of art. 4, § 1, 9° (weather stamps and fidelity stamps); arts. 29, 30 and 33 were read as context in a badly extracted two-column text and should be checked against the original PDF. The separate generally binding agreement of art. 33 is archived as pc124-stamps-cao-binding-2014-04-28 (agreement of 12 September 2013, 117345/CO/124); the amending agreement of 14 February 2019 (royal decree of 23 June 2019, archived as pc124-stamps-cao-binding-2019-06-23) changes only its art. 1, on foreign employers."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 35, Art. 34, Art. 33."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-703937d2-a775-46f2-aa61-334dafdd7dab

- inputSha256: `2e6ba153a3d02aed5a875a7fb48001c4eb81c670491c01f1433596b92618fab1`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-8d20b50cacc897b59edaa19f (context), circular-2020-c-38-withholding-exemption-construction-teams/p-74576ec6720b900045a6828d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-fb683b4f81c4023ebf6ee731 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (context), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), labour-charges-reduction-act-2022-03-28/p-8ee59ea2849ecd2a10535bf0 (context), labour-charges-reduction-act-2022-03-28/p-672fc47719ba69b5ba8196ff (cited), labour-charges-reduction-act-2022-03-28/p-2f063f58156e46bcdaf8b45b (cited), labour-charges-reduction-act-2022-03-28/p-5125036e2e6fad014319bce3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-703937d2-a775-46f2-aa61-334dafdd7dab","kind":"prohibition","title":"No cumulation of the construction team-work exemption with another art. 275/5 WIB 92 exemption on the same remuneration (per employee in the circulars)","actor":{"text":"Employer claiming withholding exemptions for an employee.","evidenceIds":["e1"]},"action":{"text":"May not apply the art. 275/5, § 5 construction team-work exemption where another exemption of art. 275/5 WIB 92 is applied to the same remuneration (statute, remuneration paid or granted from 1 April 2022). Per circular 2020/C/38, FAQ 15 (guidance, not law), the administration reads the bar per employee: no cumulation, for the same employee, of the team-work exemption with the classic shift and night work exemption (22.8 per cent) or the increased continuous-work exemption (25 per cent).","evidenceIds":["e4","e5","e6","e1","e3"]},"exceptions":[{"text":"Per circular 2020/C/38, FAQ 20 (guidance, not law), the measure can be combined with the other exemptions from paying over withholding tax, subject to the FAQ 15 bar; since 1 April 2022 the statute bars any other art. 275/5 exemption on the same remuneration, so that combination does not extend to other art. 275/5 exemptions.","evidenceIds":["e2","e4","e6"]}],"timing":[{"text":"Statutory bar in § 5, last paragraph (inserted by the Act of 28 March 2022, art. 10, 9°): remuneration paid or granted from 1 April 2022 (art. 11). Before then the bar rested on the circulars only (guidance).","evidenceIds":["e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Cross-check 2026-12-08: the report to the King in withholding-exemption-amendment-royal-decree-2024-12-20 (p-4025ec83925091df3ef7cc7e) still describes the classic benefit as capped at 22.8 or 25 pct. (December 2024). The temporary § 1/1 inserted by various-fiscal-provisions-act-2024-05-12 art. 68 (p-669bc7eac53eb13a42f1e380) also uses 22.8 pct. (plus 2.2 points in § 3/1 for continuous work, p-ce7a91921537576f1d789f95) and may not be granted where a §§ 1 to 5 exemption is applied to the same remuneration. Current force not certified.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm FAQ 2.3 (guidance, not law; p-6bcdb81af586420f405bab9c) repeats that the shift and night work exemption and the construction team-work exemption cannot be combined for the same employee in the same month, citing 2020/C/38 FAQ 15.","Cross-check 2026-12-08: consolidated art. 275/5 (income-tax-code-art-275-5-income-2026) bars another art. 275/5 exemption on the same remuneration in § 5, last paragraph (p-8e67ee0e9ea68f8ac2f18d59), and § 1 bars the § 1 exemption where a §§ 2, 4 or 5 exemption is applied to the same remuneration (p-54f596b7fda72274795960da); the statute speaks of the same remuneration, while the per-employee per-month reading comes from the circulars. Constitutional Court judgment 74/2026 (constitutional-court-2026-074, p-db0e40337a33c3a3feff89d4) upheld the classic shift-work requirement that teams follow each other in the course of the day (§ 2, 1°, assessment year 2018) and does not concern § 5. The temporary §§ 1/1 and 3/1 apply only to remuneration paid until 31 December 2026 (p-29315a0fe98fff43446d9474, p-73dd481789e3d020b96ba872). Current force not certified.","Cross-check 2026-12-09: labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) is the source of both statutory no-cumulation rules cited above: art. 10, 9° (p-672fc47719ba69b5ba8196ff) adds to § 5 the paragraph that the § 5 exemption cannot be granted where another exemption of art. 275/5 is applied to the same remuneration, and art. 10, 1° (p-943f579cb25197a054d3a7a0) replaces § 1 with the bar on the § 1 exemption where a §§ 2, 4 or 5 exemption is applied to the same remuneration; art. 11 (p-2f063f58156e46bcdaf8b45b) applies both to remuneration paid or granted from 1 April 2022. The act speaks of the same remuneration, not of the same employee in the same month; the per-employee per-month reading remains the circulars'. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: the action and exception now state the statutory rule in force since 1 April 2022 (art. 275/5, § 5, last paragraph: no § 5 exemption where another art. 275/5 exemption is applied to the same remuneration; Act of 28 March 2022 art. 10, 9° and art. 11) and label the per-employee bar (FAQ 15) and the combination with all other exemptions (FAQ 20) as circular guidance. The statute speaks of the same remuneration; whether the administration's per-employee per-month reading is stricter in a given case is for the company to settle with its advisor (D-047877e9). The title no longer says 'per employee' as the rule."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-74576ec6720b900045a6828d","quote":"Neen. Er is geen cumul mogelijk in hoofde van eenzelfde werknemer."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-be9a75684acc2399f2128642","quote":"Deze steunmaatregel kan gecombineerd worden met alle andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing, evenwel rekening houdend met het cumulverbod vermeld in FAQ 15."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-74576ec6720b900045a6828d","quote":"de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid (22,8 %) of de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem (25 %)"},{"id":"e4","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast."},{"id":"e5","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-672fc47719ba69b5ba8196ff","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast."},{"id":"e6","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-2f063f58156e46bcdaf8b45b","quote":"Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022."}]}
```

## lk-88603477-78d9-4482-abd9-18294a907d8b

- inputSha256: `5630c8a82c76337cf212ce64449ccf276578f809b80d3ab7489ab25cc88e27ff`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (cited), itc-royal-decree-art-95-2-income-2027/p-ed9f06387940ebb2ca22f7fd (cited), itc-royal-decree-art-95-2-income-2027/p-f93b8491d5cb2174a6e1be9c (cited), itc-royal-decree-art-95-2-income-2027/p-9fd48b4cf2b22094bd37c3f8 (context), itc-royal-decree-art-95-2-income-2027/p-1c7be6c8c7e228d5c82032b9 (cited), itc-royal-decree-art-95-2-income-2027/p-0e777326a0300cb9dd479221 (cited), itc-royal-decree-art-95-2-income-2027/p-1a6940b9484865d0605f22d2 (cited), itc-royal-decree-art-95-2-income-2027/p-ce01a72912f7ca22d0a9d84b (context), itc-royal-decree-art-95-2-historical/p-32066e4eb1ef9733b390d30f (context), itc-royal-decree-art-95-2-historical/p-e79243d24847a147c2edd324 (cited), itc-royal-decree-art-95-2-historical/p-97ee3b20d507fdb3b1c1fca5 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (context), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (cited), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (context), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (context), itc-royal-decree-art-95-2-income-2027/p-04874a40738880a6503735a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88603477-78d9-4482-abd9-18294a907d8b","kind":"obligation","title":"Processing the construction team-work exemption in the withholding tax return (two returns up to 31 December 2026, three from 1 January 2027, income code 57)","actor":{"text":"Employer (withholding tax debtor) or recognised temporary-work agency claiming the exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e1","e7","e17"]},"action":{"text":"Files separate withholding tax returns for the period in which remuneration covered by the exemption was granted: a first covering all employees with total taxable remuneration and withheld tax; a second covering only the employees for whom the exemption is claimed, showing their eligible taxable remuneration and a negative amount of tax due (see quantities), with income-type code 57; and, for remuneration paid or granted from 1 January 2027, a third return limited to the correction of the amount of withholding tax that, as a result of the correction factor of art. 275/0/2 WIB 92, is effectively not to be paid over to the Treasury.","evidenceIds":["e1","e3","e4","e6","e11","e16","e18"]},"timing":[{"text":"Two returns apply to remuneration paid or granted up to 31 December 2026 (circular 2020/C/38: 'Er moeten twee aangiftes in de bedrijfsvoorheffing worden opgesteld'). Three separate returns (§§ 2, 3 and 3/1) apply to remuneration paid or granted from 1 January 2027, under art. 95², § 1 and § 3/1 as amended by the royal decree of 20 November 2026.","evidenceIds":["e1","e6","e14"]},{"text":"The third return carries income code 92 for remuneration paid or granted from 1 January 2027 to 31 December 2027, code 93 for 2028 and code 94 from 1 January 2029.","evidenceIds":["e12"]},{"text":"The lower-of rule for the negative amount of the second return (art. 95², § 3, c), 7°/4) applies to remuneration paid or granted from 1 April 2022.","evidenceIds":["e8","e15"]}],"quantities":[{"text":"Second return, from 1 April 2022: the negative amount is the lower of (a) 18 % of the taxable remuneration determined under art. 31, second paragraph, 1° and 2° WIB 92 of the workers of art. 275/5, § 5, excluding the premiums, double holiday pay, end-of-year bonus and arrears, and (b) the withholding tax withheld on that remuneration, to the extent that without the exemption it would actually have been paid over to the Treasury.","evidenceIds":["e8","e9","e10"]},{"text":"Before that rule (guidance, circular 2020/C/38 FAQ 21): the negative amount equals 3 per cent (6 per cent from 1.1.2019, 18 per cent from 1.1.2020) of eligible taxable remuneration. This is the administration's description of the earlier period, not the current amount rule.","evidenceIds":["e2","e5"]},{"text":"Third return, from 1 January 2027: taxable income is a positive amount equal to the total exemption amount entered in the 'verschuldigde bedrijfsvoorheffing' box of the second return(s) for the period; tax due is a positive amount equal to that amount multiplied by the percentage obtained by reducing 100 pct. by the correction factor of art. 275/0/2 WIB 92.","evidenceIds":["e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The return structure and code 57 were first described in administrative instructions of 2020; the binding basis, art. 95² KB/WIB 92 and annex IIIbis, is cited as evidence (e6 to e18). The codes are listed in annex IIIbis KB/WIB 92, now archived in a FisconetPlus version (not the authentic Gazette text; see the follow-up below) and also reproduced in circular 2026/C/40; withholding-exemption-amendment-royal-decree-2024-12-20 art. 2 (p-2a18768ecc7480fcd23b5f2e) renamed codes 44, 45, 51, 52, 55, 58 and 59 and added 77, 82 and 83, and does not mention code 57; the wording of code 57 is now found in the circular 2026/C/40 reproduction (see below). From 1 January 2027 the correction factor of art. 275/0/2 WIB 92 applies (programme-act-2026 art. 24, 5°) and art. 95², § 3/1 adds a third return for the correction (see timing and quantities). This is a payroll/social secretariat task outside Flie's scope.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: overtime-withholding-royal-decree-2026-07-22 art. 3 (p-04d36f9705bd1ab1fca0244d) again amends annex IIIbis KB/WIB 92 for the overtime and seasonal-work codes (among them 44, 45, 51, 52, 55 and 82) but does not mention code 57; the correction-factor reduction from 1 January 2027 is confirmed in the consolidated § 5 for income 2027 (income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4).","Cross-check 2026-12-08: circular-2026-c-40-overtime-road-rail-works (FOD Financiën, 16 March 2026, guidance, not law) para. 60 reproduces the coordinated annex IIIbis KB/WIB 92 as amended by the royal decree of 20 December 2024 (p-5d29ce4be3b072cfdd13b7d6), whose code list includes '57 ploegenarbeid werken in onroerende staat (Art. 2755, § 5, WIB 92)' next to codes 06, 53, 63, 74 and 75 for the other art. 275/5 exemptions (p-6834a826670c0ed95d380228); this settles the wording of code 57 as of that coordination (an administrative reproduction, not the authentic Gazette text), and overtime-withholding-royal-decree-2026-07-22 art. 3 does not touch code 57. The same circular (paras. 50 and 54, p-622059d831de21185a08567e) describes, for overtime codes, the exemption being claimed in a second withholding tax return with the code, filed in principle at the same time and for the same period as the first return; it does not address § 5 itself. belcotax-on-web-brochure-income-2026 (guidance) concerns the annual 281 forms and contains no entry for the team-work exemption or code 57 (searches for 'ploeg', 'onroerende staat', '275/5', '2755' and '13,75'), so it does not settle the return treatment or the indexed amount. Current force not certified.","Cross-check 2026-12-08: withholding-tax-royal-decree-2024-12-12 replaces annex III KB/WIB 92 (scales and application rules) for income paid or granted from 1 January 2025 (arts. 1 and 2, p-a5d637cd1f7eee6062f5dcbf, p-9fb3f1f5d5fac5b4c7af032b), not annex IIIbis, and its annex is not reproduced in the archived text (p-c83fc3f5589388ce99b2bdee); overtime-annex-iii-royal-decree-2025-08-18 art. 1 (p-668fec4074fd33185ff93162) only extends the overtime rule in no. 45.2 of annex III to 31 December 2025. Neither touches code 57 or the § 5 return treatment, and belcotax-on-web-preopening-brochure-2026-11-03 (guidance on the annual 281 forms) has no team-work entry (searches for 'ploegen', 'onroerende', '275/5' and '2755'). The code 57 wording therefore still rests on the circular 2026/C/40 reproduction noted above. Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page (p-6c6316fc57e1164af723150e) describes, for the overtime exemption for works in immovable property, a second withholding tax return for the workers concerned with a negative amount and income codes 45 or 44 (first 130 hours) and 52 or 51 (50 extra hours with an electronic attendance registration system), and a third return when both quotas fall in one period; it does not mention team work or code 57, so it confirms the two-return practice only for overtime and does not bear on the § 5 code. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09 (new text): the two returns have a basis in a royal decree, now archived in its first form. kb-wib-92-amendment-royal-decree-2006-08-22 (royal decree of 22 August 2006, Justel text) art. 2 inserts art. 95² KB/WIB 92, whose § 1 obliges the withholding debtors it lists to file 'twee afzonderlijke aangiften in de bedrijfsvoorheffing' for the period in which they paid remuneration for which part or all of the withholding tax need not be paid over; the list then named, for art. 275/5 WIB 92, undertakings 'waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen' (p-b99e8f917fc38605f4d2fff3). § 2 has the first return cover the taxable remuneration of all employees and the tax withheld; § 3 has the second cover only the employees concerned, with the income code of annex IIIbis and, for those undertakings, a negative amount of 5.63 pct. of the taxable remuneration, shift premiums included (p-b99e8f917fc38605f4d2fff3, p-14819a1ffb608d41d127c5c6). Art. 3 adds annex IIIbis with code '06 ploegenpremies en nachtpremies (Art. 275.5, WIB 92)' (p-47b422b4ef1749ad693351b8), and art. 7 applies the decree to remuneration paid or granted from 1 January 2006 (p-0ce0492b50e592325a275b21). This is the 2006 wording, before construction team work was added to art. 275/5 in 2018: the later instruments that brought team work and code 57 into art. 95² and annex IIIbis, and the current wording of art. 95², are archived in the lines below (this sentence described the archive on 9 December 2026 before they were added). The two-return structure the circulars describe therefore rests on the royal decree, not only on guidance. Current force not certified.","Cross-check 2026-12-09 (new text): art. 95² KB/WIB 92 is now archived in its versions to date (FisconetPlus, administrative publication: itc-royal-decree-art-95-2-income-2027 and itc-royal-decree-art-95-2-historical). Construction team work has its own item since the royal decree of 19 May 2022 (Gazette 30 May 2022), for pay from 1 April 2022 (p-e79243d24847a147c2edd324): § 1, third paragraph, 5°, e) names 'de in artikel 275/5, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht' (p-f93b8491d5cb2174a6e1be9c), and § 3, c), 7°/4 sets the negative amount of the second return at the lower of 18 % of the taxable remuneration under art. 31 of the § 5 workers (premiums, double holiday pay, end-of-year bonus and arrears excluded) and the tax withheld on that remuneration that would otherwise have been paid over (p-0e777326a0300cb9dd479221). The version applicable from 1 January 2018 under the royal decree of 19 July 2018 (p-18e5f3df77b820398eff870c) has no separate item for team work, but the royal decree of 20 December 2020 added team work to it retroactively (see the next line). (Corrected later on 9 December 2026.) Code 57 'ploegenarbeid werken in onroerende staat (art. 275/5, § 5, WIB 92)' is in annex IIIbis for income 2026 (itc-royal-decree-annex-iiibis-income-2026, p-8663481c0926d7a1f5c35eba). This answers the line above that the current wording and the instrument are not archived. Current force not certified.","From 1 January 2027 (new text): the claims state three returns, because art. 95², § 1, first paragraph, as amended by the royal decree of 20 November 2026 (Gazette 1 December 2026) for pay from 1 January 2027 (p-ed9f06387940ebb2ca22f7fd), requires 'drie afzonderlijke aangiften' (p-f93b8491d5cb2174a6e1be9c). The new third return of § 3/1 covers only the correction under the correction factor of art. 275/0/2 WIB 92: code 92 for pay in 2027, 93 for 2028 and 94 from 2029; as taxable amount, the total exemption entered in the second returns for that period; as tax due, that amount multiplied by 100 pct. minus the correction factor (p-1c7be6c8c7e228d5c82032b9, p-1a6940b9484865d0605f22d2). The two-return description holds for pay up to 31 December 2026 (see timing). Current force not certified.","Cross-check 2026-12-09 (amending decrees now archived as Justel texts): income-tax-royal-decrees-amendment-2020-12-20 (royal decree of 20 December 2020, Gazette 29 December 2020) art. 12, c) inserts in art. 95², § 3, c, 7° KB/WIB 92 the words 'of, voor de in artikel 275/5, § 5, van hetzelfde Wetboek bedoelde ondernemingen, aan 3 pct.' (p-e0f16db811924f010d9b4bb5); art. 12, d) replaces 3 by 6 pct. and art. 12, e) 6 by 18 pct.; art. 19 gives these effect from 1 January 2018, 1 January 2019 and 1 January 2020 (p-5737770ba39ecc103a894521). Until 31 March 2022 the second return for team work therefore carried that percentage of the taxable remuneration, shift premiums included, under the general item for art. 275/5 undertakings, not the lower-of rule. Art. 14 inserts code '57 ploegenpremies werken in onroerende staat (Art. 275/5, § 5, WIB 92)' in annex IIIbis (p-21d591202982f7c111acb8a0), from the assessment year linked to the taxable period starting on the tenth day after publication; which code was used before is not stated. kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 art. 1 and art. 4 (p-56f5abbc0c28dcfad95d814a, p-55f322ab5f93bc0494595b75) confirm the separate item and 7°/4 from 1 April 2022, and kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor arts. 1 and 2 (p-d0d0aaaf4afae404c69d6a0b, p-cecef2ba15bc42409d3b7211) confirm the three returns from 1 January 2027, so the FisconetPlus readings above match the instruments. Current force not certified.","Follow-up 2026-12-09: annex IIIbis KB/WIB 92 is archived as itc-royal-decree-annex-iiibis-income-2026 (FisconetPlus, version for income 2026 after the royal decree of 22 July 2026, for remuneration paid or granted from 1 January 2026) and was read. It lists '57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)' (p-8663481c0926d7a1f5c35eba), which confirms income code 57 for the construction team-work exemption; the 2026 changes it records concern codes 44, 45, 51, 52, 55, 58, 59, 76, 78, 82 and 83, not code 57. The annex is a list of codes only: it does not contain the two-return rule of art. 95² KB/WIB 92, whose current wording and the instruments that added team work and code 57 are archived (see the lines above). Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"Er moeten twee aangiftes in de bedrijfsvoorheffing worden opgesteld."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"In het vak 'verschuldigde BV' komt een negatief bedrag, gelijk aan 3 % van al de belastbare bezoldigingen van de werknemers die in aanmerking komen voor deze steunmaatregel (8)."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"De te gebruiken code in het vak 'aard inkomen' is 57."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"In de eerste aangifte die betrekking heeft op alle werknemers komt in het vak 'belastbare inkomsten' de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen en in het vak 'verschuldigde BV', de ingehouden BV."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"(8) Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 % (zie FAQ 17)."},{"id":"e6","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid"},{"id":"e7","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht"},{"id":"e8","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e9","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e10","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e11","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"§ 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort."},{"id":"e12","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;\n2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;\n3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;"},{"id":"e13","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"b) in het vak \"belastbare inkomsten\" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak “verschuldigde bedrijfsvoorheffing” van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;\nc) in het vak \"verschuldigde bedrijfsvoorheffing\" een positief bedrag gelijk aan het bedrag dat in het vak \"belastbare inkomsten\" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor."},{"id":"e14","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-ed9f06387940ebb2ca22f7fd","quote":"treedt in werking op 01.01.2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend"},{"id":"e15","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-e79243d24847a147c2edd324","quote":"is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen"},{"id":"e16","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-8663481c0926d7a1f5c35eba","quote":"57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)"},{"id":"e17","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan."},{"id":"e18","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1c7be6c8c7e228d5c82032b9","quote":"a) in het vak \"aard der inkomsten\": de code die is opgenomen in bijlage IIIbis;"}]}
```

## lk-947a7889-0c75-4b3d-8346-cc35af856a2b

- inputSha256: `f4e22cc0813438559750fe9ee77ee6a628bc96195bdf432bb70ae69ca67babbc`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-7c4da57482dac34c321a12f2 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-947a7889-0c75-4b3d-8346-cc35af856a2b","kind":"exception","title":"Construction team-work withholding exemption applies only to team members meeting the hourly-wage threshold","actor":{"text":"Employer applying the exemption to a team.","evidenceIds":["e1"]},"action":{"text":"Applies the exemption only to the remuneration of those team members whose gross hourly wage before personal social security contribution is at least EUR 13.75 (before indexation); not every member must reach the threshold for the team to exist.","evidenceIds":["e1"]},"conditions":[{"text":"A member below the threshold still counts toward the minimum team size of two persons (circular example: A and B at EUR 15.00, C at EUR 10.00 form a team; exemption only for A and B).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","This per-worker reading is the administration's FAQ interpretation. Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) requires the hourly wage to be paid 'aan de betrokken werknemers in de voormelde ploeg' and limits the exemption to the remuneration of workers doing team works in immovable property on location; it does not itself say whether one member below the threshold disqualifies the whole team or only that member.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-c4bf7784f5dbe85ee5e355b7","quote":"De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-c4bf7784f5dbe85ee5e355b7","quote":"In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A, B en C een ploeg van minstens 2 personen."}]}
```

## lk-a152829a-8c45-46fc-bb89-cc7000f202b0

- inputSha256: `7f650124128599124228082c1ede1a3248161bbbeeb18bb77d5ef5a721c97cf0`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-f0ac010e995acf3a9139700e (context), constructiv-statutes-cao-2016/p-ffd5b64ded0b67d5c52ca873 (cited), constructiv-statutes-cao-2016/p-4b23c9f0177075da41d696ab (cited), constructiv-statutes-cao-2016/p-5294988411f1501e59beb78a (cited), constructiv-statutes-cao-2016/p-f08b538c951fd7ea03bb2605 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a152829a-8c45-46fc-bb89-cc7000f202b0","kind":"obligation","title":"PC 124 employers must pay Constructiv contributions for their manual workers according to their category","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Artikel 27 § 1. De werkgevers, die conform het"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Koninklijk besluit van 4 maart 1975 houdende"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"de arbeiders die ze tewerkstellen, de bijdragen te"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"waarin ze zijn gerangschikt, volgens de aard van"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"hun activiteit en het aantal tewerkgestelde"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"Artikel 28 § 1. Het is deze werkgevers niet"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"arbeidsovereenkomst in te roepen om de"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e10","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e13","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e14","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e15","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail\nuitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition\nwerknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui\nerkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition\nbeschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les\ngehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les\nstellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de\ndie bouwbedrijven, overeenkomstig de regel","id":"e16"}],"actor":{"text":"Employers falling under PC 124 under the royal decree of 4 March 1975 establishing the joint committee, as amended.","evidenceIds":["e1","e2"]},"action":{"text":"Must pay, for the manual workers they employ, the contributions fixed for the category in which they are classified according to the nature of their activity and number of employees.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"For manual workers whom a recognised temporary-work agency places with construction firms, the agency, not the construction firm, pays the contributions that apply to those firms, under the rule of § 1 (art. 27, § 2, which refers to art. 12 of the Act of 24 July 1987; recorded with its conditions in lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0).","evidenceIds":["e16"]}],"exceptions":[{"text":"They may not invoke nullity of the employment contract (e.g. through breach of labour police rules) to avoid art. 27 (art. 28, § 1).","evidenceIds":["e6","e7"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e9","e10","e11","e8"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Contribution rates are set in separate generally binding agreements (art. 29) and are not in this text. Passage p-5294988411f1501e59beb78a (art. 28) read as neighbouring context.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; other later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45

- inputSha256: `ffdeee5a60a0ce94662d8a4ce780b8f38f112211e8510e00f4ff2d29eaf67a8f`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-cb8c96eaf2c2fdf5a73fa4d2 (context), constructiv-statutes-cao-2016/p-fd789a0d37a62ef7fddcb624 (cited), constructiv-statutes-cao-2016/p-2a871ff6d1e2bc50489419c8 (cited), constructiv-statutes-cao-2016/p-a87b4e59f736235def3aa39f (context), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-bd6e71ea3892b096e1166bd2 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-47fd283ef72a6d1286e832cb (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-e6e090a2fe34a6d408c84186 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-18c4f2daec81123e2e6acfac (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-61ed627d52f6cd5d0651970d (cited), constructiv-statutes-cao-2016/p-684397030b681d19795b0ccb (context), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (cited), constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-d40e8a15300180b0b00efc1b (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-a356c9a92c141a3ac4a71af0 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-9ff6ca824a03ef8812c10586 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-10a9a851e82505ae44d8c3c3 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-6068a94df33a27ffa5b1bbd4 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-38a56466fc65fbb00296653d (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-0233d0f860b963e638b68827 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-997f6c83a77691569a1ea9dd (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-605b714affdd3ccb5f8e105a (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-372f921645dd7555416b39d1 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-4b9072ab2add3a4118dd8be5 (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-3888a896ddacec7966480d4b (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-6387241a269c4787a409ddcc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","kind":"financial","title":"Constructiv contribution amounts are set by generally binding agreements and fund listed benefits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"koninklijk besluit algemeen verbindend verklaarde"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"Het gaat om het bedrag van:"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"6 de forfaitaire bijdrage ter financiering van de"},{"id":"e6","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-bd6e71ea3892b096e1166bd2","quote":"Neerlegging-Dépôt: 20/05/2026\n' Regist.-Enregistr.: 11/06/2026\nN°: 200169/CO/124"},{"id":"e7","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-47fd283ef72a6d1286e832cb","quote":"Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la\ncollectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004\n2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de\naan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro\nstructiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant\nhet kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième\nbijdrage voor het 3e kwartaal van 2026."},{"id":"e8","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-e6e090a2fe34a6d408c84186","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR"},{"id":"e9","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-18c4f2daec81123e2e6acfac","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application."},{"id":"e10","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-61ed627d52f6cd5d0651970d","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le\nkracht te zijn op 30 september 2026. 30 septembre 2026."},{"id":"e11","sourceId":"constructiv-statutes-cao-2016","passageId":"p-e5a147b874f611703a4082a7","quote":"§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la\nbedoeld in artikel 29, 6 wordt verricht volgens de\n0\ncotisation visée à l'article 29, 6 est effectuée selon\n0\nmodaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective\nalgemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant\narbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité"},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue","id":"e12"},{"id":"e13","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e14","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e17","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e18","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e19","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-d40e8a15300180b0b00efc1b","quote":"Neerlegging-Dépôt: 09/07/2026\nRegist-Enregistr.: 16/07/2026\nN°: 200905/CO/124","id":"e20"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-9ff6ca824a03ef8812c10586","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR","id":"e21"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-10a9a851e82505ae44d8c3c3","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application.","id":"e22"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-6068a94df33a27ffa5b1bbd4","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire\nvan kracht te zijn op 31 december 2026. Le 31 décembre 2026.","id":"e23"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-a356c9a92c141a3ac4a71af0","quote":"en op de paritaire de la Construction et aux ouvriers qu'ils\narbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour\nuitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des\nbeschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission\nhet Paritair Comité voor het Bouwbedrijf paritaire de la Construction.\nressorteren.","id":"e24"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des\nbijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation\nprestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:\nVoor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement\ndagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule\nin de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,\nprestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés\ndagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans\nDmfA, met inbegrip van de dagen gedekt door","id":"e25"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-372f921645dd7555416b39d1","quote":"Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du\nhoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une\nonbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'\"\n2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis\nals de cao die ze wijzigt. identiques à la CCT qu'elle modifie.","id":"e26"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27","passageId":"p-3888a896ddacec7966480d4b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail\nlage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la\nber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire\nvaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″\nzekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.\nvan het kwartaalbedrag van die forfaitaire bijdrage.\nBELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507","id":"e27"}],"actor":{"text":"Employers referred to in art. 27 (PC 124 employers) owing contributions to Constructiv.","evidenceIds":["e1"]},"action":{"text":"The amount of contributions due is fixed by collective agreements made generally binding by royal decree; art. 29 lists separate numbered contributions, each financing benefits referred to in art. 4, and a flat-rate contribution financing the other art. 4 benefits.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e13","e14","e15","e12"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change art. 29.","evidenceIds":["e16","e17","e18","e19"]}],"quantities":[{"text":"Example rate (third quarter of 2026 only): agreement 200169/CO/124 of 7 May 2026 (deposited 20 May 2026, registered 11 June 2026), implementing art. 4 of the agreement of 3 June 2004 fixing the flat-rate contribution to Constructiv (72150/CO/124), sets the quarterly flat-rate contribution at EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D (construction index codes 024/224, 054/254, 044/244 and 026/226); for workers hired after 30 June 2007 who were under 25 at their first hiring by the employer, EUR 444.00, 433.00, 433.00 and 353.00 in the quarter of first hiring and the 7 following quarters. It applies to PC 124 employers and to temporary-work agencies for workers placed with them, from 1 July to 30 September 2026. Art. 32, § 2 of the statutes refers the collection of the art. 29, 6° contribution to a binding agreement fixing the flat-rate contribution.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Fourth quarter of 2026: agreement 200905/CO/124 of 2 July 2026 (deposited 9 July 2026, registered 16 July 2026) sets the same amounts, in force from 1 October to 31 December 2026: EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D, and EUR 444.00, 433.00, 433.00 and 353.00 for workers hired after 30 June 2007 who were under 25 at their first hiring by the employer, in the quarter of first hiring and the 7 following quarters. It too covers PC 124 employers and temporary-work agencies for workers placed with them.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"The quarterly flat-rate contribution is calculated with a performance fraction (prestatiebreuk) based on the days or hours declared for the worker in the DmfA, so the amount due for a worker can be lower than the full quarterly amount: the agreement of 12 October 2017 (142822/CO/124), art. 2, adapts the formulas of that fraction in art. 3 of the agreement of 3 June 2004, for an indefinite period. It is generally binding under the royal decree of 27 June 2018 (Gazette 27 July 2018); art. 32 of the Act of 5 December 1968 limits the retroactive effect to one year before publication, so this rule is generally binding from 27 July 2017.","evidenceIds":["e25","e26","e27","e15"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Art. 29 passage p-2a871ff6d1e2bc50489419c8 is badly extracted (numbering split over lines, OCR '4a', '50' for 4°, 5°); the mapping of each contribution to an art. 4 item is read from fragments and must be checked against the original PDF. Passage p-fd789a0d37a62ef7fddcb624 read as neighbouring context. Rates: only those for the third and fourth quarters of 2026 are stated.","Rates: evidence e6-e11 are agreement 200169/CO/124 of 7 May 2026 (pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution, bilingual FOD WASO PDF) for the third quarter of 2026; that rate expired on 30 September 2026. Agreement 200905/CO/124 of 2 July 2026 (pc124-cao-2026-07-02-constructiv-quarterly-contribution) covers the fourth quarter and expires on 31 December 2026; rates from 1 January 2027 need a new agreement. Not archived: a royal decree making 200169 or 200905 generally binding, the agreement of 3 June 2004 (72150/CO/124) they implement, with the full calculation rule, and the meaning of the categories and index codes. That this flat-rate contribution is the art. 29, 6° contribution is read from the matching wording in art. 32, § 2, not stated in either text.","No executable rule; empty collections do not imply absence."]}
```

## lk-af28442c-efe7-45ce-b7b3-15ea6f595905

- inputSha256: `41d4405eda4cb9df1871fd78e6ac95871cd90e07b867a3bf3b4e55a59cd0a1a3`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-909115e5d634a1c6f3e64552 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-89d32cf1a1c6ec516fdee619 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-2a93c42ba04f64b9e369ae16 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-50068e189c17fd06c144ced6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb6c49377876ce144a0ee430 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context), income-tax-code-art-275-5-income-2027/p-260e749426cb893288df202a (context), income-tax-code-art-275-5-income-2027/p-42491392f68060728172f5e4 (cited), income-tax-code-art-275-5-income-2027/p-05c5ecaf689b1bf8e6a66cf4 (context), programme-act-2026-05-30-justel/p-ec7e0263051baca8ca966a03 (context), programme-act-2026-05-30-justel/p-61cab2bfb3cd91c7c6803678 (cited), programme-act-2026-05-30-justel/p-bcc2247ea4d832d23a7bdd4f (context), programme-act-2026-05-30-justel/p-ae224c4bc5a63caee9ecc33c (context), programme-act-2026-05-30-justel/p-843a38c2327581ca293e6e1b (cited), programme-act-2026-05-30-justel/p-a7b9aaff7925d29e36e66bf8 (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-56f5abbc0c28dcfad95d814a (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-628353f8ba105fb9284908e4 (cited), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-ccaa87d9d511f805df33574e (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-b9ddc3f78ce1c643153cad80 (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-55f322ab5f93bc0494595b75 (cited), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-1e5ecad694676ac0b849ae3d (context), programme-act-2026-05-30-justel/p-d84001388ad2d9bd15290314 (context), programme-act-2026-05-30-justel/p-6e7ef91816540a1536bef8d5 (cited), programme-act-2026-05-30-justel/p-7629edeb2b331e62b24af4f8 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-b93ab71aa7298a26c7401d53 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-6fe2a00225364278eca4cabd (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-891e7b192044f67c52e647e4 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-572a05b3e164d7fb6793e897 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-3058c4c742a1c9db7fdc8eda (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-5d888860d67a6632312d46d2 (context), itc-royal-decree-art-95-2-income-2026/p-0657d7cfdcfc0b5e880833df (context), itc-royal-decree-art-95-2-income-2026/p-e39b278de038908f1da27f48 (cited), itc-royal-decree-art-95-2-income-2026/p-b76d7228b827c0f68b12b85e (context), itc-royal-decree-art-95-2-historical/p-157ff5b71537d1cbf0310091 (context), itc-royal-decree-art-95-2-historical/p-b832327fcc19f06f342dfb7a (cited), itc-royal-decree-art-95-2-historical/p-0fbe1d2f2e62ce3b7003b6db (context), itc-royal-decree-art-95-2-historical/p-0fdb971d27b7e1b064703ba3 (context), itc-royal-decree-art-95-2-historical/p-8026ba4a707abb367d291712 (cited), itc-royal-decree-art-95-2-historical/p-27c9452db953d196f636b77a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af28442c-efe7-45ce-b7b3-15ea6f595905","kind":"definition","title":"Calculation base for the construction team-work withholding exemption","actor":{"text":"Employer computing the construction team-work exemption.","evidenceIds":["e2"]},"action":{"text":"Computes the exemption on the taxable salaries and wages (art. 31, second paragraph, 1° and 2° WIB 92), including the shift premium, of employees who perform works in immovable property in a team on site only; per circular 2020/C/38, FAQ 18 (guidance), this includes the benefits in kind they obtained from their professional activity.","evidenceIds":["e1","e2","e7"]},"exceptions":[{"text":"Excluded: premiums and supplements other than the shift premium, holiday pay, end-of-year bonus and arrears; per circular 2020/C/38 also termination indemnities and compensation for temporary loss of remuneration.","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"For remuneration paid or granted before 1 April 2022, the archived source of the cap at the withholding tax actually withheld is circular 2020/C/38 (guidance); art. 95/2, § 3, c), 7° KB/WIB 92, in the version applicable from 1 January 2020 until 7°/4 replaced it for this exemption, set the negative amount at 18 pct. of the base and stated no such cap. From 1 April 2022 the cap is binding regulation: art. 95/2, § 3, first paragraph, c), 7°/4 KB/WIB 92, inserted by art. 1 of the royal decree of 19 May 2022 and applicable under its art. 4 to remuneration paid or granted from 1 April 2022. From 1 January 2027 § 5 itself also caps the amount and the correction-factor reduction applies (Programme Act of 30 May 2026, art. 33).","evidenceIds":["e6","e11","e12","e13","e10","e19","e20"]}],"quantities":[{"text":"Per circular 2020/C/38 (guidance, not law) the exemption is capped at the withholding tax actually withheld on the qualifying remuneration; for remuneration paid or granted before 1 April 2022 this is the only archived source of the cap.","evidenceIds":["e6"]},{"text":"For remuneration paid or granted from 1 April 2022 (regulation: art. 95/2, § 3, first paragraph, c), 7°/4 KB/WIB 92, inserted by the royal decree of 19 May 2022, arts. 1 and 4, and amended with effect from the same date by the royal decree of 16 September 2024, arts. 1, e) and 4): the exemption is entered as a negative amount equal to the lower of (a) 18 pct. of the taxable remuneration under art. 31, second paragraph, 1° and 2°, of the workers covered by art. 275/5, § 5, excluding premiums, double holiday pay, the end-of-year bonus and arrears, and (b) the withholding tax withheld on that remuneration, to the extent it would actually have been paid over to the Treasury without the § 5 exemption. Art. 275/5, § 5, itself excludes premiums and 'het vakantiegeld', without the word 'dubbel' (double).","evidenceIds":["e11","e12","e13","e16","e17","e18","e3"]},{"text":"From 1 January 2027 (statute: § 5 as supplemented by the Programme Act of 30 May 2026, art. 24, 5°, in force under its art. 33): the amount of withholding tax not paid over may in no case exceed the withholding tax withheld on the remuneration of the workers to whom § 5 applies, and is reduced in proportion to the correction factor of art. 275/0/2 WIB 92 (inserted by art. 19 of the same Act): 97 pct. for remuneration paid or granted in 2027, 93.35 pct. in 2028 and 95.9 pct. from 1 January 2029; the King may adjust these percentages yearly by decree deliberated in the Council of Ministers, for each year at the latest by 31 December of the preceding year, and in any case no later than 31 December 2028.","evidenceIds":["e8","e9","e10","e14","e15"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The exclusion of termination indemnities and replacement compensation and the cap at actually withheld tax are stated in the 2020 FAQ, not in the text of § 5 as it stood before 1 January 2027; from 1 April 2022 the cap is also in art. 95/2 KB/WIB 92 (see the quantities). Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) takes as base the taxable remuneration under art. 31, second paragraph, 1° and 2°, of the workers doing team works in immovable property on location, excluding premiums, holiday pay, the end-of-year premium and arrears (termination indemnities and compensation for temporary loss of remuneration fall under 3° and 4° of art. 31, second paragraph, and so outside 1° and 2°; see the line on art. 31 below). From 1 January 2027 the statute itself caps the amount not paid over at the withholding tax withheld on those workers' remuneration and then reduces it by the correction factor (income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4).","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","The inclusion of benefits in kind in the base is stated by the 2020 FAQ 18, guidance ('de wedden en lonen van de werknemers evenals de voordelen van alle aard', `circular-2020-c-38-withholding-exemption-construction-teams` `p-fb6c49377876ce144a0ee430`); the consolidated § 5 refers only to 'artikel 31, tweede lid, 1° en 2°' (`income-tax-code-art-275-5-income-2026` `p-8e67ee0e9ea68f8ac2f18d59`), and art. 31, second paragraph, 2° covers benefits of any kind obtained because of or in the course of the professional activity (see the line on art. 31 below).","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the calculation base in the claim comes from the law itself: economic-growth-social-cohesion-act-2018-03-26 art. 74, 4° (p-2a1735492197e926af86c112) limits the § 5 exemption to the taxable remuneration of workers doing team works in immovable property on location and defines it, shift premiums included, as the taxable remuneration determined under art. 31, second paragraph, 1° and 2°, excluding premiums, holiday pay, end-of-year bonus and arrears. The exclusion of termination indemnities and of compensation for temporary loss of remuneration is not in that text and rests on circular 2020/C/38, read with art. 31 (see the next line). Current force not certified.","Cross-check 2026-12-09 (round N): art. 31 WIB 92 is archived as income-tax-code-art-31-income-2026 (FisconetPlus, administrative publication; its note says a fifth paragraph inserted by the Act of 15 July 2026 applies to income paid or granted from 1 January 2026 for taxable periods ending after 30 December 2026), passage p-1a10fa0000e1df682ee5a91f. Its second paragraph lists 1° salaries, wages, commissions, bonuses, premiums, allowances and similar rewards; 2° benefits of any kind ('voordelen van alle aard') obtained because of or in the course of the professional activity; 3° indemnities for stopping work or ending an employment contract; 4° indemnities for full or partial compensation of a temporary loss of remuneration; 5° remuneration paid to successors. So the benefits in kind in the claim fall within art. 31, second paragraph, 2°, which the law text of § 5 names, and termination indemnities (3°) and compensation for temporary loss of remuneration (4°) fall outside 1° and 2°, which is consistent with the circular 2020/C/38 exclusion. The cap at withholding tax actually withheld rests on the FAQ for remuneration before 1 April 2022, on art. 95/2, § 3, first paragraph, c), 7°/4 KB/WIB 92 from 1 April 2022, and also on § 5 itself from 1 January 2027. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: the inclusion of benefits in kind is now evidenced by circular 2020/C/38, FAQ 18 (guidance) and labelled as such.","LR5 improvement 2026-12-10 (round 22): the statutory cap at the withholding tax withheld and the reduction by the art. 275/0/2 correction factor, in force from 1 January 2027 (Programme Act of 30 May 2026, arts. 24, 5° and 33, Justel text; consolidated in income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4), are now a quantity and a timing entry; the circular cap is labelled guidance; from 1 April 2022 the cap is also binding regulation (see the next line). The value of the correction factor of art. 275/0/2 is stated in the quantities.","LR5 improvement 2026-12-12: corrected the statement that before 1 January 2027 the cap at the withholding tax actually withheld rests only on circular 2020/C/38. Art. 1 of the royal decree of 19 May 2022 (kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2, p-628353f8ba105fb9284908e4) inserted art. 95/2, § 3, first paragraph, c), 7°/4 KB/WIB 92, which sets the § 5 exemption as the lower of 18 pct. of the qualifying remuneration and the withholding tax withheld on it; its art. 4 (p-55f322ab5f93bc0494595b75) applies it to remuneration paid or granted from 1 April 2022. The cap is therefore binding regulation from 1 April 2022. The earlier KB/WIB 92 text is archived (itc-royal-decree-art-95-2-historical, FisconetPlus administrative publication, p-b832327fcc19f06f342dfb7a, p-7e32ba9759cd6ef59de70a99 and p-65d51cedd9948ed74656da85): § 3, c), 7°, as applicable from 1 January 2020 (p-8026ba4a707abb367d291712), set the § 5 exemption at 18 pct. of the taxable remuneration, shift premiums included and holiday pay, end-of-year bonus and arrears excluded, and stated no cap at the withholding tax withheld. The royal decree of 16 September 2024 (agency-agreement-team-work-royal-decree-2024-09-16, published 23 September 2024) art. 1, e) (p-6fe2a00225364278eca4cabd) replaced the exclusions in 7°/4 by premiums, double holiday pay, the end-of-year bonus and arrears, applicable under its art. 4 from 1 April 2022 (p-3058c4c742a1c9db7fdc8eda); the consolidated versions for income 2026 (itc-royal-decree-art-95-2-income-2026, p-e39b278de038908f1da27f48) and income 2027 (itc-royal-decree-art-95-2-income-2027, p-0e777326a0300cb9dd479221) show that wording. Art. 275/5, § 5, itself still excludes 'het vakantiegeld' without the word 'dubbel'; the archived texts do not settle whether single holiday pay is therefore excluded from the base. Current force not certified.","LR5 improvement 2026-12-12: the value of the art. 275/0/2 correction factor is now stated (Programme Act of 30 May 2026, art. 19, p-6e7ef91816540a1536bef8d5): 97 pct. (2027), 93.35 pct. (2028), 95.9 pct. (from 1 January 2029), adjustable yearly by royal decree, for each year at the latest by 31 December of the preceding year and no later than 31 December 2028; whether the King has adjusted them is not verified. The royal decree of 20 November 2026 (kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor, art. 1, p-d0d0aaaf4afae404c69d6a0b, in force under art. 2, p-cecef2ba15bc42409d3b7211, for remuneration paid or granted from 1 January 2027) requires a separate third withholding-tax return that only records the correction by the factor (codes 92, 93 and 94 for 2027, 2028 and from 2029); that is a filing step, not part of the calculation base."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-32c278e0d843876193942920","quote":"De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-89d32cf1a1c6ec516fdee619","quote":"met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb6c49377876ce144a0ee430","quote":"- alle premies (met uitzondering van de ploegenpremie) en toeslagen, ongeacht of deze premies en toeslagen onderworpen zijn aan de maandelijkse schalen van de bedrijfsvoorheffing dan wel aan de exceptionele bedrijfsvoorheffing"},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb6c49377876ce144a0ee430","quote":"- de vergoedingen verkregen uit hoofde of naar aanleiding van het stopzetten van de arbeid of het beëindigen van een arbeidsovereenkomst\n- vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b1e112499b5cb78b3bdeef2a","quote":"Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden."},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb6c49377876ce144a0ee430","quote":"Hieronder wordt verstaan de wedden en lonen van de werknemers evenals de voordelen van alle aard die zij hebben verkregen uit hoofde of naar aanleiding van het uitoefenen van de beroepswerkzaamheid"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e9","sourceId":"programme-act-2026-05-30-justel","passageId":"p-61cab2bfb3cd91c7c6803678","quote":"paragraaf 5 wordt aangevuld met een lid, luidende:"},{"id":"e10","sourceId":"programme-act-2026-05-30-justel","passageId":"p-843a38c2327581ca293e6e1b","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e11","sourceId":"kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2","passageId":"p-628353f8ba105fb9284908e4","quote":"een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:\n- 18 pct., van de overeenkomstig artikel 31, tweede lid, 1"},{"id":"e12","sourceId":"kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2","passageId":"p-628353f8ba105fb9284908e4","quote":"van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e13","sourceId":"kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2","passageId":"p-55f322ab5f93bc0494595b75","quote":"Art. 4. De artikelen 1, 2, b) tot d) en f) tot g) en 3, b) tot l) van dit koninklijk besluit zijn van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen."},{"id":"e14","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;\n- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;\n- vanaf 1 januari 2029: 95,9 pct."},{"id":"e15","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen"},{"id":"e16","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-6fe2a00225364278eca4cabd","quote":"e) in paragraaf 3, eerste lid, c, 7° /4, eerste streepje, worden de woorden \"met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen\" vervangen door de woorden \"met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen\"."},{"id":"e17","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-3058c4c742a1c9db7fdc8eda","quote":"Art. 4. Artikel 1 is van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen."},{"id":"e18","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e19","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-b832327fcc19f06f342dfb7a","quote":"voor de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde ondernemingen, aan 18 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen, ploegenpremies of systeemvaartpremies inbegrepen, maar met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e20","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-8026ba4a707abb367d291712","quote":"Art. 952, § 3, c, 7°, is van toepassing vanaf 01.01.2020 op de bezoldigingen die vanaf diezelfde datum worden betaald of toegekend"}]}
```

## lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac

- inputSha256: `e7d8f6b04e92ef8664b5c35583481a59badb0755eb659691b05e724d4946654f`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-47ba75e2fcb0b5b5a7c9aba1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-3283763616e650de594f425d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-8d20b50cacc897b59edaa19f (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d0fe7b2ba960b90ab893cc41 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-74576ec6720b900045a6828d (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), tax-financial-provisions-act-2022-11-20/p-c1a37b2a7564d7994f7fa4e6 (context), tax-financial-provisions-act-2022-11-20/p-5fc6eecc39d4fc0066e4fe66 (cited), tax-financial-provisions-act-2022-11-20/p-301df47b394214f008612653 (context), tax-financial-provisions-act-2022-11-20/p-5faa41b7d15c0bd78de7ff1e (context), tax-financial-provisions-act-2022-11-20/p-0aa0eaf49c8a3796dbdc04f4 (cited), tax-financial-provisions-act-2022-11-20/p-039fb0b7577a7852610495b6 (context), labour-charges-reduction-act-2022-03-28/p-3ab6d7866b68153d9d9b566d (context), labour-charges-reduction-act-2022-03-28/p-943f579cb25197a054d3a7a0 (cited), labour-charges-reduction-act-2022-03-28/p-8ee59ea2849ecd2a10535bf0 (context), labour-charges-reduction-act-2022-03-28/p-672fc47719ba69b5ba8196ff (context), labour-charges-reduction-act-2022-03-28/p-2f063f58156e46bcdaf8b45b (cited), labour-charges-reduction-act-2022-03-28/p-5125036e2e6fad014319bce3 (context), income-tax-code-art-275-5-income-2021/p-d33a9806f1d14bd50a854294 (context), income-tax-code-art-275-5-income-2021/p-47b07e8685923f89bdbd3373 (cited), income-tax-code-art-275-5-income-2021/p-89bf71bfcc0c77bbf25cbde2 (context), circular-2021-c-99-one-third-norm/p-eb85e7202888c0ce7a6df8cf (context), circular-2021-c-99-one-third-norm/p-38d72679daca25c9a48854c3 (cited), circular-2021-c-99-one-third-norm/p-e43eb37feaca9948fea86ed3 (context), circular-2021-c-99-one-third-norm/p-7f7df6a98444426300e937db (context), circular-2021-c-99-one-third-norm/p-44389d98086169c76c7e194c (cited), circular-2021-c-99-one-third-norm/p-61e1a0c915575e104e90ca40 (context), circular-2021-c-99-one-third-norm/p-2f8317ed8a91c93a96c1a516 (cited), circular-2021-c-99-one-third-norm/p-12a45cce2b233597887e9bf7 (context), income-tax-code-art-275-5-historical/p-5a5ec38c403ee0b17b14bc10 (context), income-tax-code-art-275-5-historical/p-f6fd16608e845c031fabbc0d (cited), income-tax-code-art-275-5-historical/p-209c7adcc66c025ad4dcd6a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac","kind":"threshold","title":"One-third norm: at least one third of monthly working time in team works in immovable property on site","actor":{"text":"Employer claiming the exemption for a given employee and month.","evidenceIds":["e2"]},"action":{"text":"May claim the exemption for an employee only if, under the employee's work arrangement, at least one third of the employee's working time in the month concerned was spent in team works in immovable property on location.","evidenceIds":["e1","e2","e4","e6"]},"conditions":[{"text":"From 10 December 2022 (statute: art. 275/5, § 5, paragraph inserted by the Act of 20 November 2022, art. 50, 4°): the numerator counts the hours effectively worked in team plus the hours of suspension of the employment contract with continued pay only where it can be shown that the employee, under the work arrangement, would have done team works in immovable property on location; the denominator counts all hours effectively worked plus all hours of suspension with continued pay; periods of suspension without pay are not taken into account.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Historical, before 1 April 2022 (statute: art. 275/5, § 1, fourth paragraph, as then in force; its application to construction team work rests on circular 2020/C/38, guidance): the numerator included actual work plus all suspensions of the employment contract with continued pay; unpaid suspension periods were not counted in the denominator. From 16 November 2021 circular 2021/C/99, FAQ 9.2 and note 13 (guidance, not law) counts paid suspension hours in the numerator only where the worker, under the work arrangement, would have done team works in immovable property on location and such work in fact took place; for 16 November 2021 to 31 March 2022 this guidance conflicts with the statutory text then in force, whose reading is the default (see limitations). Whether the § 1 norm applied to § 5 at all is unsettled (see limitations).","evidenceIds":["e3","e15","e16","e17","e18"]},{"text":"Historical, from 1 April 2022 to 9 December 2022 (statute: § 1 as replaced by the Act of 28 March 2022, art. 10, 1°, applied by its art. 11 to remuneration paid or granted from 1 April 2022; applied to construction team work through § 5, which set 'de vrijstelling bedoeld in paragraaf 1' and deemed the § 5 hourly wage a shift premium, as read by the circulars): the numerator counts the hours effectively worked in shift work with a shift premium plus the hours of suspension with continued pay only where it can be shown that the employee, under the work arrangement, would have been employed in shift work and would have received a shift premium; the denominator counts all hours effectively worked plus all hours of suspension with continued pay; periods of suspension without pay are not taken into account. Circular 2021/C/99, note 13 (guidance) further requires that team work on location in fact took place.","evidenceIds":["e12","e13","e14","e19","e20","e16"]}],"exceptions":[{"text":"Per circular 2020/C/38, FAQ 14 (guidance, not law): time worked in classic shift/night work or in a continuous system cannot be added to construction team-work time to reach the one-third norm (and vice versa). From 10 December 2022 the statutory § 5 norm itself counts in the numerator only hours effectively worked in team, within a norm on team works in immovable property on location.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Assessed per month for which the benefit is claimed.","evidenceIds":["e2","e3"]},{"text":"The statutory § 5 norm applies from 10 December 2022, the entry into force Justel gives for the Act of 20 November 2022 (no separate date for art. 50 was found in the archived act). Before that the norm for construction team work rested on the § 1 norm as applied to § 5 by circulars 2020/C/38 and 2021/C/99 (guidance): § 1 in its version before 1 April 2022, then § 1 as replaced by the Act of 28 March 2022 for remuneration paid or granted from 1 April 2022. Circular 2021/C/99 applies from its publication on 16 November 2021, its hour basis (FAQ 3) from 1 January 2022.","evidenceIds":["e10","e11","e1","e14","e17","e18"]}],"quantities":[{"text":"At least one third of working time.","evidenceIds":["e2","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The circular presents the paragraph 5 one-third norm as an application of the paragraph 1 norm (but see the contradiction below: § 5 now contains its own norm) and refers to a separate FisconetPlus FAQ on the norm. Cross-check 2026-12-08: that FAQ is archived in two versions, both administrative guidance, not law: fisconet-faq-shift-night-work-one-third-norm (published 09.09.2015, updated to 31.08.2015; classic shift and night work only, with a free but coherent choice of day or hour basis, p-b92faec80aa6de43d3a11f56) and its update circular-2021-c-99-one-third-norm (16.11.2021), which extends it to construction team work (p-089f2921d45be64da64d31bd).","Relevant to Flie: monthly per-employee ratio of on-site team time to total working time would need reliable time records with team and site attribution; Flie must not present such a ratio as establishing entitlement.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (16.11.2021; guidance, not law) computes the norm for construction team work as the working time in team works in immovable property on location in the month divided by the total working time of the month (FAQ 2.2, p-d467fd094afbdf5198940611), on an hourly basis for all such workers (FAQ 3.3, p-1bee12caf95d5b39d5d343ea; worked example 67/160 = 0.42, p-33a65e545b9ba206c07d9611). The hourly rule applies from 1 January 2022; returns filed before then could use a coherent day or hour basis (p-44389d98086169c76c7e194c). Paid suspension hours count in the numerator only where team work on location would in fact have taken place, and unpaid suspension is left out of the denominator (FAQ 9.2, p-38d72679daca25c9a48854c3); for paid suspension hours this is narrower than e3, not consistent with it (corrected by the LR5 improvement of 2026-12-10, round 22). Overtime counts in numerator and denominator in the month it is worked, not in the month it is recovered (FAQ 11, p-548280a635897a84a24fb20c); ADV days count in neither (FAQ 12, p-f39ab1a8fe0dd75a6acaf246); for agency workers the norm is computed per user undertaking (FAQ 10, p-160812207d8973a7ffd2f535). Flie could show such a ratio for information only; it does not establish entitlement.","Contradiction: the one-third norm for construction team work is statutory, not only an administrative extension: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; same in income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4) grants the exemption only for workers who, under their work schedule, spend at least one third of their working time in the month on team works in immovable property on location, disregards unpaid suspension, and defines the numerator (hours effectively worked in team plus paid suspension hours where the worker would have done team work on location) and the denominator (all hours effectively worked plus paid suspension hours). Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09 (new text): annex IIIter KB/WIB 92, point V/3, for income 2026 (itc-royal-decree-annex-iiiter-income-2026, FisconetPlus administrative publication) has the employer list per month and per worker the hours actually worked in team work on site, the paid suspended hours in which such work would have been done, the total hours actually worked and the total paid suspended hours (p-1a304bfcedca2274bf8d636c, p-b1b11550d7a851c63c68f4d2): the figures from which the one-third share can be checked. The annex does not state how suspended hours count toward the one third. Current force not certified.","Cross-check 2026-12-10 (law; tax-financial-provisions-act-2022-11-20, Justel text): the Act of 20 November 2022 on various tax and financial provisions, art. 50, 4° (passage p-0aa0eaf49c8a3796dbdc04f4), inserted between the fifth and sixth paragraphs of art. 275/5, § 5 the paragraph granting the exemption only for workers who, under their work schedule, spend 'tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie' in the month, with its numerator and denominator. Justel gives publication on 30 November 2022 and commencement on 10 December 2022 (passage p-5fc6eecc39d4fc0066e4fe66); the FisconetPlus notes agree ('is van toepassing 10 dagen na publicatie ... (10.12.2022)', income-tax-code-art-275-5-income-2022 passage p-b6a18067a114c33bf0161af8). The FisconetPlus versions for income 2020 and 2021 have no such paragraph in § 5 (income-tax-code-art-275-5-income-2021 passage p-f4ee72b9cb3c5ab457ecc20f). Nor does § 5 hold one in the income 2020 version (income-tax-code-art-275-5-income-2020 passage p-84b953179d1b5320f093e8d0) or in the historical file's version after the Act of 28 March 2022 (income-tax-code-art-275-5-historical passage p-f6fd16608e845c031fabbc0d); all these are FisconetPlus administrative publications, not the authentic text. Before 10 December 2022 the norm for construction team work therefore rested not on § 5 itself but on the one-third norm of § 1, fourth paragraph, the exemption that § 5 then set as 'de vrijstelling bedoeld in paragraaf 1', as read by circulars 2020/C/38 (FAQ 13) and 2021/C/99 (guidance, not law); whether that reading was correct is unsettled. The historical file also holds the 2018 wording of § 1, fourth paragraph: 'tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld' (income-tax-code-art-275-5-historical passage p-c4950aafd65aada4a1129a34). Current force not certified.","LR5 improvement 2026-12-10: the counting condition now states the statutory § 5 norm in force from 10 December 2022 (Act of 20 November 2022, art. 50, 4°), under which paid suspension hours enter the numerator only where team work on location would have been done; the circular's paragraph 1 reading (all paid suspensions in the numerator) is kept as a historical condition for earlier periods, not deleted. The hour basis from 1 January 2022 (circular 2021/C/99) remains guidance.","LR5 improvement 2026-12-10 (round 22): the dated history of the paid-suspension count is corrected. Before 1 April 2022 the statutory § 1, fourth paragraph counted all paid suspensions in the numerator (income-tax-code-art-275-5-income-2021, p-47b07e8685923f89bdbd3373, the same words circular 2020/C/38 quotes, e3). Circular 2021/C/99 (published 16 November 2021, in force on publication except FAQ 3) counts paid suspension hours only where team work on location would have been done and in fact took place (FAQ 9.2 and note 13, p-38d72679daca25c9a48854c3). For 16 November 2021 to 31 March 2022 that guidance conflicts with the statute then in force: following D-047877e9 the statutory reading (all paid suspensions) is the default, the circular's narrower reading is shown as the administration's guidance, and the company's administrator sets the value it applies after its own advice; Flie does not claim either reading is correct. From 1 April 2022 § 1 as replaced by the Act of 28 March 2022, art. 10, 1° (p-943f579cb25197a054d3a7a0; art. 11, p-2f063f58156e46bcdaf8b45b) itself counts paid suspension hours only where the worker would have been employed in shift work with a shift premium, and § 5 deemed its hourly wage a shift premium (income-tax-code-art-275-5-historical, p-f6fd16608e845c031fabbc0d); the earlier condition, which said all paid suspensions counted until 10 December 2022, was wrong for this period. Note 13's further requirement that team work in fact took place remains guidance in every period. The FAQ 14 exception is now labelled as guidance. The conflict changes no Flie behaviour (no executable rule) and is recorded here as documentation only."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3283763616e650de594f425d","quote":"Ja. De één derde-norm is van toepassing op deze steunmaatregel."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3283763616e650de594f425d","quote":"enkel wordt toegekend aan werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-6490e9c4b767e939e1318d64","quote":"Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-8d20b50cacc897b59edaa19f","quote":"dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-8d20b50cacc897b59edaa19f","quote":"Neen."},{"id":"e6","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie"},{"id":"e7","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen."},{"id":"e10","sourceId":"tax-financial-provisions-act-2022-11-20","passageId":"p-5fc6eecc39d4fc0066e4fe66","quote":"Inwerkingtreding : 10 december 2022"},{"id":"e11","sourceId":"tax-financial-provisions-act-2022-11-20","passageId":"p-0aa0eaf49c8a3796dbdc04f4","quote":"tussen het vijfde en het zesde lid wordt een lid ingevoegd, luidende:"},{"id":"e12","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-943f579cb25197a054d3a7a0","quote":"indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen"},{"id":"e13","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-943f579cb25197a054d3a7a0","quote":"de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald."},{"id":"e14","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-2f063f58156e46bcdaf8b45b","quote":"Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022."},{"id":"e15","sourceId":"income-tax-code-art-275-5-income-2021","passageId":"p-47b07e8685923f89bdbd3373","quote":"Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen."},{"id":"e16","sourceId":"circular-2021-c-99-one-third-norm","passageId":"p-38d72679daca25c9a48854c3","quote":"mogen enkel in de teller worden meegeteld als er in de feiten ook effectief sprake is van ploegenarbeid en werken in onroerende staat op locatie."},{"id":"e17","sourceId":"circular-2021-c-99-one-third-norm","passageId":"p-44389d98086169c76c7e194c","quote":"Deze FAQ treedt in werking op datum van publicatie in Fisconetplus."},{"id":"e18","sourceId":"circular-2021-c-99-one-third-norm","passageId":"p-2f8317ed8a91c93a96c1a516","quote":"FOD Financiën, 16.11.2021"},{"id":"e19","sourceId":"income-tax-code-art-275-5-historical","passageId":"p-f6fd16608e845c031fabbc0d","quote":"worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e20","sourceId":"income-tax-code-art-275-5-historical","passageId":"p-f6fd16608e845c031fabbc0d","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."}]}
```

## lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb

- inputSha256: `d55649844df11215a03bbb97ec1ff7d61b053581e7e5e581ebe53314ebef940e`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-c474b06adb60ed23f2a2ad83 (context), construction-works-royal-decree-1960-05-30/p-a53ac31fc13dec29f4f3b1f5 (cited), construction-works-royal-decree-1960-05-30/p-f35ed04b5c8416c6b4d1eb87 (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (cited), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (cited), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (context), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (cited), construction-works-royal-decree-1960-05-30/p-00683501716cb6211dd8b5f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","kind":"obligation","title":"Notice of construction work on Saturdays, Sundays, public holidays or paid replacement days under a working-time derogation (Act of 6 April 1960, art. 5; royal decree of 30 May 1960, art. 2): when a derogation from working-time and rest-day rules is used to work outside the limits of art. 4, the Minister of Labour is informed by a letter to the social inspector of the district where the works take place, at the latest the day before the derogation is used, or within 24 hours after the works start when that was not possible; no notice is needed for a regime provided in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e3","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a53ac31fc13dec29f4f3b1f5","quote":"30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken"},{"id":"e4","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e5","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid"},{"id":"e6","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-76ba830dd18525c1bbaad57c","quote":"Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven."},{"id":"e11","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-9c57da9b23a6f8e43487692d","quote":"<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>"},{"id":"e12","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-0b8d738afd672004d74faf9d","quote":"Gewijzigd artikel :1bis"},{"id":"e13","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"3° 's zondags;"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"}],"actor":{"text":"An employer carrying out covered construction works outside the limits of art. 4 under a working-time or rest-day derogation.","evidenceIds":["e1","e2"]},"action":{"text":"Inform the Minister of Labour by a letter addressed to the social inspector of the district where the works are carried out.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies when, under the derogating working-time or rest-day provisions, work is carried out outside the limits of art. 4. From 1 June 2026 those limits are only (art. 4, 2° to 4°): Saturday, or the part of Saturday during which rest is granted to construction workers by or under the law or by a generally binding joint-committee agreement; Sunday; and a public holiday or a replacement day for which the person concerned is paid under the Act of 4 January 1974 on public holidays. Art. 19 of the Act of 18 May 2026 repealed art. 4, 1°.","evidenceIds":["e1","e13","e14","e15","e7","e8"]},{"text":"An employer without work rules available at the place of the works cannot rely on the derogations.","evidenceIds":["e2"]}],"exceptions":[{"text":"No notice is required where the working arrangement is provided for in the work rules (arbeidsreglement).","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day before the day on which the derogation is used.","evidenceIds":["e4"]},{"text":"Where that was not possible (notably in the cases of Labour Act arts. 24 § 1, 1° and 25), within 24 hours after the works start.","evidenceIds":["e5","e6"]},{"text":"The limits of art. 4 that trigger the notice are 2° to 4° only from 1 June 2026, the date on which art. 27 of the Act of 18 May 2026 brings art. 19 (section 4) into force; before that date work outside art. 4, 1° also counted. Art. 1bis of the royal decree was repealed by art. 21 of the same Act from the same date; arts. 2 to 5 of the decree, including the notice rule, were not amended by it (the decree's list of amendments names the Act of 18 May 2026 for art. 1bis only).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passage p-fe1d1ca5e81626ec3fc990c0) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30; assigned passages p-a53ac31fc13dec29f4f3b1f5, p-786add300069e82447109033). Added on 10 December 2026 for the repeals: art. 4 of the Act (p-986609faabbe7913c762783c), art. 1bis and the list of amendments of the decree (p-9c57da9b23a6f8e43487692d, p-0b8d738afd672004d74faf9d) and arts. 19, 21 and 27 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-76ba830dd18525c1bbaad57c, p-c7941fd8be18b89d8707f501); that arts. 19 and 21 sit in section 4 was read in its headings (see lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","Source: Justel consolidated Dutch text of the royal decree of 30 May 1960 implementing the Act of 6 April 1960, updated to 1 June 2026; its only listed amendment is the repeal of art. 1bis by the Act of 18 May 2026, whose earlier wording is not in the copy. The Act of 18 May 2026 does not amend Labour Act arts. 24 or 25, to which art. 2 refers. Which office is 'de sociale inspecteur van het distrikt' today and whether e-mail counts as a letter are not stated in the text.","The cases of Labour Act arts. 24 § 1, 1° and 25 are quoted only by reference; the decree's text in brackets was inserted by the royal decree of 20 May 1980. Which derogations exist and whether a joint-committee agreement counts as 'provided in the work rules' were not verified.","For Flie: when the office plans work on a Saturday, Sunday, public holiday or replacement day on a covered site, Flie could remind it of the notice deadline (day before, or 24 hours after start) and keep a dated copy of the letter. Flie sends nothing to the inspectorate and never claims the notice was received.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29

- inputSha256: `3a4462d4dfd2b0c656cefab830bf2a83f2d1b80378474402d06cc2bbe3499ac2`
- dependencyDigests: `{}`
- passages: circular-2026-c-40-overtime-road-rail-works/p-5f0ad1f52094601c3f81fb45 (context), circular-2026-c-40-overtime-road-rail-works/p-aa00c3b5da4207dc76905d84 (cited), circular-2026-c-40-overtime-road-rail-works/p-c2a7d7af22e58996220b598b (context), circular-2026-c-40-overtime-road-rail-works/p-f48f77b49cde126349cad9d2 (context), circular-2026-c-40-overtime-road-rail-works/p-6020d3f6273baf0bde43375b (cited), circular-2026-c-40-overtime-road-rail-works/p-71d51ec4984d0c1bd8aae3db (cited), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (context), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (cited), circular-2026-c-40-overtime-road-rail-works/p-1156b18bc7e5d201eeb89536 (cited), circular-2026-c-40-overtime-road-rail-works/p-d96ed5a6fd1e310303291a05 (context), circular-2026-c-40-overtime-road-rail-works/p-530d79d826043ee9ecd20da4 (cited), circular-2026-c-40-overtime-road-rail-works/p-54a4292a98469e7f1caf0de4 (context), circular-2026-c-40-overtime-road-rail-works/p-d969d9f06716b8e9512a32c3 (context), circular-2026-c-40-overtime-road-rail-works/p-596e6752503f43ff94af052a (cited), circular-2026-c-40-overtime-road-rail-works/p-5538591b852157a63e547879 (context), circular-2026-c-40-overtime-road-rail-works/p-622059d831de21185a08567e (context), circular-2026-c-40-overtime-road-rail-works/p-c35789d6576604266c7d7b47 (cited), circular-2026-c-40-overtime-road-rail-works/p-f27aa50910b9d99a35c56cfe (context), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited), programme-act-2025-07-18/p-3d67c113b833c52aaa9f906d (context), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (cited), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (context), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), income-tax-code-art-275-1-historical/p-b1ca695592cb0ae9d1e9a940 (context), income-tax-code-art-275-1-historical/p-0550529dd339d4094583f07d (cited), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (cited), income-tax-code-art-275-1-historical/p-4123cde08d7215830c475750 (context), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29","kind":"threshold","title":"Circular 2026/C/40 (guidance, overtime performed until 31 December 2025): 280-hour road/rail overtime ceiling — 'mainly', subcontractors, actual road/rail hours, agency workers and the yearly choice","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd"},{"id":"e2","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-6020d3f6273baf0bde43375b","quote":"Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is"},{"id":"e3","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt."},{"id":"e4","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer."},{"id":"e5","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-530d79d826043ee9ecd20da4","quote":"gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren"},{"id":"e6","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend"},{"id":"e7","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"in het atelier van de werkgever niet in aanmerking"},{"id":"e8","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken"},{"id":"e9","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-596e6752503f43ff94af052a","quote":"Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd."},{"id":"e10","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-1156b18bc7e5d201eeb89536","quote":"niet vervuld zijn in hoofde van het erkende uitzendkantoor maar wel in hoofde van de gebruiker"},{"id":"e11","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"elk jaar en per werknemer een keuze moet maken tussen de toepassing van:"},{"id":"e12","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-596e6752503f43ff94af052a","quote":"De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen."},{"id":"e13","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-c35789d6576604266c7d7b47","quote":"zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e14","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren"},{"id":"e15","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e16","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e19","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e20","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"},{"id":"e21","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e22","sourceId":"programme-act-2025-07-18","passageId":"p-8f51c4d254188891ed8d1d75","quote":"HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK"},{"id":"e23","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e24","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e25","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e26","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"Art. 2751, zevende lid, is van toepassing vanaf 01.07.2025"},{"id":"e27","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e28","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e29","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje."},{"id":"e30","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-328394a86a3ae9478b4af5b5","quote":"van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024"},{"id":"e31","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e32","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e33","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"}],"actor":{"text":"Employers that mainly carry out road works (excluding underground pipes and cables) or rail works, their subcontractors, and recognised temporary work agencies placing workers with such employers.","evidenceIds":["e2","e3","e10"]},"action":{"text":"Guidance on how the administration reads the 280-hour overtime ceiling of arts. 154bis (employee tax reduction) and 2751 (employer withholding exemption) WIB 92 as worded by the Act of 12 May 2024.","evidenceIds":["e1","e13"]},"conditions":[{"text":"'Mainly' is a question of fact the employer must prove, for example by the share of road and rail works in turnover or in total hours worked.","evidenceIds":["e2"]},{"text":"Subcontractors: the authority need not impose weekend, holiday or night work on the subcontractor directly; it suffices that it was imposed on the main contractor in the tender procedure, so the subcontractor bears it indirectly. This applies to both the tax reduction and the withholding exemption.","evidenceIds":["e3","e4","e5"]},{"text":"The overtime need not itself be worked at weekends, on holidays or at night; it must be worked on road or rail works for which the authority imposed such schedules. Maintenance or preparatory work in the employer's workshop does not count.","evidenceIds":["e6","e7"]},{"text":"Withholding exemption: all of a worker's exempted overtime in the year must concern such road or rail works, so the employer chooses each year per worker between the 180-hour and the 280-hour ceiling. Tax reduction: the increase applies 'to the extent' of such hours, assessed per worker and across employers, so not all overtime must concern such works.","evidenceIds":["e8","e9","e11","e12"]},{"text":"Agency work: the employer conditions (mainly road/rail works, imposed schedule, use of the electronic presence registration system) must be met by the user undertaking, not by the agency.","evidenceIds":["e10"]},{"text":"Legislation, not circular: the 280-hour ceiling for the employer applies only on condition that the employer uses an electronic presence registration system within chapter V, section 4 of the Act of 4 August 1996 (art. 275/1 as applicable from 1 July 2025 and in its income 2026 version; for the tax reduction, art. 154bis income 2026, e18); for agency workers the circular places this condition with the user undertaking.","evidenceIds":["e31","e32","e18","e10"]}],"timing":[{"text":"Covers remuneration for overtime performed until 31 December 2025; the 280-hour rules apply to overtime performed from 1 June 2024.","evidenceIds":["e1","e13"]},{"text":"Statutory wording, legislation (art. 154bis WIB 92): the income-2025 version, which the circular comments on, says the authority 'oplegt' the schedule and grants the 280 hours 'op voorwaarde en in de mate dat' workers actually did those works. The income-2026 version, for overtime performed from 1 January 2026, says 'rechtstreeks of onrechtstreeks oplegt', 'in de mate dat', and names agency workers placed with qualifying employers; the income-2027 version (FUTURE_EFFECTIVE, overtime from 1 January 2027) keeps that 280-hour wording.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Legislation (Programme Act of 18 July 2025, chapter 9 'extension of the existing overtime rules', effect 1 July 2025 under art. 69), the last change the circular takes into account: arts. 65 and 66 amend only the third paragraph of art. 154bis and the seventh paragraph of art. 2751 WIB 92, the temporary all-sector 180-hour paragraphs; they do not amend the 280-hour road/rail wording the circular comments on.","evidenceIds":["e22","e23","e24","e25"]},{"text":"Statutory wording on the employer side, legislation (FisconetPlus's historical art. 2751, version applicable from 1 July 2025, the text the circular comments on; the 280-hour dash dates from the Act of 12 May 2024 for overtime performed from 1 June 2024): 280 hours for employers mainly doing road works (excluding underground pipes and cables) or rail works 'voor wie de overheid oplegt' weekend, holiday or night work, using the presence registration system, and only for workers who did such works 'tijdens alle overuren' for which the exemption is claimed; the King may set the details. The text says neither 'rechtstreeks of onrechtstreeks' nor anything on agency workers in that dash; the circular's subcontractor and agency readings are therefore the administration's interpretation for pre-2026 overtime. On the employer side the income 2026 text of art. 275/1 (income-tax-code-art-275-1-income-2026) says 'rechtstreeks of onrechtstreeks oplegt' and has a separate indent for recognised temporary work agencies, limiting the 280 hours to agency workers placed with those employers who actually did such works during all exempted overtime hours; the employee-side counterpart is art. 154bis income 2026.","evidenceIds":["e26","e27","e28","e29","e30","e32","e33"]}],"quantities":[{"text":"280 hours instead of 180 for qualifying road and rail works.","evidenceIds":["e5"]}],"limitations":["Guidance only: circular 2026/C/40 of 16 March 2026 (circular-2026-c-40-overtime-road-rail-works, INSTRUCTION), not law. It states that it does not take into account changes to arts. 154bis and 2751 after the Programme Act of 18 July 2025, so it does not cover the Act of 15 July 2026 (overtime from 1 January 2026). Verified 2026-12-08 from programme-act-2025-07-18 (legislation): that Programme Act changes only the temporary all-sector paragraphs (arts. 65 and 66, see lk-dce3d43b-2196-4423-9978-b7db8309f0fb), so it did not change the 280-hour wording the circular comments on. The 2026 statute keeps the 280-hour rule with the registration condition and now says 'rechtstreeks of onrechtstreeks' (directly or indirectly) imposed, which is consistent with the circular's subcontractor reading; whether the administration applies the rest of the circular unchanged to 2026 is not stated. Verified on the employee side 2026-12-08 from art. 154bis (income-tax-code-art-154bis-income-2026, legislation): the 2026 text writes the circular's subcontractor reading ('rechtstreeks of onrechtstreeks') and agency workers ('uitzendkrachten ... ter beschikking gesteld') into the statute, and itself attaches the conditions of mainly ('hoofdzakelijk') carrying out road or rail works, the imposed schedule and the registration system to the employer with whom the agency worker is placed (p-4d5df833993fc858c5ad4607). It does not say how 'mainly' is measured or how workshop hours are treated; on those points there is only the circular's guidance, for overtime performed until 31 December 2025. See the art. 154bis proposition (lk-afe1853b-9049-4d80-aa73-173dbe78ea04).","Notable for Flie: the conditions turn on which site and which works each overtime hour was worked on (imposed-schedule road/rail works vs other immovable works vs workshop), per worker and per year. Flie's time records per site could help payroll document this, but Flie must not decide eligibility, 'mainly', or the 180/280 choice, and is not the statutory presence registration system. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Research proposition based on the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: read the pre-2026 employer-side text in FisconetPlus's historical art. 2751 (income-tax-code-art-275-1-historical, LEGISLATION): the version applicable from 1 July 2025 has the 280-hour dash with 'voor wie de overheid oplegt' (no 'rechtstreeks of onrechtstreeks'), the 'all overtime hours' condition and a power for the King to set details, which confirms that the subcontractor and agency-worker points of circular 2026/C/40 were guidance before the 2026 statute adopted them. No royal decree under that power was found among the archived texts.","LR5 improvement 2026-12-10: added the statutory condition that the employer (for agency workers, the user per the circular) uses an electronic presence registration system within the Welfare Act, chapter V, section 4, as a condition with legislative evidence, and cited the employer-side income 2026 text of art. 275/1 for the claim that the subcontractor and agency readings were written into the 2026 statute (employer side, in addition to the employee side). Other claims unchanged."]}
```

## lk-e28fad42-2512-4d0b-b508-050150199e3f

- inputSha256: `cb557226431ded0d9e72111216a6e9e3402843c90c275b85be44cc75d947a0bd`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (context), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e28fad42-2512-4d0b-b508-050150199e3f","kind":"obligation","title":"Wage assignments made under consumer or mortgage credit agreements follow arts. 27-35 of the Wage Protection Act (without art. 34 for mortgage credit); wages of minors cannot be assigned or seized for credit agreements (Code of Economic Law arts. VII.89 and VII.147/2)","actor":{"text":"Lenders enforcing an assignment of wages or income agreed in a credit agreement governed by Book VII, and employers as the assigned debtor (gecedeerde schuldenaar) to whom the lender sends its notices under art. 28 of the Wage Protection Act.","evidenceIds":["e1","e5","e6","e12"]},"action":{"text":"Treat any assignment of the amounts referred to in Judicial Code arts. 1409, 1409bis and 1410 § 1 (mortgage credit) or art. 1410 § 1 (consumer credit) as subject to arts. 27 to 35 of the Act of 12 April 1965 on the protection of workers' pay (for mortgage credit with the exception of art. 34), and execute it only up to the amounts due under the credit agreement on the day the assignment is notified.","evidenceIds":["e1","e2","e4","e5","e6"]},"exceptions":[{"text":"The income or wages of minors, emancipated or not, cannot be assigned or seized on the basis of credit agreements.","evidenceIds":["e3","e7"]}],"quantities":[{"text":"The limits referred to are those of Judicial Code art. 1409 (and art. 1411): employment income is counted after deduction of tax and social security withholdings; the slice above the top monthly ceiling (base amount EUR 1,706) can be assigned or seized without limit, the lowest slice (up to the base amount EUR 1,316) not at all, and the slices in between only in part. The amount that can be assigned or seized is reduced, within its limits, by a base amount of EUR 81 per dependent child. The base amounts are indexed by royal decree: the new amounts take effect on 1 January of the following year or, when the index has moved by more than 5% in the course of the year since the last adjustment, on the first day of the month after their publication in the Belgian Official Gazette (art. 1409, §§ 2 and 2bis).","evidenceIds":["e8","e9","e10","e11","e13","e14","e15"]}],"limitations":["Research package rq-38ca6b1a8c7d27fb121db7b0ff5964a2 (art. VII.147/2 in passage p-fcc6e0a24c80aca99337e212, indexed as \"Art. VII.147\"; mortgage credit chapter). The parallel consumer-credit rule, art. VII.89 (p-70470f4fbc7fa899e3ac5861), sits in another, unassigned package and is cited as context; it refers only to art. 1410 § 1 and does not exclude art. 34 of the Wage Protection Act.","8 December 2026 follow-up: Judicial Code arts. 1409-1412 are now archived (judicial-code-part-5-seizure-1967, Justel text) and the limits are summarised above and in a separate proposition on the attachable part of wages. The amounts in the text are base amounts (index of November 2022); the amounts for 2026 come from the royal decree of 3 December 2025, which is archived (attachable-wage-amounts-royal-decree-2025-12-03) but was not read or cited for this proposition, so the 2026 amounts are not stated here. Of arts. 27 to 35 of the Wage Protection Act (archived as wage-protection-act-1965), which govern the assignment procedure and forms, only art. 28 was read (9 December 2026), to confirm that the employer is the assigned debtor who receives the lender's notices; the other articles were not read for this proposition.","For Flie: payroll export or worker records might need to flag that a worker is a minor, because a credit-based wage assignment notified for a minor cannot be applied. Flie does not compute payroll deductions; the company's payroll provider applies any assignment.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"in de artikelen 1409, 1409bis en 1410"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar"},{"sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.]","id":"e13"},{"sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.","id":"e14"},{"sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.","id":"e15"}]}
```

## lk-ec312325-5286-43a0-9acd-a050c8392c22

- inputSha256: `2ce31ba6fc74a1f36e11372f9d6f7050f54687ce17a4241d238436fe7674d321`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-43b434b72fb90858804ee1b5 (cited), constructiv-statutes-cao-2016/p-20b82b7effd9930b440e4b17 (cited), constructiv-statutes-cao-2016/p-40dffca648e5aec42a633ed7 (cited), constructiv-statutes-cao-2016/p-0476b09bcd8887ddf5b60c39 (context), constructiv-statutes-cao-2016/p-51d60088d98d9d0342e5ea7b (context), constructiv-statutes-cao-2026/p-e53d50018896b94ece0d9a27 (cited), constructiv-statutes-cao-2026/p-3adbf0d6f58c941ae1175b00 (cited), constructiv-statutes-cao-2026/p-010722715ffeb91a5416b6c4 (context), constructiv-statutes-cao-2026/p-2a148a430f08209c8e442607 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ec312325-5286-43a0-9acd-a050c8392c22","kind":"financial","title":"Constructiv statutes art. 4, § 1: Constructiv finances, grants and pays the PC 124 sector benefits listed in 1° to 16°, including frost allowance, guaranteed-wage compensation, weather and fidelity stamps, rest-day pay and, from 1 January 2026, a supplementary allowance for workers in a landing job","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-20b82b7effd9930b440e4b17","quote":"§ 1. De financiering, toekenning en uitbetaling van"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-20b82b7effd9930b440e4b17","quote":"1° aanvullende werkloosheidsuitkeringen;"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-20b82b7effd9930b440e4b17","quote":"werden gesteld wegens vorst of blijvende"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-20b82b7effd9930b440e4b17","quote":"5° een promotievergoeding-bouw;"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-40dffca648e5aec42a633ed7","quote":"het gewaarborgd loon dat verschuldigd is aan"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-40dffca648e5aec42a633ed7","quote":"de weerverletzegels en de getrouwheidszegels;"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-40dffca648e5aec42a633ed7","quote":"10° een forfaitaire bezoldiging voor de rustdagen"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-40dffca648e5aec42a633ed7","quote":"13° een medisch plan ten voordele van de actieve"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016","passageId":"p-43b434b72fb90858804ee1b5","quote":"Artikel 4. Building your Benefits is belast met"},{"id":"e10","sourceId":"constructiv-statutes-cao-2026","passageId":"p-3adbf0d6f58c941ae1175b00","quote":"Constructiv wordt aangevuld met een punt 160"},{"id":"e11","sourceId":"constructiv-statutes-cao-2026","passageId":"p-3adbf0d6f58c941ae1175b00","quote":"van de arbeiders in een landingsbaan.\""},{"id":"e12","sourceId":"constructiv-statutes-cao-2026","passageId":"p-e53d50018896b94ece0d9a27","quote":"treedt in werking op 1 januari 2026."},{"id":"e13","sourceId":"constructiv-statutes-cao-2026","passageId":"p-3adbf0d6f58c941ae1175b00","quote":"wordt gesloten voor onbepaalde duur"},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue","id":"e14"},{"id":"e15","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e16","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e19","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"}],"actor":{"text":"Constructiv (Building your Benefits), the PC 124 subsistence-security fund.","evidenceIds":["e9"]},"action":{"text":"Is charged with financing, granting and paying sector benefits, among them: supplementary unemployment benefits; a special supplementary allowance for workers made unemployed by frost or persistent snow; holiday pay for some invalid workers; support after serious or fatal accidents and illness; the construction promotion allowance; supplements for older workers (SWT); compensation to certain employers of guaranteed wage for incapacity; weather stamps and fidelity stamps; a flat-rate pay for rest days granted under working-time reduction; pension and widow benefits; a union-member social benefit; a medical plan; hospitalisation insurance; and training benefits.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"timing":[{"text":"From 1 January 2026, art. 4, § 1 is supplemented with a point 16°: a supplementary allowance for workers in a landing job (landingsbaan) (agreement of 19 March 2026, 199672/CO/124, annex art. 1; arts. 3 and 4: in force 1 January 2026, indefinite term).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e15","e16","e17","e14"]},{"text":"The agreement of 19 March 2026 that adds point 16° is generally binding under the royal decree of 3 December 2026 (Gazette 18 December 2026), with effect from 1 January 2026, the day that agreement enters into force (art. 32 of the Act of 5 December 1968).","evidenceIds":["e18","e19","e12","e17"]}],"limitations":["Split on 2026-12-10 from lk-25bda454-18c2-4455-a18d-485647e79381 (see relationships); evidence e1-e9 are that record's quotations of the PC 124 collective agreement of 30 June 2016 (134501/CO/124) amending and coordinating the Constructiv statutes, in force 1 October 2016 for an indefinite period. The agreement of 19 March 2026 (constructiv-statutes-cao-2026, 199672/CO/124, deposited 25 March 2026, registered 8 May 2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,', '16°' as '160'); quotes keep the extracted characters.","Art. 4, § 1 only assigns tasks to the fund; amounts, eligibility and procedures are set in separate agreements (for the invalid workers' holiday pay of 3°, see lk-09a5383a-cda6-4f87-96c4-98c2b6022850; for 16°, the landing-job allowance agreement, not covered here). For Flie: the weather-stamp, fidelity-stamp and rest-day items are paid through Constructiv, not by the employer's payroll alone; verify the current mechanism. Art. 4, § 2 adds anti-fraud tasks including a means to identify PC 124 workers; § 3 adds financing tasks (not claimed here).","LR5 improvement 2026-12-10: atomic successor for the statutes' task list; the original record joined it with the fixed-term invalid-workers' holiday-pay agreement 199121; point 16° (landing job, from 1 January 2026) added from the archived agreement of 19 March 2026.","No executable rule; empty collections do not imply absence."],"legalValidity":{"entryIntoForce":{"status":"UNKNOWN","note":"The 2016 coordinated statutes entered into force on 1 October 2016 (e14); point 16° applies from 1 January 2026 (e12)."},"applicationUntil":{"status":"OPEN_ENDED","note":"Both agreements are concluded for an indefinite period; termination only under the fund's founding decision (199672/CO/124 art. 4)."},"verifiedOn":"2026-12-10"},"relationships":[{"type":"SPLIT_FROM","target":"lk-25bda454-18c2-4455-a18d-485647e79381","evidenceIds":["e1","e9"],"note":"Atomic successor: the statutes' art. 4, § 1 task list (indefinite), separated from the fixed-term invalid-workers' holiday-pay entitlement."}]}
```

## lk-f682adab-6315-450e-861c-cbc032975fc4

- inputSha256: `e6042fe6e17ae9d4dd4b0ecdce150262288c898f929a9cef8bea2c9bd5c6b04b`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-c6941ea32d7abbe0d6bbf18b (context), circular-2024-c-88/p-950077a29a96b647d6073019 (cited), circular-2024-c-88/p-f4bd4c416454a698eb72b4e2 (context), circular-2024-c-88/p-68d3ce98d33e035a5ebb2501 (context), circular-2024-c-88/p-1b89207f8ef0750ee1e1cf35 (cited), circular-2024-c-88/p-7f63c4180d63457e5a650094 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f682adab-6315-450e-861c-cbc032975fc4","kind":"financial","title":"Circular: directors jointly liable for unpaid payroll withholding tax (bedrijfsvoorheffing) or VAT, with presumption of fault after repeated non-payment","actor":{"text":"Directors charged with day-to-day management of a company or certain legal persons, as the circular summarises art. 51 WMGI (on other directors, see the limitations).","evidenceIds":["e1"]},"action":{"text":"Jointly liable for the company's unpaid payroll withholding tax (bedrijfsvoorheffing) or VAT, in principal, late-payment interest and accessories, where the failure is due to their management fault; common-law liability actions remain possible.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Fault is presumed, subject to rebuttal, on repeated non-payment: two quarters (quarterly filers) or three months (monthly filers) unpaid within one year.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"No presumption of fault where non-payment results from financial difficulties that led to judicial reorganisation, bankruptcy or judicial dissolution.","evidenceIds":["e4"]}],"timing":[{"text":"Before invoking the joint liability, the receiver sends the director a notice by registered mail; the court action cannot be brought before one month from sending the notice.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Repeated non-payment: 2 quarters or 3 months within a one-year period.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular cites art. 51 WMGI as amended by the law of 20.12.2021. Cross-check 2026-12-08: art. 51 is not archived (only arts. 53 to 59 of the recovery code are archived, as recovery-code-art-53 to recovery-code-art-59); the statutory text and current version remain unchecked. Reported by secondary sources, not verified in the archive: art. 51, § 1, second paragraph, WMGI (as adopted by the Chamber in 2019, DOC 54 3625/004) allows the joint liability to be extended to the other directors of the company or legal person if a fault of theirs that contributed to the failure to pay is shown. The circular's summary does not mention this, so this record does not establish that a director without day-to-day management is free from this liability. Relevant to Flie only as context for payroll withholding exports; Flie does not file or pay withholding tax.","The registered notice is a procedural step of the receiver before the liability is invoked, not a condition on the director's conduct; it is stated under timing. Footnote 97 of the circular: where an insolvency procedure is open, only the insolvency court is competent (art. 51, § 6 WMGI, as cited by the circular).","LR5 improvement 2026-12-10: removed the register link REG-f8914123-76ae-408a-ad42-755998d8c635 (employment, PC 124 and mobility: wage, working-time and travel rules); this record is a tax-recovery rule on directors' liability for unpaid payroll withholding tax or VAT under circular 2024/C/88, which the register entry REG-d2071c64-671b-403c-ba2f-cf46b0781181 (invoice withholding and joint liability) already reads with the Recovery Code. No better-fitting register entry exists, so that one stays; the director liability itself is not described in it."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-950077a29a96b647d6073019","quote":"In geval van tekortkoming, door de vennootschap of de rechtspersoon, aan haar verplichting tot het betalen van de bedrijfsvoorheffing of de btw, zijn de bestuurders van deze vennootschap of rechtspersoon die belast zijn met de dagelijkse leiding hoofdelijk aansprakelijk voor de betaling van de bedrijfsvoorheffing of de btw in hoofdsom, nalatigheidsinteresten en bijbehoren, voor zover de tekortkoming te wijten is aan een fout (in de zin van artikel 1382 van het Burgerlijk Wetboek) die ze hebben begaan bij het besturen van de vennootschap of rechtspersoon."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-950077a29a96b647d6073019","quote":"De herhaalde niet-betaling van de bedrijfsvoorheffing of de btw wordt, behoudens tegenbewijs, vermoed voort te vloeien uit een dergelijke fout."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-950077a29a96b647d6073019","quote":"Deze herhaalde niet-betaling bestaat uit het gedurende hetzij 2 trimesters (voor trimestriële schuldenaars of aangevers), hetzij 3 maanden (voor maandelijkse schuldenaars of aangevers) onbetaald laten van de bedrijfsvoorheffing of de btw binnen een periode van een jaar."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-950077a29a96b647d6073019","quote":"Er is geen vermoeden van fout, wanneer de niet-betaling het gevolg is van financiële moeilijkheden die aanleiding hebben gegeven tot het openen van de procedure van gerechtelijke reorganisatie, van faillissement of van gerechtelijke ontbinding."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-950077a29a96b647d6073019","quote":"Alvorens de hoofdelijke aansprakelijkheid van een bestuurder in te roepen, moet de ontvanger hem, bij aangetekende zending, een kennisgeving verzenden."},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-950077a29a96b647d6073019","quote":"De rechtsvordering tot hoofdelijke aansprakelijkheid van de bestuurder kan niet voor de bevoegde rechtbank (97) worden gebracht voor het verstrijken van een termijn van een maand vanaf de verzending van deze kennisgeving."},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-1b89207f8ef0750ee1e1cf35","quote":"Aldus verhindert, bijvoorbeeld, de aansprakelijkheid van de bestuurders bedoeld in artikel 51 van het WMGI wegens herhaalde niet-betaling van de bedrijfsvoorheffing of de btw door hun vennootschap niet het instellen van een aansprakelijkheidsvordering naar gemeen recht."}]}
```

## lk-f9606072-baa0-40f5-bc8b-616f45a5b745

- inputSha256: `9680e7f1cfdb78b061ce806a38c15896e16db344a9f2fa6f9e76f44d9f1d9c46`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-909115e5d634a1c6f3e64552 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-351c763d0ae49de5e5ecd4ec (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-28ef80d0ef7cd01fe4af6aeb (context), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-89d32cf1a1c6ec516fdee619 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-2a93c42ba04f64b9e369ae16 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-38eced12d8a2de3ca2992734 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb683b4f81c4023ebf6ee731 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-50068e189c17fd06c144ced6 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-fb6c49377876ce144a0ee430 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (cited), income-tax-code-art-275-5-income-2027/p-260e749426cb893288df202a (context), income-tax-code-art-275-5-income-2027/p-42491392f68060728172f5e4 (cited), income-tax-code-art-275-5-income-2027/p-05c5ecaf689b1bf8e6a66cf4 (context), income-tax-code-art-275-5-income-2027/p-02caee5fd1a4a2f5bfa30278 (cited), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context), itc-royal-decree-art-95-2-income-2026/p-0657d7cfdcfc0b5e880833df (context), itc-royal-decree-art-95-2-income-2026/p-e39b278de038908f1da27f48 (cited), itc-royal-decree-art-95-2-income-2026/p-b76d7228b827c0f68b12b85e (context), itc-royal-decree-art-95-2-historical/p-32066e4eb1ef9733b390d30f (context), itc-royal-decree-art-95-2-historical/p-e79243d24847a147c2edd324 (cited), itc-royal-decree-art-95-2-historical/p-97ee3b20d507fdb3b1c1fca5 (context), programme-act-2026-05-30-justel/p-d84001388ad2d9bd15290314 (context), programme-act-2026-05-30-justel/p-6e7ef91816540a1536bef8d5 (cited), programme-act-2026-05-30-justel/p-7629edeb2b331e62b24af4f8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","kind":"financial","title":"Exemption percentage for construction team work: 3%, 6% and 18% of eligible taxable remuneration","actor":{"text":"Qualifying employer in construction team work.","evidenceIds":["e3"]},"action":{"text":"Exemption from paying over withholding tax equals a percentage of the total taxable remuneration of all eligible employees together.","evidenceIds":["e3","e6"]},"timing":[{"text":"Applies to remuneration paid or granted from 1 January 2018.","evidenceIds":["e2","e5","e7"]}],"quantities":[{"text":"3 per cent from 1 January 2018; 6 per cent from 1 January 2019; 18 per cent from 1 January 2020.","evidenceIds":["e1","e3","e4","e6"]},{"text":"The amount not paid over is limited to the withholding tax actually withheld on the eligible remuneration: before 1 April 2022 per circular 2020/C/38, FAQ 19 (guidance, not law); for remuneration paid or granted from 1 April 2022 under regulation, because the second return shows the lower of 18 per cent of the eligible remuneration and the withholding tax withheld on it (art. 95/2, § 3, first paragraph, c), 7°/4 KB/WIB 92).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"From 1 January 2027 (art. 275/5, § 5, twelfth paragraph, inserted by the Programme Act of 30 May 2026) the Code itself states that limit and reduces the amount not paid over in proportion to the correction factor of art. 275/0/2: 97 per cent for remuneration paid or granted in 2027, 93.35 per cent in 2028 and 95.9 per cent from 1 January 2029; the King may adjust these percentages yearly by decree, for each year at the latest by 31 December of the preceding year and no later than 31 December 2028. This changes the amount, not the 18 per cent.","evidenceIds":["e8","e9","e15","e16"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The archived later amendments (Act of 12 May 2024 art. 68; Programme Act 2026 arts. 24 and 34) do not change the 18 per cent; Programme Act 2026 art. 24, 5° reduces the § 5 amount not paid over by the correction factor from 1 January 2027 (see the next limitation). Cross-check 2026-12-08: the Act of 21 December 2022 is now archived (various-fiscal-provisions-act-2022-12-21 art. 30, p-ccf12a835df92647c7290ca6) and changes only the agency-agreement wording; both consolidated versions state 18 pct. in § 5, third paragraph (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4).","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (16.11.2021; guidance, not law) still applies 18 pct. to agency workers' remuneration for construction team work in its FAQ 10 example, limited to the withholding tax due on that remuneration (p-bf0a7feac4ffa512e4187ea1). No archived guidance after it states another percentage.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the 3, 6 and 18 pct. steps are statutory, not only the circulars' reading: economic-growth-social-cohesion-act-2018-03-26 art. 74, 4° (p-2a1735492197e926af86c112) set the § 5 exemption at 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020, for remuneration paid or granted from 1 January 2018 (art. 75, p-3e5318dd317914cb8317a67e). Current force not certified.","Cross-check 2026-12-09 (new text): the 3, 6 and 18 pct. also appear in the return rules: income-tax-royal-decrees-amendment-2020-12-20 art. 12, c) to e) (p-e0f16db811924f010d9b4bb5) put them in art. 95², § 3, c, 7° KB/WIB 92 with effect from 1 January 2018, 2019 and 2020 (art. 19, p-5737770ba39ecc103a894521). From 1 April 2022 the return uses the lower of 18 pct. and the tax withheld (kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 art. 1, p-56f5abbc0c28dcfad95d814a). Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","Cross-check 2026-12-10 (law; tax-financial-provisions-act-2022-11-20 art. 50, passage p-0aa0eaf49c8a3796dbdc04f4): the Act of 20 November 2022, in force on 10 December 2022 (passage p-5fc6eecc39d4fc0066e4fe66), replaced '3 pct.' by '18 pct.' in the third paragraph of art. 275/5, § 5 (2°) and repealed the tenth paragraph (5°). In the FisconetPlus version for income 2021 that tenth paragraph was the phasing rule 'Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 % en vanaf 1 januari 2020 bedraagt het percentage 18 %' (income-tax-code-art-275-5-income-2021 passage p-f4ee72b9cb3c5ab457ecc20f). From 10 December 2022 the 18 pct. stands in the paragraph itself; the 3 and 6 pct. steps remain the rule for the earlier periods. Current force not certified.","LR5 improvement 2026-12-10: the cap and correction-factor reduction from 1 January 2027 is now a quantity, quoted from the FisconetPlus version for income 2027 (income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4 and its entry-into-force note p-02caee5fd1a4a2f5bfa30278; administrative publication, not the authentic Gazette text). The archived income 2026 version has no such cap in § 5. The correction factor is set by art. 275/0/2 WIB 92, inserted by art. 19 of the Programme Act of 30 May 2026 (programme-act-2026-05-30-justel, p-6e7ef91816540a1536bef8d5); whether the King has adjusted its percentages was not verified. The return rule using the lower of 18 pct. and the tax withheld from 1 April 2022 is stated in the quantities."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-909115e5d634a1c6f3e64552","quote":"a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;\nb. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;\nc. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020."},{"id":"e2","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-351c763d0ae49de5e5ecd4ec","quote":"De nieuwe maatregel is van toepassing op bezoldigingen betaald of toegekend vanaf 01.01.2018."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-89d32cf1a1c6ec516fdee619","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-2a93c42ba04f64b9e369ae16","quote":"Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-50068e189c17fd06c144ced6","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is gelijk aan 3 % van de belastbare bezoldigingen van al de werknemers die in aanmerking komen voor deze steunmaatregel."},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-32b36fa593396f42b8bf341e","quote":"Deze nieuwe steunmaatregel is van toepassing op de bezoldigingen betaald of toegekend vanaf 01.01.2018."},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-02caee5fd1a4a2f5bfa30278","quote":"en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)"},{"id":"e10","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b1e112499b5cb78b3bdeef2a","quote":"Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden."},{"id":"e11","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e12","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e13","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e14","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-e79243d24847a147c2edd324","quote":"is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen"},{"id":"e15","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;\n- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;\n- vanaf 1 januari 2029: 95,9 pct."},{"id":"e16","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### circular-2018-c-73-withholding-exemption-construction-shift-work p-4529c306344d95b0fb5d1df8 (cited by lk-02af8195-9926-48d0-acc2-2a3368cb80ba, lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
2. Welke werkgevers zijn door de maatregel beoogd?
Om in aanmerking te komen voor de toepassing van de nieuwe steunmaatregel, moeten de werkgevers voldoen aan de volgende voorwaarden:
1. de werkgever moet een onderneming zijn waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat verrichten ;
2. de werkgever moet een ploegenpremie betalen of toekennen. Voor werknemers die werken in onroerende staat uitvoeren is een bruto-uurloon van minstens 13,75 euro (geïndexeerd overeenkomstig artikel 178, § 4, WIB 92) gelijkgesteld met een ploegenpremie ;
3. de werkgever moet schuldenaar van de bedrijfsvoorheffing zijn op die premie overeenkomstig art. 270, 1°, WIB 92 ;
4. de werkgever moet de volledige bedrijfsvoorheffing op de betrokken bezoldigingen en ploegenpremies inhouden.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-e3caac336d74bbadc9ab94ee (cited by lk-02af8195-9926-48d0-acc2-2a3368cb80ba, lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
3. Wat betekent een 'onderneming waar ploegenarbeid verricht wordt' wanneer het gaat om werken in onroerende staat?
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten verschilt van die voor andere activiteiten en is minder restrictief. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen ter zake niet van toepassing.
Voor wat werken in onroerende staat betreft, zijn 'ondernemingen waar ploegenarbeid wordt verricht' ondernemingen waar:
- het werk wordt verricht in één of meerdere ploegen;
- de ploegen minstens twee personen omvatten;
- de ploegen hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- de ploegen het werk verrichten op locatie, d.w.z. op de werf;
- de ploegen werk in onroerende staat verrichten zoals bedoeld in punt 4.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van die ondernemingen, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid op de belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met die ondernemingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-d113a8a680a544027efd127c (context by lk-02af8195-9926-48d0-acc2-2a3368cb80ba, lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
4. Wat zijn werken in onroerende staat?
Dit zijn werken zoals beoogd in art. 20, § 2, van het KB nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:
1. in hoofdzaak de werken in onroerende staat in de zin van artikel 19, § 2, tweede lid van het Btw-Wetboek, zijnde het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
2. de andere handelingen, opgesomd in art. 20, § 2 van voormeld KB nr. 1, zijnde:
a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
- van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
- van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw geplaatst worden;
b. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
c. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in a. of b. hierboven.
Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van werken in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-58148b924d12bd322ea905a8 (cited by lk-02af8195-9926-48d0-acc2-2a3368cb80ba, lk-348de22f-1c68-4f54-96cc-fb21a2683481)

```text
11. Kan de werkgever deze steunmaatregel toepassen op de studenten en leerlingen in een alternerende opleiding die deel uitmaken van de ploeg?
Wanneer de werkgever aan een student (6) of leerling in een alternerende opleiding (7) een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van minstens 13,75 euro (voor indexering) betaalt of toekent, kan hij de steunmaatregel op hun bezoldigingen toepassen voor zover ze deel uitmaken van een ploeg van minstens twee andere personen die geen studenten of leerlingen in een alternerende opleiding zijn.
(6) Als bedoeld in titel VII van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
(7) Als bedoeld in artikel 1bis van het koninklijk besluit van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
Concreet betekent dit dat er in twee stappen gewerkt wordt. In de eerste stap wordt nagegaan of er sprake is van een ploeg van minstens twee personen zonder rekening te houden met studenten en leerlingen in een alternerende opleiding.
Indien er sprake is van een ploeg, kan overgegaan worden naar de tweede stap: op wie mag deze steunmaatregel worden toegepast. De steunmaatregel mag toegepast worden op alle werknemers van de ploeg, met inbegrip van de studenten en leerlingen in een alternerende opleiding van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld 1
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een student C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A en B een ploeg van minstens 2 personen. Student C wordt buiten beschouwing gelaten, alhoewel hij tot de ploeg behoort.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van student C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
Voorbeeld 2
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een student C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 14,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A en B een ploeg van minstens 2 personen. Student C wordt buiten beschouwing gelaten, alhoewel hij tot de ploeg behoort.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt zowel voor de bezoldigingen van de werknemers A en B als voor de bezoldigingen van student C. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, bedraagt zowel de werknemers A en B als de student C immers minstens 13,75 euro.
Voorbeeld 3
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, en een student B met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 14,00 euro. De ploeg verricht werken in onroerende staat op locatie.
Aangezien de ploeg slechts bestaat uit één werknemer is niet voldaan aan één van de voorwaarden om te kunnen spreken van een onderneming waarin ploegenarbeid wordt verricht.
Bijgevolg kan de werkgever deze vrijstelling van doorstorting van de bedrijfsvoorheffing niet toepassen, noch op de bezoldigingen van werknemer A, noch op de bezoldigingen van student B.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-47ba75e2fcb0b5b5a7c9aba1 (cited by lk-02af8195-9926-48d0-acc2-2a3368cb80ba, lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
12. Wanneer verrichten ploegen werken in onroerende staat 'op locatie'?
De werken in onroerende staat uitgevoerd op de hoofdzetel of een vestigingseenheid van de werkgever door een ploeg die daar gewoonlijk werkt, zijn niet uitgevoerd op locatie.
De werken in onroerende staat uitgevoerd door een ploeg op een werf bij een klant van de werkgever zijn wel uitgevoerd op locatie.
Het voorgaande wordt geïllustreerd aan de hand van enkele voorbeelden.
Voorbeeld 1
Een werkgever/onderneming actief in de bouwsector heeft een ploeg van 5 werknemers tewerkgesteld op een werf van haar klant waar deze ploeg werken in onroerende staat uitvoert.
In dit voorbeeld verricht de ploeg werken in onroerende staat op locatie.
Voorbeeld 2
Een werkgever/onderneming stelt in haar fabriek een onderhoudsploeg van 4 werknemers tewerk. Deze onderhoudsploeg werkt gewoonlijk in deze fabriek. Het werk verricht door deze onderhoudsploeg beantwoordt aan de definitie van werken in onroerende staat in de mate dat deze diensten betrekking hebben op bijvoorbeeld de muren, de ramen, de plafonds en de vloeren van de fabriek. In de mate dat de onderhouds- en reinigingswerken evenwel betrekking hebben op andere goederen, zoals bijvoorbeeld meubelen, zijn ze geen werk in onroerende staat (zie ook FAQ 5).
In dit voorbeeld werkt de onderhoudsploeg niet op locatie.
Voorbeeld 3
Een werkgever/onderneming actief in de onderhoudssector organiseert het onderhoudswerk in ploegen van minstens 2 werknemers. Deze ploegen verrichten onderhoudswerkzaamheden zowel in de onderneming zelf als bij klanten van die onderneming. Die onderhoudswerken voldoen aan de definitie van 'werken in onroerende staat'.
In dit voorbeeld zijn de onderhoudswerkzaamheden die de ploeg bij de klanten verricht, werken in onroerende staat op locatie.
Voorbeeld 4
Een werkgever/gemeente heeft een groendienst die verantwoordelijk is voor het onderhoud van het groen en de infrastructuur op de begraafplaatsen, de gemeenteschool, het gemeentemuseum en de gemeentelijke kinderopvang. De groendienst organiseert haar werk in ploegen bestaande uit 3 medewerkers die werken in onroerende staat op de hierboven vermelde plaatsen uitvoeren. Deze medewerkers vertrekken 's ochtends vanuit het magazijn van de groendienst.
In dit voorbeeld verrichten de ploegen werken in onroerende staat op locatie.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-3283763616e650de594f425d (cited by lk-02af8195-9926-48d0-acc2-2a3368cb80ba, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
13. Is de één derde-norm van toepassing op deze steunmaatregel?
Ja. De één derde-norm is van toepassing op deze steunmaatregel.
Dit betekent dus dat deze vrijstelling van doorstorting van de bedrijfsvoorheffing, enkel wordt toegekend aan werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten.
Meer uitleg over de één derde-norm vindt u in de FAQ hierover op Fisconetplus.
```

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

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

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

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b5cedee616e6d70f2c66c19 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen.
Deze gegevens wijzigen niet ten opzichte van wat in het huidige systeem reeds wordt gevraagd.
De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever.
```

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 pct. van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-78e3f990d86dfb99d9e909a6 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
V. Commentaar
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8f331ef9ded151e3365c2e05 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
II. Wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie (BS 30.03.2018 - Ed. 2)
```

### circular-2020-c-38-withholding-exemption-construction-teams p-89d32cf1a1c6ec516fdee619 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Artikel 74
In artikel 2755, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 december 2015, worden de volgende wijzigingen aangebracht:
1° …
2° …
3° …
4° het artikel wordt aangevuld met een paragraaf 5 luidende:
'§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
Voor de ondernemingen bedoeld in het eerste lid, wordt een bruto-uurloon van minstens 13,75 euro gelijkgesteld met een ploegenpremie als bedoeld in § 1, eerste lid.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het bedrag bedoeld in het tweede lid wordt jaarlijks geïndexeerd overeenkomstig artikel 178, § 4.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-2a93c42ba04f64b9e369ae16 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Artikel 75
Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-74576ec6720b900045a6828d (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
15. Is er voor eenzelfde werknemer een cumul mogelijk tussen de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid (22,8 %) of de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem (25 %), en de 'nieuwe' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten?
Neen. Er is geen cumul mogelijk in hoofde van eenzelfde werknemer.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-fb683b4f81c4023ebf6ee731 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
16. Kunnen de uitzendkantoren deze steunmaatregel toepassen?
Een uitzendkantoor kan aanspraak maken op de steunmaatregel onder de volgende voorwaarden:
- het uitzendkantoor is een onderneming die erkend is voor uitzendarbeid
- het uitzendkantoor stelt één of meerdere uitzendkrachten ter beschikking van een onderneming waar ploegenarbeid wordt verricht (zie FAQ 1)
- deze onderneming stelt de uitzendkrachten tewerk in een systeem van ploegenarbeid en leeft alle andere wettelijke voorwaarden na.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-50068e189c17fd06c144ced6 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
17. Hoeveel bedraagt deze vrijstelling van doorstorting van de bedrijfsvoorheffing?
De vrijstelling van doorstorting van de bedrijfsvoorheffing is gelijk aan 3 % van de belastbare bezoldigingen van al de werknemers die in aanmerking komen voor deze steunmaatregel.
Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 %.
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-2854b3fe-092b-43b2-b0d8-8599fbce8693)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (cited by lk-2854b3fe-092b-43b2-b0d8-8599fbce8693)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### employment-contracts-act-1978 p-8ba0eb4520ceea1dc8d2f0ea (cited by lk-2854b3fe-092b-43b2-b0d8-8599fbce8693)

```text
Art. 23bis. <W 1985-07-18/33, art. 3, 011> De borgtochten die v��r de inwerkingtreding van deze wet toegekend werden, moeten aangepast worden aan de beschikkingen van de in artikel 23, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bedoelde collectieve arbeidsovereenkomsten en dit binnen een termijn van zes maanden die ingaat de dag waarop de werkgever gebonden is door de collectieve arbeidsovereenkomst.
```

### employment-contracts-act-1978 p-5878d45efb81396e09377eca (context by lk-2854b3fe-092b-43b2-b0d8-8599fbce8693)

```text
Art. 24. [1 De werkgever mag als voorwaarde voor het sluiten van een arbeidsovereenkomst niet de verplichting voor de werknemer opleggen om, onder welke vorm dan ook, roerende effecten zoals obligaties, aandelen, deelbewijzen of participaties aan te kopen, erop in te schrijven of uit te wisselen of intrestaandelen te storten of geldsommen te overhandigen uit andere hoofde dan de borgstelling van de werknemer.
Elk andersluidend beding is nietig.
Bij overtreding van het eerste lid is de werkgever ertoe gehouden om de werknemer de onrechtmatig van deze laatste ge�iste sommen uit te betalen, verhoogd met 10 %, alsook de intresten tegen wettelijke intrestvoet vanaf de datum van de afgifte of betaling door de werknemer. De rechter kan de werknemer een hogere schadevergoeding toekennen wanneer die het bestaan en de omvang van de door hem geleden schade kan aantonen.]1
----------
(1)<W 2010-06-06/06, art. 17, 070; Inwerkingtreding : 01-07-2011>
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 40.[1 � 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst be�indigt zonder dringende reden v��r het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
� 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan v��r het verstrijken van de termijn zonder dringende reden be�indigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, � 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, v��r het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, be�indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
� 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
� 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
� 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-2f9d561492d4dde211c469bc (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 41.[1 � 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
� 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn.
� 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
� 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b491d1a09e7b1a08d4fc1536 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/8. [1 In geval van arbeidsongeschiktheid die het gevolg is van een ziekte die of een ongeval dat zich voordoet na de kennisgeving door de werkgever van een ontslag door middel van een opzeggingstermijn, geeft de verbreking van de arbeidsovereenkomst door de werkgever tijdens deze periode van arbeidsongeschiktheid aanleiding tot de betaling van een vergoeding die overeenstemt met de nog te lopen opzeggingstermijn. Voor de berekening van deze vergoeding, wordt de periode gedekt door het gewaarborgd loon dat op basis van deze wet werd betaald in het begin van deze arbeidsongeschiktheid, afgetrokken van de nog te lopen opzeggingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 9, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8dc2df2af5f63adea9f49d6b (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-856f01a076de808c8f0e307c (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-204db68025dc91e7fa88a320 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/11. [1 In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d8e185b8e10a58ba4ad6e96a (context by lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-947a7889-0c75-4b3d-8346-cc35af856a2b)

```text
10. Voor welke werknemers kan de werkgever aanspraak maken op deze steunmaatregel?
De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie.
Het begrip 'werknemer' is hier niet beperkt tot de werknemers behorende tot categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002. Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking.
Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-38eced12d8a2de3ca2992734 (context by lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
III. Wet van 28.04.2019 houdende diverse fiscale bepalingen en tot wijziging van artikel 1, § 1ter, van de wet van 05.04.1955 (BS 06.05.2019)
```

### circular-2020-c-38-withholding-exemption-construction-teams p-639b638ae2c4040d7b96f04c (cited by lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
Artikel 5
In artikel 2755, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 maart 2018, worden de volgende wijzigingen aangebracht:
1° …
2° …
3° …
4° …
5° in paragraaf 3, eerste lid, worden de woorden “van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen”, ingevoegd tussen de woorden “met 2,2 procentpunten” en de woorden “voor ondernemingen”;
6° in paragraaf 5, eerste lid, eerste streepje, worden de woorden “zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, “ ingevoegd tussen de woorden “minstens twee personen,” en de woorden “die hetzelfde”.
7° paragraaf 5, eerste lid, wordt aangevuld met een gedachtestreepje, luidende:
“- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.”;
8° paragraaf 5, tweede lid wordt vervangen als volgt:
“Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.”;
9° paragraaf 5, zevende lid, wordt vervangen als volgt:
“Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.';
10° in paragraaf 5, zevende lid, zoals vervangen door de bepaling onder 9°, wordt in de tweede zin de zinsnede ', desgevallend verhoogd bij toepassing van het achtste lid,' ingevoegd tussen de woorden 'dat bedrag' en het woord 'aangepast';
11° in paragraaf 5 worden tussen het zevende en het achtste lid, dat het tiende lid wordt, twee leden ingevoegd, luidende:
'De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 pct. van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-3ce906f3f5101a4ee59ad8fc (context by lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
Artikel 7
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-5882015f21569746d2604e0d (cited by lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-af18d544520f525f1e235e0a (context by lk-348de22f-1c68-4f54-96cc-fb21a2683481, lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
IV. Gecoördineerde wettekst
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-12fd33bf1777988e6fd3f9db (context by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
Artikel 74, 4°, van de wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie voert een nieuwe specifieke maatregel in inzake de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid, op de bezoldigingen van werknemers die, in ploegen, werken verrichten, beoogd in art. 20, § 2, KB nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde (hierna 'werken in onroerende staat').
```

### circular-2020-c-38-withholding-exemption-construction-teams p-7d8792875c46fbe584f8ba55 (cited by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
1. Welke werkgevers komen in aanmerking voor deze steunmaatregel?
Om in aanmerking te komen voor deze steunmaatregel, moet de werkgever aan de volgende voorwaarden voldoen:
a. de werkgever is een onderneming waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat op locatie verrichten
b. de werkgever betaalt of kent aan de werknemers van de ploeg een bruto-uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage van minstens 13,75 euro toe (1); in dat geval wordt hij geacht aan de vereiste een ploegenpremie betaald of toegekend te hebben, te voldoen
c. de werkgever is schuldenaar van de bedrijfsvoorheffing op die premie krachtens artikel 270, eerste lid, 1°, WIB 92.
d. de werkgever houdt de bedrijfsvoorheffing volledig in op de bezoldigingen van de betrokken werknemers.
(1) Bedrag van toepassing voor 2018.
Dit bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24.12.1993 ter uitvoering van de wet van 06.01.1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30.03.1994 houdende sociale bepalingen voor de maand september 2017 (103,42).
Het geïndexeerd bedrag voor 2019 bedraagt 13,99 euro en voor 2020 14,19 euro.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-650cfa7ff621856bf6509bde (context by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
2. Wat wordt er verstaan onder het begrip 'ondernemingen waar ploegenarbeid wordt verricht' wanneer het gaat om werken in onroerende staat?
Voor de toepassing van deze steunmaatregel verstaat men onder het begrip 'ondernemingen waar ploegenarbeid wordt verricht':
- het werk wordt verricht in één of meerdere ploegen (2)
- de ploegen omvatten minstens twee personen zonder rekening te houden met studenten (3) en leerlingen in een alternerende opleiding (4)
- de ploegen doen hetzelfde of complementair werk zowel qua inhoud als qua omvang
- de ploegen verrichten het werk op locatie (zie FAQ 12)
- het gaat om werken in onroerende staat (zie FAQ 5)(5).
(2) Opdat er sprake zou zijn van een 'ploeg', moeten in principe alle leden van die ploeg hetzelfde uurrooster hebben.
(3) Als bedoeld in titel VII van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
(4) Als bedoeld in artikel 1bis van het koninklijk besluit van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
(5) Deze voorwaarde houdt in dat alle leden van een ploeg werken in onroerende staat moeten verrichten.
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten, verschilt dus van die voor andere activiteiten. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen en elkaar zonder onderbreking moeten opvolgen ter zake niet van toepassing.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b67d898f4f815b63f2a0f7e1 (context by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
6. Worden werkzaamheden van intellectuele aard betreffende werken in onroerende staat beschouwd als 'werken in onroerende staat'?
Neen. De studie- en controlewerkzaamheden uitgeoefend door, bijvoorbeeld, een architect, een landmeter, een ingenieur, een calculator, een veiligheidscoördinator, een werf- of projectleider … met het oog op de voorbereiding of de coördinatie van werken in onroerende staat zijn geen 'werken in onroerende staat'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-1e99ee0d9dc452a2e83c011f (cited by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe)

```text
7. Wat wordt er verstaan onder het begrip 'bruto-uurloon'?
Hieronder wordt verstaan het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdragen.
Hierbij wordt geen rekening gehouden met de eventuele premies en toeslagen die de werkgever zou betalen of toekennen. Ook met de eventuele betaling of toekenning van een overloon wordt geen rekening gehouden voor de bepaling van het bruto-uurloon.
Het bruto-uurloon is een absoluut bedrag en moet niet in relatie gebracht worden tot een weekstelsel.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-7c4da57482dac34c321a12f2 (cited by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-947a7889-0c75-4b3d-8346-cc35af856a2b)

```text
8. Indien het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minder is dan 13,75 euro, maar de werkgever betaalt een ploegenpremie, kan deze dan aanspraak maken op deze steunmaatregel?
Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-c4bf7784f5dbe85ee5e355b7 (cited by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-947a7889-0c75-4b3d-8346-cc35af856a2b)

```text
9. Moet het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro zijn?
Neen. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage hoeft niet voor elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro (voor indexering) te zijn. De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een werknemer C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A, B en C een ploeg van minstens 2 personen.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt enkel voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van werknemer C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 5. Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### constructiv-statutes-cao-2016 p-ad198b86d5ec869709fced76 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 34. De bij artikel 33 beoogde bijdragen Article 34. Les cotisations visées à l'article 33
moeten worden gestort binnen de maand die volgt doivent être versées dans le mois qui suit le
op het kwartaal waarvoor ze verschuldigd zijn. trimestre pour lequel elles sont dues.
```

### constructiv-statutes-cao-2016 p-af848962cc9e76066b951561 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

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

### constructiv-statutes-cao-2016 p-8710bd1bcf1b30a33ebc6605 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 36 § 1. Het boekjaar vangt aan op 1 januari Article 36 § 1. L'exercice social prend cours
en wordt afgesloten op 31 december. Ie 1er janvier et se clôture Ie 31 décembre.
```

### constructiv-statutes-cao-2016 p-6a63f2ab013b8268ceac5ef5 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-e5a147b874f611703a4082a7 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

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

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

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

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2017/200915] [2017/200915]
11 AOUT 2017. — Arrêté royal rendant obligatoire la convention 11 AUGUSTUS 2017. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 30 juin 2016, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, relative à la modification 30 juni 2016, gesloten in het Paritair Comité voor het bouwbedrijf,
et la coordination des statuts du ″Fonds de sécurité d’existence des betreffende de wijziging en de coördinatie van de statuten van het
ouvriers de la construction - fbz-fse Constructiv″ dans le cadre de ″Fonds voor bestaanszekerheid van de werklieden uit het bouw-
l’intégration des fonds sectoriels (1) bedrijf - fbz-fse Constructiv″ in het kader van de integratie van de
sectorfondsen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 DECEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 december 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (Overeenkomst geregistreerd op 8 mei 2026 onder het nummer 199672/CO/124)
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-513fbebe137d3401f59a5072 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-ec312325-5286-43a0-9acd-a050c8392c22)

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
Inhoudstafel van 18 december 2026
Numac : 2026202652
2026202652
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-12-18&lg_txt=n&numac_search=2026202652 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 18 december 2026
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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### constructiv-statutes-cao-2016 p-20b82b7effd9930b440e4b17 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
§ 1. De financiering, toekenning en uitbetaling van § 1. Le financement, l'octroi et la liquidation des
de volgende sectorale voordelen: avantages sectoriels suivants:
1° aanvullende werkloosheidsuitkeringen; 1° les allocations complémentaires de chômage;
2° een bijzondere aanvullende vergoeding die 2° une indemnité complémentaire spéciale
wordt toegekend aan de arbeiders die werkloos octroyée aux ouvriers qui ont été mis en
werden gesteld wegens vorst of blijvende chômage pour cause de gel ou de neige
sneeuw; persistante;
3° een vakantiegeld aan sommige invalide 3° un pécule de vacances à certains ouvriers
arbeiders; invalides;
4° een financiële tegemoetkoming in geval van 4° une intervention financière en cas d'accidents
arbeidsongevallen met ernstige of dodelijke de travail graves ou mortels, de maladie
afloop, beroepsziekte en gewone ziekte of een professionnelle et de maladie ordinaire ou
ongeval van gemeen recht; d'accident de droit commun;
5° een promotievergoeding-bouw; 5° une indemnité de promotion à la construction;
6° een aanvullende uitkering aan de bejaarde 6° une indemnité complémentaire aux ouvriers
arbeiders (werkloosheid met bedrijfstoeslag); âgés (chômage avec complément
d'entreprise);
T' een aanvullende sociale uitkering aan de T" Une allocation sociale complémentaire aux
bejaarde arbeiders die inactief blijven; ouvriers âgés restant en inactivité;
8° de compensatie aan sommige werkgevers van 8° la compensation à certains employeurs du
```

### constructiv-statutes-cao-2016 p-40dffca648e5aec42a633ed7 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
het gewaarborgd loon dat verschuldigd is aan salaire garanti da aux ouvriers en cas
de arbeiders in geval van d'incapacité de travail résultant d'une maladie
arbeidsongeschiktheid die het gevolg is van ou d'un accident de droit commun;
ziekte of een ongeval van gemeen recht;
go de weerverletzegels en de getrouwheidszegels; go les timbres-intempéries et les timbres-fidélité;
10° een forfaitaire bezoldiging voor de rustdagen 10° une rémunération forfaitaire pour les jours de
die worden toegekend in uitvoering van de repos octroyés en exécution de la réduction
arbeidsduurvermindering; de la durée du travail;
11° een jaarlijkse pensioenrente en voordelen voor 11° une rente annuelle de pension et d'avantages
de weduwen in het kader van de pour les veuves dans le cadre du régime
overgangsregeling inzake pensioen ten transitoire en matière de pension en faveur
voordele van de arbeiders van de bouwsector; des ouvriers de la construction;
12° een sociaal voordeel aan de arbeiders 12° un avantage social aux ouvriers affiliés à l'une
aangesloten bij één van de in het Paritair des organisations syndicales représentées au
Comité voor het bouwbedrijf vertegenwoordigde sein de la Commission paritaire de la
werknemersorganisaties; construction;
13° een medisch plan ten voordele van de actieve 13° un plan médical en faveur des ouvriers actifs
arbeiders van de bouwsector; de la construction;
14° een hospitalisatieverzekering ten voordele van: 14° une assurance hospitalisation en faveur:
a) de gezinsleden van de actieve arbeiders in a) des membres de la famille des travailleurs
```

### constructiv-statutes-cao-2016 p-0476b09bcd8887ddf5b60c39 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb, lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
de bouwsector; actifs du secteur de la construction;
b) de arbeiders van de bouwsector die een b) des ouvriers du secteur de la construction
stelsel van werkloosheid met bedrijfstoeslag qui bénéficient d'un régime de chômage
of een pensioen genieten en hun avec complément d'entreprise ou d'une
gezinsleden. pension et des membres de leur famille.
15° de financiële voordelen aan werkgevers en 15° les avantages financiers octroyés aux
arbeiders in het kader van vorming, opleiding, employeurs et aux ouvriers dans le cadre de
aanpassing, bij- en omscholing. la formation, l'adaptation, la spécialisation et
le recyclage.
Constructiv_statuten_30.06.2016 Constructiv _ statuts _ 30.06.2016 7/23
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### pc124-stamps-cao-binding-2014-04-28 p-1a00101c8c722b916027fc0e (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 8. De bijdragen die niet werden betaald binnen de door artikel 7 vastgestelde termijn geven aanleiding tot de betaling door de werkgever van een bijdrageverhoging met 10 pct. van het verschuldigde bedrag en een verwijlintrest waarvan het percentage overeenstemt met wat is bepaald voor de sociale zekerheidsbijdragen in toepassing van de wet van 27 juni 1969 houdende herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. De verwijlintrest is verschuldigd vanaf het verstrijken van de door artikel 7 vastgestelde termijn, tot op de dag waarop de bijdragen werden betaald.
De bijdrageverhogingen en de verwijlintresten worden door het in artikel 6 bedoelde inningsorganisme geïnd voor rekening van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf".
```

### pc124-stamps-cao-binding-2014-04-28 p-962d5137c3ab114fce2480c5 (cited by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 9. De erkende sociale secretariaten van werkgevers beschikken over een termijn van 20 werkdagen vanaf het verstrijken van de in artikel 7, bedoelde termijn om aan het in artikel 6 bedoelde inningsorganisme de bijdragen te laten geworden die zij binnen de termijn van hun aangeslotenen hebben bekomen.
HOOFDSTUK IV. - Administratieve bepalingen
```

### pc124-stamps-cao-binding-2014-04-28 p-cea96cc76c8a7e296a9d3b4d (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 10. Het in artikel 6 bedoelde inningsorganisme is belast met het vervaardigen van de documenten met de zegels die aan de arbeiders toekomen en waarvoor hun werkgever de bijdragen heeft gestort die hij in toepassing van hoofdstuk II van deze overeenkomst verschuldigd is voor alle kwartalen van het betrokken dienstjaar. Het maakt een document op per werkgever waarbij de arbeider in dienst geweest is in de loop van het betrokken dienstjaar. Voor ieder dienstjaar wordt een andere kleur gebruikt op het document.
De zegels vertegenwoordigen, conform de artikelen 2 en 3, 9 pct. van de bezoldiging voor de toekenning van getrouwheidszegels en 2 pct. van de bezoldiging voor de toekenning van weerverletzegels.
Het voormelde inningsorganisme is tevens belast met het opmaken van een document bestemd voor de werkgever dat een overzicht bevat van de uitgegeven zegels voor de arbeiders die bij hem in dienst waren tijdens het dienstjaar.
```

### pc124-stamps-cao-binding-2014-04-28 p-f711a89b271cdc6bee447887 (context by lk-45a68c5e-4e1d-496e-8dfa-7b1d806a03eb)

```text
Art. 7. De in de artikelen 2 en 3 bedoelde bijdragen moeten driemaandelijks en uiterlijk op de laatste dag van de maand die volgt op het kwartaal worden gestort bij het in artikel 6 bedoelde inningsorganisme.
De betaling van de bijdragen mag uitsluitend geschieden via storting of overschrijving op het credit van de financiële rekening van het inningsorganisme, waarbij gebruik moet worden gemaakt van het overschrijvingsformulier dat het inningsorganisme in de loop van de 3e maand van elk kwartaal aan de in artikel 1 bedoelde werkgevers toestuurt. De datum van inschrijving op de rekening van het inningsorganisme geldt als betalingsdatum.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8d20b50cacc897b59edaa19f (cited by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
14. Mag voor de bepaling van de één derde-norm zowel rekening gehouden worden met de arbeidstijd waarin de werknemer in ploegenarbeid werken in onroerende staat heeft verricht op locatie, als met de arbeidstijd waarin de werknemer in ploegen- en nachtarbeid werd tewerkgesteld overeenkomstig de 'klassieke' definitie van onderneming waar ploegen- of nachtarbeid wordt verricht of in een volcontinu arbeidssysteem werd tewerkgesteld?
Neen.
Indien de werkgever aanspraak wenst te maken op de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- of nachtarbeid of op de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem, dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegen- of nachtarbeid ('klassieke' vrijstelling) zijn tewerkgesteld, of in een volcontinu arbeidssysteem ('verhoogde' vrijstelling).
Indien de werkgever aanspraak wenst te maken op de 'specifieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten, dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b1e112499b5cb78b3bdeef2a (cited by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
19. Wat met de bedrijfsvoorheffing die betrekking heeft op premies en toeslagen die zijn onderworpen aan de maandelijkse schalen van de bedrijfsvoorheffing?
Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-be9a75684acc2399f2128642 (cited by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-88603477-78d9-4482-abd9-18294a907d8b, lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
20. Kan deze steunmaatregel gecombineerd worden met andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing?
Deze steunmaatregel kan gecombineerd worden met alle andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing, evenwel rekening houdend met het cumulverbod vermeld in FAQ 15.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d30da88df3cd0277dbb441b3 (cited by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
21. Hoe moet deze vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes in de bedrijfsvoorheffing worden opgesteld.
1ste aangifte
In de eerste aangifte die betrekking heeft op alle werknemers komt in het vak 'belastbare inkomsten' de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen en in het vak 'verschuldigde BV', de ingehouden BV.
2de aangifte
De tweede aangifte heeft betrekking op de werknemers waarvoor de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid voor werken in onroerende staat gevraagd wordt.
In het vak 'belastbare inkomsten' komen de belastbare bezoldigingen die in aanmerking komen voor deze steunmaatregel en die betrekking hebben op de werknemers die ploegenarbeid voor werken in onroerende staat verrichten.
In het vak 'verschuldigde BV' komt een negatief bedrag, gelijk aan 3 % van al de belastbare bezoldigingen van de werknemers die in aanmerking komen voor deze steunmaatregel (8).
(8) Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 % (zie FAQ 17).
De te gebruiken code in het vak 'aard inkomen' is 57.
```

### labour-charges-reduction-act-2022-03-28 p-8ee59ea2849ecd2a10535bf0 (context by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac; excerpt; retrieve the complete passage with source.passages)

```text
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die wordt toegekend naar aanleiding van de nachtarbeid en die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen. Een premie die vanaf 1 april 2024 wordt betaald of toegekend, kan bovendien voor de toepassing van deze paragraaf enkel als nachtpremie worden aangemerkt indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.";
3° in paragraaf 3, tweede lid, worden de woorden "en zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak" vervangen door de woorden ", zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen";
4° paragraaf 3 wordt aangevuld met een lid, luidende:
"Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.";
5° paragraaf 4, zesde lid, wordt vervangen als volgt:
"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.";
6° paragraaf 4 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wor
[... 1279 more characters]
```

### labour-charges-reduction-act-2022-03-28 p-672fc47719ba69b5ba8196ff (cited by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
9° paragraaf 5 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.".
```

### labour-charges-reduction-act-2022-03-28 p-2f063f58156e46bcdaf8b45b (cited by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 11. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022.
Afdeling 4. - Wijzigingen aan de overige vrijstellingsstelsels van doorstorting
```

### labour-charges-reduction-act-2022-03-28 p-5125036e2e6fad014319bce3 (context by lk-703937d2-a775-46f2-aa61-334dafdd7dab, lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 12. Artikel 2753, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"De in dit artikel bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is, wordt ingehouden.".
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b48bf6f85b557ca01570ac17 (cited by lk-88603477-78d9-4482-abd9-18294a907d8b, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
22. Welke bewijsstukken moet de werkgever of het uitzendkantoor kunnen voorleggen?
De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan. De werkgever of het uitzendkantoor moet het bewijs kunnen leveren van de feitelijke elementen die aanleiding geven voor de vrijstelling. Registratie op de werven is daarbij een mogelijk bewijsmiddel.
De werkgever en het uitzendkantoor kunnen ook een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit en de periode van het jaar gedurende dewelke die werknemer ploegenarbeid heeft verricht. De administratie kan steeds de juistheid van de gegevens vermeld in dit document nagaan en daartoe de nodige bewijsstukken opvragen en onderzoeken.
```

### itc-royal-decree-art-95-2-income-2027 p-ed9f06387940ebb2ca22f7fd (cited by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
Art. 952, §1, eerste lid, en §1, tweede lid, en §3/1 (toevoeging), en §3bis, enig lid, inleidende zin, en §3bis, enig lid, b) en §3bis, enig lid, c), treedt in werking op 01.01.2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend(art. 1, a), b), c), d), e) en f) en art. 2, KB 20.11.2026 - B.S. 01.12.2026; Numac : 2026008789)
```

### itc-royal-decree-art-95-2-income-2027 p-f93b8491d5cb2174a6e1be9c (cited by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden vier afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de paragrafen 2, 3, 3/1 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5°
a) de in artikel 2755, § 1 of § 1/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;
b) de in artikel 2755, § 2, van hetzelfde Wetboek, beoogde ondernemingen waarin nachtarbeid wordt verricht;
c) de in artikel 2755, § 3 of § 3/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;
d) de in artikel 2755, § 4, van hetzelfde Wetboek, beoogde ondernemingen waarin wordt gewerkt onder het regime van systeemvaart;
e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht;";
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
```

### itc-royal-decree-art-95-2-income-2027 p-9fd48b4cf2b22094bd37c3f8 (context by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
7° de werkgevers omschreven in artikel 2757, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen;
8° de in artikel 2758, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2758, § 1, negende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2758, § 1, achtste lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° de in artikel 2759, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2759, § 1, tiende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2759, § 1, negende lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° /1 de in artikel 2759/1 van hetzelfde Wetboek beoogde werkgevers die getroffen werden door de in artikel 957 bedoelde natuurramp;
10° de werkgevers beoogd in artikel 27510, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen;
11° de werkgevers beoogd in artikel 27511 van hetzelfde Wetboek, die compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid betalen of toekennen;
12° de werkgevers beoogd in artikel 27512, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen.
13° de werkgevers beoogd in artikel 27513, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan gelegenheidsarbeiders.
```

### itc-royal-decree-art-95-2-income-2027 p-1c7be6c8c7e228d5c82032b9 (cited by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
6° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 27512, § 4, van hetzelfde Wetboek;
7° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: het aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken aangifteperiode voor het eerst bezoldigingen worden betaald of toegekend;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
```

### itc-royal-decree-art-95-2-income-2027 p-0e777326a0300cb9dd479221 (cited by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 22,8 % van de van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 1, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 1, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/1 voor de in § 1, derde lid, 5°, b), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 25 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek vastgestelde belastbare bezoldigingen van de in artikel 2755, § 3, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/3 voor de in § 1, derde lid, 5°, d), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
```

### itc-royal-decree-art-95-2-income-2027 p-1a6940b9484865d0605f22d2 (cited by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 75 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
13° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: een negatief bedrag gelijk aan 11,75 % van het totaal van de in artikel 27512, § 4, van hetzelfde Wetboek, bedoelde bezoldigingen van alle in artikel 27512, § 2, van hetzelfde Wetboek, bedoelde werknemers.
14° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: een negatief bedrag gelijk aan het aantal in het vak "belastbare inkomsten" vermelde uren vermenigvuldigd met het overeenkomstig artikel 27513, § 5, van het Wetboek van de inkomstenbelastingen 1992 geïndexeerde bedrag van 1,30 euro per uur, desgevallend beperkt tot de beschikbare bedrijfsvoorheffing.
§ 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort. Deze aangifte moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten":
1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;
2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;
3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;
b) in het vak "belastbare inkomsten" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak “verschuldigde bedrijfsvoorheffing” van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;
c) in het vak "verschuldigde bedrijfsvoorheffing" een positief bedrag gelijk aan het bedrag dat in het vak "belastbare inkomsten" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor.
```

### itc-royal-decree-art-95-2-income-2027 p-ce01a72912f7ca22d0a9d84b (context by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
§ 3bis. De vierde aangifte in de bedrijfsvoorheffing van de in § 1, tweede lid, beoogde werkgevers heeft uitsluitend betrekking op het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat onmiddellijk wordt besteed aan de financiering van de Sociale Maribelfondsen, en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard van de inkomsten": code 47;
b) in het vak "belastbare inkomsten": het deel van de in § 3, c, 9°, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing dat uitsluitend betrekking heeft op de werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor;
c) in het vak "verschuldigde bedrijfsvoorheffing": een positief bedrag dat gelijk is aan drie vierden van de in b vermelde vrijstelling van doorstorting van de bedrijfsvoorheffing, gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor.
```

### itc-royal-decree-art-95-2-historical p-32066e4eb1ef9733b390d30f (context by lk-88603477-78d9-4482-abd9-18294a907d8b, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-e79243d24847a147c2edd324 (cited by lk-88603477-78d9-4482-abd9-18294a907d8b, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Art. 952,§ 1, derde lid, 5°, en §3, eerste lid, c), 7°, en §3, eerste lid, c), 7°/1, 7°/2, 7°/3 en 7°/4, is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen (art. 1 en 4, 1ste lid, KB 19.05.2022 - B.S. 30.05.2022; Numac : 2022020919)
```

### itc-royal-decree-art-95-2-historical p-97ee3b20d507fdb3b1c1fca5 (context by lk-88603477-78d9-4482-abd9-18294a907d8b, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g ) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5°
a) de in artikel 2755, § 1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;
b) de in artikel 2755, § 2, van hetzelfde Wetboek, beoogde ondernemingen waarin nachtarbeid wordt verricht;
c) de in artikel 2755, § 3, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;
d) de in artikel 2755, § 4, van hetzelfde Wetboek, beoogde ondernemingen waarin wordt gewerkt onder het regime van systeemvaart;
e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht;";
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (context by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
Bijlage IIIbis, 44, 45, 51 (opgeheven), 52 (opgeheven), 55, 58 (opgeheven), 59 (opgeheven), 76 (ingetrokken), 78 (toevoeging), 82, 83 en de bijzondere regels, treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad (05.08.2026) en is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend (art. 3 en 5, KB 22.07.2026 - B.S. 05.08.2026; Numac: 2026005926)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (cited by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
(...)
(...)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
(...)
(...)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-3c3723f0d83080f73482911a (context by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-32b36fa593396f42b8bf341e (cited by lk-88603477-78d9-4482-abd9-18294a907d8b, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
23. Vanaf wanneer kan deze steunmaatregel worden toegepast?
Deze nieuwe steunmaatregel is van toepassing op de bezoldigingen betaald of toegekend vanaf 01.01.2018.
Interne ref.: 713.455/3
```

### itc-royal-decree-art-95-2-income-2027 p-04874a40738880a6503735a0 (context by lk-88603477-78d9-4482-abd9-18294a907d8b)

```text
§ 2. De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "belastbare inkomsten": de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
b) in het vak "verschuldigde bedrijfsvoorheffing": de ingehouden bedrijfsvoorheffing.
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

### constructiv-statutes-cao-2016 p-ffd5b64ded0b67d5c52ca873 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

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

### constructiv-statutes-cao-2016 p-4b23c9f0177075da41d696ab (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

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

### constructiv-statutes-cao-2016 p-5294988411f1501e59beb78a (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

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

### constructiv-statutes-cao-2016 p-cb8c96eaf2c2fdf5a73fa4d2 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 29. Het bedrag van de bijdragen die de bij Article 29. Le montant des cotisations dues à
```

### constructiv-statutes-cao-2016 p-fd789a0d37a62ef7fddcb624 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 27 beoogde werkgevers aan Constructiv Constructiv par les employeurs visés à l'article 14,
verschuldigd zijn, wordt vastgesteld bij een bij est fixé par convention collective de travail, rendue
koninklijk besluit algemeen verbindend verklaarde obligatoire par arrêté royal.
collectieve arbeidsovereenkomsten. II s'agit du montant:
Het gaat om het bedrag van:
iade bijdrage ter financiering van de bij artikel 4 § iOdes cotisations servant au financement des
t, 9 bedoelde voordelen;
0
avantages visés à l'article 4 § t, 9 0
;
2 de bijdragen ter financiering van het bij artikel 4
0
2 des cotisations servant au financement de
0
§ t, 8 bedoelde voordeel;
0
l'avantage visé à l'article 4 § t, 8 0
;
3 de bijdrage ter financiering van het bij artikel 4 §
0
```

### constructiv-statutes-cao-2016 p-2a871ff6d1e2bc50489419c8 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
3 des cotisations servant au financement de
0
i, 10 bedoelde voordeel;
0
l'avantage visé à l'article 4 § 'l, 10 0
;
4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de
0
t, 15 bedoelde voordelen;
0
l'intervention visée à l'article 4 § t, 15 0
;
50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des
3, 3 bedoelde tegemoetkoming;
0
avantages visés à l'article 4 § 3, 3 0
;
6 de forfaitaire bijdrage ter financiering van de
0
6 de la cotisation forfaitaire servant au
```

### constructiv-statutes-cao-2016 p-a87b4e59f736235def3aa39f (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
0
andere bij artikel 4 § i, § 2 en § 3 bedoelde financement des autres avantages et
voordelen en tegemoetkomingen. interventions visés à l'article 4 § t, § 2 en § 3.
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-bd6e71ea3892b096e1166bd2 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 20/05/2026
' Regist.-Enregistr.: 11/06/2026
N°: 200169/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 7 mei 2026 du 7 mai 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedragvan de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstukl -Toepassingsgebied Chapitre 1er-Champ d'application
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-47fd283ef72a6d1286e832cb (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième
bijdrage voor het 3e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-e6e090a2fe34a6d408c84186 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 -1
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-18c4f2daec81123e2e6acfac (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-61ed627d52f6cd5d0651970d (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le
kracht te zijn op 30 september 2026. 30 septembre 2026.
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 - 2
```

### constructiv-statutes-cao-2016 p-684397030b681d19795b0ccb (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
vakantiegeld van de arbeiders, conform de wetten conformément aux lois relatives aux vacances
in verband met de jaarlijkse vakantie van de annuelles des travailleurs salariés.
loontrekkenden.
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-d40e8a15300180b0b00efc1b (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
N°: 200905/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 2 juli 2026 du 2 juillet 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedrag van de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-a356c9a92c141a3ac4a71af0 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 4ième
bijdrage voor het 4e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-9ff6ca824a03ef8812c10586 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 -1
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-10a9a851e82505ae44d8c3c3 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-6068a94df33a27ffa5b1bbd4 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire
van kracht te zijn op 31 december 2026. Le 31 décembre 2026.
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 - 2
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-38a56466fc65fbb00296653d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
van 2018. trimestres de 2018.
Hoofdstuk 2 - Wijziging basiscao forfait Chapitre 2 - Modification de la CGT de
van 3 juni 2004 base du forfait du 3 juin 2004
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-0233d0f860b963e638b68827 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Artikel 3, 2e lid, van de voormelde cao Article 2. L'article 3, alinéa 2 de la CCT du 3 juin
van 3 juni 2004 wordt vervangen door de volgende 2004 précitée, est remplacé par la disposition
bepaling: suivante:
"In afwijking echter op de bepalingen van het "Toutefois, par dérogation aux dispositions de
Forfaitaire bijdrage Constructiv- CAO -12/10/2017 - CCT - Cotisation forfaitaire Constructiv-1
voormelde artikel 2, 2° van het KB van 16 mei l'article 2, 2° de l'AR du 16 mai 2003 précité, les
2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des
bijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation
prestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:
Voor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement
dagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule
in de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,
prestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés
dagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans
DmfA, met inbegrip van de dagen gedekt door la DmfA, y compris les jours couverts par une
een verbrekingsvergoeding, maar met indemnité de rupture, mais à l'exception des
uitzondering van de dagen die in jours déclarés, conformément à la codification
overeenstemming met de codificatie van de des données de temps de travail, sous les
arbeidstijdgegevens worden aangegeven codes 10 \
(rémunération garantie 2e semaine
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-997f6c83a77691569a1ea9dd (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
onder de codes 10 (gewaarborgd loon 2e week et autres), 11 (incapacité de travail avec
e.a.), 11 (arbeidsongeschiktheid met aanvul- complément ou avance conformément à la
ling of voorschot overeenkomstig de CAO CCT 12bis/13bis), 50 (maladie), 51 (protection
. 12bis/13bis), 50 (ziekte), 51 (moederschaps- de la maternité), 53 (congé prophylactique), 60
bescherming), 5.3 (profylactisch verlof), 60 (accident du travail) et 61 (maladie
(arbeidsongeval) en 61 (beroepsziekte); professionnelle);
Voor de tewerkstellingen die in dagen en uren Pour les occupations qui sont déclarées en
worden aangegeven, wordt de factor 'Z' in de jours et en heures, le facteur 'Z' de la formule
formule voor de berekening van de pour le calcul de la fraction des prestations IJ,
prestatiebreuk IJ verhoogd met alle andere est augmenté de toutes les autres heures
uren aangegeven als prestatiegegeven in de déclarées comme données relatives aux
DmfA, met inbegrip van de uren gedekt door prestations dans la DmfA, y compris les
een verbrekingsvergoeding, maar met heures couvertes par une indemnité de
uitzondering van de uren die in rupture, mais à l'exception des heures
overeenstemming met de codificatie van de déclarées, conformément à la codification des
arbeidstijdgegevens worden aangegeven données de temps de travail, sous les codes
onder de codes 10 (gewaarborgd loon 2e week 10 (rémunération garantie 2e semaine et
e.a.), 11 (arbeidsongeschiktheid met aanvul- autres), 11 (incapacité de travail avec
ling of voorschot overeenkomstig de CAO complément ou avance conformément à la
12bis/13bis), 50 (ziekte), 51 (moederschaps- CCT 12bis/13bis), 50 (maladie), 51 (protection
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-605b714affdd3ccb5f8e105a (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-372f921645dd7555416b39d1 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du
hoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une
onbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'"
2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis
als de cao die ze wijzigt. identiques à la CCT qu'elle modifie.
De bepalingen van hoofdstuk 3 treden in werking Les dispositions du chapitre 3 entrent en vigueur le
op 1 januari 2018 en houden op van kracht te zijn t" janvier 2018 et expirent le 31 décembre 2018.
op 31 december 2018.
Forfaitaire bijdrage Constructiv - CAO -12/10/2017 - CCT - Cotisation forfaitaire Constructiv- 3
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-4b9072ab2add3a4118dd8be5 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-3888a896ddacec7966480d4b (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail
lage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la
ber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″
zekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.
van het kwartaalbedrag van die forfaitaire bijdrage.
BELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-6387241a269c4787a409ddcc (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 27 juni 2018. Donné à Bruxelles, le 27 juin 2018.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 12 oktober 2017 Convention collective de travail du 12 octobre 2017
Vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- Fixation de la cotisation forfaitaire due au ″Fonds de sécurité d’exis-
zekerheid van de werklieden uit het bouwbedrijf″ en vaststelling van tence des ouvriers de la construction″ et fixation du montant
het kwartaalbedrag van die forfaitaire bijdrage (Overeenkomst trimestriel de cette cotisation forfaitaire (Convention enregistrée le
geregistreerd op 24 november 2017 onder het nummer 24 novembre 2017 sous le numéro 142822/CO/124)
142822/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
er
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-32c278e0d843876193942920 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
5. Wat is de berekeningsgrondslag van de gedeeltelijke vrijstelling van doorstorting van de bedrijfsvoorheffing?
De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:
- premies, andere dan de ploegenpremie;
- het vakantiegeld;
- de eindejaarspremie en
- achterstallige bezoldigingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-909115e5d634a1c6f3e64552 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
6. Hoeveel bedraagt het vrijstellingspercentage?
Het percentage aan vrijstelling van doorstorting van bedrijfsvoorheffing bedraagt:
a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;
b. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;
c. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-fb6c49377876ce144a0ee430 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
18. Wat wordt er verstaan onder belastbare bezoldigingen voor de toepassing van deze steunmaatregel?
Hieronder wordt verstaan de wedden en lonen van de werknemers evenals de voordelen van alle aard die zij hebben verkregen uit hoofde of naar aanleiding van het uitoefenen van de beroepswerkzaamheid, met uitsluiting van:
- alle premies (met uitzondering van de ploegenpremie) en toeslagen, ongeacht of deze premies en toeslagen onderworpen zijn aan de maandelijkse schalen van de bedrijfsvoorheffing dan wel aan de exceptionele bedrijfsvoorheffing
- het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen
- de vergoedingen verkregen uit hoofde of naar aanleiding van het stopzetten van de arbeid of het beëindigen van een arbeidsovereenkomst
- vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
```

### income-tax-code-art-275-5-income-2027 p-260e749426cb893288df202a (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-42491392f68060728172f5e4 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745; excerpt; retrieve the complete passage with source.passages)

```text
[... 5186 characters before]
ij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-05c5ecaf689b1bf8e6a66cf4 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### programme-act-2026-05-30-justel p-ec7e0263051baca8ca966a03 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 23. Artikel 2754, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en gewijzigd bij de wet van 11 februari 2019, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het vijfde lid van dit artikel niet in de Schatkist moet worden gestort en door de werkgever wordt doorgestort aan het "Zeevissersfonds", wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026-05-30-justel p-61cab2bfb3cd91c7c6803678 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 24. In artikel 2755 van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
2° paragraaf 2 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
3° paragraaf 3 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
4° paragraaf 4 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
5° paragraaf 5 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026-05-30-justel p-bcc2247ea4d832d23a7bdd4f (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 25. Artikel 2756 van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007, en laatstelijk gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste of tweede lid, niet in de Schatkist moet worden gestort, evenals het bedrag dat overeenkomstig het tweede lid moet worden besteed, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctie-factor.".
```

### programme-act-2026-05-30-justel p-ae224c4bc5a63caee9ecc33c (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 32. Artikel 27512, § 5, van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026-05-30-justel p-843a38c2327581ca293e6e1b (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026-05-30-justel p-a7b9aaff7925d29e36e66bf8 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-56f5abbc0c28dcfad95d814a (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 14 maart 2021, worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, derde lid, wordt de bepaling onder 5° vervangen als volgt:
"5° a) de in artikel 2755, § 1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;
b) de in artikel 2755, § 2, van hetzelfde Wetboek, beoogde ondernemingen waarin nachtarbeid wordt verricht;
c) de in artikel 2755, § 3, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;
d) de in artikel 2755, § 4, van hetzelfde Wetboek, beoogde ondernemingen waarin wordt gewerkt onder het regime van systeemvaart;
e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht;";
b) in paragraaf 3, eerste lid, c), wordt de bepaling onder 7° vervangen als volgt:
"7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 pct. van de van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 1, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 1, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;";
c) in paragraaf 3, eerste lid, c), worden de bepalingen onder 7° /1, 7° /2, 7° /3 en 7° /4 ingevoegd, luidende:
"7° /1 voor de in § 1, derde lid, 5°, b), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 pct. van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 25 pct. van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek vastgestelde belastbare bezoldigingen van de in artikel 2755, § 3, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /3 voor de in § 1, derde lid, 5°, d), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 pct. van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-628353f8ba105fb9284908e4 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 18 pct., van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;".
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-ccaa87d9d511f805df33574e (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 2. In bijlage IIIbis, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 17 december 2021, worden de volgende wijzigingen aangebracht:
a) de code "06 ploegenpremies en nachtpremies (art. 2755, WIB 92)" wordt opgeheven;
b) de code "53 ploegenpremies en nachtpremies (art. 2755, § 3, WIB 92) wordt vervangen door de code "53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)";
c) de code "57 ploegenpremies werken in onroerende staat (art. 2755, § 5, WIB 92)" wordt vervangen door de code "57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)";
d) de code "63 ploegenpremies systeemvaart (art. 2755, § 4, WIB 92)" wordt vervangen door de code "63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)";
e) tussen de code "64 opleiding van werknemers (art. 27512, § 1, WIB 92)" en de code "80 steunzone (Art. 2758, § 1, vijfde lid, WIB 92)", worden de codes 74 en 75 ingevoegd, luidende:
"74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)";
f) de code "80 steunzone (Art. 2758, § 1, vijfde lid, WIB 92)" wordt vervangen door de code "80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)";
g) de code "90 steunzone (Art. 2759, § 1, vijfde lid, WIB 92)" wordt vervangen door de code "90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)".
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-b9ddc3f78ce1c643153cad80 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
e) het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
f) in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.";
k) in het punt VIII, derde lid, wordt de bepaling onder a) opgeheven;
l) het punt IX, eerste lid, wordt aangevuld met een streepje, luidende:
"- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.".
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-55f322ab5f93bc0494595b75 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 4. De artikelen 1, 2, b) tot d) en f) tot g) en 3, b) tot l) van dit koninklijk besluit zijn van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-1e5ecad694676ac0b849ae3d (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Artikel 2, a) en e) van dit koninklijk besluit zijn van toepassing op de vanaf 1 juli 2022 betaalde of toegekende bezoldigingen.
```

### programme-act-2026-05-30-justel p-d84001388ad2d9bd15290314 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### programme-act-2026-05-30-justel p-6e7ef91816540a1536bef8d5 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026-05-30-justel p-7629edeb2b331e62b24af4f8 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-b93ab71aa7298a26c7401d53 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Tekst
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-6fe2a00225364278eca4cabd (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Artikel 1. In artikel 952 van het KB/WIB 92, laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, worden de volgende wijzigingen aangebracht:
a) in paragraaf 3, eerste lid, c, 7°, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
b) in paragraaf 3, eerste lid, c, 7° /1, eerste streepje worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
c) in paragraaf 3, eerste lid, c, 7° /2, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
d) in paragraaf 3, eerste lid, c, 7° /3, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
e) in paragraaf 3, eerste lid, c, 7° /4, eerste streepje, worden de woorden "met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen" vervangen door de woorden "met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-891e7b192044f67c52e647e4 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 2. In hoofdstuk 2, afdeling 2bis van het KB/WIB 92, wordt een artikel 954/2 ingevoegd, luidende:
"Art. 954/2. Een onderneming die erkend is voor uitzendarbeid, die één of meerdere uitzendkrachten ter beschikking stelt van een in artikel 2755, § 1, of een in artikel 2755, § 1/1, van het Wetboek van de inkomstenbelastingen 1992, bedoelde onderneming die deze uitzendkrachten tewerkstelt in een systeem van ploegenarbeid of in een volcontinu arbeidssysteem, van een in artikel 2755, § 2, van hetzelfde Wetboek, bedoelde onderneming die deze uitzendkrachten tewerkstelt in een systeem van nachtarbeid, van een in artikel 2755, § 4, van hetzelfde Wetboek, bedoelde onderneming die deze uitzendkrachten tewerkstelt onder het regime van systeemvaart, of van een in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde onderneming die deze uitzendkrachten in ploegverband werken in onroerende staat laat verrichten op locatie, toont voor de prestatie, die door deze uitzendkrachten wordt geleverd, aan dat zij het akkoord hebben verkregen van deze onderneming die de uitzendkrachten tewerkstelt om de in artikel 2755 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing toe te passen wanneer aan de in dit artikel bedoelde voorwaarden wordt voldaan.
De in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid en de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten, waarin het procedureel kader wordt vastgelegd dat voorziet op welke wijze de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast en op welke wijze het bewijs wordt geleverd dat aan alle toepassingsvoorwaarden van deze vrijstelling wordt voldaan. Deze overeenkomst omvat ten minste de volgende bepalingen:
- er wordt overeengekomen dat de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt waaruit ondubbelzinnig de vaststelling van deze onderneming blijkt dat de uitzendkracht voor die prestaties daadwerkelijk respectievelijk werd tewerkgesteld ofwel in een systeem van ploegenarbeid, ofwel in een systeem van volcontinu ploegenarbeid, ofwel in een systeem van nachtarbeid, ofwel onder het regime van systeemvaart ofwel in ploegverband werken in onroerende staat heeft verricht op locatie, zoals bedoeld in het eerste lid, en waarin wordt bevestigd dat deze onderneming in de mogelijkheid is om het bewijs te leveren dat aan de toepassingsvoorwaarden daarvan is voldaan;
- er wordt overeengekomen dat wanneer de uitzendkracht werd tewerkgesteld in een systeem van ploegenarbeid bedoeld in artikel 2755, § 1/1, van hetzelfde Wetboek of in een systeem van volcontinu ploegenarbeid bedoeld in artikel 2755, § 3/1 van hetzelfde Wetboek, de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover in de in het eerste streepje bedoelde verklaring ook het percentage is opgenomen van de in de artikel 2755, § 1/1, vierde lid, 3), van hetzelfde Wetboek bedoelde afwijking op de omvang van het werk dat voor de onderneming die de uitzendkracht tewerkstelt van toepassing is voor de maand waarin de prestaties door de uitzendkracht werden geleverd;
- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;
- er wordt overeengekomen dat de medewerking wordt gegarandeerd door de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor het leveren van het bewijs, in het bijzonder in het geval dat de fiscale administratie aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid vraagt het bewijs te leveren dat de uitzendkracht daadwerkelijk werd tewerkgesteld zoals bedoeld in het eerste streepje;
- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden door deze laatstgenoemde onderneming in het geval de eerstgenoemde onderneming heeft verklaard dat de uitzendkracht werd tewerkgesteld zoals bedoeld in het eerste streepje, maar het bewijs ervan niet levert.
Indien de administratie vaststelt dat de bepalingen van het in het tweede lid bedoelde procedurele kader die in de tweede lid bedoelde overeenkomst zijn opgenomen, niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-572a05b3e164d7fb6793e897 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 3. In bijlage IIIter, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, worden de volgende wijzigingen aangebracht:
a) het punt V wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje, bedoelde verklaringen ter beschikking van de administratie.";
b) het punt V/1 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.";
c) het punt V/2 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.";
d) het punt V/3 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-3058c4c742a1c9db7fdc8eda (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 4. Artikel 1 is van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
De overige artikelen van dit koninklijk besluit zijn van toepassing op de vanaf 1 januari 2025 betaalde of toegekende bezoldigingen.
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-5d888860d67a6632312d46d2 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-art-95-2-income-2026 p-0657d7cfdcfc0b5e880833df (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
6° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 27512, § 4, van hetzelfde Wetboek;
7° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: het aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken aangifteperiode voor het eerst bezoldigingen worden betaald of toegekend;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
```

### itc-royal-decree-art-95-2-income-2026 p-e39b278de038908f1da27f48 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 22,8 % van de van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 1, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 1, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/1 voor de in § 1, derde lid, 5°, b), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 25 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek vastgestelde belastbare bezoldigingen van de in artikel 2755, § 3, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/3 voor de in § 1, derde lid, 5°, d), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
```

### itc-royal-decree-art-95-2-income-2026 p-b76d7228b827c0f68b12b85e (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 75 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
13° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: een negatief bedrag gelijk aan 11,75 % van het totaal van de in artikel 27512, § 4, van hetzelfde Wetboek, bedoelde bezoldigingen van alle in artikel 27512, § 2, van hetzelfde Wetboek, bedoelde werknemers.
14° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: een negatief bedrag gelijk aan het aantal in het vak "belastbare inkomsten" vermelde uren vermenigvuldigd met het overeenkomstig artikel 27513, § 5, van het Wetboek van de inkomstenbelastingen 1992 geïndexeerde bedrag van 1,30 euro per uur, desgevallend beperkt tot de beschikbare bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-historical p-157ff5b71537d1cbf0310091 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
```

### itc-royal-decree-art-95-2-historical p-b832327fcc19f06f342dfb7a (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, bedoelde schuldenaars: een negatief bedrag gelijk aan 22,8 % of, voor de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde ondernemingen, aan 25 % of, voor de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde ondernemingen, aan 18 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen, ploegenpremies of systeemvaartpremies inbegrepen, maar met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
```

### itc-royal-decree-art-95-2-historical p-0fbe1d2f2e62ce3b7003b6db (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 3bis. De derde aangifte in de bedrijfsvoorheffing van de in § 1, tweede lid, beoogde werkgevers heeft uitsluitend betrekking op het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat onmiddellijk wordt besteed aan de financiering van de Sociale Maribelfondsen, en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard van de inkomsten": code 47;
b) in het vak "belastbare inkomsten": het deel van de in § 3, c, 9°, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing dat uitsluitend betrekking heeft op de werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector;
c) in het vak "verschuldigde bedrijfsvoorheffing": een positief bedrag dat gelijk is aan drie vierden van de in b vermelde vrijstelling van doorstorting van de bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-historical p-0fdb971d27b7e1b064703ba3 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-8026ba4a707abb367d291712 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 952, § 3, c, 7°, is van toepassing vanaf 01.01.2020 op de bezoldigingen die vanaf diezelfde datum worden betaald of toegekend (art. 12, e, en 19, 10de lid, KB 20.12.2020 - B.S. 29.12.2020 - Numac: 2020044549)
```

### itc-royal-decree-art-95-2-historical p-27c9452db953d196f636b77a (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g ) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5° de ondernemingen beoogd in artikel 2755 van hetzelfde Wetboek, waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie of een systeemvaartpremie betalen of toekennen.
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
7° de werkgevers omschreven in artikel 2757, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen;
8° de in artikel 2758, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2758, § 1, negende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2758, § 1, achtste lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° de in artikel 2759, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2759, § 1, tiende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2759, § 1, negende lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
10° de werkgevers beoogd in artikel 27510, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen;
11° de werkgevers beoogd in artikel 27511 van hetzelfde Wetboek, die compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid betalen of toekennen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d0fe7b2ba960b90ab893cc41 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Artikel 2755, WIB 92
```

### tax-financial-provisions-act-2022-11-20 p-c1a37b2a7564d7994f7fa4e6 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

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
Dossiernummer : 2022112001
Naar boven
Naar boven
```

### tax-financial-provisions-act-2022-11-20 p-5fc6eecc39d4fc0066e4fe66 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Titel
2022034191
20 NOVEMBER 2022. - Wet houdende diverse fiscale en financiële bepalingen
Bron: Financiën
Publicatie: 30 november 2022
Nummer: 2022034191
bladzijde: 88145
Dossiernummer: 2022-11-20/01
Inwerkingtreding : 10 december 2022
Erratum :Publicatie van 3 maart 2023, nummer 2023040535, bladzijde 27026 beeld van de officiële publicatie
Erratum: Publicatie van 3 maart 2023, nummer 2023030408, bladzijde 19307, Erratum beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2011201824 2018015046 2022031247 2022015061 2022032650 2020021216 2018031445 1865050550 1991003014 1927030201 1994021117 1969070305 2004021170 2015003461 2017013368 1977071850
2 uitvoeringbesluiten
```

### tax-financial-provisions-act-2022-11-20 p-301df47b394214f008612653 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### tax-financial-provisions-act-2022-11-20 p-5faa41b7d15c0bd78de7ff1e (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 49. In artikel 2752, § 4, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden tussen het derde en het vierde lid, twee leden ingevoegd, luidende:
"Voor de vaststelling van de tijd die betrekking heeft op het zeevervoersgedeelte wordt enkel het gedeelte dat betrekking heeft op het vervoer op zee in aanmerking genomen. Het vervoer op rivieren of kanalen wordt niet als zeevervoer aangemerkt. Het vervoer op waterwegen van maritieme aard, wordt evenmin als zeevervoer aangemerkt, behalve indien het deel uitmaakt van een langer traject over zee.
Voor de toepassing van dit artikel moet onder zee, de zee worden begrepen die wordt begrensd door de laagwaterlijn van de kust van België als bedoeld in de wet van 6 oktober 1987 tot bepaling van de breedte van de territoriale zee van België evenals de basislijn van de territoriale zee van elke andere Staat, zoals bedoeld in het Verdrag van de Verenigde Naties inzake het recht van de zee.".
```

### tax-financial-provisions-act-2022-11-20 p-0aa0eaf49c8a3796dbdc04f4 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 50. In artikel 275-5, § 5, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden de volgende wijzigingen aangebracht: (ERR van 05-12-2022, p. 89221)
1° in het eerste lid wordt de inleidende zin vervangen door wat volgt:
"Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:";
2° in het derde lid worden de woorden "3 pct." vervangen door de woorden "18 pct.";
3° in het vierde lid worden de woorden "In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing" vervangen door de woorden "De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt";
4° tussen het vijfde en het zesde lid wordt een lid ingevoegd, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.";
5° het tiende lid wordt opgeheven.
```

### tax-financial-provisions-act-2022-11-20 p-039fb0b7577a7852610495b6 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 51. In artikel 27512 van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020 en gewijzigd bij de wetten van 27 juni 2021 en 21 januari 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, derde lid, worden de woorden "WIB 92" opgeheven;
2° paragraaf 3, tweede lid, wordt aangevuld met de zin "Opleidingen die geheel of gedeeltelijk worden gefinancierd via een door de overheid gesubsidieerd opleidingsverlof, komen niet in aanmerking.";
3° in paragraaf 4, derde lid, worden de woorden "de totale bezoldiging" vervangen door de woorden "de in deze paragraaf bedoelde belastbare bezoldigingen".
```

### labour-charges-reduction-act-2022-03-28 p-3ab6d7866b68153d9d9b566d (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 9. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022.
Afdeling 3. - Wijzigingen betreffende de vrijstelling van doorstorting voor "ploegen en nachtarbeid"
```

### labour-charges-reduction-act-2022-03-28 p-943f579cb25197a054d3a7a0 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac; excerpt; retrieve the complete passage with source.passages)

```text
[... 1667 characters before]
il met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid of nachtarbeid en die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegen- of nachtarbeid gepresteerd uur ten minste 2 pct. doet toenemen. Een premie die vanaf 1 april 2024 wordt betaald of toegekend, kan bovendien voor de toepassing van deze paragraaf enkel als ploegenpremie worden aangemerkt indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbar
[... 1926 characters after]
```

### income-tax-code-art-275-5-income-2021 p-d33a9806f1d14bd50a854294 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 2755, § 1/1 (ingevoegd) en § 3/1 (ingevoegd), is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 01.01.2021 (art. 68 en 70, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
[In het jaar 2026, 2027 en 2028 wordt de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid geëvalueerd waarbij er bijzondere aandacht besteed wordt aan de budgettaire kostprijs van de maatregel en de concurrentiepositie van België ten opzichte van de buurlanden. Het verslag van deze evaluatie wordt door de minister van Financiën overgezonden aan de Kamer van volksvertegenwoordigers (art. 69, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)]
[geïndexeerde bedragen aanslagjaar 2022, B.S. 08.02.2021; Numac: 2021040288​]​​
```

### income-tax-code-art-275-5-income-2021 p-47b07e8685923f89bdbd3373 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac; excerpt; retrieve the complete passage with source.passages)

```text
[... 173 characters before]
r zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen.
Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die qua inhoud hetzelfde werk doen, en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werk
[... 3261 characters after]
```

### income-tax-code-art-275-5-income-2021 p-89bf71bfcc0c77bbf25cbde2 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### circular-2021-c-99-one-third-norm p-eb85e7202888c0ce7a6df8cf (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
9.1. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid
Indien de uitvoering van de arbeidsovereenkomst wordt geschorst, wordt de 'één derde-norm' voor de toepassing van de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid als volgt berekend:
[(het aantal uren van effectieve prestaties in ploegen- of nachtarbeid over de betrokken maand) + (het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en het loon door de werkgever werd doorbetaald en waarop de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegen- of nachtarbeid, over de betrokken maand (12))]
(de arbeidstijd uitgedrukt in aantal uren van de betrokken maand waarbij perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, niet worden meegerekend)
(12) Het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en het loon door de werkgever werd doorbetaald en waarop de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegen- of nachtarbeid, mogen enkel in de teller worden meegeteld als er in de feiten ook effectief sprake is van ploegenarbeid, dan wel nachtarbeid.
```

### circular-2021-c-99-one-third-norm p-38d72679daca25c9a48854c3 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
9.2. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid en werken in onroerende staat
Indien de uitvoering van de arbeidsovereenkomst wordt geschorst, wordt de 'één derde-norm' voor de toepassing van de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid en werken in onroerende staat, als volgt berekend:
[(het aantal uren van effectieve prestaties in ploegenarbeid werken in onroerende staat op locatie verrichten over de betrokken maand) + (het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en het loon door de werkgever werd doorbetaald en waarop de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegenarbeid werken in onroerende staat op locatie zou verrichten, over de betrokken maand (13))]
(de arbeidstijd uitgedrukt in aantal uren van de betrokken maand waarbij perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, niet worden meegerekend)
(13) Het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en het loon door de werkgever werd doorbetaald en waarop de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegenarbeid werken in onroerende staat op locatie zou verrichten, mogen enkel in de teller worden meegeteld als er in de feiten ook effectief sprake is van ploegenarbeid en werken in onroerende staat op locatie.
```

### circular-2021-c-99-one-third-norm p-e43eb37feaca9948fea86ed3 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
9.3. Schorsingen van de uitvoering van de arbeidsovereenkomst
Meer informatie over de schorsingen van de uitvoering van de arbeidsovereenkomst vindt u op de website van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg (https://werk.belgie.be/nl/themas/arbeidsovereenkomsten/schorsing-van-de-arbeidsovereenkomst).
```

### circular-2021-c-99-one-third-norm p-7f7df6a98444426300e937db (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
D. Overige aanpassingen
16. Tenslotte wordt duiding gegeven bij de berekening van de 'één derde-norm' in een aantal specifieke situaties, zoals bv. overuren en ADV-dagen.
```

### circular-2021-c-99-one-third-norm p-44389d98086169c76c7e194c (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
II. Inwerkingtreding
17. Deze FAQ treedt in werking op datum van publicatie in Fisconetplus.
18. FAQ 3 over de berekening van de 'één derde-norm' op uurbasis of op dagbasis, treedt in werking op 01.01.2022.
Deze uitgestelde inwerkingtreding geeft de schuldenaars van de bedrijfsvoorheffing de nodige tijd om hun informaticasystemen aan te passen zodat vanaf 01.01.2022 de berekening van de 'één derde-norm' steeds op uurbasis gebeurt.
Omwille van de beginselen van behoorlijk bestuur en in het bijzonder het vertrouwensbeginsel en het rechtszekerheidsbeginsel, behoudt de schuldenaar van de bedrijfsvoorheffing de keuzemogelijkheid voor de berekening van de 'één derde-norm' (op uurbasis dan wel op dagbasis) op voorwaarde dat hij de 'één derde-norm' op coherente wijze toepast en dit voor de aangiften in de bedrijfsvoorheffing waarin de toepassing van deze steunmaatregel wordt gevraagd, en die worden ingediend voor 01.01.2022.
```

### circular-2021-c-99-one-third-norm p-61e1a0c915575e104e90ca40 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
III. FAQ
```

### circular-2021-c-99-one-third-norm p-2f8317ed8a91c93a96c1a516 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Circulaire 2021/C/99 over de berekening van de 'één derde-norm'
Actualisering van de FAQ over de berekening van de 'één derde-norm' voor de toepassing van de steunmaatregelen 'vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid', 'vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem' en 'vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid en werken in onroerende staat'.
bedrijfsvoorheffing ; vrijstelling van doorstorting van de bedrijfsvoorheffing ; ploegen- en nachtarbeid ; volcontinu arbeidssysteem ; ploegenarbeid en werken in onroerende staat ; berekening van de 'één derde-norm'
FOD Financiën, 16.11.2021
Algemene Administratie van de Fiscaliteit – Personenbelasting
```

### circular-2021-c-99-one-third-norm p-12a45cce2b233597887e9bf7 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Inhoudstafel
I. Inleiding
A. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid
B. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem
C. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid en werken in onroerende staat
D. Overige aanpassingen
II. Inwerkingtreding
III. FAQ
1. Wat wordt bedoeld met het begrip 'één derde-norm'?
2. Hoe wordt de 'één derde-norm' berekend?
2.1. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid
2.2. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid en werken in onroerende staat
2.3. Opmerkingen
3. Wordt de 'één derde-norm' berekend op uur- of dagbasis?
3.1. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid
3.2. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor nachtarbeid
3.3. Vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid en werken in onroerende staat
4. Hoe wordt de 'één derde-norm' berekend voor een werknemer die deeltijds tewerkgesteld is?
5. Hoe wordt de 'één derde-norm' berekend indien de werknemer in de loop van de maand in of uit dienst is getreden?
6. Hoe wordt de 'één derde-norm' berekend indien de arbeidsregeling van de werknemer in de loop van de maand verandert?
```

### income-tax-code-art-275-5-historical p-5a5ec38c403ee0b17b14bc10 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-historical p-f6fd16608e845c031fabbc0d (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 % en vanaf 1 januari 2020 bedraagt het percentage 18 %.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-historical p-209c7adcc66c025ad4dcd6a5 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-royal-decree-1960-05-30 p-c474b06adb60ed23f2a2ad83 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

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
Dossiernummer : 1960053001
Naar boven
Naar boven
```

### construction-works-royal-decree-1960-05-30 p-a53ac31fc13dec29f4f3b1f5 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Titel
1960053001
30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken(NOTA : Raadpleging van vroegere versies vanaf 01-06-2026 en tekstbijwerking tot 01-06-2026)
Publicatie: 3 juni 1960
Nummer: 1960053001
bladzijde: 4183
Dossiernummer: 1960-05-30/01
Inwerkingtreding : 3 juni 1960
1 gearchiveerde versie
```

### construction-works-royal-decree-1960-05-30 p-f35ed04b5c8416c6b4d1eb87 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Inhoudstafel
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### construction-works-royal-decree-1960-05-30 p-786add300069e82447109033 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 2. In de door artikel 5, 2° lid, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken bepaalde gevallen moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt.
Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid, inzonderheid in de gevallen voorzien (in de artikelen 24, § 1, 1° en 25 van de arbeidswet van 16 maart 1971) moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken. <KB 20-05-1980, art. 2>
```

### construction-works-royal-decree-1960-05-30 p-df5fbebc44bc66b44d5a9b63 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Onverminderd de plichten welke de ambtenaren van de gerechtelijke politie zijn opgelegd, worden er mede belast te waken over de naleving van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en de inbreuken er op vast te stellen :
a) de sociale inspekteurs en kontroleurs van het Ministerie van Arbeid;
b) het personeel van de Rijkswacht;
c) de ambtenaren en agenten van de plaatselijke politie.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-a8ec6fa2ded1b9f9630fcd8f (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Aanhef
Gelet op de wet van 6 april 1960, betreffende de uitvoering van bouwwerken, inzonderheid op de artikelen 3, 5 en 6;
.....
Op de voordracht van Onze Minister van Arbeid,
.....
```

### construction-works-royal-decree-1960-05-30 p-0b8d738afd672004d74faf9d (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :1bis
```

### construction-works-royal-decree-1960-05-30 p-00683501716cb6211dd8b5f2 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1960/05/30/1960053001/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### circular-2026-c-40-overtime-road-rail-works p-5f0ad1f52094601c3f81fb45 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
3. Op voorwaarde dat
4. Bezoldigingen betaald of toegekend in 2024
5. Onderaannemers
6. Uitzendarbeid
7. Aangifte in de bedrijfsvoorheffing
III. Inwerkingtreding
IV. W 12.05.2024 – gecoördineerde versie van het WIB 92
V. KB 20.12.2024 – gecoördineerde versie van het KB/WIB 92
VI. Regelgeving
```

### circular-2026-c-40-overtime-road-rail-works p-aa00c3b5da4207dc76905d84 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
I. Inleiding
OPGELET: Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd en houdt geen rekening met de wijzigingen aangebracht aan de artikelen 154bis en 2751, WIB 92 na de programmawet van 18.07.2025 (BS 29.07.2025 – Numac: 2025005578) noch met de wijzigingen aangebracht aan bijlage III, KB/WIB 92 na het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
1. Om tegemoet te komen aan de vraag van de sociale partners in het Paritair comité voor het bouwbedrijf besliste de regering in 2021 om:
- het aantal fiscaal voordelige overuren in de bouwsector te verhogen naar 220 uren en
- het aantal fiscaal voordelige overuren te verhogen naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken (met uitsluiting van het aanleggen van ondergrondse leidingen en kabels) of spoorwegwerken verrichten en aan wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken voor die werkgevers (1).
(1) Art. 154bis, vierde lid van het Wetboek van de inkomstenbelastingen 1992 (WIB 92) en art. 2751, achtste lid, WIB 92 zoals gewijzigd door respectievelijk art. 29 en 30 van de programmawet van 27.12.2021 (BS 31.12.2021 – Numac: 2021043625) (hierna PW 27.12.2021).
2. Die maatregelen konden pas in werking treden nadat de Europese Commissie haar goedkeuring had gegeven (2).
(2) Art. 31, PW 27.12.2021 bepaalde dan ook: 'De inwerkingtreding van deze afdeling wordt door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.'.
Verhoging fiscaal voordelige overuren in de bouwsector naar 220 overuren
3. Volgens de Europese Commissie valt de gewenste verhoging van het aantal fiscaal voordelige overuren in de bouwsector naar 220 uren niet in overeenstemming te brengen met de Europese staatssteunregels.
4. Logischerwijs besliste de regering dan ook om deze verhoging geen uitwerking te laten hebben (3).
(3) Art. 64 van de wet van 12.05.2024 houdende diverse fiscale bepalingen (BS 29.05.2024 - Numac: 2024004641) (hierna W 12.05.2024) heeft de art. 29 tot en met 31, PW 27.12.2021 dan ook ingetrokken.
5. De bestaande sectorspecifieke verhoging voor de bouwsector van het aantal fiscaal voordelige overuren van 130 naar 180 uren (4) blijft wel behouden (5).
(4) Zoals die destijds werd ingevoerd door art. 33, 1° en 34, 1° van de wet van 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015 – Numac: 2015205102).
(5) Art. 154bis, vierde lid, eerste streepje, WIB 92 en art. 2751, achtste lid, eerste streepje, WIB 92 zoals vervangen door de art. 65 en 66, W 12.05.2024.
Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
6. Wat de verhoging betreft van de fiscaal voordelige overuren naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten, oordeelde de Europese Commissie dat deze maatregel in principe wel in overeenstemming te brengen valt met de Europese staatssteunregels voor zover kruissubsidiëring met, of indirecte subsidiëring van andere economische activiteiten wordt vermeden.
7. Om tegemoet te komen aan deze bezorgdheid van de Europese Commissie werden art. 154bis, vierde lid, tweede streepje, WIB 92 en art. 2751, achtste lid, tweede streepje, WIB 92 aangepast (6).
(6) Art 65 en 66, W 12.05.2024.
8. Die maatregel wordt hierna besproken.
```

### circular-2026-c-40-overtime-road-rail-works p-c2a7d7af22e58996220b598b (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
II. Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
```

### circular-2026-c-40-overtime-road-rail-works p-f48f77b49cde126349cad9d2 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
1. Voorwaarden
36. Wat de vrijstelling van doorstorting van bedrijfsvoorheffing voor de werkgevers betreft, voorziet de W 12.05.2024 een verhoging van het maximum aantal overuren met een wettelijke overwerktoeslag (11) naar 280 uren voor:
- de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren
- en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken
- op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 04.08.1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk (BS 18.09.1996 – Numac: 1996012650) bedoeld elektronisch aanwezigheidsregistratiesysteem
- en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
(11) Het gaat hier om overwerk dat overeenkomstig art. 29 van de arbeidswet van 16.03.1971 (BS 30.03.1971 – Numac: 1971031602) of art. 7 van het koninklijk besluit nr. 213 van 26.09.1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren (BS 07.10.1983 – Numac: 1983021152) recht geeft op een overwerktoeslag.
De Koning kan de nadere modaliteiten bepalen voor de toepassing hiervan.
```

### circular-2026-c-40-overtime-road-rail-works p-6020d3f6273baf0bde43375b (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
37. De werkgever moet hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren.
38. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-71d51ec4984d0c1bd8aae3db (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
3. Op voorwaarde dat
39. Dit betekent dat de verhoging van het plafond van 180 (12) naar 280 uren enkel wordt toegestaan op voorwaarde dat alle door een werknemer in een bepaald jaar gepresteerde overuren waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(12) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
40. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
41. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
42. Concreet houdt dit in dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, elk jaar en per werknemer een keuze moet maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (13) of
- het specifieke plafond van 280 overuren in het kader van de wegenwerken of spoorwegwerken.
(13) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
43. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren enkel mogelijk is indien de werknemer ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeelden
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 200 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 200 overuren gepresteerd vóór 01.10.2025 worden beperkt tot het plafond van 180 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 70 overuren in het kader van wegenwerken (de 70 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 70 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 120 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 120 overuren gepresteerd vóór 01.10.2025 hoeven niet te worden beperkt en de 200 overuren gepresteerd vanaf 01.10.2025 moeten worden beperkt tot 60 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 200 overuren in het kader van wegenwerken (de 200 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 200 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### circular-2026-c-40-overtime-road-rail-works p-1156b18bc7e5d201eeb89536 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
6. Uitzendarbeid
27. De verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is eveneens van toepassing op uitzendarbeid.
28. De specifieke voorwaarden die voor de werkgevers gelden, moeten in dat geval dan niet vervuld zijn in hoofde van het erkende uitzendkantoor maar wel in hoofde van de gebruiker aan wie het erkende uitzendkantoor de uitzendkracht ter beschikking stelt. Concreet betekent dit dat:
- de gebruiker hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen of kabels, of spoorwegwerken moet uitvoeren
- de overheid aan de gebruiker de verplichting moet hebben opgelegd om de werken in het weekend, op feestdagen of 's nachts uit te voeren
- de gebruiker gebruik moet maken van een elektronisch aanwezigheidsregistratiesysteem.
```

### circular-2026-c-40-overtime-road-rail-works p-d96ed5a6fd1e310303291a05 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
4. Bezoldigingen betaald of toegekend in 2024
44. Voor de bezoldigingen die in 2024 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.06.2024.
45. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
46. In 2024 moet een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, bijgevolg per werknemer een keuze maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (14) of
- het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken maar dan alleen voor de overuren die vanaf 01.06.2024 zijn gepresteerd.
(14) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
47. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren in 2024 enkel mogelijk is indien de werknemer vanaf 01.06.2024 ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeeld
Een werknemer is tewerkgesteld bij een werkgever die in 2024 maandelijks hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
De werkgever heeft in 2024 de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 75 en 80 overuren gepresteerd vóór 01.06.2024 hoeven niet te worden beperkt en de 90 daaropvolgende overuren moeten worden beperkt tot 25 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 105 overuren in het kader van wegenwerken (enkel de 103 en de 2 overuren komen in aanmerking voor de verhoging naar 280 overuren en hoeven niet te worden beperkt) door in de maanden waarin deze 105 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-530d79d826043ee9ecd20da4 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
5. Onderaannemers
48. De verduidelijkingen die voor onderaannemers opgenomen zijn in de randnrs 25 en 26 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-54a4292a98469e7f1caf0de4 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
6. Uitzendarbeid
49. De verduidelijkingen die voor uitzendarbeid opgenomen zijn in de randnrs 27 en 28 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-d969d9f06716b8e9512a32c3 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
15. De werknemers moeten tewerkgesteld zijn bij een werkgever die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoert.
16. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-596e6752503f43ff94af052a (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
3. In de mate dat
17. Concreet betekent dit dat de verhoging van het plafond van 180 (8) naar 280 uren enkel wordt toegestaan in de mate dat er ook overuren werden gepresteerd die recht geven op een wettelijke overwerktoeslag en die daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(8) Als bedoeld in art. 154bis, derde lid en vierde lid, eerste streepje, WIB 92.
18. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
19. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
20. Een volledige verhoging van het plafond van 180 naar 280 uren is enkel mogelijk indien de werknemer ten minste 100 overuren zou hebben gepresteerd die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
21. Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd.
22. De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen. Het feit dat een werknemer van werkgever of sector verandert tijdens een belastbaar tijdperk mag niet beletten dat het overwerk dat hij/zij effectief heeft gepresteerd bij de uitvoering van dergelijke wegenwerken of spoorwegwerken in aanmerking zou komen voor de verhoging van het plafond.
Voorbeelden
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 200 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebuikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 250 overuren van de in totaal 270 gepresteerde overuren. Dit maximum van 250 overuren is als volgt vastgesteld: van de 200 overuren bij werkgever A komen er slechts 180 in aanmerking (200 overuren > begrenzing van 180 overuren), terwijl de 70 overuren bij werkgever B volledig meetellen (180 + 70 overuren < begrenzing van 280 overuren).
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 120 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebruikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 320 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: de 120 overuren bij werkgever A tellen volledig mee (120 overuren < begrenzing van 180 overuren), terwijl de 200 overuren bij werkgever B moeten worden beperkt tot 160 overuren (120 + 200 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-5538591b852157a63e547879 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
7. Vermindering in de bedrijfsvoorheffing
29. De belastingvermindering voor overwerk wordt ook in de bedrijfsvoorheffing verrekend. Voor de toepassing van de bedrijfsvoorheffing wordt dan ook rekening gehouden met voormelde verhoging van het aantal fiscaal voordelige overuren naar 280 uren, voor zover uiteraard die uren overwerk zijn gepresteerd vanaf 01.06.2024 (9).
(9) Zie toepassingsregels 45.2 en 111.2 van de bijlage III van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB 92), zoals vervangen bij KB 11.12.2023 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 15.12.2023 - Numac: 2023048149), van toepassing op de bezoldigingen die vanaf 01.01.2024 worden betaald of toegekend, gewijzigd door art. 2 en 5, tweede lid, KB 15.05.2024 tot wijziging van de bedrijfsvoorheffing (BS 28.05.2024 - Numac: 2024005241), en zoals vervangen bij KB 12.12.2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 18.12.2024, Ed. 2 – Numac: 2024011273), van toepassing op de bezoldigingen die vanaf 01.01.2025 worden betaald of toegekend, en laatst gewijzigd door het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 - Numac: 2025005810).
30. Wanneer een uitzendkantoor het éénvormige tarief inzake bedrijfsvoorheffing van 11,11 % (10) zou toepassen op de bezoldigingen van haar uitzendkrachten, dan mag de belastingvermindering voor overwerk voor maximaal (naargelang het geval) 180, 280 of 360 overuren niet worden verrekend met de verschuldigde bedrijfsvoorheffing. Het betreft hier immers een éénvormig tarief van 11,11 % waarbij geen verminderingen in de bedrijfsvoorheffing toegepast mogen worden.
(10) Zie toepassingsregels nr. 76.4 en 77 van voormelde bijlage III, KB/WIB 92.
```

### circular-2026-c-40-overtime-road-rail-works p-622059d831de21185a08567e (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
7. Aangifte in de bedrijfsvoorheffing
50. Om aanspraak te maken op de verhoging van het plafond tot 280 uren moet de werkgever voor de maanden of kwartalen waarin deze overuren zijn betaald (en gepresteerd vanaf 01.06.2024) een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 82 (voor overuren met een wettelijke overwerktoeslag van 20 %) en/of de code 83 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) (15). Dit wordt geïllustreerd in de voorbeelden in de randnrs 43 en 47.
(15) Art. 2, i) van het koninklijk besluit van 20.12.2024 tot wijziging van de bepalingen inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in het KB/WIB 92 (BS 31.12.2024 – Numac: 2024011886)(hierna KB 20.12.2024).
51. Teneinde de naleving van de bij wet vastgelegde voorwaarden voor de toepassing van het verhoogde plafond van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk goed te kunnen opvolgen, zijn de opschriften van de andere codes voor overwerk (nl. codes 44, 45, 51, 52, 55, 58, 59), die opgenomen zijn in de bijlage IIIbis, KB/WIB 92, gewijzigd (16).
(16) Art. 2, a) tot en met g), KB 20.12.2024.
52. Aangezien de wijze waarop de toepassing van het verhoogde plafond van 280 overuren in de tweede aangifte van de bedrijfsvoorheffing moet worden verwerkt, afwijkt van de reeds bestaande regelingen voor overwerk, zijn er bijzondere regels toegevoegd in de bijlage IIIbis, KB/WIB 92 (17). Deze regels verduidelijken:
- enerzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '51', '52', '55', '58' of '59' enkel mogelijk is wanneer de werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44' of '45'
- anderzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '82' of '83' enkel mogelijk is indien de werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.'
(17) Art. 2, j), KB 20.12.2024.
53. Uit de formulering van deze bijzondere regels blijkt ook dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen steeds een keuzemogelijkheid heeft zoals omschreven in de randnrs 42 en 46 van deze circulaire.
54. Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing met een code voor overwerk tot op het moment dat de werkgever kennis heeft van het aantal overuren die door de werknemer zijn gepresteerd gedurende het volledige jaar en de aard van deze overuren.
Zoals bevestigd in het antwoord op de schriftelijke parlementaire vraag nr. 1201 van Wouter Vermeersch van 25.10.2022 (18) moet in principe de tweede aangifte in de bedrijfsvoorheffing waarbij de toepassing wordt gevraagd van een vrijstelling van doorstorting van de bedrijfsvoorheffing, worden gedaan op hetzelfde moment en voor dezelfde periode als de eerste aangifte in de bedrijfsvoorheffing waarop de bezoldigingen betrekking hebben (dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend).
(18) QRVA, Kamer, 2019-2024, nr. 099, p 131- 133.
55. Indien op een later tijdstip blijkt dat de aanvankelijk door de werkgever gemaakte keuze niet de beste keuze is, blijven uiteraard wel correcties op de reeds ingediende tweede aangiften in de bedrijfsvoorheffing met een code voor overwerk mogelijk.
56. Deze correcties kunnen gebeuren via het indienen van corrigerende tweede aangiften in de bedrijfsvoorheffing in de toepassing FinprofLegacy en dit per aangifteperiode en zolang deze toepassing voor het betreffende inkomstenjaar nog niet gesloten is. Er zijn dan automatisch nalatigheidsintresten verschuldigd wanneer deze keuzewijziging voor een bepaalde aangifteperiode resulteert in een extra bedrag aan te betalen bedrijfsvoorheffing.
```

### circular-2026-c-40-overtime-road-rail-works p-c35789d6576604266c7d7b47 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
III. Inwerkingtreding
57. Deze wijzigingen treden in werking op 01.06.2024 en zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (19).
(19) Art. 67, W 12.05.2024 en art. 4, derde lid, KB 20.12.2024.
```

### circular-2026-c-40-overtime-road-rail-works p-f27aa50910b9d99a35c56cfe (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
IV. W 12.05.2024 – gecoördineerde versie van het WIB 92
58. De gecoördineerde versie van art. 154bis, WIB 92 zoals laatst gewijzigd door art. 65 van de programmawet van 18.07.2025 (BS 29.07.2025 – Numac: 2025005578) en met de wijzigingen door art. 65, W 12.05.2024 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025 (art. 65 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...).
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2027 p-35121709d459f320b5bdbdd0 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, achtste lid, c) (ingevoegd), treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd (art. 52 en 54, 1ste en 2de lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k).
```

### programme-act-2025-07-18 p-3d67c113b833c52aaa9f906d (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 63. In boek II, titel X, van het Wetboek diverse rechten en taksen wordt een artikel 201/9/6 ingevoegd, luidende:
"Art. 201/9/6. § 1. Voor de toepassing van dit artikel, wordt verstaan onder:
1° omzetting: de omzetting van financiële instrumenten die zijn ingeschreven op een effectenrekening naar financiële instrumenten die niet zijn ingeschreven op een dergelijke rekening, met behoud van alle andere kenmerken van het financieel instrument, voor zover dat onmiddellijk voor deze omzetting, de totale waarde van de belastbare financiële instrumenten op de betreffende rekening meer bedraagt dan 1.000.000 euro;
2° overdracht: de overdracht, naar een of meer effectenrekeningen, van een deel van de belastbare financiële instrumenten ingeschreven op een effectenrekening waarop, onmiddellijk voor deze overdracht, dergelijke instrumenten zijn ingeschreven voor een waarde van meer dan 1.000.000 euro, op voorwaarde dat:
a) de titularis van de betrokken rekeningen dezelfde is; of
b) de titularis van de rekening vanaf dewelke de overdracht wordt gedaan mede-titularis is van de rekening naar dewelke de overdracht wordt gedaan.
Uiterlijk op de laatste dag van de maand die volgt op het einde van de referentieperiode geeft de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger kennis aan de administratie die belast is met de vestiging van de taksen bepaald in Boek II van elke omzetting en elke overdracht bedoeld in het eerste lid, 1° en 2°, die tijdens deze referentieperiode hebben plaatsgevonden.
Wanneer het gaat om een effectenrekening die in het buitenland wordt aangehouden en waarvoor geen aansprakelijke vertegenwoordiger is aangeduid, rust de verplichting tot kennisgeving aan de administratie, bedoeld in het tweede lid, op de titularis van de rekening.
Wordt bestraft met een boete, gaande van 250 tot 2.500 euro, volgens een schaal waarvan de trappen door de Koning worden vastgelegd, het ontbreken van de kennisgeving bedoeld in het tweede en het derde lid evenals een laattijdige, onnauwkeurige of onvolledige kennisgeving.
Bij ontstentenis van kwade trouw is er geen boete verschuldigd.
§ 2. Voor de toepassing van deze taks en om een heffing overeenkomstig het doel van de wet toe te laten kunnen, wat de titularis betreft, de omzetting en de overdracht aan de administratie niet worden tegengeworpen behalve indien de titularis bewijst dat ze hoofdzakelijk verantwoord zijn door een ander motief dan het ontwijken van de taks.
De titularis is de taks verschuldigd onder aftrek van het bedrag dat de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger moet inhouden, aangeven en betalen.
De bepalingen van artikel 201/9/3 zijn van toepassing op de titularis bedoeld in het tweede lid.
§ 3. De Koning bepaalt de nadere regels van de kennisgevingsverplichtingen bedoeld in paragraaf 1.
De Koning kan in het bijzonder de vermelding voorschrijven van het identificatienummer van een natuurlijke persoon in het Rijksregister van de natuurlijke personen of in de registers van de Kruispuntbank van de sociale zekerheid wanneer deze natuurlijke persoon titularis of mede-titularis is van een effectenrekening die betrokken is bij een omzetting of een overdracht.".
```

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### income-tax-code-art-275-1-historical p-b1ca695592cb0ae9d1e9a940 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-0550529dd339d4094583f07d (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, zevende lid, is van toepassing vanaf 01.07.2025 (art. 66 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkracht
[... 1290 characters]
g van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...). Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de fu
[... 4831 characters after]
```

### income-tax-code-art-275-1-historical p-4123cde08d7215830c475750 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, zevende lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 7 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.147.[1 � 1. [2 Koppelverkoop is verboden. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om de consument te verplichten in het raam van het sluiten van een kredietovereenkomst, een andere overeenkomst te ondertekenen bij de kredietgever, de kredietbemiddelaar of een door hen aangewezen derde, tenzij het een gebundelde verkoop betreft.]2
[3 � 1/1. De voorwaardelijke vermindering op de kost van het krediet, en in het bijzonder op de debetrentevoet, toegekend in het raam van een gebundelde verkoop is enkel toegestaan voor een van de verzekeringen bedoeld in artikel VII.146, � 1, tweede lid, zonder dat het noodzakelijk een aangehecht contract moet zijn, en voor een betaalrekening als bedoeld in artikel I.9, 8�.
De voorwaardelijke vermindering wordt voor elke voorwaarde afzonderlijk aangeboden en in de kredietovereenkomst vastgelegd.
De kredietgever of, in voorkomend geval, de kredietbemiddelaar mag de consument geen bemiddelaar voor de aangeduide dienstverlener opleggen om de voorwaardelijke vermindering van een gebundelde verkoop bij het sluiten van de kredietovereenkomst te kunnen behouden.
In het raam van een voorwaardelijke vermindering is de kredietgever verplicht het verlaagde tarief van de kredietovereenkomst zonder extra kosten te handhaven indien de consument gebruik maakt van zijn recht om te veranderen naar een dienstverlener van zijn keuze:
1� na het eerste derde deel van de duur van de kredietovereenkomst;
2� voor het eerste derde deel van de duur van de kredietovereenkomst, indien gedurende die periode:
a) de verzekeraar een tariefverhoging toepast, met dien verstande dat de toepassing van de ABEX-index op de verzekerde waarde geen tariefverhoging vormt in de betekenis van deze bepaling;
b) de verzekering bedoeld in het eerste lid is opgezegd nadat een schadegeval is ontstaan;
c) de consument de kaderovereenkomst van zijn betaalrekening, die deel uitmaakt van de gebundelde verkoop die recht geeft op een voorwaardelijke vermindering, be�indigt in het raam van een overstapdienst betaalrekeningen als bepaald in boek VII, titel 3, hoofdstuk 9/1.
De duur van de kredietovereenkomst in het vierde lid betreft de oorspronkelijk overeengekomen duur vanaf de ondertekening van de kredietovereenkomst.
De consument handhaaft de domicili�ring die de betaling van de termijnbedragen op de vervaldata van zijn kredietovereenkomst waarborgt indien dit een voorwaarde is van de kredietovereenkomst.
De kredietovereenkomst vermeldt vanaf wanneer de consument kan veranderen van dienstverlener van elke verzekering en van de betaalrekening die deel uitmaakt van de gebundelde verkoop bedoeld in het vierde lid, met behoud van het verlaagde tarief.
De kredietgever is gehouden de consument tijdens de duur van de kredietovereenkomst de exacte datum van het eerste derde deel van de duur van de kredietovereenkomst bedoeld in het vierde lid mee te delen op diens eenvoudig verzoek.
De vermelding in het zevende lid en de plicht van de kredietgever in het achtste lid staan duidelijk en beknopt in de buurt van het verlaagde tarief bedoeld in het vierde lid.]3
[2 � 1/2. Indien de kredietgever, of, in voorkomend geval, de kredietbemiddelaar, het afsluiten van een nevendienst of een aangehecht contract bedingt, is hij gehouden de door de consument voorgestelde dienstverlener, die verschillend is van de dienstverlener die werd verkozen door de kredietgever, te aanvaarden, indien die een gelijkwaardige nevendienst aanbiedt of, in voorkomend geval, een gelijkwaardig aangehecht contract aanbiedt voor eenzelfde of een lagere prijs. De kredietgever stelt de consument zo spoedig mogelijk en uiterlijk binnen dertig kalenderdagen na ontvangst van het verzoek van de consument op een duurzame drager in kennis van zijn besluit tot aanvaarding of weigering van de dienstverlener, voorgesteld door de consument. Elke beslissing tot weigering door de kredietgever van de dienstverlener, voorgesteld door de consument, is expliciet en omvat de volledige motivering van de weigering alsook, in voorkomend geval, de ontbrekende informatie en garanties. De bewijslast dat de consument de vrije keuze heeft gehad met betrekking tot het sluiten van ieder nevendienstovereenkomst, die bijkomend met de kredietovereenkomst wordt gesloten, komt toe aan de kredietgever en de kredietbemiddelaar.]2
� 2. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om bij het sluiten van een kredietovereenkomst, van de consument te bedingen om het ontleende kapitaal, geheel of gedeeltelijk, in pand te geven, of om het, geheel of gedeeltelijk, te bestemmen als deposito of voor de aankoop van effecten of andere financi�le instrumenten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2023-11-05/07, art. 21, 123; Inwerkingtreding : 01-06-2024>
```

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
(3)<W 2024-05-03/21, art. 18, 135; Inwerkingtreding : 01-06-2024>
Onderafdeling 4. - [1 Ongeoorloofde waarborgen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/1. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/2.[1 � 1. Elke afstand van rechten betreffende de bedragen bepaald [2 in de artikelen 1409, 1409bis en 1410, � 1, van het Gerechtelijk Wetboek]2, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 15, 065; Inwerkingtreding : 15-09-2018>
Afdeling 6. - [1 Uitvoering van de kredietovereenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/3. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever, tenzij het schattingskosten betreft.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
```

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Het kredietbedrag noch het kapitaal mag aan een index gekoppeld worden.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, rekening houdend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten van de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/4. [1 De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/5.[1 Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort, krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, krijgen de verplichtingen uitwerking vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en houden ze op te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de identiteit van de verkoper of de dienstverlener niet gekend is door de kredietgever.
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Art. VII.147/6. [1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.89. [1 � 1. Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410, � 1, van het Gerechtelijk Wetboek, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Afdeling 5. - [1 Uitvoering van de kredietovereenkomst.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.90. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een in Ministerraad overlegd besluit, rekeninghoudend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan nie
[... 2084 characters]
racht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### wage-protection-act-1965 p-83f398a454ce6fc766591b23 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 27. De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat.
Die akte wordt opgemaakt in zoveel exemplaren als er partijen zijn met een onderscheiden belang.
(In de gevallen waarin de wet van 12 juni 1991 op het consumentenkrediet toepasselijk is, moeten de bepalingen van de artikelen 28 tot 32 in de akte voorkomen.) <W 1991-06-12/30, art. 113, 006; Inwerkingtreding : onbepaald >
De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid.
```

### wage-protection-act-1965 p-6599dbc135a0302c7ae14e29 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 28.Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:
1° aan de overdrager kennis heeft gegeven van zijn voornemen de overdracht uit te voeren;
2° aan de gecedeerde schuldenaar [1 een bevestiging heeft gezonden dat de onder 1° bedoelde kennisgeving verzonden werd]1;
3° na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar [1 zijn beslissing heeft verzonden om tot de uitvoering van de overdracht over te gaan]1.
----------
(1)<W 2016-03-07/08, art. 2, 026; Inwerkingtreding : 31-03-2016>
```

### wage-protection-act-1965 p-2def108539642b26ad3b4e76 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 28bis.<Ingevoegd bij KB 2004-12-27/41, art. 6; Inwerkingtreding : onbepaald > De aanzegging bedoeld in artikel 28, 1°, bevat, op straffe van nietigheid, het aangifteformulier voor kind ten laste, waarvan het model bepaald is door de Minister van Justitie.
```

### constructiv-statutes-cao-2016 p-43b434b72fb90858804ee1b5 (cited by lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Artikel 4. Building your Benefits is belast met Article 4. Building your Benefits est chargé des
volgende doelstellingen en opdrachten: objectifs et des missions suivants:
```

### constructiv-statutes-cao-2016 p-51d60088d98d9d0342e5ea7b (context by lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
§ 2. Constructiv kan, in het algemeen, alles doen § 2. Constructiv peut, en général, faire tout ce qui
wat nodig of nuttig is voor de verwezenlijking van est nécessaire ou utile à la réalisation de ses
haar doelstellingen en opdrachten, zoals (maar niet objectifs et missions, comme (sans y être limitée)
beperkt tot) deelnemen aan, samenwerken met, op participer à, collaborer avec, être impliquée de
enige andere wijze betrokken zijn bij of optreden als quelque manière dans ou agir comme liquidateur
vereffenaar van andere fondsen voor d'autres fonds de sécurité d'existence ou d'autres
bestaanszekerheid of andere entiteiten met entités avec des objectifs ou missions identiques ou
identieke of gelijkaardige' doelstellingen of similaires.
opdrachten.
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 6/23
Hoofdstuk 1 - Building your Benefits Chapitre 1 - Building your Benefits
```

### constructiv-statutes-cao-2026 p-e53d50018896b94ece0d9a27 (cited by lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Artikel 3. De als bijlage opgenomen wijziging Article 3. La modification, reprise en annexe,
er
treedt in werking op 1 januari 2026. entre en vigueur le 1 janvier 2026.
```

### constructiv-statutes-cao-2026 p-3adbf0d6f58c941ae1175b00 (cited by lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. Cette convention collective de travail
komst treedt in werking op 1 januari 2026 en entre en vigueur le 1 er janvier 2026 et est
wordt gesloten voor onbepaalde duur en kan conclue pour une durée indéterminée et elle ne
slechts opgezegd worden volgens de peut être dénoncée que selon les modalités
modaliteiten voorzien bij de initiële beslissing prévues par la décision initiale d'institution du
tot oprichting van het fonds voor fonds de sécurité d'existence.
bestaa nszekerheid.
Wijziging statuten Constuctiv cao 19/03/2026 - CCT - Modification statuts Cosntructiv - 1
BijLage bij de coLLectieve Annexe à Laconvention collective
arbeidsovereenl<omst van de travail du 19 mars 2026 portant
19 maart 2026 tot wijzlglng van de modification des statuts du fonds
statuten van het fonds voor de sécurité d'existence
bestaanszel<erheid "Constructiv" "Constructiv"
Artil<el 1. Artikel 4, § 1, van de statuten van Article r-. L'article 4, § 1er, des statuts de
Constructiv wordt aangevuld met een punt 160 Constructiv est complété par un point 160
dat als volgt luidt: rédigé comme suit:
"160 een aanvullende vergoeding ten voordele "16 une indemnité complémentaire en faveur
0
van de arbeiders in een landingsbaan." des ouvriers qui sont dans un emploi de fin de
carrière."
```

### constructiv-statutes-cao-2026 p-010722715ffeb91a5416b6c4 (context by lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Wijziging statuten Constuctiv - cao - 19/03/2026 - CCT - Modification statuts Cosntructiv - 2
```

### constructiv-statutes-cao-2026 p-2a148a430f08209c8e442607 (context by lk-ec312325-5286-43a0-9acd-a050c8392c22)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de statuten te wijzigen van a pour but de modifier les statuts du fonds de
het fonds voor bestaanszekerheid sécurité d'existence "Constructiv". Le fonds de
"Constructiv". Het voornoemde fonds voor sécurité d'existence susmentionné a été
bestaanszekerheid werd opgericht bij institué par décision du 29 septembre 1960 de
beslissing van 29 september 1960 van het la Commission paritaire nationale de la
Nationaal Paritair Comité voor het bouwbedrijf, construction, rendue obligatoire par arrêté
algemeen verbindend verklaard bij koninklijk royal du 25 octobre 1960. Ses statuts ont été
besluit van 25 oktober 1960. Zijn statuten modifiés et coordonnés pour la dernière fois par
werden het laatst gewijzigd en gecoordineerd la convention collective de trail du 30 juin 2016
bij de collectieve arbeidsovereenkomst van portant modification et coordination des
30 juni 2016 tot wijziging en coôrdlnatie van de statuts du Fonds de sécurité d'existence des
statuten van het Fonds voor bestaanszekerheid ouvriers de la construction -fbz-fse Constructiv
van de werklieden uit het bouwbedrijf - fbz-fse dans le cadre de l'intégration des fonds
Constructiv in het kadervan de integratie van de sectoriels (numéro d'enregistrement:
sectorfondsen (registratienummer: 134501/ 134501 /CO/124). Ces statuts sont maintenant
CO/124). Deze statuten worden nu gewijzigd modifiés comme indiqué dans l'annexe à la
zoals opgenomen als bijlage tot deze présente convention collective de travail.
collectieve arbeidsovereenkomst.
```

### circular-2024-c-88 p-c6941ea32d7abbe0d6bbf18b (context by lk-f682adab-6315-450e-861c-cbc032975fc4)

```text
Niet-tegenstelbaarheid van de overdracht van een geheel van goederen en hoofdelijke aansprakelijkheid van de overnemer
Deze maatregel, die reeds bestaat inzake IB en btw, wordt overgenomen in het WMGI en wordt uitgebreid naar alle fiscale en niet-fiscale schuldvorderingen (95).
(95) Art. 50, WMGI.
Hij heeft als doel te vermijden dat een schuldenaar zijn handelsfonds zou overdragen zonder de fiscale en niet-fiscale schuldvorderingen die hij verschuldigd is te betalen, of dat een schuldenaar zijn fonds inderhaast zou opdoeken wanneer hij is verwittigd dat zijn fiscale toestand het voorwerp uitmaakt van een onderzoek.
Er wordt aan herinnerd dat deze maatregel, enerzijds, de overdracht van een geheel van goederen, samengesteld uit onder meer elementen die het behoud van de clientèle mogelijk maken, die voor de uitoefening van een vrij beroep, ambt of post of een industrieel, handels- of landbouwbedrijf worden aangewend (evenals de vestiging van een vruchtgebruik op dezelfde goederen), slechts tegenstelbaar maakt aan de ontvanger na verloop van de maand die volgt op die waarin een met het origineel eensluidend verklaard afschrift van de akte tot overdracht (of vestiging) hem ter kennis is gebracht.
Zolang deze termijn niet verstreken is, kan de ontvanger, ondanks de overdracht, alle waarborg- of uitvoerende maatregelen nemen op de overgedragen goederen.
Anderzijds is de overnemer, wanneer hij reeds een deel of het geheel van de prijs van de overdracht heeft betaald aan de overdrager voor het verstrijken van deze termijn van een maand, hoofdelijk aansprakelijk voor de betaling van de sommen verschuldigd door de overdrager uit hoofde van fiscale en niet-fiscale schuldvorderingen, tot beloop van het bedrag dat reeds is betaald.
De (tijdelijke) niet-tegenstelbaarheid van de overdracht en de hoofdelijkheid van de overnemer zijn evenwel niet van toepassing indien de overdrager bij de kennisgeving van het afschrift van de akte van overdracht (of vestiging) een certificaat voegt dat uitsluitend met dit doel is opgemaakt door de ontvanger binnen 30 dagen die aan de kennisgeving voorafgaat. De uitreiking van het certificaat wordt geweigerd indien, op de dag van zijn aanvraag, de overdrager bedragen verschuldigd blijft uit hoofde van fiscale en niet-fiscale schuldvorderingen, of indien de aanvraag is ingediend na de aankondiging van of tijdens een belastingonderzoek dan wel na het verzenden van een vraag om inlichtingen met betrekking tot zijn fiscale toestand.
Deze maatregel is daarentegen niet van toepassing op overdrachten die worden uitgevoerd in bepaalde omstandigheden (faillissement, gerechtelijke reorganisatie dooroverdracht van een onderneming onder gerechtelijk gezag, enz.).
```

### circular-2024-c-88 p-950077a29a96b647d6073019 (cited by lk-f682adab-6315-450e-861c-cbc032975fc4)

```text
Hoofdelijke aansprakelijkheid van de bestuurders in geval van niet-betaling van de bedrijfsvoorheffing of de btw
De maatregel van hoofdelijke aansprakelijkheid ten laste van de bestuurders van vennootschappen of van bepaalde rechtspersonen (verenigingen, internationale verenigingen en buitenlandse verenigingen van een bepaalde grootte) in geval van niet-betaling van de bedrijfsvoorheffing of de btw verschuldigd door de vennootschap of rechtspersoon, zoals deze op heden bestaat, wordt overgenomen in het WMGI (96).
(96) Art. 51, WMGI (zoals gewijzigd door de wet van 20.12.2021 tot invoering van diverse bepalingen inzake de invordering en tot aanpassing van bepalingen ten gevolge van de invoering van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 28.12.2021).
In geval van tekortkoming, door de vennootschap of de rechtspersoon, aan haar verplichting tot het betalen van de bedrijfsvoorheffing of de btw, zijn de bestuurders van deze vennootschap of rechtspersoon die belast zijn met de dagelijkse leiding hoofdelijk aansprakelijk voor de betaling van de bedrijfsvoorheffing of de btw in hoofdsom, nalatigheidsinteresten en bijbehoren, voor zover de tekortkoming te wijten is aan een fout (in de zin van artikel 1382 van het Burgerlijk Wetboek) die ze hebben begaan bij het besturen van de vennootschap of rechtspersoon.
De herhaalde niet-betaling van de bedrijfsvoorheffing of de btw wordt, behoudens tegenbewijs, vermoed voort te vloeien uit een dergelijke fout. Deze herhaalde niet-betaling bestaat uit het gedurende hetzij 2 trimesters (voor trimestriële schuldenaars of aangevers), hetzij 3 maanden (voor maandelijkse schuldenaars of aangevers) onbetaald laten van de bedrijfsvoorheffing of de btw binnen een periode van een jaar.
Er is geen vermoeden van fout, wanneer de niet-betaling het gevolg is van financiële moeilijkheden die aanleiding hebben gegeven tot het openen van de procedure van gerechtelijke reorganisatie, van faillissement of van gerechtelijke ontbinding.
Alvorens de hoofdelijke aansprakelijkheid van een bestuurder in te roepen, moet de ontvanger hem, bij aangetekende zending, een kennisgeving verzenden. Deze kennisgeving heeft tot doel aan de bestuurder de mogelijkheid te geven hetzij om de nodige maatregelen te treffen zodat de vennootschap of de rechtspersoon de tekortkoming oplost, hetzij om aan te tonen dat deze niet aan hem te wijten is en dat hij geen fout heeft begaan.
De rechtsvordering tot hoofdelijke aansprakelijkheid van de bestuurder kan niet voor de bevoegde rechtbank (97) worden gebracht voor het verstrijken van een termijn van een maand vanaf de verzending van deze kennisgeving.
(97) Wanneer een insolventieprocedure geopend is, is enkel de insolventierechtbank bevoegd (zie art. 51, § 6, WMGI).
OPMERKING:
Zoals het al het geval is voor de btw, strekt de hoofdelijke aansprakelijkheid van de bestuurders inzake bedrijfsvoorheffing zich bijgevolg uit tot de bijbehoren.
```

### circular-2024-c-88 p-f4bd4c416454a698eb72b4e2 (context by lk-f682adab-6315-450e-861c-cbc032975fc4)

```text
Hoofdelijke aansprakelijkheid van de aandeelhouders van kasgeldvennootschappen inzake de IB en de voorheffingen
Net als artikel 442ter van het WIB 92 dat het letterlijk overneemt, stelt het WMGI – met het oog op de strijd tegen het mechanisme van de kasgeldvennootschappen – de aandeelhouder of vennoot die rechtstreeks of onrechtstreeks minstens 33 percent van de aandelen in een vennootschap bezit, van rechtswege hoofdelijk aansprakelijk voor de betaling van de IB (98) en de voorheffingen verschuldigd door deze vennootschap, volgens welbepaalde voorwaarden (99).
(98) Of van de minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen.
(99) Art. 52, WMGI.
Deze aansprakelijkheid is slechts van toepassing:
- voor zover de aandeelhouder of vennoot zijn aandelenpakket, volledig dan wel gedeeltelijk ten belope van minstens 75 %, overdraagt in een tijdsspanne van een jaar;
- voor zover het actief van de vennootschap, uiterlijk op de dag van de betaling van de prijs van de aandelen, voor minstens 75 percent bestaat uit vorderingen, financiële vaste activa, geldbeleggingen en/of liquide middelen;
- voor de IB (100) en de voorheffingen die betrekking hebben op het belastbare tijdperk waarin de aandelenoverdracht heeft plaatsgehad alsook op de drie eraan voorafgaande belastbare tijdperken.
(100) Of de minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen.
Bepaalde aandelentransacties (bv. genoteerde vennootschappen) zijn bovendien uitgesloten van de toepassing van de hoofdelijke aansprakelijkheid van rechtswege.
```

### circular-2024-c-88 p-68d3ce98d33e035a5ebb2501 (context by lk-f682adab-6315-450e-861c-cbc032975fc4)

```text
1.1. Toepassingsgebied
Het WMGI is van toepassing – ongeacht of het gaat om verschuldigde sommen in hoofdsom, verhogingen, administratieve of fiscale boeten, of bijbehoren (nalatigheidsinteresten, vervolgingskosten, enz.) – op bepaalde aspecten van de inning en op de invordering van de volgende schuldvorderingen (12):
a) de fiscale schuldvorderingen, namelijk:
- de inkomstenbelastingen (IB) (PB, VenB, rechtspersonenbelasting, belasting niet-inwoners), hierin begrepen de opcentiemen;
- de voorheffingen (roerende voorheffing, bedrijfsvoorheffing, onroerende voorheffing voor het Waalse Gewest), hierin begrepen de opcentiemen;
- de met de IB gelijkgestelde belastingen waarvan de AAII nog steeds de invordering verzekert (spelen en weddenschappen en automatische ontspanningstoestellen voor het Brussels Hoofdstedelijk Gewest);
- de btw;
- de diverse taksen bedoeld in Boek II van het Wetboek diverse rechten en taksen, met uitsluiting van de diverse rechten bedoeld in Boek I van hetzelfde Wetboek;
- het rolrecht (met uitzondering van andere griffierechten);
- de minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen (13), verzekerd in de vorm van een binnenlandse bijheffing, een IIR-bijheffing (regel inzake inkomeninclusie) en een UTPR-bijheffing (regel inzake onderbelaste winst) ; deze belastingen worden, voor de toepassing van het WMGI, gelijkgesteld aan de inkomstenbelastingen (14). Naast de bepalingen die gelden voor alle fiscale en niet-fiscale schuldvorderingen, zijn de bepalingen van het WMGI specifiek voor de inkomstenbelastingen (15) aldus eveneens van toepassing op de binnenlandse bijheffing, de IIR-bijheffing en de UTPR-bijheffing.
b) de niet-fiscale schuldvorderingen, namelijk:
- de niet-fiscale schuldvorderingen van de Staat (met uitzondering van de geldsommen verschuldigd aan de Staat in strafzaken; zie hierna), de Gemeenschappen en de Gewesten en de instellingen die ervan afhangen, waarmee de AAII belast is met de invordering door of krachtens een wettelijke of reglementaire bepaling, of waarvoor geen enkele andere overheid uitdrukkelijk bevoegd werd verklaard;
- de sommen verschuldigd door de onderhoudsplichtigen (of door de onderhoudsgerechtigden als de sommen hen ten onrechte betaald werden) in het kader van de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën (“DAVO-wet”). Voor de sommen verschuldigd door de onderhoudsplichtigen zijn sommige bepalingen van het WMGI evenwel niet van toepassing (16); het betreft in hoofdzaak de bepalingen met betrekking tot het onbeperkt uitstel van de invordering en de vrijstelling van nalatigheidsinteresten.
(12) Art. 1 en 2, § 1, 7° en 8°, WMGI. Wanneer het WMGI, in zijn bepalingen, gebruik maakt van de termen “fiscale schuldvorderingen” of “niet-fiscale schuldvorderingen” zonder een onderscheid te maken in de onderdelen ervan, bedoelt het de schuldvorderingen in hun geheel, d.w.z. in hoofdsom, verhogingen, administratieve of fiscale geldboeten, en bijbehoren.
(13) Ingevoerd door de wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023.
(14) Art. 2, § 1, 7°, a), vii, WMGI (zoals ingevoegd door de wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023).
(15) Bijvoorbeeld de artikelen 8 (draagwijdte van de uitvoerbare kracht van het kohier), 12/1 (invordering van de belasting verschuldigd door een vennootschap die het voorwerp heeft uitgemaakt van een fusie, splitsing, verrichting gelijkgesteld met een fusie of andere ontbinding zonder verdeling van het gehele maatschappelijk vermogen,), 12/2 (rechtstreekse invordering ten laste van de aandeelhouders of vennoten van de belasting opgenomen in een kohier op naam van een buitenlandse instelling zonder rechtspersoonlijkheid maar met een rechtsvorm analoog aan deze van een vennootschap met rechtspersoonlijkheid naar Belgisch recht), 23, § 1 (verjaring), 61 en 62 (invordering van de belasting in geval van administratief beroep of van een rechtsvordering,) van het WMGI.
(16) Zie art. 14, wet van 21.02.2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën (zoals gewijzigd door de wet van 9.07.2020 tot wijziging van de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën met het oog op de afschaffing van de inkomensvoorwaarde voor de toekenning van voorschotten op het onderhoudsgeld dat verschuldigd is aan kinderen en het toepasbaar maken van sommige bepalingen van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en tot wijziging van artikel 11 van de wet van 29 maart 2018 tot uitbreiding van de opdrachten en versterking van de rol van de fiscale bemiddelingsdienst, BS van 17.07.2020).
Het WMGI is eveneens onrechtstreeks, geheel of gedeeltelijk, van toepassing op de buitenlandse fiscale en niet-fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd aan België op basis van een communautair instrument of een internationaal bilateraal of multilateraal verdrag inzake invorderingsbijstand (17), in de mate dat is voorzien dat de buitenlandse schuldvorderingen worden ingevorderd zoals de Belgische schuldvorderingen van dezelfde aard.
(17) Zie art. 73, WMGI.
```

### circular-2024-c-88 p-1b89207f8ef0750ee1e1cf35 (cited by lk-f682adab-6315-450e-861c-cbc032975fc4)

```text
Ook al regelt het WMGI bepaalde aspecten van de inning en de invordering van voormelde schuldvorderingen, belet niets de toepassing, van andere fiscale of niet-fiscale bepalingen, of van het gemeen recht, voor zover dat de inhoud van deze bepalingen niet onverenigbaar is met deze van het WMGI (18). Aldus verhindert, bijvoorbeeld, de aansprakelijkheid van de bestuurders bedoeld in artikel 51 van het WMGI wegens herhaalde niet-betaling van de bedrijfsvoorheffing of de btw door hun vennootschap niet het instellen van een aansprakelijkheidsvordering naar gemeen recht.
(18) Art. 1, derde lid, WMGI.
De gemeenrechtelijke schuldvergelijking is daarentegen niet van toepassing (19).
(19) Art. 1, vierde lid, WMGI.
OPMERKING:
Het WMGI is momenteel niet van toepassing op de invordering van geldsommen verschuldigd aan de Staat in strafzaken (penale boeten, gerechtskosten, verbeurdverklaarde geldsommen, bijdragen, sommen die een persoon moet betalen krachtens artikel 65/1 van de wet van 16 maart 1968 betreffende de politie over het wegverkeer, enz.).
Voor deze schuldvorderingen zal de wetgeving in strafzaken (20) later moeten bepalen welke bepalingen van het WMGI van toepassing zijn.
(20) Strafwetboek, Wetboek van Strafvordering of algemeen reglement op de gerechtskosten in strafzaken vastgesteld door het koninklijk besluit van 28.12.1950 houdende algemeen reglement op de gerechtskosten in strafzaken.
```

### circular-2024-c-88 p-7f63c4180d63457e5a650094 (context by lk-f682adab-6315-450e-861c-cbc032975fc4)

```text
1.2. Bevoegde ambtenaar om vervolgingen in te stellen en de Belgische Staat of een schuldeiser te vertegenwoordigen
De ontvanger is, in zijn hoedanigheid van rekenplichtige van de Staat, de bevoegde ambtenaar om de fiscale en niet-fiscale schuldvorderingen in te vorderen en om vervolgingen in te stellen (21).
(21) Art. 3, WMGI.
Overigens, zoals tot op heden reeds de regel was (22):
- kan de ontvanger zelf, namens de Belgische Staat of de schuldeiser voor wiens rekening hij optreedt, de rechtsvorderingen instellen die rechtstreeks (bv. een verzoekschrift tot aanstelling van een notaris die belast is met de veiling van een onroerend goed na beslag) of onrechtstreeks (bv. een dagvaarding in faillissement) verband houden met de invordering van de fiscale en niet-fiscale schuldvorderingen (23);
- kan de verschijning in persoon namens de Belgische Staat of namens de schuldeiser voor wiens rekening de ontvanger (bv. aansprakelijkheidsvordering) – of voortaan ook de adviseur-generaal (bv. geschil betreffende de vrijstelling van nalatigheidsinteresten) – optreedt, worden gedaan door de betrokken ontvanger of adviseur-generaal of door elke andere ambtenaar van de FOD Financiën (24);
- kunnen, in collectieve insolventieprocedures, de handelingen en de formaliteiten die inherent zijn aan deze procedures (bv. de aangiften van schuldvordering, de deelname aan de stemming over een gerechtelijk reorganisatieplan, enz.) geldig worden uitgevoerd namens de Belgische Staat en namens de schuldeiser voor wiens rekening de ontvanger de invordering verzekert, door de betrokken ontvanger of door elke andere ambtenaar van de FOD Financiën (25).
(22) Art. 154 tot 156, Programmawet (I) van 29.03.2012.
(23) Art. 4, WMGI.
(24) Art. 5, eerste lid, WMGI.
(25) Art. 5, tweede lid, WMGI.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-351c763d0ae49de5e5ecd4ec (cited by lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
7. Vanaf wanneer?
De nieuwe maatregel is van toepassing op bezoldigingen betaald of toegekend vanaf 01.01.2018.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-28ef80d0ef7cd01fe4af6aeb (context by lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
8. Wetgeving?
Artikels 74 en 75 van de wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie.
```

### income-tax-code-art-275-5-income-2027 p-02caee5fd1a4a2f5bfa30278 (cited by lk-f9606072-baa0-40f5-bc8b-616f45a5b745)

```text
Art. 2755, § 1, tiende lid (ingevoegd), § 2, negende lid (ingevoegd), § 3, vierde lid (ingevoegd), § 4, negende lid (ingevoegd), en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
```

### income-tax-code-art-275-5-income-2027 p-e708ee3c0dc9ad5bb8633cef (context by lk-f9606072-baa0-40f5-bc8b-616f45a5b745; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedo
[... 1579 more characters]
```

